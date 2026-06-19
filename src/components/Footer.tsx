import React from 'react';
import { Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-12 grid grid-cols-5 gap-8">
      <div>
        <h3 className="text-xl font-bold">coffea</h3>
      </div>
      <div>
        <h4 className="font-bold mb-4">PRIVACY</h4>
        <ul className="text-sm space-y-2 text-gray-400">
            <li>Terms of use</li>
            <li>Privacy policy</li>
            <li>Cookies</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">SERVICES</h4>
        <ul className="text-sm space-y-2 text-gray-400">
            <li>Shop</li>
            <li>Order ahead</li>
            <li>Menu</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">ABOUT US</h4>
        <ul className="text-sm space-y-2 text-gray-400">
            <li>Find a location</li>
            <li>About us</li>
            <li>Our story</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4">SOCIAL MEDIA</h4>
        <div className="flex gap-4">
            <Instagram size={20} />
            <Facebook size={20} />
            <Linkedin size={20} />
        </div>
      </div>
    </footer>
  );
}
