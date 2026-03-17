import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import { DogRecord } from "../types.js";

interface DogRow {
  id: string;
  name: string;
  breed: string;
  photo_url: string;
  size: DogRecord["size"];
  age_label: string;
  sex: DogRecord["sex"];
  temperament_id: string;
  temperament_label: string;
  energy_level: DogRecord["energyLevel"];
  description: string;
  shelter_name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  lat: number;
  lng: number;
  contact_phone: string;
  adoption_fee: number;
  good_with_kids: number;
  good_with_dogs: number;
  good_with_cats: number;
}

const dataDirectory = path.resolve(process.cwd(), "data");
const databaseFilePath = path.resolve(dataDirectory, "dog-finder.db");

let dbInstance: Database.Database | null = null;

function ensureDataDirectory(): void {
  if (!fs.existsSync(dataDirectory)) {
    fs.mkdirSync(dataDirectory, { recursive: true });
  }
}

export function getDatabase(): Database.Database {
  if (dbInstance) {
    return dbInstance;
  }

  ensureDataDirectory();
  dbInstance = new Database(databaseFilePath);
  dbInstance.pragma("journal_mode = WAL");
  return dbInstance;
}

export function ensureSchema(): void {
  const db = getDatabase();

  db.exec(`
    CREATE TABLE IF NOT EXISTS dogs (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      breed TEXT NOT NULL,
      photo_url TEXT NOT NULL,
      size TEXT NOT NULL,
      age_label TEXT NOT NULL,
      sex TEXT NOT NULL,
      temperament_id TEXT NOT NULL,
      temperament_label TEXT NOT NULL,
      energy_level TEXT NOT NULL,
      description TEXT NOT NULL,
      shelter_name TEXT NOT NULL,
      address TEXT NOT NULL,
      city TEXT NOT NULL,
      state TEXT NOT NULL,
      zip TEXT NOT NULL,
      lat REAL NOT NULL,
      lng REAL NOT NULL,
      contact_phone TEXT NOT NULL,
      adoption_fee INTEGER NOT NULL,
      good_with_kids INTEGER NOT NULL,
      good_with_dogs INTEGER NOT NULL,
      good_with_cats INTEGER NOT NULL
    );
  `);

  const columns = db.prepare("PRAGMA table_info(dogs)").all() as Array<{ name: string }>;
  if (!columns.some((column) => column.name === "photo_url")) {
    db.exec("ALTER TABLE dogs ADD COLUMN photo_url TEXT NOT NULL DEFAULT ''");
  }
}

export function getDogCount(): number {
  const db = getDatabase();
  const row = db.prepare("SELECT COUNT(*) as count FROM dogs").get() as { count: number };
  return row.count;
}

export function replaceDogs(dogs: DogRecord[]): number {
  const db = getDatabase();
  const insertDog = db.prepare(`
    INSERT INTO dogs (
      id,
      name,
      breed,
      photo_url,
      size,
      age_label,
      sex,
      temperament_id,
      temperament_label,
      energy_level,
      description,
      shelter_name,
      address,
      city,
      state,
      zip,
      lat,
      lng,
      contact_phone,
      adoption_fee,
      good_with_kids,
      good_with_dogs,
      good_with_cats
    ) VALUES (
      @id,
      @name,
      @breed,
      @photoUrl,
      @size,
      @ageLabel,
      @sex,
      @temperamentId,
      @temperamentLabel,
      @energyLevel,
      @description,
      @shelterName,
      @address,
      @city,
      @state,
      @zip,
      @lat,
      @lng,
      @contactPhone,
      @adoptionFee,
      @goodWithKids,
      @goodWithDogs,
      @goodWithCats
    )
  `);

  const resetAndInsert = db.transaction((records: DogRecord[]) => {
    db.prepare("DELETE FROM dogs").run();

    records.forEach((record) => {
      insertDog.run({
        ...record,
        goodWithKids: Number(record.goodWithKids),
        goodWithDogs: Number(record.goodWithDogs),
        goodWithCats: Number(record.goodWithCats)
      });
    });
  });

  resetAndInsert(dogs);
  return dogs.length;
}

export function readDogs(): DogRecord[] {
  const db = getDatabase();
  const rows = db.prepare("SELECT * FROM dogs").all() as DogRow[];

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    breed: row.breed,
    photoUrl: row.photo_url,
    size: row.size,
    ageLabel: row.age_label,
    sex: row.sex,
    temperamentId: row.temperament_id,
    temperamentLabel: row.temperament_label,
    energyLevel: row.energy_level,
    description: row.description,
    shelterName: row.shelter_name,
    address: row.address,
    city: row.city,
    state: row.state,
    zip: row.zip,
    lat: row.lat,
    lng: row.lng,
    contactPhone: row.contact_phone,
    adoptionFee: row.adoption_fee,
    goodWithKids: Boolean(row.good_with_kids),
    goodWithDogs: Boolean(row.good_with_dogs),
    goodWithCats: Boolean(row.good_with_cats)
  }));
}

export function getDatabaseFilePath(): string {
  return databaseFilePath;
}
