import { getSQL } from "@/lib/db";

export async function GET() {
  const checks: { db: "ok" | "error" } = { db: "ok" };
  let status = "ok";

  try {
    await getSQL()`SELECT 1`;
  } catch {
    checks.db = "error";
    status = "error";
  }

  return Response.json(
    { status, uptime: process.uptime(), checks },
    { status: status === "ok" ? 200 : 503 }
  );
}
