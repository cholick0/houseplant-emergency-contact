import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Text-message voice: "Day 7" stamps the neglect, the cactus upstages the
// owner, and the demotion lands the second punch.
const line =
  "Day 7 without water: the cactus offered me a sip, so he's my emergency contact now. You're demoted to landlord.";

const out = process.env.OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
