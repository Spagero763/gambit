import { NextResponse } from "next/server";
import { relayerConfigured, relayerDiagnostics } from "@/lib/server/settle";
import { celo } from "viem/chains";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";

// Warn well before the relayer can't pay gas. A settlement costs ~0.001 CELO,
// so 0.05 CELO is roughly a 50-payout buffer, plenty of lead time to top up.
const MIN_GAS_CELO = 0.05;

/**
 * Public health check: the database answers and the settlement relayer can pay
 * gas. Returns 503 when either fails, so the uptime check (.github/workflows)
 * alerts before players notice. A free Supabase project pauses after a quiet
 * week, and this read every few minutes also keeps it awake. Exposes only
 * on-chain-public data (the relayer address + its balance), never the key.
 */
async function databaseUp() {
  try {
    const { error } = await supabaseAdmin().from("matches").select("id").limit(1);
    return !error;
  } catch {
    return false;
  }
}

export async function GET() {
  try {
    const db = await databaseUp();
    if (!db) return NextResponse.json({ ok: false, error: "database unreachable" }, { status: 503 });
    if (!relayerConfigured()) {
      return NextResponse.json({ ok: false, error: "relayer not configured" }, { status: 503 });
    }
    const d = await relayerDiagnostics();
    const mainnetWei = BigInt(d.balances[String(celo.id)] ?? "0");
    const balanceCELO = Number(mainnetWei) / 1e18;
    const lowGas = balanceCELO < MIN_GAS_CELO;
    const body = {
      ok: !lowGas,
      database: true,
      relayer: d.address,
      balanceCELO: Number(balanceCELO.toFixed(4)),
      thresholdCELO: MIN_GAS_CELO,
      lowGas,
      balances: d.balances,
    };
    return NextResponse.json(body, { status: lowGas ? 503 : 200 });
  } catch (e: any) {
    return NextResponse.json({ ok: false, error: e?.message ?? "health check failed" }, { status: 500 });
  }
}
