'use client';

import React, { useState } from 'react';
import { useProducts, Category } from '@/context/ProductContext';

export default function CategoryManager() {
  const { categories, addCategory, updateCategory, deleteCategory } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form, setForm] = useState({ slug: '', name: '', nameAr: '' });

  const openAdd = () => {
    setEditing(null);
    setForm({ slug: '', name: '', nameAr: '' });
    setIsModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    setForm({ slug: cat.slug, name: cat.name, nameAr: cat.nameAr });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) {
      updateCategory(editing.slug, form);
    } else {
      addCategory(form);
    }
    setIsModalOpen(false);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white">Categories ({categories.length})</h2>
        <button
          onClick={openAdd}
          className="rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:scale-105 transition-transform"
        >
          + Add Category
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-left text-xs text-gray-500 uppercase tracking-wider">
              <th className="py-3 pr-4">Slug</th>
              <th className="py-3 pr-4">Name</th>
              <th className="py-3 pr-4">Arabic Name</th>
              <th className="py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat.slug} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                <td className="py-3 pr-4 text-gray-400 font-mono text-xs">{cat.slug}</td>
                <td className="py-3 pr-4 text-white">{cat.name}</td>
                <td className="py-3 pr-4 text-gray-400" dir="rtl">{cat.nameAr}</td>
                <td className="py-3 text-right">
                  <button
                    onClick={() => openEdit(cat)}
                    className="mr-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-400 hover:border-cyan-500/30 hover:text-cyan-400 transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => { if (confirm('Delete this category?')) deleteCategory(cat.slug); }}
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
          <div className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-white/10 bg-[#0d0d14] p-6 shadow-2xl animate-fade-up">
            <h3 className="mb-4 text-lg font-bold text-white">
              {editing ? 'Edit Category' : 'Add Category'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Slug</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  required
                  disabled={!!editing}
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50 disabled:opacity-50"
                  placeholder="e.g. gaming"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Name (English)</label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                  placeholder="e.g. Gaming"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-gray-400">Name (Arabic)</label>
                <input
                  value={form.nameAr}
                  onChange={(e) => setForm({ ...form, nameAr: e.target.value })}
                  required
                  dir="rtl"
                  className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 px-3 text-sm text-white outline-none focus:border-cyan-500/50"
                  placeholder="مثال: ألعاب"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 py-2.5 text-sm font-semibold text-white hover:scale-[1.02] transition-transform"
                >
                  {editing ? 'Save Changes' : 'Add Category'}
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
