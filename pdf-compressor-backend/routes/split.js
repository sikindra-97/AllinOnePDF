// routes/split.js
import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { PDFDocument } from "pdf-lib";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Get total page count
router.post("/pagecount", upload.single("pdf"), async (req, res) => {
  try {
    const data = fs.readFileSync(req.file.path);
    const pdfDoc = await PDFDocument.load(data);
    const totalPages = pdfDoc.getPageCount();
    // remove the uploaded file
    fs.unlinkSync(req.file.path);
    res.json({ totalPages });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Unable to read PDF" });
  }
});

// Split between page range
router.post("/", upload.single("pdf"), async (req, res) => {
  try {
    const { startPage, endPage } = req.body;
    const data = fs.readFileSync(req.file.path);
    const pdfDoc = await PDFDocument.load(data);
    const totalPages = pdfDoc.getPageCount();

    const start = Math.max(1, parseInt(startPage));
    const end = Math.min(parseInt(endPage), totalPages);
    if (isNaN(start) || isNaN(end) || start > end) {
      fs.unlinkSync(req.file.path);
      return res.status(400).json({ error: "Invalid range" });
    }

    const newDoc = await PDFDocument.create();
    const pages = await newDoc.copyPages(
      pdfDoc,
      Array.from({ length: end - start + 1 }, (_, i) => i + start - 1)
    );
    pages.forEach((p) => newDoc.addPage(p));

    const pdfBytes = await newDoc.save();
    fs.unlinkSync(req.file.path);

    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="split_${Date.now()}.pdf"`,
    });
    res.send(Buffer.from(pdfBytes));
  } catch (error) {
    console.error(error);
    // try to remove upload if exists
    if (req.file && req.file.path) {
      try { fs.unlinkSync(req.file.path); } catch (_) {}
    }
    res.status(500).json({ error: "Error splitting PDF" });
  }
});

export default router;
