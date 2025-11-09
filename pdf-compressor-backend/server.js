import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

// Import routes
import compressRoute from "./routes/compress.js";
import mergeRoute from "./routes/merge.js";
import splitRoute from "./routes/split.js";
import pdfToWordRoute from "./routes/pdfToWord.js";
import wordToPdfRoute from "./routes/wordToPdf.js";
import imageToPdfRoute from "./routes/imageToPdf.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// ✅ Directory setup
const __dirname = path.resolve();
const uploadsDir = path.join(__dirname, "uploads");
const outputDir = path.join(__dirname, "output");

// Ensure folders exist
[uploadsDir, outputDir].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Serve static files
app.use("/uploads", express.static(uploadsDir));
app.use("/output", express.static(outputDir));

// ✅ Mount routes
app.use("/api/compress", compressRoute);
app.use("/api/merge", mergeRoute);
app.use("/api/split", splitRoute);
app.use("/api/pdf-to-word", pdfToWordRoute);
app.use("/api/word-to-pdf", wordToPdfRoute);
app.use("/api/image-to-pdf", imageToPdfRoute);

// ✅ Root endpoint
app.get("/", (req, res) => {
  res.send("✅ PDF Tools API is running successfully!");
});

// ✅ Global error handler
app.use((err, req, res, next) => {
  console.error("❌ Server Error:", err);
  res.status(500).json({ error: "Internal Server Error" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server listening on port ${PORT}`);
});
