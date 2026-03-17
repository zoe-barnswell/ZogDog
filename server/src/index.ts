import express from "express";
import { initializeDatabase } from "./db/seed.js";
import { createDogsRouter } from "./routes/dogs.js";

const app = express();
const port = Number(process.env.PORT) || 3001;

const database = initializeDatabase();

app.use(express.json());
app.use("/api", createDogsRouter());

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    dogsSeeded: database.count,
    databaseSeededOnStartup: database.seeded
  });
});

app.listen(port, () => {
  console.log(`FindADog API listening on http://localhost:${port} with ${database.count} dogs.`);
});
