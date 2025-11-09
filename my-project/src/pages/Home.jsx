import React from "react";
import ToolCard from "../components/ToolCard";

const tools = [
  {
    name: "pdf-to-word",
    title: "PDF to Word",
    desc: "Convert PDF to editable Word files effortlessly.",
    icon: "📄",
  },
  {
    name: "word-to-pdf",
    title: "Word to PDF",
    desc: "Convert Word documents to professional PDF files.",
    icon: "📝",
  },
  {
    name: "compress-pdf",
    title: "Compress PDF",
    desc: "Reduce PDF file size without losing quality.",
    icon: "📦",
  },
  {
    name: "merge-pdf",
    title: "Merge PDF",
    desc: "Combine multiple PDF files into a single document.",
    icon: "🔗",
  },
  {
    name: "split-pdf",
    title: "Split PDF",
    desc: "Split large PDFs into smaller files with ease.",
    icon: "✂️",
  },
 
  {
    name: "image-to-pdf",
    title: "Image to PDF",
    desc: "Transform JPG, PNG, BMP, GIF, or TIFF images into a single PDF.",
    icon: "🖼️",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">All-in-One PDF Toolkit</h1>
          <p className="text-xl opacity-90 mb-8">
            Convert, compress, edit, and manage PDFs, images, and documents — all in one place.
          </p>
          <a
            href="#tools"
            className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition"
          >
            Explore Tools
          </a>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="px-4 py-16 max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-center text-gray-800">
          All Tools
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Choose from a variety of online tools to convert, merge, split, and manage your files with ease.
        </p>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <ToolCard key={tool.name} {...tool} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
