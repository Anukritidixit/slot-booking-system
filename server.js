const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Connect SQLite
const db = new sqlite3.Database("./slots.db", (err) => {
  if (err) {
    console.error("DB error:", err.message);
  } else {
    console.log("SQLite database connected");
  }
});

// Create table (VERY IMPORTANT)
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS slots (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      time TEXT NOT NULL,
      isBooked INTEGER DEFAULT 0
    )
  `);
});

// Make db available to routes
app.locals.db = db;

// Routes
const slotRoutes = require("./routes/slotRoutes");
app.use("/api", slotRoutes);

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
