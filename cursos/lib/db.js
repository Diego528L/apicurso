//Arquivo = ./lib/db.js
import sqlite from "sqlite3";
import { open } from "sqlite";

export async function openDB() {
return open({
filename:"./database.db",
driver: sqlite.Database,
  });
}

