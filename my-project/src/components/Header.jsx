import React from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Logo + Brand */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 rounded-sm"></div>
          <Link to="/" className="text-lg font-bold text-gray-900">
            Seotool<span className="font-normal text-gray-600">PDF</span>
          </Link>
        </div>

        {/* Middle Nav Links */}
        <nav className="hidden lg:flex items-center space-x-6">
          <button className="flex items-center text-gray-700 hover:text-blue-600">
            <span>Tools</span>
            <ChevronDown size={16} className="ml-1" />
          </button>
          <Link to="/tool/compress-pdf" className="text-gray-700 hover:text-blue-600">
            Compress
          </Link>
         
          <Link to="/tool/merge-pdf" className="text-gray-700 hover:text-blue-600">
            Merge
          </Link>
          <Link to="/tool/edit-pdf" className="text-gray-700 hover:text-blue-600">
            Edit
          </Link>
          <Link to="/tool/sign-pdf" className="text-gray-700 hover:text-blue-600">
            Sign
          </Link>
        
        </nav>

        {/* Right Section */}
        <div className="flex items-center space-x-4 text-gray-700">
          <Link to="/pricing" className="hover:text-blue-600">
            Pricing
          </Link>
          <Link to="/teams" className="hover:text-blue-600">
            Teams
          </Link>

          {/* Divider */}
          <div className="h-5 border-l border-gray-300"></div>

          <Link
            to="/login"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Log In
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
