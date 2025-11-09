import express from "express";
import multer from "multer";
import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Ensure upload folder exists
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");

router.post("/", upload.array("files"), async (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: "No images uploaded" });
  }

  try {
    const doc = new PDFDocument({ autoFirstPage: false });

    // ✅ Stream PDF directly to client
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'attachment; filename="images.pdf"');
    doc.pipe(res);

    // Add each image as a new page
    for (const file of req.files) {
      const img = doc.openImage(file.path);
      doc.addPage({ size: [img.width, img.height] });
      doc.image(file.path, 0, 0);
      fs.unlinkSync(file.path); // Remove uploaded image
    }

    doc.end(); // Finish PDF stream
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error converting images to PDF" });
  }
});

export default router;
