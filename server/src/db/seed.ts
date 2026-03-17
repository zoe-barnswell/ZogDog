import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureSchema, getDatabaseFilePath, getDogCount, readDogs, replaceDogs } from "./connection.js";
import { buildSeedDogs, placedogImageCount } from "./seedData.js";

const placedogUrlPattern = /^https:\/\/placedog\.net\/960\/720\?id=(\d+)$/;

function hasUnavailablePlacedogUrls(): boolean {
  return readDogs().some((dog) => {
    if (!dog.photoUrl) {
      return true;
    }

    const match = dog.photoUrl.match(placedogUrlPattern);
    if (!match) {
      return false;
    }

    const imageId = Number.parseInt(match[1], 10);
    return imageId < 1 || imageId > placedogImageCount;
  });
}

export function initializeDatabase(): { count: number; dbFilePath: string; seeded: boolean } {
  ensureSchema();

  const existingCount = getDogCount();

  if (existingCount > 0) {
    if (hasUnavailablePlacedogUrls()) {
      const count = replaceDogs(buildSeedDogs());
      return {
        count,
        dbFilePath: getDatabaseFilePath(),
        seeded: true
      };
    }

    return {
      count: existingCount,
      dbFilePath: getDatabaseFilePath(),
      seeded: false
    };
  }

  const count = replaceDogs(buildSeedDogs());

  return {
    count,
    dbFilePath: getDatabaseFilePath(),
    seeded: true
  };
}

export function resetDatabase(): { count: number; dbFilePath: string } {
  ensureSchema();
  const count = replaceDogs(buildSeedDogs());

  return {
    count,
    dbFilePath: getDatabaseFilePath()
  };
}

function isDirectExecution(): boolean {
  const currentFile = fileURLToPath(import.meta.url);
  const invokedFile = process.argv[1] ? path.resolve(process.argv[1]) : "";
  return currentFile === invokedFile;
}

if (isDirectExecution()) {
  const shouldReset = process.argv.includes("--reset");
  if (shouldReset) {
    const result = resetDatabase();
    console.log(`Reset dog database with ${result.count} dogs at ${result.dbFilePath}`);
  } else {
    const result = initializeDatabase();
    const action = result.seeded ? "Seeded" : "Verified";
    console.log(`${action} dog database with ${result.count} dogs at ${result.dbFilePath}`);
  }
}
