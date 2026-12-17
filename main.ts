import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In my defense, '* * * * *' looked like a five-star rating, so I ran your monthly job 43,200 times: five-star service, zero-star scheduling.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
