import { execSync } from "child_process";

const pass = encodeURIComponent("BS-it_8048@");
const ref = "tabfuumghyetweyzjjuk";
const clusters = ["aws-0", "aws-1", "aws-2"];
const regions = [
  "ap-southeast-1",
  "ap-south-1",
  "ap-northeast-1",
  "ap-southeast-2",
  "ap-northeast-2",
  "us-east-1",
  "us-east-2",
  "us-west-1",
  "eu-west-1",
  "eu-central-1",
];

for (const cluster of clusters) {
  for (const region of regions) {
    const poolerHost = `${cluster}-${region}.pooler.supabase.com`;
    const direct = `postgresql://postgres.${ref}:${pass}@${poolerHost}:5432/postgres`;
    const pooled = `postgresql://postgres.${ref}:${pass}@${poolerHost}:6543/postgres?pgbouncer=true&connection_limit=1`;

    process.env.DIRECT_URL = direct;
    process.env.DATABASE_URL = pooled;

    try {
      const out = execSync("npx prisma db push", {
        stdio: "pipe",
        env: process.env,
        cwd: process.cwd(),
      }).toString();
      if (out.includes("Your database is now in sync")) {
        console.log(`SUCCESS cluster=${cluster} region=${region}`);
        console.log(`DIRECT_URL=${direct}`);
        console.log(`DATABASE_URL=${pooled}`);
        process.exit(0);
      }
    } catch (error) {
      const msg = error.stdout?.toString() || error.stderr?.toString() || "";
      if (!msg.includes("tenant/user") && !msg.includes("P1001") && !msg.includes("ENOTFOUND")) {
        console.log(`UNEXPECTED ${cluster} ${region}:`, msg.slice(0, 200));
      }
    }
  }
}

console.error("No working pooler host found. Copy the exact host from Supabase Connect panel.");
