/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import ProductSection from './components/ProductSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

export default function App() {
  const coffee = Array(4).fill({ name: 'Lungo Coffee', price: 'Rs. 200' });
  const desserts = Array(4).fill({ name: 'Lungo Coffee', price: 'Rs. 200' });
  
  return (
    <div className="font-sans">
      <div className="bg-gray-800">
        <Header />
        <Hero />
      </div>
      <Features />
      <ProductSection title="OUR SPECIAL COFFEE" products={coffee} />
      <ProductSection title="OUR SPECIAL DESSERT" products={desserts} />
      <Newsletter />
      <Footer />
    </div>
  );
}
