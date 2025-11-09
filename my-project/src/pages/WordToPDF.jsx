import React, { useState } from "react";
import { Home, Upload, FileText, Download, FileType } from "lucide-react";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";

const WordToPDF = () => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState(null);

  // 📂 Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setDownloadUrl(null);
    toast.dismiss(); // clear old notifications
  };

  // ⚙️ Convert Word → PDF
  const handleConvert = async () => {
    if (!file) return toast.error("Please upload a Word file first!");

    const formData = new FormData();
    formData.append("word", file);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/word-to-pdf", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setDownloadUrl(data.url);
        toast.dismiss(); // close any previous toasts
        toast.success("✅ Converted to PDF successfully!", { id: "success-toast" });
      } else {
        toast.error("❌ Conversion failed. " + (data.error || ""));
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("⚠️ Server error. Make sure backend is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* 🔔 Toaster */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* 🧭 Breadcrumb */}
      <div className="flex items-center text-gray-600 text-sm mb-6">
        <Link to="/" className="flex items-center hover:text-blue-600">
          <Home size={16} className="mr-1" /> Home
        </Link>
        <span className="mx-2">›</span>
        <Link to="/tools" className="hover:text-blue-600">
          Tools
        </Link>
        <span className="mx-2">›</span>
        <span>Word to PDF</span>
      </div>

      {/* 🏷 Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Word to PDF</h1>
        <p className="text-gray-600">
          Quickly convert your Word documents into high-quality PDFs
        </p>
      </div>

      {/* ⚡ Conversion Section */}
      <div className="bg-white shadow-md rounded-xl p-8 text-center border border-gray-200">
        <div className="flex justify-center mb-4">
          <FileType className="w-12 h-12 text-blue-600" />
        </div>

        {/* Upload Button */}
        <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center space-x-2">
          <Upload size={20} />
          <span>{file ? "Change File" : "Choose Word File"}</span>
          <input
            type="file"
            accept=".doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>

        {/* File Info */}
        {file && (
          <p className="mt-4 text-gray-700 text-sm">
            📄 {file.name} ({(file.size / (1024 * 1024)).toFixed(2)} MB)
          </p>
        )}

        {/* Convert Button */}
        <button
          onClick={handleConvert}
          disabled={!file || loading}
          className="bg-green-600 text-white px-8 py-3 mt-6 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium flex items-center justify-center mx-auto space-x-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Converting...</span>
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              <span>Convert to PDF</span>
            </>
          )}
        </button>

        {/* Download Button */}
        {downloadUrl && (
          <a
            href={downloadUrl}
            download="converted.pdf"
            className="mt-6 inline-flex items-center text-blue-600 hover:underline space-x-2"
          >
            <Download size={18} />
            <span>Download PDF File</span>
          </a>
        )}
      </div>
    </div>
  );
};

export default WordToPDF;
