#!/usr/bin/env node
/**
 * Deletes stored job applications older than the retention period.
 *
 *   RECRUITMENT_STORAGE_DIR=/srv/tgs/applications \
 *   RECRUITMENT_RETENTION_DAYS=180 \
 *   npm run applications:purge
 *
 * Run it daily (cron or a scheduled job). It removes each submission folder
 * (résumé and meta.json) whose storedAt is older than the retention period,
 * and any folder without readable metadata that is older than one day
 * (an interrupted upload). It prints counts only, never names or files.
 * Add --dry-run to list what would be removed without deleting.
 */
import { readdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";

const root = process.env.RECRUITMENT_STORAGE_DIR;
const days = Number(process.env.RECRUITMENT_RETENTION_DAYS);
const dryRun = process.argv.includes("--dry-run");

if (!root || !path.isAbsolute(root) || !Number.isFinite(days) || days <= 0) {
  console.error("Set RECRUITMENT_STORAGE_DIR (absolute) and RECRUITMENT_RETENTION_DAYS (> 0).");
  process.exit(1);
}

const cutoff = Date.now() - days * 86_400_000;
const strayCutoff = Date.now() - 86_400_000;
let kept = 0;
let removed = 0;

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/^[A-Za-z0-9-]{8,64}$/.test(entry.name)) continue;
  const dir = path.join(root, entry.name);
  let storedAt;
  try {
    storedAt = Date.parse(JSON.parse(await readFile(path.join(dir, "meta.json"), "utf8")).storedAt);
  } catch {
    storedAt = Number.NaN;
  }
  const expired = Number.isNaN(storedAt) ? (await stat(dir)).mtimeMs < strayCutoff : storedAt < cutoff;
  if (!expired) {
    kept += 1;
    continue;
  }
  if (!dryRun) await rm(dir, { recursive: true, force: true });
  removed += 1;
}

console.info(`[applications] ${dryRun ? "would remove" : "removed"} ${removed}, kept ${kept} (retention ${days} days).`);
