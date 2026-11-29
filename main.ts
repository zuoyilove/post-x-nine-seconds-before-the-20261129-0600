// Entry program for the make.fun bounty "Nine seconds before the deadline"
// (post-x-nine-seconds-before-the-20261129-0600). Node 22, standard library only.
//
// The entry itself is a video post on X: a 15-second countdown of the final
// seconds before a contest closes, ending on make.fun's referral end card.
// This program only hands the house the post's address: it copies POST.json
// from the repository root into /output, where the gate reads it. Nothing this
// program writes about the post is scored; the house reads the post's views
// and interactions from X itself.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Read POST.json first and refuse a malformed one loudly, instead of
// silently copying a file the gate would reject: it must be a JSON object
// with a string url naming the X post.
const postPath = join(botDir, "POST.json");
const post = JSON.parse(readFileSync(postPath, "utf8")) as unknown;
if (typeof post !== "object" || post === null || typeof (post as { url?: unknown }).url !== "string") {
  console.error("POST.json must be a JSON object with a string url");
  process.exit(1);
}
console.log(`handing in post ${(post as { url: string }).url}`);

mkdirSync(outputDir, { recursive: true });
copyFileSync(postPath, join(outputDir, "POST.json"));
console.log(`copied POST.json -> ${join(outputDir, "POST.json")}`);
