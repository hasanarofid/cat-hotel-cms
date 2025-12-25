import React from 'react';
import { Mail, Instagram, Twitter, Phone, Footprints } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand & Contact */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-16 h-16 bg-[#fbd691]/20 rounded-full flex items-center justify-center border-2 border-[#fbd691]">
                <span className="text-[#3d342d] text-xs font-bold text-center leading-tight">
                  CAT LOUNGE<br/>BY RR
                </span>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-bold text-[#3d342d]">Cat Hotel by RR</h4>
              <p className="text-gray-500 text-sm leading-relaxed">
                Blok AF No.21, Jl. Nyiur 1, Pondok Kelapa, Durensawit,<br />
                East Jakarta City, Jakarta 13450
              </p>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Mail size={16} />
                <span>adoptcatbyrr@gmail.com</span>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-[#fbd691]/20 flex items-center justify-center text-[#fbd691] cursor-pointer hover:bg-[#fbd691] hover:text-white transition-all">
                <Instagram size={20} />
              </div>
              <div className="w-10 h-10 rounded-full bg-[#fbd691]/20 flex items-center justify-center text-[#fbd691] cursor-pointer hover:bg-[#fbd691] hover:text-white transition-all">
                <Twitter size={20} />
              </div>
              <div className="w-10 h-10 rounded-full bg-[#fbd691]/20 flex items-center justify-center text-[#fbd691] cursor-pointer hover:bg-[#fbd691] hover:text-white transition-all">
                <Phone size={20} />
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-8">
            <div>
              <h4 className="font-bold text-[#3d342d] mb-6">Quick Links</h4>
              <ul className="space-y-4 text-gray-500 text-sm">
                <li><a href="#" className="hover:text-[#fbd691] transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-[#fbd691] transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-[#fbd691] transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-[#fbd691] transition-colors">FAQs</a></li>
              </ul>
            </div>
            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden h-32 bg-gray-100 border border-gray-100 relative">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                [ Map Placeholder ]
              </div>
              <div className="absolute bottom-2 left-2 bg-[#fbd691] text-[#3d342d] text-[10px] px-2 py-0.5 rounded-full font-bold">
                We are here!
              </div>
            </div>
          </div>

          {/* Booking */}
          <div>
            <h4 className="font-bold text-[#3d342d] mb-6">Booking</h4>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-[#fbd691] transition-colors">Cat Hotel</a></li>
              <li><a href="#" className="hover:text-[#fbd691] transition-colors">Grooming</a></li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="bg-[#fef9f1]/50 p-8 rounded-[40px] space-y-6 relative">
            <h4 className="text-2xl font-bold text-[#3d342d]">Get In Touch</h4>
            <form className="space-y-4">
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full bg-transparent border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-[#fbd691] transition-colors"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-transparent border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-[#fbd691] transition-colors"
              />
              <textarea 
                placeholder="Message" 
                rows="3"
                className="w-full bg-transparent border-b border-gray-200 py-2 text-sm focus:outline-none focus:border-[#fbd691] transition-colors resize-none"
              ></textarea>
              <button className="w-full bg-[#fbd691] text-[#3d342d] font-bold py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-[#f8c56e] transition-all group">
                Send
                <div className="bg-[#3d342d] p-1.5 rounded-full text-white">
                  <Footprints size={16} fill="white" className="group-hover:rotate-12 transition-transform" />
                </div>
              </button>
            </form>
            {/* Decorative Icon */}
            <div className="absolute -bottom-6 -right-4 text-6xl rotate-12 opacity-20">
              🐈
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-gray-50 text-gray-400 text-xs gap-4">
          <p>© 2025 Cat Hotel by RR</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#fbd691] transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

