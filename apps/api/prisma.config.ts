import { config } from "dotenv";
import { defineConfig } from "prisma/config";

config({ path: "../../.env" });
config({ path: ".env", override: true });

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url:
      process.env.DATABASE_URL ??
      "postgresql://nabdops:nabdops@localhost:5432/nabdops?schema=public"
  },
  migrations: {
    path: "prisma/migrations"
  }
});
