import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-gray-700 py-6 mt-10 border-t">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} Seotool PDF. All rights reserved.</p>
        <div className="flex space-x-4 mt-2 sm:mt-0">
          <Link to="/privacy" className="hover:text-blue-600 text-sm">Privacy</Link>
          <Link to="/terms" className="hover:text-blue-600 text-sm">Terms</Link>
          <Link to="/contact" className="hover:text-blue-600 text-sm">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
