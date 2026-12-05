import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Zap } from "lucide-react";
import { ToolsSuite } from "@/components/ToolsSuite";

export const metadata: Metadata = {
  title: "Herramientas ICPC | Coders-Team",
  description:
    "Calculadora de Complejidad Temporal (Time Limit) y Cheat Sheet oficial de C++ competitivo para miembros y aspirantes de Coders-Team.",
};

export default function HerramientasPage() {
  return (
    <div className="bg-tech-grid min-h-[calc(100vh-4rem)] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#ruta-estudio"
          className="mb-6 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/50 hover:text-white sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al inicio</span>
        </Link>

        <header className="mb-8 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#38bdf8] uppercase">
            <Zap className="h-3.5 w-3.5 text-[#f59e0b]" aria-hidden="true" />
            <span>Kit Competitivo Interactivo</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Herramientas para Programación Competitiva
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
            Calcula en segundos si tu algoritmo pasará el Time Limit según el
            límite de <code className="font-mono text-[#38bdf8]">N</code> y ten a
            la mano nuestra plantilla oficial de C++ con Fast I/O y STL.
          </p>
        </header>

        <section className="rounded-2xl border border-[#3772b4]/35 bg-[#111827]/95 p-5 shadow-2xl shadow-black/40 sm:p-7">
          <ToolsSuite />
        </section>
      </div>
    </div>
  );
}
