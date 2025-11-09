import React, { useState } from "react";
import axios from "axios";
import { FileUp, Loader2, FileText, CheckCircle2 } from "lucide-react";

const MergePDF = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    setFiles((prev) => [...prev, ...newFiles]);
    e.target.value = ""; // allow re-upload
  };

  const handleMerge = async () => {
    if (files.length < 2) return alert("Upload at least 2 PDFs");

    const formData = new FormData();
    files.forEach((f) => formData.append("pdfs", f));

    try {
      setLoading(true);
      setSuccess(false);

      const response = await axios.post(
        "http://localhost:5000/api/merge",
        formData,
        { responseType: "blob" } // important!
      );

      const blob = new Blob([response.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "merged.pdf";
      a.click();
      window.URL.revokeObjectURL(url);

      setSuccess(true);
      setFiles([]);
    } catch (err) {
      console.error(err);
      alert("Error merging PDFs");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6">
      <div className="max-w-lg w-full bg-white shadow-xl rounded-2xl p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-center mb-6">Merge PDFs</h1>

        <div className="border-2 border-dashed border-blue-400 p-6 text-center rounded-xl bg-blue-50 hover:bg-blue-100">
          <FileUp className="mx-auto text-blue-500 mb-3" size={40} />
          <p>{files.length > 0 ? `${files.length} file(s) selected` : "Upload PDFs"}</p>
          <input
            type="file"
            multiple
            accept="application/pdf"
            onChange={handleFileChange}
            className="mt-4 block w-full text-sm text-gray-500 file:py-2 file:px-4 file:bg-blue-600 file:text-white file:rounded-lg hover:file:bg-blue-700"
          />
        </div>

        {files.length > 0 && (
          <div className="mt-4 space-y-2 max-h-40 overflow-y-auto text-left">
            {files.map((f, i) => (
              <div key={i} className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
                <FileText size={18} /> {f.name}
              </div>
            ))}
          </div>
        )}

        <button
          onClick={handleMerge}
          disabled={loading}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex justify-center items-center"
        >
          {loading ? <Loader2 className="animate-spin mr-2" /> : "Merge Now"}
        </button>

        {success && <div className="mt-4 text-green-600 flex items-center justify-center"><CheckCircle2 className="mr-2" />Merged successfully!</div>}
      </div>
    </div>
  );
};

export default MergePDF;
