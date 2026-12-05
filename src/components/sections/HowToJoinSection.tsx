"use client";

import React from "react";
import Link from "next/link";
import {
  GraduationCap,
  Users,
  Laptop,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { CLUB_CONFIG } from "@/data/club-config";
import { useModals } from "../ModalContext";
import { MotionReveal } from "../MotionReveal";

export function HowToJoinSection() {
  const { openContactModal } = useModals();

  return (
    <section id="como-participar" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#38bdf8] uppercase">
            ¿Quiénes somos y cómo participar?
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Dos caminos claros para llegar al ICPC
          </h2>
          <div className="flex items-start gap-3 rounded-xl border border-[#3772b4]/35 bg-[#111827] p-4 text-sm text-[#cbd5e1]">
            <GraduationCap
              className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]"
              aria-hidden="true"
            />
            <p>
              <strong className="text-white">Requisito único:</strong> Ser
              estudiante activo de la universidad (preferentemente de Ingeniería
              de Sistemas o carreras relacionadas con programación,{" "}
              <span className="text-white">
                abierto a cualquier apasionado por resolver problemas
              </span>
              ).
            </p>
          </div>
        </MotionReveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {/* Modalidad 1: Club Regular */}
          <MotionReveal delay={0.05}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#3772b4]/50 bg-gradient-to-b from-[#1a2a41]/70 to-[#111827] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#004596] px-3 py-1 text-xs font-semibold text-white">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CAMINO 01</span>
                  </span>
                  <span className="font-mono text-xs text-[#38bdf8]">
                    Con mentoría en vivo
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  Modalidad Club Regular
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                  Ideal si quieres aprender acompañado, resolver dudas en tiempo
                  real y escalar en la tabla interna para optar a las becas del
                  40% y 100%.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#cbd5e1]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Entrenamientos semanales:{" "}
                      <strong className="text-white">
                        {CLUB_CONFIG.identity.scheduleSummary}
                      </strong>
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Lunes virtual + Miércoles y Viernes presencial en
                      laboratorio.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Participación directa en los rankings internos y
                      asignación de becas.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={openContactModal}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-5 py-3 text-sm font-semibold text-white transition-all hover:brightness-110"
                >
                  <span>Postular a Club Regular</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </MotionReveal>

          {/* Modalidad 2: Autodidacta */}
          <MotionReveal delay={0.1}>
            <article className="flex h-full flex-col justify-between rounded-2xl border border-[#38bdf8]/35 bg-[#111827] p-6 sm:p-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-3 py-1 text-xs font-semibold text-[#38bdf8]">
                    <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CAMINO 02</span>
                  </span>
                  <span className="font-mono text-xs text-[#cbd5e1]/80">
                    100% a tu ritmo
                  </span>
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  Modalidad Autodidacta
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                  ¿Tienes choque de horarios con clases o trabajo en las tardes?
                  No te quedas fuera: nuestra ruta de estudio y biblioteca de C++
                  están abiertas para ti.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[#cbd5e1]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Estudia por tu cuenta usando la biblioteca abierta{" "}
                      <code className="font-mono text-[#7dd3fc]">
                        /docs + /library
                      </code>{" "}
                      de esta web.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Preséntate directamente al{" "}
                      <strong className="text-white">
                        Contest Abierto Clasificatorio
                      </strong>{" "}
                      anual (Abril–Mayo).
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                      aria-hidden="true"
                    />
                    <span>
                      Mismas oportunidades de ganar un lugar en los equipos que
                      viajan con todo pagado.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-7">
                <Link
                  href="#ruta-estudio"
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#3772b4]/55 bg-[#1a2a41]/70 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38bdf8] hover:bg-[#1a2a41]"
                >
                  <BookOpen className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                  <span>Ir a la Ruta de Estudio Abierta</span>
                </Link>
              </div>
            </article>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
