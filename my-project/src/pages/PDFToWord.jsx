import React, { useState } from "react";
import { Download, FileUp, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const PDFToWord = () => {
  const [file, setFile] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please upload a PDF!");

    const formData = new FormData();
    formData.append("pdf", file);

    setLoading(true);
    setDownloadUrl(null);

    try {
      const res = await fetch("http://localhost:5000/api/pdf-to-word", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (res.ok) setDownloadUrl(data.url);
      else alert(data.error || "Conversion failed!");
    } catch (err) {
      console.error(err);
      alert("Server error: check backend & Python script.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-lg bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
      >
        <h1 className="text-3xl font-bold text-center mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text">
          PDF → Word Converter
        </h1>

        <p className="text-gray-600 text-center mb-8">
          Upload your PDF document below and convert it to an editable Word file
          instantly.
        </p>

        <div className="flex flex-col items-center gap-4">
          <label
            htmlFor="pdf"
            className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-blue-400 rounded-xl cursor-pointer bg-blue-50 hover:bg-blue-100 transition"
          >
            <FileUp className="text-blue-600 mb-2" size={32} />
            <span className="text-gray-700 font-medium">
              {file ? file.name : "Click or drag your PDF here"}
            </span>
            <input
              id="pdf"
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files[0])}
              className="hidden"
            />
          </label>

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className={`w-full py-3 rounded-lg font-semibold text-white shadow-md transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="animate-spin" size={20} />
                Converting...
              </span>
            ) : (
              "Convert to Word"
            )}
          </button>

          {downloadUrl && (
            <motion.a
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              href={downloadUrl}
              download
              className="mt-4 flex items-center justify-center gap-2 bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-lg font-semibold hover:bg-green-100 transition"
            >
              <Download size={20} />
              Download Word File
            </motion.a>
          )}
        </div>

        <p className="text-xs text-gray-400 text-center mt-8">
          Fast • Secure • No data stored on servers
        </p>
      </motion.div>
    </div>
  );
};

export default PDFToWord;
