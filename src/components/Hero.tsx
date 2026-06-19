import React from 'react';

export default function Hero() {
  return (
    <section className="px-12 py-20 text-white flex items-center justify-between">
      <div className="max-w-xl">
        <span className="text-sm tracking-widest uppercase">Welcome</span>
        <h1 className="text-6xl font-bold mt-4 leading-tight">We serve the richest coffee in the city!</h1>
        <p className="mt-6 text-gray-400">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
        <button className="mt-8 px-6 py-3 bg-white text-gray-900 rounded-full font-medium">Order Now</button>
      </div>
      <div className="w-96 h-96 bg-gray-700 rounded-full flex items-center justify-center">
        {/* Placeholder for hero image */}
        <div className="w-80 h-80 bg-gray-500 rounded-full"></div>
      </div>
    </section>
  );
}
