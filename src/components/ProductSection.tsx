import React from 'react';

interface Product {
  name: string;
  price: string;
}

interface Props {
  title: string;
  products: Product[];
}

export default function ProductSection({ title, products }: Props) {
  return (
    <section className="py-16 px-12">
      <h2 className="text-3xl font-bold text-center mb-12">{title}</h2>
      <div className="grid grid-cols-4 gap-6">
        {products.map((p, i) => (
          <div key={i} className="border p-4 rounded-xl">
             <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
             <h3 className="font-bold text-lg">{p.name}</h3>
             <p className="text-sm text-gray-500 mt-2">Lorem ipsum dolor sit amet, consectetur</p>
             <div className="flex justify-between items-center mt-4">
                <span className="font-bold text-lg">{p.price}</span>
                <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm">Order Now</button>
             </div>
          </div>
        ))}
      </div>
    </section>
  );
}
