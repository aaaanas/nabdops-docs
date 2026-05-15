import { IsOptional, IsString, MaxLength } from "class-validator";

export class AiChatDto {
  @IsString()
  @MaxLength(2000)
  question!: string;

  @IsOptional()
  @IsString()
  workspaceId?: string;
}
