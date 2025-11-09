import express from "express";
import multer from "multer";
import fs from "fs-extra";
import path from "path";
import { exec } from "child_process";

const router = express.Router();
const upload = multer({ dest: "uploads/" });
const outputDir = path.join(process.cwd(), "output");

router.post("/", upload.single("pdf"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No PDF uploaded" });

  const inputPath = req.file.path;
  const outputName = `converted_${Date.now()}.docx`;
  const outputPath = path.join(outputDir, outputName);

  const cmd = `python convert.py "${inputPath}" "${outputPath}"`;

  exec(cmd, async (err, stdout, stderr) => {
    try { await fs.unlink(inputPath); } catch {}
    if (err) return res.status(500).json({ error: "Conversion failed" });

    const fileUrl = `${req.protocol}://${req.get("host")}/output/${outputName}`;
    res.json({ message: "PDF converted successfully", url: fileUrl });
  });
});

export default router;
