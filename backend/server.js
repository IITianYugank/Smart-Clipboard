const express = require("express");
const path = require("path");
const { getDb, getAllSnippets, addSnippet, deleteSnippet } = require("./database");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../frontend")));

// GET /api/snippets — fetch all snippets
app.get("/api/snippets", (req, res) => {
  const snippets = getAllSnippets();
  res.json(snippets);
});

// POST /api/snippets — add a new snippet
app.post("/api/snippets", (req, res) => {
  const { title, content, tags } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "title and content are required" });
  }

  addSnippet(title, content, tags);
  res.status(201).json({ message: "Snippet added successfully" });
});

// DELETE /api/snippets/:id — remove a snippet by ID
app.delete("/api/snippets/:id", (req, res) => {
  const { id } = req.params;
  deleteSnippet(id);
  res.json({ message: `Snippet ${id} deleted successfully` });
});

// Catch-all: serve index.html for any route not matched by the API
app.get("/{*path}", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Init DB first, then start server
getDb().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});
