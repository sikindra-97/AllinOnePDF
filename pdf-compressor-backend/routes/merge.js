import express from "express";
import multer from "multer";
import PDFMerger from "pdf-merger-js";
import fs from "fs";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.array("pdfs", 10), async (req, res) => {
  if (!req.files || req.files.length < 2) {
    return res.status(400).json({ error: "Upload at least 2 PDFs" });
  }

  try {
    const merger = new PDFMerger();
    for (const file of req.files) {
      await merger.add(file.path);
    }

    // Generate merged PDF in memory
    const mergedBuffer = await merger.saveAsBuffer();

    // Delete uploaded files
    req.files.forEach(f => fs.unlinkSync(f.path));

    // Send PDF as binary
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="merged.pdf"',
      "Content-Length": mergedBuffer.length
    });

    res.send(mergedBuffer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error merging PDFs" });
  }
});

export default router;
