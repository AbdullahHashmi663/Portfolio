/**
 * Configure Supabase database URLs in .env
 *
 * Option A — project reference + region:
 *   node scripts/setup-supabase-env.mjs <project-ref> [region]
 *
 * Option B — paste connection string from Supabase Connect → ORM → Prisma:
 *   node scripts/setup-supabase-env.mjs --uri "postgresql://postgres.xxx:pass@host:5432/postgres"
 */
import fs from "fs";
import path from "path";

const envPath = path.join(process.cwd(), ".env");

function upsert(envContent, key, value) {
  const pattern = new RegExp(`^${key}=.*$`, "m");
  const line = `${key}="${value}"`;
  return pattern.test(envContent)
    ? envContent.replace(pattern, line)
    : `${envContent.trim()}\n${line}\n`;
}

function writeEnv(updates) {
  let envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, "utf8") : "";
  for (const [key, value] of Object.entries(updates)) {
    envContent = upsert(envContent, key, value);
  }
  fs.writeFileSync(envPath, envContent.trim() + "\n");
}

function buildUrls(projectRef, region, password) {
  const encodedPassword = encodeURIComponent(password);
  const poolerHost = `aws-0-${region}.pooler.supabase.com`;
  return {
    SUPABASE_PROJECT_REF: projectRef,
    DATABASE_URL: `postgresql://postgres.${projectRef}:${encodedPassword}@${poolerHost}:6543/postgres?pgbouncer=true&connection_limit=1`,
    DIRECT_URL: `postgresql://postgres.${projectRef}:${encodedPassword}@${poolerHost}:5432/postgres`,
    NEXT_PUBLIC_SUPABASE_URL: `https://${projectRef}.supabase.co`,
    SUPABASE_DB_PASSWORD: password,
  };
}

function parseProjectRef(uri) {
  const poolerMatch = uri.match(/postgres\.([^:@/]+):/);
  if (poolerMatch) return poolerMatch[1];

  const directMatch = uri.match(/@db\.([^.]+)\.supabase\.co/);
  if (directMatch) return directMatch[1];

  return null;
}

function parseRegion(uri) {
  const match = uri.match(/aws-0-([^.]+)\.pooler\.supabase\.com/);
  return match?.[1] ?? "ap-southeast-1";
}

function parsePassword(uri) {
  const match = uri.match(/postgres(?:\.[^:@/]+)?:([^@]+)@/);
  return match ? decodeURIComponent(match[1]) : null;
}

const args = process.argv.slice(2);

if (args[0] === "--uri" && args[1]) {
  const uri = args[1];
  const projectRef = parseProjectRef(uri);
  const password = parsePassword(uri) || process.env.SUPABASE_DB_PASSWORD || "BS-it_8048@";
  const region = parseRegion(uri);

  if (!projectRef) {
    console.error("Could not parse project reference from connection string.");
    process.exit(1);
  }

  writeEnv(buildUrls(projectRef, region, password));
  console.log(`Configured Supabase from URI for project ${projectRef} (${region})`);
  process.exit(0);
}

const projectRef = args[0];
const region = args[1] || "ap-southeast-1";
const password = process.env.SUPABASE_DB_PASSWORD || "BS-it_8048@";

if (!projectRef) {
  console.error("Usage:");
  console.error("  node scripts/setup-supabase-env.mjs <project-ref> [region]");
  console.error('  node scripts/setup-supabase-env.mjs --uri "postgresql://..."');
  process.exit(1);
}

writeEnv(buildUrls(projectRef, region, password));
console.log(`Updated ${envPath} for Supabase project ${projectRef} (${region})`);
