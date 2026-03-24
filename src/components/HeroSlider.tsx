'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  cta: string;
  href: string;
  accent: string;
}

const slides: Slide[] = [
  {
    image: '/images/hero-smartphone.png',
    title: 'iPhone 15 Pro Max',
    subtitle: 'أحدث هواتف Apple بتصميم التيتانيوم وكاميرا 48MP فائقة الدقة',
    cta: 'Shop Now',
    href: '/category/smartphones',
    accent: 'from-cyan-400 to-blue-600',
  },
  {
    image: '/images/hero-audio.png',
    title: 'Sony WH-1000XM5',
    subtitle: 'أفضل سماعات إلغاء الضوضاء في العالم مع 30 ساعة تشغيل',
    cta: 'Explore Audio',
    href: '/category/audio',
    accent: 'from-purple-400 to-pink-600',
  },
  {
    image: '/images/hero-laptop.png',
    title: 'Galaxy Book4 Pro',
    subtitle: 'لابتوب بشاشة AMOLED ومعالج Intel Core Ultra للأداء الخارق',
    cta: 'View Laptops',
    href: '/category/laptops',
    accent: 'from-violet-400 to-purple-700',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isPaused]);

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative h-[420px] sm:h-[480px] md:h-[540px] lg:h-[580px]">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              i === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Background image */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={i === 0}
              sizes="100vw"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f]/95 via-[#0a0a0f]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />

            {/* Content */}
            <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 lg:px-8">
              <div
                className={`max-w-lg transition-all duration-700 delay-200 ${
                  i === current ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`}
              >
                <span className={`inline-block rounded-full bg-gradient-to-r ${slide.accent} px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-lg mb-4`}>
                  Featured
                </span>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
                  {slide.title}
                </h2>
                <p className="mt-4 text-base sm:text-lg text-gray-300 leading-relaxed" dir="rtl">
                  {slide.subtitle}
                </p>
                <Link
                  href={slide.href}
                  className={`mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${slide.accent} px-8 py-3.5 text-sm font-semibold text-white shadow-2xl transition-all hover:scale-105 hover:shadow-cyan-500/30 active:scale-95`}
                >
                  {slide.cta}
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Nav arrows */}
      <button
        onClick={() => setCurrent((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/10"
        aria-label="Previous slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/40 p-2.5 text-white backdrop-blur-sm transition-all hover:bg-white/10"
        aria-label="Next slide"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? 'w-8 bg-gradient-to-r from-cyan-400 to-purple-500' : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
