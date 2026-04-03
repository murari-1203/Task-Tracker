const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all tasks
router.get("/", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ADD task
router.post("/", (req, res) => {
  const { title } = req.body;
  db.query(
    "INSERT INTO tasks (title) VALUES (?)",
    [title],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ id: result.insertId, title, status: "pending" });
    }
  );
});

// UPDATE status
router.put("/:id", (req, res) => {
  const { status } = req.body;
  db.query(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Updated" });
    }
  );
});

// DELETE task
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Deleted" });
    }
  );
});

module.exports = router;