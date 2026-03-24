'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { products as defaultProducts, categories as defaultCategories, Product } from '@/data/products';

export interface Category {
  slug: string;
  name: string;
  nameAr: string;
}

interface ProductContextType {
  products: Product[];
  categories: Category[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Partial<Product>) => void;
  deleteProduct: (id: number) => void;
  addCategory: (category: Category) => void;
  updateCategory: (slug: string, category: Category) => void;
  deleteCategory: (slug: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [categories, setCategories] = useState<Category[]>(defaultCategories);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedProducts = localStorage.getItem('electroex_products');
    const storedCategories = localStorage.getItem('electroex_categories');
    if (storedProducts) {
      try { setProducts(JSON.parse(storedProducts)); } catch { /* use defaults */ }
    }
    if (storedCategories) {
      try { setCategories(JSON.parse(storedCategories)); } catch { /* use defaults */ }
    }
  }, []);

  const persistProducts = useCallback((p: Product[]) => {
    setProducts(p);
    localStorage.setItem('electroex_products', JSON.stringify(p));
  }, []);

  const persistCategories = useCallback((c: Category[]) => {
    setCategories(c);
    localStorage.setItem('electroex_categories', JSON.stringify(c));
  }, []);

  const addProduct = useCallback((product: Omit<Product, 'id'>) => {
    setProducts((prev) => {
      const maxId = prev.reduce((max, p) => Math.max(max, p.id), 0);
      const updated = [...prev, { ...product, id: maxId + 1 } as Product];
      localStorage.setItem('electroex_products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateProduct = useCallback((id: number, partial: Partial<Product>) => {
    setProducts((prev) => {
      const updated = prev.map((p) => (p.id === id ? { ...p, ...partial } : p));
      localStorage.setItem('electroex_products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem('electroex_products', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addCategory = useCallback((category: Category) => {
    setCategories((prev) => {
      const updated = [...prev, category];
      localStorage.setItem('electroex_categories', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const updateCategory = useCallback((slug: string, category: Category) => {
    setCategories((prev) => {
      const updated = prev.map((c) => (c.slug === slug ? category : c));
      localStorage.setItem('electroex_categories', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteCategory = useCallback((slug: string) => {
    setCategories((prev) => {
      const updated = prev.filter((c) => c.slug !== slug);
      localStorage.setItem('electroex_categories', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
