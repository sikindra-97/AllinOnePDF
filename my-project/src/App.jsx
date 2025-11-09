import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Tools from "./pages/Tools";
import CompressPDF from "./pages/CompressPDF";
import PDFToWord from "./pages/PDFToWord";
import WordToPDF from "./pages/WordToPDF";
import MergePDF from "./pages/MergePDF";
import SplitPDF from "./pages/SplitPDF";
import ImageToPDF from "./pages/ImageToPDF";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-1 py-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/tool/compress-pdf" element={<CompressPDF />} />
            <Route path="/tool/pdf-to-word" element={<PDFToWord />} />
            <Route path="/tool/word-to-pdf" element={<WordToPDF />} />
            <Route path="/tool/merge-pdf" element={<MergePDF />} />
            <Route path="/tool/split-pdf" element={<SplitPDF />} />
            <Route path="/tool/image-to-pdf" element={<ImageToPDF />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster position="top-right" reverseOrder={false} />
    </Router>
  );
}

export default App;
