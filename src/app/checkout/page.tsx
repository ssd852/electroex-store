'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';

const cities = [
  'الخليل (Hebron)',
  'رام الله',
  'نابلس',
  'بيت لحم',
  'جنين',
  'طولكرم',
  'قلقيلية',
  'أريحا',
  'سلفيت',
  'طوباس',
  'أخرى (Other)',
];

export default function CheckoutPage() {
  const { items, cartTotal, clearCart } = useCart();
  const router = useRouter();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    city: '',
    address: '',
  });
  const [showReceipt, setShowReceipt] = useState(false);
  const [orderNumber] = useState(() => `EX-${Date.now().toString(36).toUpperCase()}`);

  React.useEffect(() => {
    if (items.length === 0 && !showReceipt) {
      router.push('/');
    }
  }, [items, showReceipt, router]);

  if (items.length === 0 && !showReceipt) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowReceipt(true);
  };

  const handleWhatsApp = () => {
    const itemLines = items
      .map(
        (item) =>
          `- ${item.product.name} x ${item.qty} - ${(item.product.price * item.qty).toLocaleString('en-US')} ILS`
      )
      .join('%0A');

    const message =
      `*طلب جديد من متجر ElectroEx* 🛒%0A%0A` +
      `*معلومات الزبون:*%0A` +
      `- الاسم: ${form.fullName}%0A` +
      `- الهاتف: ${form.phone}%0A` +
      `- العنوان: ${form.city} - ${form.address}%0A%0A` +
      `*الطلبية:*%0A${itemLines}%0A%0A` +
      `*المجموع الكلي:* ${cartTotal.toLocaleString('en-US')} شيكل%0A%0A` +
      `يرجى تأكيد الطلب. ✨`;

    const url = `https://wa.me/970594894591?text=${message}`;
    window.open(url, '_blank');
    clearCart();
    router.push('/');
  };

  // Digital Receipt view
  if (showReceipt) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-10 lg:px-8">
        <div className="animate-fade-up rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
          {/* Receipt header */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-purple-600/10 border-b border-white/5 px-6 py-5 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-purple-600 text-lg font-bold text-white">
              EX
            </div>
            <h2 className="text-xl font-bold text-white">Order Confirmation</h2>
            <p className="mt-1 text-xs text-gray-500">ElectroEx Digital Receipt</p>
            <div className="mt-3 inline-block rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-mono font-bold text-cyan-400">
              {orderNumber}
            </div>
          </div>

          {/* Customer info */}
          <div className="border-b border-white/5 px-6 py-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Customer Details</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-500">Name:</span>
                <p className="text-white font-medium">{form.fullName}</p>
              </div>
              <div>
                <span className="text-gray-500">Phone:</span>
                <p className="text-white font-medium">{form.phone}</p>
              </div>
              <div>
                <span className="text-gray-500">City:</span>
                <p className="text-white font-medium">{form.city}</p>
              </div>
              <div>
                <span className="text-gray-500">Address:</span>
                <p className="text-white font-medium">{form.address}</p>
              </div>
            </div>
          </div>

          {/* Items table */}
          <div className="border-b border-white/5 px-6 py-4">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">Order Items</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg bg-gray-900/50">
                    <Image src={item.product.image} alt={item.product.name} fill className="object-contain p-1" sizes="48px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{item.product.name}</p>
                    <p className="text-xs text-gray-500">Qty: {item.qty} × ₪{item.product.price.toLocaleString('en-US')}</p>
                  </div>
                  <span className="text-sm font-semibold text-cyan-400">
                    ₪{(item.product.price * item.qty).toLocaleString('en-US')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="border-b border-white/5 px-6 py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-400">Subtotal</span>
              <span className="text-sm text-gray-300">₪{cartTotal.toLocaleString('en-US')}</span>
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-sm text-gray-400">Shipping</span>
              <span className="text-sm text-green-400">{cartTotal >= 500 ? 'Free 🎉' : '₪30'}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/5 pt-3">
              <span className="text-base font-bold text-white">Grand Total</span>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                ₪{(cartTotal >= 500 ? cartTotal : cartTotal + 30).toLocaleString('en-US')}
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="px-6 py-5 space-y-3">
            <button
              onClick={handleWhatsApp}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-green-500 to-green-600 py-3.5 text-sm font-bold text-white shadow-2xl shadow-green-500/20 transition-all hover:shadow-green-500/40 hover:scale-[1.02] active:scale-[0.98]"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Confirm & Send via WhatsApp
            </button>
            <button
              onClick={() => setShowReceipt(false)}
              className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 text-xs text-gray-500 transition-colors hover:text-white"
            >
              ← Back to Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Checkout Form view
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Check<span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">out</span>
        </h1>
        <p className="mt-1 text-sm text-gray-500">Fill in your delivery details to complete your order</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        {/* Form */}
        <form onSubmit={handleFormSubmit} className="lg:col-span-3 space-y-5">
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 space-y-4">
            <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Delivery Information</h2>
            
            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-400">Full Name</label>
              <input
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder-gray-600 outline-none transition-all focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                placeholder="Your full name"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-400">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder-gray-600 outline-none transition-all focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
                placeholder="05XXXXXXXX"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-400">City</label>
              <select
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                required
                className="w-full rounded-xl border border-white/10 bg-gray-800 py-3 px-4 text-sm text-white outline-none transition-all focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30"
              >
                <option value="" disabled className="bg-gray-800 text-gray-400">Select your city</option>
                {cities.map((city) => (
                  <option key={city} value={city} className="bg-gray-800 text-white">{city}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-gray-400">Detailed Address</label>
              <textarea
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                required
                rows={3}
                className="w-full rounded-xl border border-white/10 bg-white/5 py-3 px-4 text-sm text-white placeholder-gray-600 outline-none transition-all focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 resize-none"
                placeholder="Street, building, floor, apartment..."
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 py-3.5 text-sm font-bold text-white shadow-2xl shadow-cyan-500/20 transition-all hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98]"
          >
            Review Order →
          </button>
        </form>

        {/* Order summary sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-24 rounded-2xl border border-white/5 bg-white/[0.02] p-5">
            <h2 className="mb-4 text-sm font-semibold text-white uppercase tracking-wider">Order Summary</h2>
            <div className="space-y-3 max-h-[300px] overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <div className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-lg bg-gray-900/50">
                    <Image src={item.product.image} alt={item.product.name} fill className="object-contain p-1" sizes="40px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white truncate">{item.product.name}</p>
                    <p className="text-[10px] text-gray-600">x{item.qty}</p>
                  </div>
                  <span className="text-xs font-semibold text-cyan-400">
                    ₪{(item.product.price * item.qty).toLocaleString('en-US')}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-white/5 pt-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-400">Total</span>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  ₪{cartTotal.toLocaleString('en-US')}
                </span>
              </div>
              {cartTotal >= 500 && (
                <p className="mt-1 text-[10px] text-green-400">✨ Free shipping on orders over ₪500!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
