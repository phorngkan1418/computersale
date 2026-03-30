import React, { useState } from "react";
import { 
  Send, 
  ChevronRight, 
  Keyboard, 
  Gamepad2, 
  Briefcase, 
  Zap,
  CheckCircle2
} from "lucide-react";

const Custom = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "build@NextGen.pro",
    useCase: "gaming",
    budget: "2000",
    details: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
        <div className="bg-green-100 p-6 rounded-full text-green-600 mb-6">
          <CheckCircle2 size={64} />
        </div>
        <h2 className="text-3xl font-black text-slate-900 mb-2">Request Transmitted</h2>
        <p className="text-slate-500 max-w-sm">
          Our master builders are reviewing your specs. Expect a blueprint in your inbox within 24 hours.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-blue-600 font-bold hover:underline"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Sidebar Info */}
        <div className="md:col-span-1">
          <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">
            The Master <span className="text-blue-600">Build</span>
          </h2>
          <p className="text-slate-500 mb-8">
            Tell us your vision. We handle the cable management, thermal testing, and component sourcing.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Zap size={20} /></div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Performance First</h4>
                <p className="text-xs text-slate-500">Zero bloatware. Maximum clock speeds.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded-lg text-blue-600"><Keyboard size={20} /></div>
              <div>
                <h4 className="font-bold text-slate-800 text-sm">Expert Support</h4>
                <p className="text-xs text-slate-500">Direct line to the builder of your rig.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Card */}
        <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl shadow-slate-200 border border-slate-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Use Case Selection */}
            <div className="grid grid-cols-2 gap-4">
              <label className={`cursor-pointer border-2 rounded-2xl p-4 flex flex-col items-center transition-all ${formData.useCase === 'gaming' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-200'}`}>
                <input 
                  type="radio" className="hidden" name="useCase" 
                  onClick={() => setFormData({...formData, useCase: 'gaming'})} 
                />
                <Gamepad2 className={formData.useCase === 'gaming' ? 'text-blue-600' : 'text-slate-400'} />
                <span className={`mt-2 font-bold text-sm ${formData.useCase === 'gaming' ? 'text-blue-700' : 'text-slate-600'}`}>Gaming</span>
              </label>
              
              <label className={`cursor-pointer border-2 rounded-2xl p-4 flex flex-col items-center transition-all ${formData.useCase === 'work' ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-slate-200'}`}>
                <input 
                  type="radio" className="hidden" name="useCase" 
                  onClick={() => setFormData({...formData, useCase: 'work'})} 
                />
                <Briefcase className={formData.useCase === 'work' ? 'text-blue-600' : 'text-slate-400'} />
                <span className={`mt-2 font-bold text-sm ${formData.useCase === 'work' ? 'text-blue-700' : 'text-slate-600'}`}>Workstation</span>
              </label>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Target Budget ($)</label>
                <input 
                  type="range" 
                  min="1000" max="10000" step="500"
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: e.target.value})}
                />
                <div className="text-right font-black text-blue-600">${formData.budget}+</div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-slate-400 tracking-widest ml-1">Special Requirements</label>
                <textarea 
                  rows="4"
                  className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none" 
                  placeholder="Tell us about specific parts, RGB preferences, or software you use..."
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-600 transition-colors shadow-lg shadow-slate-200 group"
            >
              Send Request <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Custom;