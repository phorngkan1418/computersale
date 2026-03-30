import React from "react";
import { Laptop} from "lucide-react";
import { Link } from "react-router-dom";
function Nav() {
  return (
      // sticky
    <nav className="bg-white/80 backdrop-blur-lg  top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2"><div className="bg-blue-600 p-1.5 rounded-lg text-white"></div><span className="text-xl font-black tracking-tighter text-gray-900"> NEXT<span className="text-blue-600">GEN</span></span></Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Store</Link>
            <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Our Story</Link>
            <Link to="/contact" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Contact</Link>
            <Link to="/login" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition-colors">Login</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;