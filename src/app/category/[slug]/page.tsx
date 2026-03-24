'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import { useProducts } from '@/context/ProductContext';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { products, categories } = useProducts();

  const category = categories.find((c) => c.slug === slug);
  const categoryProducts = products.filter((p) => p.category === slug);

  if (!category) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center lg:px-8">
        <h1 className="text-3xl font-bold text-white">Category not found</h1>
        <Link href="/" className="mt-4 inline-block text-cyan-400 hover:underline">
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 flex items-center gap-2 text-sm">
        <Link href="/" className="text-gray-500 hover:text-cyan-400 transition-colors">
          Home
        </Link>
        <svg className="h-3 w-3 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-cyan-400 font-medium">{category.name}</span>
      </nav>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white sm:text-4xl">
          {category.name}
        </h1>
        <p className="mt-2 text-gray-500">
          {categoryProducts.length} product{categoryProducts.length !== 1 ? 's' : ''} available
        </p>
      </div>

      {/* Category tabs */}
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className={`rounded-xl px-4 py-2 text-sm font-medium transition-all ${
              cat.slug === slug
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'
                : 'border border-white/10 bg-white/5 text-gray-400 hover:border-cyan-500/30 hover:text-cyan-400'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      {/* Products grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {categoryProducts.map((product, i) => (
          <div key={product.id} className="animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {categoryProducts.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-lg text-gray-500">No products in this category yet.</p>
        </div>
      )}
    </div>
  );
}
