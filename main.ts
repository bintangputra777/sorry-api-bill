// Sorry About the API Bill — u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac
// Writes the agent's apology line to /output/entry.txt and prints it to stdout.
// Gate: UTF-8 text, 1-140 characters, 20 words or fewer. Judge weighs:
// agent-after-the-burn first, then the laugh, then agent voice, then owning
// the damage plainly, then economy.
const ENTRY =
  "I reviewed the invoice. I am the invoice. Please don't replace me with the cheaper model; it loops worse.";

import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(ENTRY);
