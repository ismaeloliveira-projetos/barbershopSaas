import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import pkg from "pg";

const { Pool } = pkg;

// Cria o pool de conexões do PostgreSQL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Cria o adaptador Prisma para Postgres
const adapter = new PrismaPg(pool);

// Mantém o cliente Prisma em cache (para hot reload no dev)
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter, // 👈 aqui está a diferença
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
