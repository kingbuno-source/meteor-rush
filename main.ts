// main.ts — Meteor Rush entry program (make.fun program/v1).
//
// The grader runs it as:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// It copies POST.json from the repository to the output directory and prints
// nothing on success. It uses no network, no wall clock and no files outside
// the repository, so two runs write the same bytes.
//
// The post address is validated: it must be a real X post URL of the form
// https://x.com/<handle>/status/<digits> (twitter.com, www. and mobile.
// variants are accepted). A placeholder URL is refused.
//
// The file uses plain JavaScript syntax only (no TypeScript-only constructs),
// so it runs under any Node that loads a .ts file.

import * as fs from "node:fs";
import * as path from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const POST_URL_PATTERN =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/\d+([?#].*)?$/;

function fail(message) {
  throw new Error("main.ts: " + message);
}

function main() {
  const sourcePath = path.join(BOT_DIR, "POST.json");
  let raw;
  try {
    raw = fs.readFileSync(sourcePath);
  } catch {
    fail("cannot read POST.json at " + sourcePath);
  }

  let parsed;
  try {
    parsed = JSON.parse(raw.toString("utf8"));
  } catch {
    fail("POST.json is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POST.json must be a JSON object");
  }
  const url = parsed.url;
  if (typeof url !== "string" || !POST_URL_PATTERN.test(url)) {
    fail(
      "POST.json url must be a real X post address " +
        "(https://x.com/<handle>/status/<digits>)",
    );
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const targetPath = path.join(OUTPUT_DIR, "POST.json");
  // Write to a temp file first, then rename, so a second run can never
  // observe a half-written POST.json.
  const tmpPath = targetPath + ".tmp";
  fs.writeFileSync(tmpPath, raw);
  fs.renameSync(tmpPath, targetPath);
}

main();
