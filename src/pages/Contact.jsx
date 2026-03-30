import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! Our team will contact you within 24 hours.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Get in <span className="text-blue-600">Touch</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Have a question about a build or need technical support? We're here
            to help you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Contact Information Side */}
          <div className="bg-blue-600 p-10 lg:p-16 text-white">
            <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
            <p className="text-blue-100 mb-10 text-lg">
              Fill out the form and our team will get back to you within 24
              hours.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="bg-blue-500/50 p-3 rounded-lg">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-xl">Call Us</p>
                  <p className="text-blue-100"> (855) 0975467051</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-500/50 p-3 rounded-lg">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold text-xl">Email Support</p>
                  <p className="text-blue-100">@nextgen-store.com</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-500/50 p-3 rounded-lg">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold text-xl">Headquarters</p>
                  <p className="text-blue-100">
                    o. 100, St. 1900, Sangkat Phnom Penh Thmey, Khan Sensok, Phnom Penh.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="bg-blue-500/50 p-3 rounded-lg">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="font-bold text-xl">Working Hours</p>
                  <p className="text-blue-100">Mon - Fri: 9AM - 8PM </p>
                </div>
              </div>
            </div>

            {/* Social Proof/Badge */}
            <div className="mt-16 pt-8 border-t border-blue-400 flex items-center gap-3">
              <MessageSquare className="text-blue-200" />
              <p className="italic text-blue-100 text-sm italic">
                "Average response time: One Day"
              </p>
            </div>
          </div>

          {/* Contact Form Side */}
          <div className="p-10 lg:p-16">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Tell us about your requirements..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-blue-700 transform active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send 
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
