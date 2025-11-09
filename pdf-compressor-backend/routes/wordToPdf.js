import express from "express";
import multer from "multer";
import fs from "fs-extra";
import path from "path";
import { exec } from "child_process";

const router = express.Router();
const upload = multer({ dest: "uploads/" });
const outputDir = path.join(process.cwd(), "output");
fs.ensureDirSync(outputDir);

router.post("/", upload.single("word"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No Word file uploaded" });

  const inputPath = req.file.path;
  const soffice = `"C:\\Program Files\\LibreOffice\\program\\soffice.exe"`;
  const cmd = `${soffice} --headless --convert-to pdf "${inputPath}" --outdir "${outputDir}"`;

  exec(cmd, async (err) => {
    try { await fs.unlink(inputPath); } catch {}
    if (err) return res.status(500).json({ error: "Conversion failed" });

    const files = await fs.readdir(outputDir);
    const pdfFile = files
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .map((f) => ({ f, m: fs.statSync(path.join(outputDir, f)).mtimeMs }))
      .sort((a, b) => b.m - a.m)[0];

    if (!pdfFile) return res.status(500).json({ error: "No converted file found" });

    const fileUrl = `${req.protocol}://${req.get("host")}/output/${encodeURIComponent(pdfFile.f)}`;
    res.json({ message: "Word converted successfully", url: fileUrl });
  });
});

export default router;
