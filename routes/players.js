const express = require("express");
const router = express.Router();
const User = require("../models/User");

// GET /api/players - get all players for player management table
router.get("/players", async (req, res) => {
  try {
    // Select fields needed for display, add more if necessary
    const users = await User.find({}, "username email country score matches");
    res.json(users);
  } catch (err) {
    console.error("Error fetching players:", err);
    res.status(500).json({ msg: "Server error fetching players" });
  }
});

module.exports = router;
