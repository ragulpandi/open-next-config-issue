import path from "path";
import { PrismaClient } from "../src/generated/prisma";
import { PrismaBetterSQLite3 } from "@prisma/adapter-better-sqlite3";

const rawUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const relPath = rawUrl.replace(/^file:/, "");
// Prisma CLI resolves SQLite paths relative to the prisma/ folder; match that here
const absPath = path.isAbsolute(relPath)
  ? relPath
  : path.resolve(process.cwd(), "prisma", relPath);

const adapter = new PrismaBetterSQLite3({ url: `file:${absPath}` });

const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ?? new PrismaClient({ adapter });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export default prisma;
