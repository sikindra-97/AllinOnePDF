import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Home as HomeIcon } from "lucide-react";

const tools = [
  {
    name: "PDF to Word",
    desc: "Convert PDF to editable Word files",
    color: "bg-blue-600",
    icon: "📄",
    path: "/tool/pdf-to-word",
  },
  {
    name: "Word to PDF",
    desc: "Convert Word docs to PDF",
    color: "bg-blue-500",
    icon: "📝",
    path: "/tool/word-to-pdf",
  },
  {
    name: "Compress PDF",
    desc: "Reduce PDF size easily",
    color: "bg-red-500",
    icon: "📦",
    path: "/tool/compress-pdf",
  },
  {
    name: "Merge PDF",
    desc: "Combine multiple PDFs into one",
    color: "bg-green-500",
    icon: "🔗",
    path: "/tool/merge-pdf",
  },
  {
    name: "Split PDF",
    desc: "Split PDF into multiple files",
    color: "bg-yellow-500",
    icon: "✂️",
    path: "/tool/split-pdf",
  },
  {
    name: "Edit PDF",
    desc: "Modify PDF content easily",
    color: "bg-cyan-500",
    icon: "✏️",
    path: "/tool/edit-pdf",
  },
  {
    name: "PPT to PDF",
    desc: "Convert PowerPoint presentations to PDF documents",
    color: "bg-orange-500",
    icon: "🅿️",
    path: "/tool/ppt-to-pdf",
  },
  {
    name: "PDF to PPT",
    desc: "Convert PDFs to editable PowerPoint presentations",
    color: "bg-orange-400",
    icon: "📊",
    path: "/tool/pdf-to-ppt",
  },
  {
    name: "Image to PDF",
    desc: "Transform JPG, PNG, BMP, GIF, and TIFF images to PDF",
    color: "bg-yellow-400",
    icon: "🖼️",
    path: "/tool/image-to-pdf",
  },
];

const Tools = () => {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center text-gray-600 text-sm mb-6">
        <Link to="/" className="flex items-center hover:text-blue-600">
          <HomeIcon size={16} className="mr-1" /> Home
        </Link>
        <span className="mx-2">›</span>
        <span>Tools</span>
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-900 text-center mb-3">
        All PDF Tools
      </h1>
      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
        Easily convert, compress, merge, split, edit, and manage your PDFs with our simple tools.
      </p>

      {/* Tools Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool) => (
          <Link
            to={tool.path}
            key={tool.name}
            className="flex items-center justify-between border rounded-lg shadow-sm hover:shadow-md transition-all bg-white p-5"
          >
            <div className="flex items-start space-x-4">
              <div
                className={`${tool.color} text-white text-xl w-10 h-10 flex items-center justify-center rounded-md`}
              >
                {tool.icon}
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {tool.name}
                </h2>
                <p className="text-sm text-gray-600">{tool.desc}</p>
              </div>
            </div>
            <ChevronRight className="text-gray-400" size={20} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Tools;
