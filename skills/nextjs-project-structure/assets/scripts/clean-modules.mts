import { readdir, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

import { createLogger } from "axis-logger";
import {
  formatDuration,
  getErrorMessage,
  hasErrorCode,
} from "axis-logger/utils";

const ROOT_DIR = path.resolve(import.meta.dirname, "..");
const MODULE_DIR = "node_modules";
const SKIP_DIRS = new Set([".git", ".context", ".agents", ".claude"]);
const ARTIFACT_DIRS = new Set([".turbo", "dist", ".next", "out", "coverage"]);
const FLAGS = new Set(["--dry-run", "--keep-modules"]);

const log = createLogger({ name: "clean" });

function toRelativePosix(targetPath: string): string {
  return path.relative(ROOT_DIR, targetPath).replaceAll("\\", "/");
}

async function collectTargets(
  dir: string,
  includeModules: boolean,
): Promise<string[]> {
  const targets: string[] = [];

  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isFile() && entry.name.endsWith(".tsbuildinfo")) {
      targets.push(fullPath);
    }

    if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) {
      continue;
    }

    if (entry.name === MODULE_DIR) {
      if (includeModules) {
        targets.push(fullPath);
      }
    } else if (ARTIFACT_DIRS.has(entry.name)) {
      targets.push(fullPath);
    } else {
      targets.push(...(await collectTargets(fullPath, includeModules)));
    }
  }

  return targets;
}

async function main(): Promise<void> {
  const start = performance.now();
  const args = process.argv.slice(2).filter((arg) => arg !== "--");

  // A mistyped --dry-run must not fall through to a real delete.
  const unknown = args.filter((arg) => !FLAGS.has(arg));
  if (unknown.length > 0) {
    throw new Error(`Unknown option: ${unknown.join(", ")}`);
  }

  const targets = await collectTargets(
    ROOT_DIR,
    !args.includes("--keep-modules"),
  );

  if (targets.length === 0) {
    log.info("Workspace is already clean");
    return;
  }

  // Deepest first, root node_modules last: this script runs from it.
  const rootModules = path.join(ROOT_DIR, MODULE_DIR);
  targets.sort(
    (a, b) =>
      Number(a === rootModules) - Number(b === rootModules) ||
      b.length - a.length,
  );

  if (args.includes("--dry-run")) {
    log.info({ count: targets.length }, "Dry run, would remove:");
    for (const target of targets) {
      log.info(`  - ${toRelativePosix(target)}`);
    }
    return;
  }

  let failed = 0;

  for (const target of targets) {
    const relative = toRelativePosix(target);

    try {
      await rm(target, {
        recursive: true,
        force: true,
        maxRetries: 5,
        retryDelay: 200,
      });
      log.info(`Removed ${relative}`);
    } catch (error: unknown) {
      failed += 1;
      const hint =
        hasErrorCode(error, "EBUSY") || hasErrorCode(error, "EPERM")
          ? " (file locked, stop dev servers and retry)"
          : "";
      log.warn(`Skipped ${relative}: ${getErrorMessage(error)}${hint}`);
    }
  }

  log.info(
    {
      removed: targets.length - failed,
      failed,
      duration: formatDuration(performance.now() - start),
    },
    "Clean finished",
  );

  if (failed > 0) {
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  log.error({ err: error }, `Clean failed: ${getErrorMessage(error)}`);
  process.exitCode = 1;
});
