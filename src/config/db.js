import { PrismaClient } from "@prisma/client";

import "dotenv/config";

const isDev = process.env.NODE_ENV === "development";

const prisma = new PrismaClient({
  log: isDev ? ["query", "info", "warn", "error"] : ["error"],
});

export default prisma;