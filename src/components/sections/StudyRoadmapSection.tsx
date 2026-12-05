"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Zap,
  ExternalLink,
  ChevronRight,
  BookOpen,
  FileCode2,
  Lightbulb,
  Layers,
} from "lucide-react";
import { CLUB_CONFIG } from "@/data/club-config";
import type { ResourceLevelGroup } from "@/lib/resources";
import { MotionReveal } from "../MotionReveal";

interface StudyRoadmapSectionProps {
  levelGroups: ResourceLevelGroup[];
}

export function StudyRoadmapSection({ levelGroups }: StudyRoadmapSectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>("ALL");
  const { quickProblem } = CLUB_CONFIG;

  const visibleGroups =
    selectedLevel === "ALL"
      ? levelGroups
      : levelGroups.filter((g) => g.level === selectedLevel);

  return (
    <section id="ruta-estudio" className="bg-tech-grid py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tarjeta destacada: Quick Problem */}
        <MotionReveal>
          <article className="relative overflow-hidden rounded-2xl border border-[#38bdf8]/45 bg-gradient-to-br from-[#1a2a41] via-[#111827] to-[#0b1324] p-6 shadow-2xl shadow-black/50 sm:p-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
              <div className="max-w-3xl space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f59e0b]/15 px-3 py-1 text-xs font-bold text-[#f59e0b]">
                    <Zap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Quick Problem</span>
                  </span>
                  <span className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-1 font-mono text-xs font-medium text-[#38bdf8]">
                    {quickProblem.difficulty}
                  </span>
                  {quickProblem.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-white/5 px-2.5 py-0.5 font-mono text-xs text-[#cbd5e1]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {quickProblem.title}
                </h2>

                <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                  {quickProblem.statement}
                </p>

                {/* Pista colapsable nativa con <details> */}
                <details className="group rounded-xl border border-[#3772b4]/40 bg-[#090d16]/75">
                  <summary className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-[#38bdf8] transition-colors hover:text-white">
                    <ChevronRight
                      className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-90"
                      aria-hidden="true"
                    />
                    <Lightbulb className="h-4 w-4 shrink-0 text-[#f59e0b]" aria-hidden="true" />
                    <span>Ver pista colapsable</span>
                  </summary>
                  <div className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-[#cbd5e1]">
                    {quickProblem.hint}
                  </div>
                </details>
              </div>

              <div className="flex shrink-0 flex-col gap-2.5 lg:items-end">
                <a
                  href={quickProblem.judgeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#004596]/35 transition-all hover:brightness-110"
                >
                  <span>Resolver en {quickProblem.judgeName}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="font-mono text-xs text-[#cbd5e1]/75">
                  Ideal para resolver hoy mismo
                </p>
              </div>
            </div>
          </article>
        </MotionReveal>

        {/* Encabezado de Ruta de Estudio */}
        <MotionReveal delay={0.05} className="mt-14 space-y-3">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="font-mono text-xs font-semibold tracking-widest text-[#38bdf8] uppercase">
                Biblioteca Abierta (/docs + /library)
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Ruta de Estudio por Niveles
              </h2>
              <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
                Teoría concisa con notación matemática y su implementación oficial
                en C++ lista para estudiar o descargar.
              </p>
            </div>

            <Link
              href="/herramientas"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-[#3772b4]/50 bg-[#111827] px-4 py-2.5 text-xs font-semibold text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-white sm:text-sm"
            >
              <Zap className="h-4 w-4 text-[#f59e0b]" aria-hidden="true" />
              <span>Abrir Calculadora &amp; Cheat Sheet</span>
            </Link>
          </div>

          {/* Pestañas / Filtros por Nivel */}
          <div
            role="tablist"
            aria-label="Filtrar ruta de estudio por nivel"
            className="flex flex-wrap gap-2 pt-3"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedLevel === "ALL"}
              onClick={() => setSelectedLevel("ALL")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                selectedLevel === "ALL"
                  ? "border-[#38bdf8] bg-[#004596] text-white shadow"
                  : "border-white/10 bg-[#111827] text-[#cbd5e1] hover:border-[#3772b4] hover:text-white"
              }`}
            >
              Todos los niveles ({levelGroups.reduce((acc, g) => acc + g.items.length, 0)})
            </button>

            {levelGroups.map((group) => {
              const active = selectedLevel === group.level;
              return (
                <button
                  key={group.level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLevel(group.level)}
                  className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    active
                      ? "border-[#38bdf8] bg-[#004596] text-white shadow"
                      : "border-white/10 bg-[#111827] text-[#cbd5e1] hover:border-[#3772b4] hover:text-white"
                  }`}
                >
                  {group.level}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {/* Grupos por Nivel */}
        <div className="mt-8 space-y-10">
          {visibleGroups.map((group) => (
            <div key={group.level} className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
                <Layers className="h-5 w-5 text-[#38bdf8]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {group.level}
                </h3>
                <span className="rounded-full bg-[#1a2a41] px-2.5 py-0.5 font-mono text-xs text-[#38bdf8]">
                  {group.items.length}{" "}
                  {group.items.length === 1 ? "tema" : "temas"}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <Link
                    key={`${item.topic}/${item.slug}`}
                    href={`/recursos/${item.topic}/${item.slug}`}
                    className="group flex h-full flex-col justify-between rounded-2xl border border-[#3772b4]/35 bg-[#111827] p-5 transition-all hover:-translate-y-0.5 hover:border-[#38bdf8]/65 hover:bg-[#162136]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-md border border-[#3772b4]/40 bg-[#1a2a41]/70 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#38bdf8] uppercase">
                          /{item.topic}
                        </span>
                        <span className="font-mono text-xs text-[#cbd5e1]/70">
                          {item.readingTimeMinutes} min lectura
                        </span>
                      </div>

                      <h4 className="mt-3 text-lg font-bold text-white transition-colors group-hover:text-[#38bdf8]">
                        {item.title}
                      </h4>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#cbd5e1]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs">
                      <div className="flex items-center gap-3 text-[#cbd5e1]/85">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
                          <span>Teoría</span>
                        </span>
                        {item.cppCode && (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>C++</span>
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 font-semibold text-[#38bdf8]">
                        <span>Estudiar</span>
                        <ChevronRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
