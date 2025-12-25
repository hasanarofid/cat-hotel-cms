import React from 'react';
import { ShoppingCart, ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 py-4 px-6 md:px-12 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-12 h-12 bg-[#fbd691]/20 rounded-full flex items-center justify-center border-2 border-[#fbd691]">
          <span className="text-[#3d342d] text-[10px] font-bold text-center leading-tight">
            CAT LOUNGE<br/>BY RR
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-[#3d342d] font-medium">
        <a href="#" className="hover:text-[#fbd691] transition-colors">Home</a>
        <a href="#" className="hover:text-[#fbd691] transition-colors">About Us</a>
        <a href="#" className="hover:text-[#fbd691] transition-colors">Services</a>
        <div className="flex items-center gap-1 cursor-pointer hover:text-[#fbd691] transition-colors">
          <span>Booking</span>
          <ChevronDown size={16} />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <div className="relative cursor-pointer">
          <ShoppingCart className="text-[#3d342d]" size={24} />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
            2
          </span>
        </div>
        <button className="bg-[#fbd691] hover:bg-[#f8c56e] text-[#3d342d] px-8 py-2.5 rounded-xl font-bold transition-all shadow-sm">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

