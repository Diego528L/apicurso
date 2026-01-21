// Arquivo = ./lib/initDb.js
import { openDB } from "./db";

export async function initDb() {
const db = await openDB();

await db.exec(`
    CREATE TABLE IF NOT EXISTS cursos(
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      curso TEXT,
      aluno TEXT,
      nivel TEXT,
      horas TEXT,
      cidade TEXT,
      estado TEXT
    )
  `);
}

