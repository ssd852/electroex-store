'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { useProducts } from '@/context/ProductContext';
import { Product } from '@/data/products';

const emptyForm = {
  name: '',
  description: '',
  price: 0,
  image: '',
  category: 'smartphones' as Product['category'],
  badge: '' as '' | 'new' | 'bestseller',
};

/** Resize + compress an image file to WebP via Canvas API. Max 800px wide. */
async function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.onload = () => {
        const MAX_W = 800;
        let w = img.width;
        let h = img.height;
        if (w > MAX_W) {
          h = Math.round((h * MAX_W) / w);
          w = MAX_W;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) { reject('Canvas not supported'); return; }
        ctx.drawImage(img, 0, 0, w, h);
        // Compress to WebP at 0.82 quality (~80KB for 800px product photos)
        const dataUrl = canvas.toDataURL('image/webp', 0.82);
        resolve(dataUrl);
      };
      img.onerror = () => reject('Failed to load image');
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject('Failed to read file');
    reader.readAsDataURL(file);
  });
}

export default function ProductManager() {
  const { products, categories, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setPreviewUrl('');
    setIsModalOpen(true);
  };

  const openEdit = (p: Product) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      image: p.image,
      category: p.category,
      badge: p.badge || '',
    });
    setPreviewUrl(p.image);
    setIsModalOpen(true);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const compressed = await compressImage(file);
      setForm((prev) => ({ ...prev, image: compressed }));
      setPreviewUrl(compressed);
    } catch (err) {
      console.error('Image compression failed:', err);
    }
    setUploading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      image: form.image || '/images/iphone15.png',
      category: form.category,
      badge: form.badge || undefined,
    };
    if (editingId !== null) {
      updateProduct(editingId, data);
    } else {
      addProduct(data as Omit<Product, 'id'>);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Products ({products.length})</h2>
        <button
          onClick={openAdd}
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:scale-105 transition-transform"
        >
          + Add Product
        </button>
      </div>

      {/* Product table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase tracking-wider">
              <th className="py-3 pr-4">Image</th>
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Category</th>
              <th className="py-3 pr-4">Price (ILS)</th>
              <th className="py-3 pr-4">Badge</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="py-3 pr-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-lg bg-gray-900/50">
                    <Image src={p.image} alt={p.name} fill className="object-contain p-1" sizes="48px" />
                  </div>
                </td>
                <td className="py-3 pr-4">
                  <span className="text-white font-medium">{p.name}</span>
                  <p className="text-xs text-gray-600 truncate max-w-[200px]">{p.description}</p>
                </td>
                <td className="py-3 pr-4">
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                    {p.category}
                  </span>
                </td>
                <td className="py-3 pr-4 text-cyan-400 font-semibold" suppressHydrationWarning>₪{p.price.toLocaleString('en-US')}</td>
                <td className="py-3 pr-4">
                  {p.badge && (
                    <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      p.badge === 'new' ? 'bg-purple-500/20 text-purple-300' : 'bg-cyan-500/20 text-cyan-300'
                    }`}>
                      {p.badge}
                    </span>
                  )}
                </td>
                <td className="py-3 text-right">
                  <button
                    onClick={() => openEdit(p)}
                    className="mr-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => { if (confirm(`Delete "${p.name}"?`)) deleteProduct(p.id); }}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 hover:border-red-500/30 hover:text-red-400 transition-colors"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0d0d14] p-6 shadow-2xl animate-fade-up">
            <h3 className="mb-4 text-lg font-bold text-white">
              {editingId !== null ? 'Edit Product' : 'Add Product'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Product Name</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                  placeholder="e.g. iPhone 16 Pro"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Description (Arabic)</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  required
                  dir="rtl"
                  rows={3}
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50 resize-none"
                  placeholder="وصف المنتج..."
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-400">Price (ILS)</label>
                  <input
                    type="number"
                    value={form.price || ''}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    required
                    min={0}
                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-gray-400">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as Product['category'] })}
                    className="w-full rounded-xl border border-white/10 bg-gray-800 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                  >
                    {categories.map((c) => (
                      <option key={c.slug} value={c.slug} className="bg-gray-800 text-white">
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Product Image</label>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={uploading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/10 bg-white/[0.02] py-4 text-sm text-gray-400 transition-all hover:border-cyan-500/30 hover:text-cyan-400 disabled:opacity-50"
                >
                  {uploading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
                      Compressing...
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {previewUrl ? 'Change Image' : 'Upload Image'}
                    </>
                  )}
                </button>
                <p className="mt-1 text-[10px] text-gray-600">
                  Auto-resized to 800px & compressed to WebP
                </p>
                {/* Preview */}
                {previewUrl && (
                  <div className="mt-2 relative h-24 w-24 overflow-hidden rounded-lg border border-white/10 bg-gray-900/50">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={previewUrl} alt="Preview" className="h-full w-full object-contain p-1" />
                  </div>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Badge (Optional)</label>
                <select
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value as '' | 'new' | 'bestseller' })}
                  className="w-full rounded-xl border border-white/10 bg-gray-800 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                >
                  <option value="" className="bg-gray-800 text-white">None</option>
                  <option value="new" className="bg-gray-800 text-white">New</option>
                  <option value="bestseller" className="bg-gray-800 text-white">Best Seller</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 py-2.5 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
                >
                  {editingId !== null ? 'Save Changes' : 'Add Product'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-gray-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
