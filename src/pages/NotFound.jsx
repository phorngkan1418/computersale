import React from "react";
import { Home, ArrowLeft, Search, HelpCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-slate-900">
      <div className="max-w-2xl w-full text-center">
        {/* Large Decorative "404" */}
        <div className="relative mb-8">
          <h1 className="text-[12rem] font-black text-slate-100 leading-none select-none">
            404
          </h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-indigo-600 p-4 rounded-2xl shadow-xl shadow-indigo-200 rotate-3">
              <Search className="h-12 w-12 text-white" />
            </div>
          </div>
        </div>

        {/* Messaging */}
        <h2 className="text-4xl font-bold mb-4 tracking-tight">
          Oops! Page not found.
        </h2>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-xl border-2 border-slate-200 font-semibold text-slate-600 hover:bg-slate-50 transition-all active:scale-95"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
          
          <a 
            href="/" 
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 font-semibold text-white hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-95"
          >
            <Home size={18} />
            Back to Home
          </a>
        </div>

        {/* Helpful Links Section */}
        <div className="mt-16 pt-8 border-t border-slate-100">
          <p className="text-sm text-slate-400 mb-6 uppercase tracking-widest font-bold">
            Need help?
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <Link to={"/contact"} className="flex items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition">
              <HelpCircle size={16} />
              Support Center
            </Link>
            <a href="/docs" className="flex items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition">
              <Search size={16} />
              Read Docs
            </a>
            <a href="/status" className="flex items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 font-medium transition">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
              System Status
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}