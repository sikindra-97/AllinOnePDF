import React, { useState, useRef } from "react";
import axios from "axios";
import { Upload, Loader2, X } from "lucide-react";

function ImageToPDF() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);

  const handleFiles = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles);
    setFiles((prev) => [...prev, ...newFiles]);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUpload = async () => {
    if (files.length === 0) return alert("Upload at least one image.");

    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));

    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/image-to-pdf",
        formData,
        { responseType: "blob" } // important for PDFs
      );

      const blob = new Blob([res.data], { type: "application/pdf" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "images.pdf";
      link.click();
      URL.revokeObjectURL(link.href);

      setFiles([]); // Clear uploaded images
    } catch (err) {
      console.error(err);
      alert("Conversion failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-4">🖼️ Image to PDF</h1>

        <div
          className="border-2 border-dashed border-blue-300 rounded-xl p-6 text-center cursor-pointer mb-6"
          onClick={() => fileInputRef.current.click()}
        >
          <Upload className="mx-auto text-blue-500 w-10 h-10 mb-2" />
          <p>{files.length > 0 ? `${files.length} image(s) selected` : "Click or drag images here"}</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
            className="hidden"
          />
        </div>

        {files.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-4">
            {files.map((file, i) => (
              <div key={i} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  className="w-full h-28 object-cover rounded"
                />
                <button
                  onClick={() => removeFile(i)}
                  className="absolute top-1 right-1 bg-white rounded-full p-1 text-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={loading || files.length === 0}
          className={`w-full py-3 rounded-lg text-white font-semibold ${
            loading || files.length === 0 ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? <Loader2 className="animate-spin mx-auto" /> : "Convert to PDF"}
        </button>
      </div>
    </div>
  );
}

export default ImageToPDF;
