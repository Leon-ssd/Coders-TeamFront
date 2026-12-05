"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, Zap, ArrowRight } from "lucide-react";
import { CLUB_CONFIG } from "@/data/club-config";
import { useModals } from "./ModalContext";
import { ClubLogo } from "./ClubLogo";

const NAV_LINKS = [
  { href: "/#beneficios", label: "Beneficios" },
  { href: "/#como-participar", label: "Cómo Participar" },
  { href: "/#torneos", label: "Torneos" },
  { href: "/#ruta-estudio", label: "Ruta de Estudio" },
];

export function Navbar() {
  const { openContactModal, openToolsModal } = useModals();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090d16]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Izquierda: Logo + Nombre */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 rounded-lg py-1"
        >
          <ClubLogo size={38} />
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white transition-colors group-hover:text-[#38bdf8] sm:text-lg">
              {CLUB_CONFIG.identity.name}
            </span>
            <span className="font-mono text-[10px] font-medium tracking-widest text-[#38bdf8]/90 uppercase">
              ICPC Club
            </span>
          </div>
        </Link>

        {/* Centro: Navegación Desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:bg-[#1a2a41]/60 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Derecha: Acciones Desktop */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <button
            type="button"
            onClick={openToolsModal}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#3772b4]/50 bg-[#111827] px-3.5 py-2 text-sm font-semibold text-[#cbd5e1] transition-all hover:border-[#38bdf8]/60 hover:bg-[#1a2a41] hover:text-white"
          >
            <span>Herramientas</span>
            <Zap className="h-4 w-4 text-[#f59e0b]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openContactModal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#004596]/35 transition-all hover:brightness-110"
          >
            <span>Postular</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Botón menú móvil */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            type="button"
            onClick={openContactModal}
            className="inline-flex items-center rounded-lg bg-gradient-to-r from-[#004596] to-[#3772b4] px-3 py-1.5 text-xs font-semibold text-white"
          >
            Postular
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#111827] text-white"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Panel móvil colapsable */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-white/10 bg-[#090d16]/95 px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[#cbd5e1] transition-colors hover:bg-[#1a2a41]/60 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3 sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openToolsModal();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#3772b4]/50 bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Zap className="h-4 w-4 text-[#f59e0b]" aria-hidden="true" />
              <span>Herramientas (Complejidad + C++)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
