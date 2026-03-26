import path from "node:path";
import { fileURLToPath } from "node:url";
import { ensureSchema, getDatabaseFilePath, getDogCount, readDogs, replaceDogs } from "./connection.js";
import { buildSeedDogs, localDogPhotoCount } from "./seedData.js";

const localPhotoPattern = /^\/dogs\/(\d+)\.jpg$/;

function hasStalePhotoUrls(): boolean {
  return readDogs().some((dog) => {
    if (!dog.photoUrl) {
      return true;
    }

    const localMatch = dog.photoUrl.match(localPhotoPattern);
    if (localMatch) {
      const imageId = Number.parseInt(localMatch[1], 10);
      return imageId < 1 || imageId > localDogPhotoCount;
    }

    // Any non-local URL (e.g. old placedog.net references) triggers a re-seed
    return !dog.photoUrl.startsWith("/dogs/");
  });
}

export function initializeDatabase(): { count: number; dbFilePath: string; seeded: boolean } {
  ensureSchema();

  const existingCount = getDogCount();

  if (existingCount > 0) {
    if (hasStalePhotoUrls()) {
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
