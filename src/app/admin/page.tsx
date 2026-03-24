'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import CategoryManager from '@/components/admin/CategoryManager';
import ProductManager from '@/components/admin/ProductManager';

export default function AdminPage() {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();
  const [tab, setTab] = React.useState<'categories' | 'products'>('products');

  React.useEffect(() => {
    if (!isAdmin) {
      router.push('/login');
    }
  }, [isAdmin, router]);

  if (!isAdmin) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Admin <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Dashboard</span>
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Welcome, {user?.name} • Manage your store inventory
          </p>
        </div>
        <button
          onClick={() => { logout(); router.push('/'); }}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-400 transition-all hover:border-red-500/20 hover:text-red-400"
        >
          Logout
        </button>
      </div>

      {/* Tabs */}
      <div className="mb-6 flex gap-2">
        {(['products', 'categories'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${
              tab === t
                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20'
                : 'border border-white/10 bg-white/5 text-gray-400 hover:border-cyan-500/30 hover:text-cyan-400'
            }`}
          >
            {t === 'products' ? '📦 Products' : '📂 Categories'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6">
        {tab === 'categories' ? <CategoryManager /> : <ProductManager />}
      </div>
    </div>
  );
}
