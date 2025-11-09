import express from "express";
import multer from "multer";
import fs from "fs";
import { exec } from "child_process";
import path from "path";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Path to Ghostscript executable
const gsPath = `"C:\\Program Files\\gs\\gs10.06.0\\bin\\gswin64c.exe"`;

router.post("/", upload.single("pdf"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const inputPath = req.file.path;
  const outputDir = "output";
  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, `compressed_${req.file.originalname}`);

  const gsCommand = `${gsPath} -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH -sOutputFile="${outputPath}" "${inputPath}"`;

  exec(gsCommand, (error) => {
    fs.unlinkSync(inputPath);
    if (error) return res.status(500).json({ error: "Compression failed" });

    const fileUrl = `${req.protocol}://${req.get("host")}/${outputPath}`;
    res.json({ message: "Compression successful", url: fileUrl });
  });
});

export default router;
