// components/ToolCard.js
import React from "react";
import { useNavigate } from "react-router-dom";

const ToolCard = ({ name, title, desc, icon = "🛠️" }) => {
  const navigate = useNavigate();
  
  return (
    <div
      onClick={() => navigate(`/tool/${name}`)}
      className="p-6 bg-white border rounded-xl shadow-sm hover:shadow-lg cursor-pointer transition-all duration-300 hover:border-blue-300 group"
    >
      <div className="flex items-start space-x-4">
        <span className="text-2xl">{icon}</span>
        <div className="flex-1">
          <h3 className="text-lg font-semibold mb-2 text-gray-800 group-hover:text-blue-600">
            {title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
          <div className="mt-4 text-blue-600 text-sm font-medium flex items-center">
            Use tool
            <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ToolCard;