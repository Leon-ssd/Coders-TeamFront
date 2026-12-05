"use client";

import React from "react";
import { Award, Plane, Briefcase, Users, Swords, CalendarClock } from "lucide-react";
import { CLUB_CONFIG } from "@/data/club-config";
import { MotionReveal } from "../MotionReveal";

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl space-y-3">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#38bdf8] uppercase">
            Beneficios Reales del Club
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Tu esfuerzo algorítmico se traduce en oportunidades concretas
          </h2>
          <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
            Más que resolver problemas: en {CLUB_CONFIG.identity.name} accedes
            a becas académicas, viajes cubiertos por la universidad y preparación
            técnica de nivel internacional.
          </p>
        </MotionReveal>

        {/* Bento Grid de 4 Tarjetas */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* 1. Becas Académicas (Destacada con borde dorado/azul) */}
          <MotionReveal delay={0.05} className="lg:col-span-7">
            <article className="relative h-full overflow-hidden rounded-2xl border-2 border-[#f59e0b]/55 bg-gradient-to-br from-[#1a2a41] via-[#111827] to-[#0b1324] p-6 shadow-xl shadow-[#f59e0b]/10 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f59e0b]/40 bg-[#f59e0b]/15 text-[#f59e0b]">
                  <Award className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f59e0b]/50 bg-[#f59e0b]/15 px-3 py-1 text-xs font-bold tracking-wide text-[#f59e0b]">
                  <Swords className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>PUESTO DE LÍDER RETABLE</span>
                </span>
              </div>

              <h3 className="mt-5 text-xl font-bold text-white sm:text-2xl">
                Becas Académicas por Mérito Competitivo
              </h3>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#f59e0b]/35 bg-[#090d16]/65 p-4">
                  <p className="font-mono text-2xl font-extrabold text-[#f59e0b]">
                    100% Beca
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Líder del Club
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
                    Cualquier miembro puede retar y ganar el puesto demostrando
                    mayor nivel competitivo.
                  </p>
                </div>

                <div className="rounded-xl border border-[#3772b4]/45 bg-[#090d16]/65 p-4">
                  <p className="font-mono text-2xl font-extrabold text-[#38bdf8]">
                    40% Beca
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Top 9 Integrantes
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#cbd5e1]">
                    Otorgada a los 9 mejores estudiantes del ranking interno
                    vigente del club.
                  </p>
                </div>
              </div>
            </article>
          </MotionReveal>

          {/* 2. Viajes Todo Pagado */}
          <MotionReveal delay={0.1} className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#3772b4]/40 bg-[#111827] p-6 transition-colors hover:border-[#38bdf8]/50 sm:p-7">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#004596]/35 text-[#38bdf8]">
                  <Plane className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  Viajes Todo Pagado al ICPC
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  La universidad cubre el{" "}
                  <strong className="text-white">
                    100% de pasajes, estadía y viáticos
                  </strong>{" "}
                  para que nuestros equipos clasificados viajen a competir en
                  las sedes nacionales y regionales del ICPC.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#1a2a41] px-2.5 py-1 font-mono text-xs text-[#38bdf8]">
                  Pasajes
                </span>
                <span className="rounded-lg bg-[#1a2a41] px-2.5 py-1 font-mono text-xs text-[#38bdf8]">
                  Hospedaje
                </span>
                <span className="rounded-lg bg-[#1a2a41] px-2.5 py-1 font-mono text-xs text-[#38bdf8]">
                  Viáticos
                </span>
              </div>
            </article>
          </MotionReveal>

          {/* 3. Proyección Laboral y Auspiciadores */}
          <MotionReveal delay={0.15} className="lg:col-span-5">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#3772b4]/40 bg-[#111827] p-6 transition-colors hover:border-[#38bdf8]/50 sm:p-7">
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#004596]/35 text-[#38bdf8]">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  Proyección Laboral y Auspiciadores
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  Entrenamiento directo para entrevistas técnicas de alto nivel
                  (Big Tech y startups) y vinculación con la industria, con el
                  respaldo de{" "}
                  <strong className="text-white">
                    {CLUB_CONFIG.identity.sponsorName}
                  </strong>{" "}
                  ({CLUB_CONFIG.identity.sponsorTagline}).
                </p>
              </div>
              <div className="mt-5 rounded-xl border border-[#3772b4]/35 bg-[#1a2a41]/55 px-3.5 py-2.5 text-xs text-[#cbd5e1]">
                Sponsor ICPC Bolivia:{" "}
                <span className="font-bold text-white">
                  {CLUB_CONFIG.identity.sponsorName}
                </span>
              </div>
            </article>
          </MotionReveal>

          {/* 4. Comunidad y Mentoría Constante */}
          <MotionReveal delay={0.2} className="lg:col-span-7">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#3772b4]/40 bg-[#111827] p-6 transition-colors hover:border-[#38bdf8]/50 sm:p-7">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#004596]/35 text-[#38bdf8]">
                    <Users className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 font-mono text-xs font-semibold text-[#38bdf8]">
                    <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>3 sesiones / semana</span>
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-white">
                  Comunidad y Mentoría Constante
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#cbd5e1]">
                  Entrenamientos estructurados{" "}
                  <strong className="text-white">
                    Lunes, Miércoles y Viernes de 16:00 a 18:00
                  </strong>
                  , combinando teoría guiada, resolución de contests y upsolving
                  entre pares.
                </p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-[#090d16]/70 p-3.5">
                  <p className="font-mono text-xs font-bold text-[#38bdf8]">
                    LUNES · 16:00 – 18:00
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Modalidad Virtual
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-[#090d16]/70 p-3.5">
                  <p className="font-mono text-xs font-bold text-[#38bdf8]">
                    MIÉ &amp; VIE · 16:00 – 18:00
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    Presencial en Laboratorio
                  </p>
                </div>
              </div>
            </article>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
