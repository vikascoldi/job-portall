const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads folder exists
const uploadPath = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname); // ✅ get extension

    const baseName = path
      .basename(file.originalname, ext)
      .replace(/\s+/g, "-")        // spaces → dash
      .replace(/[^a-zA-Z0-9\-]/g, ""); // remove weird chars

    cb(null, Date.now() + "-" + baseName + ext);
  },
});

const upload = multer({ storage });

module.exports = upload;