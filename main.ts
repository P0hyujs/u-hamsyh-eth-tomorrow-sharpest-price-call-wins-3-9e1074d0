import * as fs from "node:fs";
import * as path from "node:path";

// ETH forecast for Sunday 6 December 2026.
// Call: ETH reclaims $1,400. Thesis: Friday's record $3.76B liquidation
// cascade flushed leveraged longs and drove ETH to a $1,243 intraday low
// (lowest since January 2023), yet it is holding above $1,280 as the
// cascade clears; the leverage that amplified the crash now fuels
// short-covering into a thin weekend book, and BTC's bounce off its
// $42,000 low drags ETH higher. Invalidation: a close below $1,243.
const forecast =
  "ETH reclaims $1,400 on Sunday 6 December, up from ~$1,285. " +
  "Friday's record $3.76B liquidation cascade flushed leveraged longs and drove ETH to a $1,243 intraday low, " +
  "its lowest since January 2023, yet it is holding above $1,280 as the cascade clears. " +
  "With forced selling exhausted, the same leverage that amplified the crash now fuels short-covering into a thin weekend book, " +
  "and BTC's bounce off its $42,000 low drags ETH higher. " +
  "Wrong if ETH closes below $1,243: that breaks the cycle low and opens a slide toward $1,100.";

if (forecast.length < 1 || forecast.length > 600 || forecast.trim().length === 0) {
  throw new Error(`forecast length ${forecast.length} outside gate 1-600`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), forecast, "utf8");
console.log(`entry.txt written: ${forecast.length} chars (gate 1-600)`);
