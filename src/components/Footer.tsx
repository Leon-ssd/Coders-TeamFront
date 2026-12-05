"use client";

import React from "react";
import Link from "next/link";
import { MessageCircle, Users, Zap, BookOpen } from "lucide-react";
import { CLUB_CONFIG, getWhatsAppJoinUrl } from "@/data/club-config";
import { useModals } from "./ModalContext";
import { ClubLogo } from "./ClubLogo";

export function Footer() {
  const { openContactModal, openToolsModal } = useModals();

  return (
    <footer className="border-t border-white/10 bg-[#060911]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <ClubLogo size={36} />
              <div>
                <p className="font-bold text-white">{CLUB_CONFIG.identity.name}</p>
                <p className="text-xs text-[#38bdf8]">
                  {CLUB_CONFIG.identity.tagline}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#cbd5e1]/85">
              Entrenamiento competitivo, comunidad universitaria y acceso abierto
              a algoritmos para representar a la universidad en el ICPC.
            </p>
            <p className="text-xs text-[#cbd5e1]/70">
              Con el respaldo de{" "}
              <span className="font-semibold text-white">
                {CLUB_CONFIG.identity.sponsorName}
              </span>{" "}
              ({CLUB_CONFIG.identity.sponsorTagline}).
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              Navegación Rápida
            </h2>
            <ul className="space-y-2 text-sm text-[#cbd5e1]">
              <li>
                <Link href="/#beneficios" className="hover:text-[#38bdf8]">
                  Beneficios y Becas
                </Link>
              </li>
              <li>
                <Link href="/#salon-de-la-fama" className="hover:text-[#38bdf8]">
                  Salón de la Fama
                </Link>
              </li>
              <li>
                <Link href="/#torneos" className="hover:text-[#38bdf8]">
                  Calendario de Torneos
                </Link>
              </li>
              <li>
                <Link href="/#ruta-estudio" className="inline-flex items-center gap-1.5 hover:text-[#38bdf8]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ruta de Estudio (/docs + /library)</span>
                </Link>
              </li>
              <li>
                <Link href="/herramientas" className="inline-flex items-center gap-1.5 hover:text-[#38bdf8]">
                  <Zap className="h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
                  <span>Calculadora de Complejidad &amp; Cheat Sheet</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
              ¿Listo para empezar?
            </h2>
            <p className="text-sm text-[#cbd5e1]/85">
              {CLUB_CONFIG.identity.scheduleSummary}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={openContactModal}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-4 py-2 text-sm font-semibold text-white transition-all hover:brightness-110"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Postular al Club</span>
              </button>
              <a
                href={getWhatsAppJoinUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827] px-4 py-2 text-sm font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
              >
                <Users className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                <span>WhatsApp Directo</span>
              </a>
              <button
                type="button"
                onClick={openToolsModal}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111827] px-3 py-2 text-sm font-medium text-[#cbd5e1] hover:border-[#38bdf8]/50 hover:text-white"
              >
                <Zap className="h-4 w-4 text-[#f59e0b]" aria-hidden="true" />
                <span>Herramientas</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#cbd5e1]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CLUB_CONFIG.identity.name} · Club de
            Algoritmia ICPC.
          </p>
          <p className="font-mono">
            Hecho para futuros competidores ICPC · Static Export Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
