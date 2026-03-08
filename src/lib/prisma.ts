import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma";

// ─── Prisma Client Singleton ──────────────────────────────────────────────────
// Prisma v7 removed the `datasources` constructor option. A driver adapter is
// now required for runtime DB connections.
//   • Runtime  → pooled Supabase URL (port 6543, pgbouncer=true) via pg.Pool
//   • Migrations → DIRECT_URL (port 5432) via prisma.config.ts
//
// The global singleton prevents extra Pool/Client instances during Next.js
// hot-reload in development.
// See: https://www.prisma.io/docs/guides/other/troubleshooting-orm/help-articles/nextjs-prisma-client-dev-practices

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient(): PrismaClient {
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
