const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const { mapCSVWithAI } = require("../services/geminiService");

const router = express.Router();

const upload = multer({
  dest: "uploads/",
});

router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a CSV file.",
      });
    }

    const results = [];

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", async () => {

        fs.unlinkSync(req.file.path);

        // Call Gemini AI
        const mappedData = await mapCSVWithAI(results);

        res.json({
          success: true,
          preview: results,
          mappedData: mappedData,
        });

      });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
});

module.exports = router;