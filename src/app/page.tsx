'use client';

import React from 'react';
import HeroSlider from '@/components/HeroSlider';
import ProductCard from '@/components/ProductCard';
import { useProducts } from '@/context/ProductContext';

export default function HomePage() {
  const { products } = useProducts();
  const newArrivals = products.filter((p) => p.badge === 'new');
  const bestSellers = products.filter((p) => p.badge === 'bestseller');

  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* New Arrivals */}
      <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              New <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Arrivals</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">The latest electronics just landed</p>
          </div>
          <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6" />
          <span className="flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-400">
            ✨ Just In
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((product, i) => (
            <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Best <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Sellers</span>
            </h2>
            <p className="mt-1 text-sm text-gray-500">Top picks loved by our customers</p>
          </div>
          <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6" />
          <span className="flex items-center gap-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400">
            🔥 Trending
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {bestSellers.map((product, i) => (
            <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* All Products */}
      <section className="border-t border-white/5 bg-gradient-to-b from-white/[0.01] to-transparent">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                All <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Products</span>
              </h2>
              <p className="mt-1 text-sm text-gray-500">Browse our complete catalog</p>
            </div>
            <div className="hidden sm:block h-px flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent mx-6" />
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {products.map((product, i) => (
              <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
