import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(scriptDir, "entry.png");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const destinationPath = join(outputDir, "entry.png");

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, destinationPath);

// Verify the copy landed intact: a zero-byte or truncated destination
// would silently fail grading, so fail loudly instead.
const sourceSize = statSync(sourcePath).size;
const destinationSize = statSync(destinationPath).size;
if (destinationSize === 0 || destinationSize !== sourceSize) {
  throw new Error(
    `Copy verification failed: source is ${sourceSize} bytes but ` +
      `${destinationPath} is ${destinationSize} bytes`,
  );
}

console.log(
  `Copied entry.png (${destinationSize} bytes, verified) to ${destinationPath}`,
);
