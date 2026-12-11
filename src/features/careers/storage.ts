import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ResumeStorage, StoredResume } from "./intake-types";

const SUBMISSION_ID = /^[A-Za-z0-9-]{8,64}$/;

/**
 * Private résumé storage on a server volume that is not web-served.
 *
 * Layout: <root>/<submissionId>/resume.<pdf|docx> and meta.json. The
 * directory is created with mode 0700 and files with 0600, so only the
 * server's user can read them. Files are written to a temporary name and
 * renamed, so a retry or a crash never leaves a half-written résumé. Writing
 * the same submission again replaces it, which makes retries safe.
 *
 * Deletion under the retention policy: scripts/purge-applications.mjs.
 */
export function filesystemStorage(root: string): ResumeStorage {
  const folder = (submissionId: string) => {
    if (!SUBMISSION_ID.test(submissionId)) throw new Error("Invalid submission id.");
    return path.join(root, submissionId);
  };

  const readMeta = async (submissionId: string): Promise<StoredResume | null> => {
    try {
      return JSON.parse(await readFile(path.join(folder(submissionId), "meta.json"), "utf8")) as StoredResume;
    } catch {
      return null;
    }
  };

  const writePrivate = async (file: string, data: Uint8Array | string) => {
    const temporary = `${file}.${process.pid}.tmp`;
    await writeFile(temporary, data, { mode: 0o600 });
    await rename(temporary, file);
  };

  return {
    name: "filesystem",
    find: readMeta,
    async put(resume, bytes) {
      const dir = folder(resume.submissionId);
      await mkdir(dir, { recursive: true, mode: 0o700 });
      await writePrivate(path.join(dir, `resume.${resume.extension}`), bytes);
      const stored: StoredResume = { ...resume, storedAt: new Date().toISOString() };
      await writePrivate(path.join(dir, "meta.json"), JSON.stringify(stored));
      return stored;
    },
    async read(submissionId) {
      const meta = await readMeta(submissionId);
      if (!meta) return null;
      try {
        return new Uint8Array(await readFile(path.join(folder(submissionId), `resume.${meta.extension}`)));
      } catch {
        return null;
      }
    },
    async markDelivered(submissionId, reference) {
      const meta = await readMeta(submissionId);
      if (!meta) return;
      const updated: StoredResume = { ...meta, deliveredAt: new Date().toISOString(), reference };
      await writePrivate(path.join(folder(submissionId), "meta.json"), JSON.stringify(updated));
    },
  };
}
