// news-image-20261205 — world news of Saturday 5 December 2026 in one image.
// The entry image ships in this repository as entry.png; this program copies
// it to the harness output path and verifies the copy byte for byte, so both
// grader runs write identical bytes. Node 22, standard library only, no network.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024; // 1 MiB gate limit
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const repoDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoDir, "entry.png");

function outputPath(): string {
  const arg = process.argv[2];
  if (arg) {
    return arg.endsWith(".png") ? resolve(arg) : join(resolve(arg), "entry.png");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(dir, "entry.png");
}

function sha256(bytes: Buffer): string {
  return createHash("sha256").update(bytes).digest("hex");
}

const source = readFileSync(sourcePath);
if (source.length === 0 || source.length > MAX_BYTES) {
  throw new Error(`entry.png is ${source.length} bytes, outside 1..${MAX_BYTES}`);
}
if (!source.subarray(0, PNG_MAGIC.length).equals(PNG_MAGIC)) {
  throw new Error("entry.png does not start with the PNG signature");
}
// IHDR is the first chunk: width and height are big-endian uint32 at 16 and 20.
const width = source.readUInt32BE(16);
const height = source.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 limit`);
}
const sourceHash = sha256(source);

const target = outputPath();
mkdirSync(dirname(target), { recursive: true });
copyFileSync(sourcePath, target);

const written = readFileSync(target);
if (written.length !== source.length || sha256(written) !== sourceHash) {
  throw new Error("written image does not match the repository image");
}
console.log(
  `entry.png: ${width}x${height}, ${statSync(target).size} bytes, ` +
    `sha256 ${sourceHash} -> ${target}`,
);
