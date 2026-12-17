import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defense, '* * * * *' looked like a five-star review, so your monthly job ran every minute, 43,200 times: five stars, zero scheduling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
