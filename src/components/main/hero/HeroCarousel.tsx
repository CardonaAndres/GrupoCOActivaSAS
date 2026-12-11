'use client';

import Link from 'next/link';
import Image from 'next/image';
import { HeroContactForm } from './HeroContactForm';
import { HeroSlide } from '@/interfaces/hero.interfaces';
import { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, CalendarCheck, Building2 } from 'lucide-react';


interface HeroCarouselProps {
  slides: HeroSlide[];
  interval?: number;
}

export const HeroCarousel = ({ slides, interval = 6000 }: HeroCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback(
    (index: number, dir: 'next' | 'prev') => {
      if (isAnimating) return;
      setDirection(dir);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent(index);
        setIsAnimating(false);
      }, 500);
    },
    [isAnimating],
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length, 'next');
  }, [current, goTo, slides.length]);

  const prev = useCallback(() => {
    goTo((current - 1 + slides.length) % slides.length, 'prev');
  }, [current, goTo, slides.length]);

  useEffect(() => {
    timerRef.current = setTimeout(next, interval);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [current, next, interval]);

  const slide = slides[current];

  return (
    <div className="relative w-full min-h-[calc(100svh-6.5rem)] lg:h-[calc(100svh-6.5rem)] lg:min-h-[540px] lg:max-h-[650px] overflow-hidden bg-cyan-950">

      {/* ── Background image ── */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          isAnimating ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Desktop */}
        <Image
          src={slide.imageSrc}
          alt={slide.imageAlt}
          fill
          priority={slide.id === 1}
          className="object-cover object-center hidden sm:block"
          sizes="100vw"
        />
        {/* Mobile */}
        <Image
          src={slide.imageMobileSrc}
          alt={slide.imageAlt}
          fill
          priority={slide.id === 1}
          className="object-cover object-top sm:hidden"
          sizes="100vw"
        />
      </div>

      {/* ── Gradient overlay ── */}
      {/* Cubre más hacia la derecha para oscurecer el fondo del formulario */}
      <div className="absolute inset-0 bg-linear-to-r from-cyan-950/95 via-cyan-950/75 to-cyan-950/85" />
      <div className="absolute inset-0 bg-cyan-950/60 sm:hidden" />

      {/* ── Main layout: contenido + formulario ── */}
      <div className="relative z-10 h-full container mx-auto px-6 sm:px-8 lg:px-12 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-14 py-8 lg:py-0">

          {/* ── Columna izquierda: copy del slide ── */}
          <div
            className={`flex flex-col justify-center transition-all duration-500 ${
              isAnimating
                ? direction === 'next'
                  ? '-translate-x-8 opacity-0'
                  : 'translate-x-8 opacity-0'
                : 'translate-x-0 opacity-100'
            }`}
          >
            {/* Badge destacado: SOLO EMPRESAS */}
            <div className="inline-flex items-center gap-2 self-start bg-amber-400 text-[#0C3956] px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-lg shadow-amber-400/20 mb-3.5">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>Solo Empresas · Cobranza Exclusiva B2B</span>
            </div>

            {/* Eyebrow */}
            <p className="text-white/60 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] mb-2.5">
              {slide.eyebrow}
            </p>

            {/*
              Headline. Punto I1 del diagnóstico: el tratamiento visual del
              salto de línea partía la frase en dos <h1>. Ahora es un único
              encabezado con dos líneas, sin cambio visual.
            */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-4">
              <span className="block mb-1">{slide.title}</span>
              {slide.titleHighlight && (
                <span className="block">{slide.titleHighlight}</span>
              )}
            </h1>

            {/* Accent bar */}
            <div className="w-16 h-1 bg-cyan-800 rounded mb-4" />

            {/* Description */}
            <p className="text-white/75 text-sm sm:text-base leading-relaxed mb-6 max-w-md">
              {slide.description}
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-3 bg-cyan-800 hover:bg-cyan-700 text-white font-bold px-7 py-3.5 rounded-full transition-all duration-200 shadow-xl hover:shadow-cyan-800/40 hover:-translate-y-0.5 text-sm uppercase tracking-widest"
              >
                <CalendarCheck className="w-5 h-5" />
                {slide.ctaLabel}
              </Link>
            </div>
          </div>

          {/* ── Columna derecha: formulario ── */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-2xl shadow-black/30">
              <HeroContactForm />
            </div>
          </div>

        </div>
      </div>

      {/* ── Navigation arrows ── */}
      <div className="hidden md:absolute bottom-4 left-6 sm:left-10 z-20 md:flex items-center gap-3">
        <span className="text-white/40 text-xs font-mono tabular-nums mr-2 hidden sm:inline">
          {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </span>

        <button
          onClick={prev}
          aria-label="Slide anterior"
          className="w-11 h-11 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-cyan-800/60 hover:border-cyan-800 transition-all duration-200 flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={next}
          aria-label="Slide siguiente"
          className="w-11 h-11 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white hover:bg-cyan-800/60 hover:border-cyan-800 transition-all duration-200 flex items-center justify-center"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* ── Progress bar ── */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-20">
        <div
          key={current}
          className="h-full bg-cyan-800 origin-left"
          style={{ animation: `hero-progress ${interval}ms linear forwards` }}
        />
      </div>

    </div>
  );
};