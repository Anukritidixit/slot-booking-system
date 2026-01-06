const express = require("express");
const router = express.Router();

// ADD SLOT
router.post("/slots", (req, res) => {
  const { date, time } = req.body;
  const db = req.app.locals.db;

  if (!date || !time) {
    return res.status(400).json({ message: "date and time required" });
  }

  db.run(
    "INSERT INTO slots (date, time, isBooked) VALUES (?, ?, 0)",
    [date, time],
    function (err) {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "DB insert error" });
      }
      res.json({
        id: this.lastID,
        date,
        time,
        isBooked: 0
      });
    }
  );
});

// GET AVAILABLE SLOTS
router.get("/slots", (req, res) => {
  const db = req.app.locals.db;

  db.all(
    "SELECT * FROM slots WHERE isBooked = 0",
    [],
    (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Error fetching slots" });
      }
      res.json(rows);
    }
  );
});

// BOOK SLOT
router.post("/book/:id", (req, res) => {
  const db = req.app.locals.db;
  const id = req.params.id;

  db.get(
    "SELECT * FROM slots WHERE id = ?",
    [id],
    (err, slot) => {
      if (err || !slot) {
        return res.status(404).json({ message: "Slot not found" });
      }

      if (slot.isBooked) {
        return res.status(400).json({ message: "Slot already booked" });
      }

      db.run(
        "UPDATE slots SET isBooked = 1 WHERE id = ?",
        [id],
        (err) => {
          if (err) {
            return res.status(500).json({ message: "Booking failed" });
          }
          res.json({ message: "Slot booked successfully" });
        }
      );
    }
  );
});

module.exports = router;
