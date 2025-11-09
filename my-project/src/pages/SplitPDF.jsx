// src/components/SplitPDF.jsx
import React, { useState } from "react";
import axios from "axios";
import { Scissors, Loader2, FileUp } from "lucide-react";

const SplitPDF = () => {
  const [file, setFile] = useState(null);
  const [totalPages, setTotalPages] = useState(null);
  const [startPage, setStartPage] = useState("");
  const [endPage, setEndPage] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (e) => {
    const uploaded = e.target.files[0];
    setFile(uploaded);
    setMsg("");
    setTotalPages(null);
    if (!uploaded) return;

    const formData = new FormData();
    formData.append("pdf", uploaded);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/split/pagecount",
        formData
      );
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
      setMsg("❌ Could not read PDF pages");
    }
  };

  const handleSplit = async () => {
    if (!file) return alert("Upload a PDF file first!");
    if (!startPage || !endPage) return alert("Enter a valid page range!");

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("startPage", startPage);
    formData.append("endPage", endPage);

    setLoading(true);
    setMsg("");
    try {
      const res = await axios.post(
        "http://localhost:5000/api/split",
        formData,
        {
          responseType: "arraybuffer", // important to get binary PDF
        }
      );
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "split.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);

      setMsg("✅ Split completed and downloaded!");
    } catch (err) {
      console.error(err);
      setMsg("❌ Error splitting PDF");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 transform transition duration-500 hover:scale-[1.02]">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Scissors className="text-blue-600 w-8 h-8" />
          <h1 className="text-2xl font-bold text-gray-800">Split PDF by Page Range</h1>
        </div>

        <div className="border-2 border-dashed border-blue-400 rounded-xl p-8 transition hover:bg-blue-50">
          <label className="cursor-pointer flex flex-col items-center justify-center text-gray-600">
            <FileUp className="w-10 h-10 text-blue-500 mb-2" />
            <span className="text-sm font-medium mb-1">Choose PDF File</span>
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileUpload}
              className="hidden"
            />
            {file && <p className="mt-3 text-gray-700 text-sm">{file.name}</p>}
          </label>
        </div>

        {totalPages && (
          <div className="mt-6 bg-blue-50 rounded-lg p-4">
            <p className="text-gray-700 font-medium">
              Total Pages: <span className="font-bold text-blue-600">{totalPages}</span>
            </p>

            <div className="flex justify-center items-center mt-3 gap-3">
              <input
                type="number"
                placeholder="From"
                value={startPage}
                onChange={(e) => setStartPage(e.target.value)}
                min="1"
                max={totalPages}
                className="border border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-400 rounded-lg px-3 py-2 w-24 text-center outline-none transition"
              />
              <span className="text-gray-700">to</span>
              <input
                type="number"
                placeholder="To"
                value={endPage}
                onChange={(e) => setEndPage(e.target.value)}
                min="1"
                max={totalPages}
                className="border border-blue-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-400 rounded-lg px-3 py-2 w-24 text-center outline-none transition"
              />
            </div>
          </div>
        )}

        <button
          onClick={handleSplit}
          disabled={loading}
          className={`mt-6 w-full flex justify-center items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold shadow-md hover:bg-blue-700 transition ${
            loading && "opacity-70 cursor-not-allowed"
          }`}
        >
          {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <Scissors className="w-5 h-5" />}
          {loading ? "Splitting..." : "Split PDF"}
        </button>

        {msg && (
          <p
            className={`mt-4 text-sm font-medium ${
              msg.startsWith("✅") ? "text-green-600" : "text-red-600"
            }`}
          >
            {msg}
          </p>
        )}
      </div>
    </div>
  );
};

export default SplitPDF;
