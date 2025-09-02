const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();
const port = 3000;

// Storage para sa uploaded files
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static files (para ma-access ang index.html)
app.use(express.static("."));

// Route para sa form
app.post("/scan", upload.single("image"), (req, res) => {
  const { phcorner_id, device_id } = req.body;
  const imageFile = req.file;

  if (!imageFile) {
    return res.send("No file uploaded.");
  }

  // Sample response – dito mo ilalagay ang logic
  res.send(`
    <h2>Device Linked Successfully!</h2>
    <p><b>PHCorner ID:</b> ${phcorner_id}</p>
    <p><b>Device ID:</b> ${device_id}</p>
    <p><b>QR File:</b> ${imageFile.filename}</p>
  `);
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
