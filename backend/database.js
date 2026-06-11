const fs = require("fs");
const path = require("path");
const initSqlJs = require("sql.js");

const DB_PATH = path.join(__dirname, "snippets.db");

let db;

async function getDb() {
  if (db) return db;

  const SQL = await initSqlJs();
  db = fs.existsSync(DB_PATH)
    ? new SQL.Database(fs.readFileSync(DB_PATH))
    : new SQL.Database();

  db.run(`
    CREATE TABLE IF NOT EXISTS snippets (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      title      TEXT    NOT NULL,
      content    TEXT    NOT NULL,
      tags       TEXT    DEFAULT '',
      created_at TEXT    DEFAULT (datetime('now'))
    )
  `);

  save();
  return db;
}

function save() {
  fs.writeFileSync(DB_PATH, Buffer.from(db.export()));
}

function getAllSnippets() {
  try {
    const stmt = db.prepare("SELECT * FROM snippets ORDER BY created_at DESC");
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  } catch (err) {
    console.error("getAllSnippets failed:", err.message);
    return [];
  }
}

function addSnippet(title, content, tags = "") {
  try {
    db.run("INSERT INTO snippets (title, content, tags) VALUES (?,?,?)", [
      title,
      content,
      tags,
    ]);
    save();
  } catch (err) {
    console.error("addSnippet failed:", err.message);
  }
}

function deleteSnippet(id) {
  try {
    db.run("DELETE FROM snippets WHERE id = ?", [id]);
    save();
  } catch (err) {
    console.error("deleteSnippet failed:", err.message);
  }
}

module.exports = { getDb, getAllSnippets, addSnippet, deleteSnippet };
