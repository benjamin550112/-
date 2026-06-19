import React from 'react';
import { Coffee, CupSoda, Utensils, Cake } from 'lucide-react';

export default function Features() {
  const features = [
    { icon: Coffee, title: 'Hot Coffee' },
    { icon: CupSoda, title: 'Cold Coffee' },
    { icon: Coffee, title: 'Cup Coffee' },
    { icon: Cake, title: 'Dessert' },
  ];

  return (
    <section className="bg-gray-100 py-16 grid grid-cols-4 gap-8 px-24">
      {features.map((f, i) => (
        <div key={i} className="flex flex-col items-center gap-4">
          <f.icon size={40} className="text-gray-600" />
          <span className="font-bold text-gray-800">{f.title}</span>
        </div>
      ))}
    </section>
  );
}
