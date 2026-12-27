import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";

function loadEnvFile() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  const fallbackEnvPath = path.resolve(process.cwd(), ".env");
  const target = fs.existsSync(envPath)
    ? envPath
    : fs.existsSync(fallbackEnvPath)
      ? fallbackEnvPath
      : null;

  if (!target) return;

  const lines = fs.readFileSync(target, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    const val = line.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

async function main() {
  loadEnvFile();

  const host = process.env.DB_HOST || "127.0.0.1";
  const port = Number(process.env.DB_PORT || 3306);
  const user = process.env.DB_USER || "root";
  const password = process.env.DB_PASSWORD || "";

  const schemaPath = path.resolve(process.cwd(), "database", "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");

  console.log(`Connecting to MySQL at ${host}:${port} as ${user}...`);
  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    multipleStatements: true,
  });

  try {
    await connection.query(sql);
    console.log("Database studio68_db initialized and seeded with 5 members + 5 login accounts.");
  } finally {
    await connection.end();
  }
}

main().catch((err) => {
  console.error("Failed to initialize database:", err.message);
  process.exit(1);
});
