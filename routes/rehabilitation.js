const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all rehabilitation records
router.get("/", (req, res) => {
  db.query("SELECT * FROM rehabilitation", (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch data" });
    }
    res.json(results);
  });
});

// POST new rehabilitation record
router.post("/", (req, res) => {
  const { childId, status, startDate, notes } = req.body;

  const sql = `
    INSERT INTO rehabilitation (childId, status, startDate, notes)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [childId, status, startDate, notes], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Insert failed" });
    }
    res.json({ message: "Rehabilitation added successfully" });
  });
});

module.exports = router;