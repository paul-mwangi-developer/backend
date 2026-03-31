const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ GET all children from database
router.get("/", (req, res) => {
  const sql = "SELECT * FROM children";

  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Error fetching children");
    }

    res.json(results);
  });
});

// ✅ POST new child to database
router.post("/", (req, res) => {
  const { FirstName, LastName, DateOfBirth, Gender, DateRescued, Status } = req.body;

  const sql = `
    INSERT INTO children 
    (FirstName, LastName, DateOfBirth, Gender, DateRescued, Status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [FirstName, LastName, DateOfBirth, Gender, DateRescued, Status],
    (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).send("Error saving child");
      }

      res.json({ message: "Child saved to database" });
    }
  );
});

module.exports = router;