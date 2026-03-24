'use client';

import React from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const [isAdding, setIsAdding] = React.useState(false);

  const handleAdd = () => {
    addToCart(product);
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      setIsCartOpen(true);
    }, 600);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent transition-all duration-300 hover:border-cyan-500/20 hover:shadow-2xl hover:shadow-cyan-500/5">
      {/* Badge */}
      {product.badge && (
        <div className="absolute left-3 top-3 z-10">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
              product.badge === 'new'
                ? 'bg-purple-500/20 text-purple-300 ring-1 ring-purple-500/30'
                : 'bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-500/30'
            }`}
          >
            {product.badge === 'new' ? '✨ New' : '🔥 Best Seller'}
          </span>
        </div>
      )}

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-gray-900/50 to-gray-800/30 p-6">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-contain p-4 transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Hover glow */}
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-sm font-semibold text-white line-clamp-1 group-hover:text-cyan-400 transition-colors">
          {product.name}
        </h3>
        <p className="mt-1.5 text-xs text-gray-500 line-clamp-2 leading-relaxed" dir="rtl">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <div>
            <span className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" suppressHydrationWarning>
              ₪{product.price.toLocaleString('en-US')}
            </span>
            <span className="ml-1 text-[10px] text-gray-600">ILS</span>
          </div>
          <button
            onClick={handleAdd}
            disabled={isAdding}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-300 ${
              isAdding
                ? 'bg-green-500/20 text-green-400 ring-1 ring-green-500/30'
                : 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:scale-105 active:scale-95'
            }`}
          >
            {isAdding ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}
