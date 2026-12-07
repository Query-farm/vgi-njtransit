// Opt-in live API smoke test; never part of make check.
import { join } from "node:path";
import { Arguments, VgiClient } from "@query-farm/vgi";
import { subprocessConnect } from "@query-farm/vgi-rpc";
import { AGENCY } from "../src/feeds.ts";

if (!process.env.NJTRANSIT_RAIL_TOKEN || !process.env.NJTRANSIT_BUS_TOKEN)
  throw new Error("Live checks require NJTRANSIT_RAIL_TOKEN and NJTRANSIT_BUS_TOKEN");
const checks = [
  ["stops", "rail"],
  ["arrivals", "rail_trip_updates"],
  ["vehicles", "rail_vehicles"],
  ["alerts", "rail_alerts"],
  ["stops", "bus"],
  ["arrivals", "bus_trip_updates"],
] as const;
const client = new VgiClient(subprocessConnect([process.execPath, "run", join(import.meta.dir, "../src/worker.ts")]));
try {
  for (const [name, feed] of checks) {
    let count = 0;
    for await (const rows of client.tableFunctionRows({
      functionName: name,
      arguments: new Arguments([feed]),
      int64: "bigint",
    }))
      count += rows.length;
    if (name === "stops" && count === 0) throw new Error(`${AGENCY}.${name}(${feed}) unexpectedly returned no stops`);
    process.stderr.write(`${AGENCY}.${name}(${feed}): ${count} rows\n`);
  }
} finally {
  client.close();
}
