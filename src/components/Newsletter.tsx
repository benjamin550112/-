import React from 'react';

export default function Newsletter() {
  return (
    <section className="bg-gray-200 py-16 px-12 text-center">
      <h2 className="text-3xl font-bold">Join in and get 15% off!</h2>
      <p className="mt-2 text-gray-600">Subscribe to our newsletter to get 15% off discount code.</p>
      <div className="mt-8 flex justify-center gap-4">
        <input type="email" placeholder="Email address" className="px-6 py-3 rounded-full w-96" />
        <button className="px-6 py-3 bg-gray-900 text-white rounded-full">Subscribe</button>
      </div>
    </section>
  );
}
