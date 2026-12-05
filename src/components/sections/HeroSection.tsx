"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Plane,
  Trophy,
  Sparkles,
} from "lucide-react";
import { CLUB_CONFIG } from "@/data/club-config";
import { useModals } from "../ModalContext";

export function HeroSection() {
  const { openContactModal } = useModals();
  const shouldReduceMotion = useReducedMotion();
  const gallery = CLUB_CONFIG.gallery;
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (gallery.length <= 1) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % gallery.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [gallery.length]);

  const currentItem = gallery[activeSlide] ?? gallery[0];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % gallery.length);
  };

  return (
    <section className="bg-tech-grid relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      {/* Resplandores sutiles de fondo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-[#004596]/25 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#38bdf8]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna izquierda: Copy + CTAs */}
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#1a2a41]/70 px-3.5 py-1.5 text-xs font-semibold text-[#38bdf8]">
              <Trophy className="h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
              <span>ICPC · {CLUB_CONFIG.identity.name}</span>
              <span className="text-white/30" aria-hidden="true">
                |
              </span>
              <span className="text-[#cbd5e1]">
                Respaldado por {CLUB_CONFIG.identity.sponsorName}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.1]">
              Domina los algoritmos.{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#3772b4] bg-clip-text text-transparent">
                Viaja con todo pagado.
              </span>{" "}
              Obtén hasta{" "}
              <span className="text-[#f59e0b]">100% de beca.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#cbd5e1] sm:text-lg">
              Somos <strong className="font-semibold text-white">{CLUB_CONFIG.identity.name}</strong>,
              el club oficial de programación competitiva (ICPC). Entrena con
              nosotros o por tu cuenta y representa a la universidad.
            </p>

            {/* CTAs principales */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#004596]/40 transition-all hover:brightness-110"
              >
                <span>Postular al Club</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                href="#ruta-estudio"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#3772b4]/55 bg-[#111827]/90 px-6 py-3.5 text-base font-semibold text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/60 hover:bg-[#1a2a41] hover:text-white"
              >
                <BookOpen className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                <span>Explorar Ruta de Estudio</span>
              </Link>
            </div>

            {/* Datos rápidos de impacto */}
            <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 sm:gap-4">
              <div className="rounded-xl border border-white/10 bg-[#111827]/70 p-3">
                <p className="font-mono text-lg font-bold text-[#f59e0b] sm:text-xl">
                  100% / 40%
                </p>
                <p className="mt-0.5 text-xs text-[#cbd5e1]">
                  1 Líder + 9 Becados
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111827]/70 p-3">
                <p className="font-mono text-lg font-bold text-[#38bdf8] sm:text-xl">
                  3× / sem
                </p>
                <p className="mt-0.5 text-xs text-[#cbd5e1]">
                  Lun-Mié-Vie 16:00
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#111827]/70 p-3">
                <p className="font-mono text-lg font-bold text-white sm:text-xl">
                  Todo Pagado
                </p>
                <p className="mt-0.5 text-xs text-[#cbd5e1]">
                  Viajes ICPC Nacional
                </p>
              </div>
            </div>
          </div>

          {/* Columna derecha: Carrusel Showcase de Viajes y Competencias */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#3772b4]/45 bg-[#111827] shadow-2xl shadow-black/60">
              {/* Barra superior estilo terminal/ICPC */}
              <div className="flex items-center justify-between border-b border-white/10 bg-[#1a2a41]/80 px-4 py-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#cbd5e1]">
                  <Plane className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                  <span>Viajes y Competencias Oficiales</span>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#38bdf8]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38bdf8]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>ICPC</span>
                </span>
              </div>

              {/* Slide visual */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#090d16]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentItem?.imageUrl ?? activeSlide}
                    initial={shouldReduceMotion ? false : { opacity: 0.2, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0.2 }}
                    transition={{ duration: 0.35 }}
                    className="h-full w-full"
                  >
                    <img
                      src={currentItem?.imageUrl}
                      alt={currentItem?.caption ?? "Competencia Coders-Team ICPC"}
                      fetchPriority="high"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d16] via-[#090d16]/30 to-transparent"
                />

                {/* Controles prev / next */}
                {gallery.length > 1 && (
                  <div className="absolute top-3 right-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Foto anterior"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#090d16]/75 text-white backdrop-blur-sm transition-colors hover:border-[#38bdf8] hover:bg-[#1a2a41]"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Siguiente foto"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-[#090d16]/75 text-white backdrop-blur-sm transition-colors hover:border-[#38bdf8] hover:bg-[#1a2a41]"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {/* Caption sobre la imagen */}
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/35 bg-[#090d16]/85 px-2.5 py-1 text-xs font-medium text-[#38bdf8] backdrop-blur-sm">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    <span>{currentItem?.location}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-white sm:text-base">
                    {currentItem?.caption}
                  </p>
                </div>
              </div>

              {/* Indicadores */}
              {gallery.length > 1 && (
                <div className="flex items-center justify-between border-t border-white/10 bg-[#111827] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    {gallery.map((item, idx) => (
                      <button
                        key={item.imageUrl + idx}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Ver foto ${idx + 1}: ${item.location}`}
                        aria-current={idx === activeSlide ? "true" : undefined}
                        className={`h-2 rounded-full transition-all ${
                          idx === activeSlide
                            ? "w-7 bg-[#38bdf8]"
                            : "w-2 bg-white/25 hover:bg-white/45"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs text-[#cbd5e1]/80">
                    {activeSlide + 1} / {gallery.length}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
