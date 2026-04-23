const express = require("express");

const { protect } = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");
const { register, login, getMe } = require("../controllers/authControllers");

const router = express.Router();

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Get user
router.get("/me", protect, getMe);

// 🔥 FINAL UPLOAD ROUTE (ONLY HERE .single)
router.post("/upload-image", (req, res) => {
  upload.single("avatar")(req, res, function (err) {
    if (err) {
      console.log("UPLOAD ERROR:", err);
      return res.status(500).json({
        message: "Upload failed",
        error: err.message,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(200).json({
      message: "Upload successful",
      imageUrl,
    });
  });
});

// Test
router.get("/", (req, res) => {
  res.send("Auth API working");
});

module.exports = router;