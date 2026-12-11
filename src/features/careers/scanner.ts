import "server-only";
import net from "node:net";
import type { ResumeScanner, ScanResult } from "./intake-types";

const TIMEOUT_MS = 20_000;
const CHUNK = 64 * 1024;

/**
 * Malware scan with ClamAV's daemon (clamd) over TCP, using its INSTREAM
 * command: the file is streamed in length-prefixed chunks and clamd answers
 * "stream: OK" or "stream: <signature> FOUND". Nothing is written to disk
 * before the scan passes. Any other answer, a timeout or a refused
 * connection counts as an error, and the application is not accepted.
 */
export function clamdScanner(host: string, port: number): ResumeScanner {
  return {
    name: "clamd",
    scan(bytes) {
      return new Promise<ScanResult>((resolve) => {
        let answer = "";
        let settled = false;
        const finish = (result: ScanResult) => {
          if (settled) return;
          settled = true;
          socket.destroy();
          resolve(result);
        };
        const socket = net.connect({ host, port }, () => {
          socket.write("zINSTREAM\0");
          for (let offset = 0; offset < bytes.length; offset += CHUNK) {
            const chunk = bytes.subarray(offset, offset + CHUNK);
            const size = Buffer.alloc(4);
            size.writeUInt32BE(chunk.length);
            socket.write(size);
            socket.write(chunk);
          }
          socket.write(Buffer.alloc(4));
        });
        socket.setTimeout(TIMEOUT_MS, () => finish("error"));
        socket.on("error", () => finish("error"));
        socket.on("data", (data) => {
          answer += data.toString("utf8");
          if (!answer.includes("\0")) return;
          const text = answer.replace(/\0/g, "").trim();
          if (text.endsWith("OK")) finish("clean");
          else if (text.endsWith("FOUND")) finish("infected");
          else finish("error");
        });
        socket.on("end", () => finish("error"));
      });
    },
  };
}

/**
 * Content check before scanning: the bytes must match the declared type.
 * PDF files start with "%PDF-". Word .docx files are ZIP packages that
 * contain word/document.xml.
 */
export function contentMatches(bytes: Uint8Array, extension: "pdf" | "docx"): boolean {
  const head = Buffer.from(bytes.subarray(0, 8)).toString("latin1");
  if (extension === "pdf") return head.startsWith("%PDF-");
  if (!head.startsWith("PK\u0003\u0004")) return false;
  return Buffer.from(bytes).includes("word/document.xml");
}
