import React from "react";
import { Award, Users, ShieldCheck, Globe, History } from "lucide-react";

function About() {
  const stats = [
    { label: "Years in Industry", value: "10+", icon: <History className="text-blue-500" /> },
    { label: "Happy Customers", value: "50k+", icon: <Users className="text-emerald-500" /> },
    { label: "Certified Engineers", value: "120+", icon: <Award className="text-purple-500" /> },
    { label: "Secure Deliveries", value: "100%", icon: <ShieldCheck className="text-rose-500" /> },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-slate-900 py-24 px-6 text-center text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200')] bg-cover bg-center"></div>
        <div className="relative max-w-3xl mx-auto">
          <h1 className="text-5xl font-extrabold mb-6">A Decade of <span className="text-blue-400">Innovation</span></h1>
          <p className="text-xl text-gray-300 leading-relaxed">
            Since 2016, NextGen Computers has been at the forefront of the digital revolution, 
            bridging the gap between cutting-edge technology and the people who use it to change the world.
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-7xl mx-auto px-4 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center transform hover:-translate-y-1 transition-transform">
              <div className="flex justify-center mb-4">{stat.icon}</div>
              <div className="text-3xl font-black text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* The 10-Year Journey */}
      <div className="max-w-5xl mx-auto py-24 px-6">
        <h2 className="text-3xl font-bold text-center mb-16 text-gray-900">Our Journey</h2>
        
        <div className="space-y-12">
          {/* Milestone 1 */}
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2">
              <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600" alt="2016" className="rounded-2xl shadow-lg" />
            </div>
            <div className="md:w-1/2">
              <span className="text-blue-600 font-bold text-xl">2016: The Beginning</span>
              <h3 className="text-2xl font-bold mt-2 mb-4 text-gray-800">Started in a Small Garage</h3>
              <p className="text-gray-600 leading-relaxed">
                Founded by three engineers with a single mission: to provide high-performance custom PCs 
                without the "big brand" markup. We started by building systems for local creative studios.
              </p>
            </div>
          </div>

          {/* Milestone 2 */}
          <div className="flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="md:w-1/2">
              <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600" alt="2020" className="rounded-2xl shadow-lg" />
            </div>
            <div className="md:w-1/2 text-right md:text-left">
              <span className="text-emerald-600 font-bold text-xl">2021: Going Global</span>
              <h3 className="text-2xl font-bold mt-2 mb-4 text-gray-800">Serving 50+ Countries</h3>
              <p className="text-gray-600 leading-relaxed">
                After five years of steady growth, we expanded our shipping logistics to serve tech 
                enthusiasts worldwide, becoming a recognized name in the e-sports and professional workstation markets.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-gray-50 py-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why People Trust Us</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">Quality First</h4>
              <p className="text-gray-600">Every component is stress-tested for 48 hours before shipping. If it isn't perfect, it doesn't ship.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">Expert Support</h4>
              <p className="text-gray-600">Our support team isn't a call center; they are certified hardware geeks ready to help you 24/7.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-3 text-gray-800">Lifetime Passion</h4>
              <p className="text-gray-600">We don't just sell computers; we build the tools that empower your next big idea.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;