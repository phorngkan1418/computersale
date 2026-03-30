import React from "react";
import { Facebook, Twitter, Instagram, Youtube, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Section */}
        <div className="space-y-4">
          <h3 className="text-white text-xl font-bold">NEXTGEN</h3>
          <p className="text-sm leading-relaxed">
            Leading the industry for over 10 years. We provide the highest quality 
            hardware for gamers and professionals worldwide.
          </p>
          <div className="flex gap-4">
            <Facebook size={20} className="hover:text-blue-500 cursor-pointer transition-colors" />
            <Twitter size={20} className="hover:text-blue-400 cursor-pointer transition-colors" />
            <Instagram size={20} className="hover:text-pink-500 cursor-pointer transition-colors" />
            <Youtube size={20} className="hover:text-red-500 cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="/" className="hover:text-white transition-colors">Shop All Products</a></li>
            <li><a href="/about" className="hover:text-white transition-colors">Our 10-Year Journey</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Custom Build Service</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Refurbished Deals</a></li>
          </ul>
        </div>

        {/* Help & Support */}
        <div>
          <h4 className="text-white font-bold mb-6">Support</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="/contact" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Warranty Claims</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-white font-bold mb-6">Stay Updated</h4>
          <p className="text-sm mb-4">Get the latest deals and tech news.</p>
          <div className="flex bg-gray-800 rounded-lg overflow-hidden p-1 border border-gray-700">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-transparent px-3 py-2 text-sm outline-none w-full"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-all">
              Join
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        <p>© 2026 NextGen Computer Systems. All hardware stress-tested for 48 hours.</p>
      </div>
    </footer>
  );
}

export default Footer;