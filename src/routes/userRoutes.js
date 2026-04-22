const express = require("express");
const router = express.Router();

// Example dummy users (if not already present)
const users = [
  { id: 1, name: "Danish" },
  { id: 2, name: "John" },
];

// GET user by ID
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const user = users.find(u => u.id === id);

  if (!user) {
    return res.status(404).json({
      status: "error",
      message: "User not found"
    });
  }

  res.json({
    status: "success",
    data: user
  });
});

module.exports = router;