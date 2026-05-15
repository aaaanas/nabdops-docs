import {
  ConflictException,
  Inject,
  Injectable,
  UnauthorizedException
} from "@nestjs/common";
import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "crypto";
import { promisify } from "util";
import { devStore, isDatabaseUnavailable } from "../../dev/dev-store";
import { PrismaService } from "../../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import type { AuthenticatedUser, SessionPayload } from "./auth.types";

const scrypt = promisify(scryptCallback);
const sessionTtlSeconds = 60 * 60 * 24 * 7;

@Injectable()
export class AuthService {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {}

  async register(dto: RegisterDto) {
    try {
      return await this.registerWithPrisma(dto);
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        return this.registerWithDevStore(dto);
      }

      throw error;
    }
  }

  async login(dto: LoginDto) {
    try {
      return await this.loginWithPrisma(dto);
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        return this.loginWithDevStore(dto);
      }

      throw error;
    }
  }

  async getSessionUser(userId: string): Promise<AuthenticatedUser> {
    try {
      const user = await this.prisma.user.findUnique({
        where: { id: userId }
      });

      if (!user) {
        throw new UnauthorizedException("Session user no longer exists");
      }

      return this.toAuthenticatedUser(user);
    } catch (error) {
      if (isDatabaseUnavailable(error)) {
        const user = devStore.findUserById(userId);

        if (!user) {
          throw new UnauthorizedException("Session user no longer exists");
        }

        return this.toAuthenticatedUser(user);
      }

      throw error;
    }
  }

  private async registerWithPrisma(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    const existingUser = await this.prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      throw new ConflictException("Email is already registered");
    }

    const passwordHash = await this.hashPassword(dto.password);

    const result = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          name: dto.name.trim(),
          email,
          passwordHash
        }
      });

      const workspace = await tx.workspace.create({
        data: {
          name: dto.workspaceName.trim(),
          businessType: dto.businessType,
          currency: dto.currency ?? "SAR",
          timezone: dto.timezone ?? "Asia/Riyadh",
          ownerId: user.id,
          members: {
            create: {
              userId: user.id,
              role: "OWNER"
            }
          }
        }
      });

      return {
        user: this.toAuthenticatedUser(user),
        workspace
      };
    });

    return {
      ...result,
      token: this.signSessionToken(result.user)
    };
  }

  private async loginWithPrisma(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const user = await this.prisma.user.findUnique({
      where: { email }
    });

    if (!user || !(await this.verifyPassword(dto.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const authenticatedUser = this.toAuthenticatedUser(user);
    const workspaces = await this.prisma.workspace.findMany({
      where: {
        members: {
          some: {
            userId: user.id
          }
        }
      },
      orderBy: {
        createdAt: "asc"
      }
    });

    return {
      user: authenticatedUser,
      workspaces,
      token: this.signSessionToken(authenticatedUser)
    };
  }

  private async registerWithDevStore(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();
    const existingUser = devStore.findUserByEmail(email);

    if (existingUser) {
      throw new ConflictException("Email is already registered");
    }

    const user = devStore.createUser({
      name: dto.name.trim(),
      email,
      passwordHash: await this.hashPassword(dto.password)
    });
    const workspace = devStore.createWorkspace({
      ownerId: user.id,
      name: dto.workspaceName.trim(),
      businessType: dto.businessType,
      currency: dto.currency ?? "SAR",
      timezone: dto.timezone ?? "Asia/Riyadh"
    });
    const authenticatedUser = this.toAuthenticatedUser(user);

    return {
      user: authenticatedUser,
      workspace,
      token: this.signSessionToken(authenticatedUser)
    };
  }

  private async loginWithDevStore(dto: LoginDto) {
    const email = dto.email.trim().toLowerCase();
    const user = devStore.findUserByEmail(email);

    if (!user || !(await this.verifyPassword(dto.password, user.passwordHash))) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const authenticatedUser = this.toAuthenticatedUser(user);

    return {
      user: authenticatedUser,
      workspaces: devStore.findWorkspacesForUser(user.id),
      token: this.signSessionToken(authenticatedUser)
    };
  }

  signSessionToken(user: AuthenticatedUser): string {
    const payload: SessionPayload = {
      sub: user.id,
      email: user.email,
      exp: Math.floor(Date.now() / 1000) + sessionTtlSeconds
    };

    const encodedHeader = this.base64UrlEncode(
      JSON.stringify({ alg: "HS256", typ: "JWT" })
    );
    const encodedPayload = this.base64UrlEncode(JSON.stringify(payload));
    const signature = this.sign(`${encodedHeader}.${encodedPayload}`);

    return `${encodedHeader}.${encodedPayload}.${signature}`;
  }

  verifySessionToken(token: string): SessionPayload {
    const [encodedHeader, encodedPayload, signature] = token.split(".");

    if (!encodedHeader || !encodedPayload || !signature) {
      throw new UnauthorizedException("Invalid session token");
    }

    const expectedSignature = this.sign(`${encodedHeader}.${encodedPayload}`);
    const signatureBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expectedSignature);

    if (
      signatureBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(signatureBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException("Invalid session token");
    }

    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    ) as SessionPayload;

    if (payload.exp < Math.floor(Date.now() / 1000)) {
      throw new UnauthorizedException("Session has expired");
    }

    return payload;
  }

  async hashPassword(password: string): Promise<string> {
    const salt = randomBytes(16).toString("base64url");
    const derivedKey = (await scrypt(password, salt, 64)) as Buffer;

    return `scrypt$${salt}$${derivedKey.toString("base64url")}`;
  }

  async verifyPassword(password: string, passwordHash: string): Promise<boolean> {
    const [algorithm, salt, hash] = passwordHash.split("$");

    if (algorithm !== "scrypt" || !salt || !hash) {
      return false;
    }

    const storedKey = Buffer.from(hash, "base64url");
    const derivedKey = (await scrypt(password, salt, storedKey.length)) as Buffer;

    return (
      storedKey.length === derivedKey.length && timingSafeEqual(storedKey, derivedKey)
    );
  }

  private sign(value: string): string {
    return createHmac("sha256", this.getJwtSecret()).update(value).digest("base64url");
  }

  private base64UrlEncode(value: string): string {
    return Buffer.from(value).toString("base64url");
  }

  private getJwtSecret(): string {
    return process.env.JWT_SECRET || "change-me";
  }

  private toAuthenticatedUser(user: {
    id: string;
    name: string;
    email: string;
  }): AuthenticatedUser {
    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }
}
