import React from 'react';
import { Search } from 'lucide-react';

export default function Header() {
  return (
    <nav className="flex items-center justify-between py-6 px-12 bg-transparent text-white">
      <div className="text-2xl font-bold">coffea</div>
      <div className="flex gap-8 text-sm">
        <a href="#" className="hover:text-gray-300">HOME</a>
        <a href="#" className="hover:text-gray-300">COFFEE</a>
        <a href="#" className="hover:text-gray-300">BAKERY</a>
        <a href="#" className="hover:text-gray-300">SHOP</a>
        <a href="#" className="hover:text-gray-300">ABOUT</a>
        <a href="#" className="hover:text-gray-300">LOGIN</a>
        <Search size={20} className="cursor-pointer" />
      </div>
    </nav>
  );
}
