"use client";

import React from "react";
import {
  Calendar,
  ExternalLink,
  CheckCircle2,
  Clock,
  Flag,
} from "lucide-react";
import { CLUB_CONFIG, TournamentStatus } from "@/data/club-config";
import { MotionReveal } from "../MotionReveal";

function StatusBadge({ status }: { status: TournamentStatus }) {
  if (status === "INSCRIPCIONES ABIERTAS") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-300">
        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>INSCRIPCIONES ABIERTAS</span>
      </span>
    );
  }

  if (status === "PRÓXIMAMENTE") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/15 px-3 py-1 text-xs font-bold text-[#38bdf8]">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        <span>PRÓXIMAMENTE</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-[#cbd5e1]">
      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
      <span>FINALIZADO</span>
    </span>
  );
}

export function TournamentsSection() {
  return (
    <section
      id="torneos"
      className="border-y border-white/10 bg-[#0c1220] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#38bdf8] uppercase">
            Calendario de Torneos y Eventos
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
            Los 3 hitos anuales de competencia
          </h2>
          <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
            Desde la clasificación a los equipos viajeros ICPC hasta nuestros
            torneos internos de medición y progreso continuo.
          </p>
        </MotionReveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {CLUB_CONFIG.tournaments.map((event, idx) => {
            const isActive = event.status === "INSCRIPCIONES ABIERTAS";
            return (
              <MotionReveal key={event.id} delay={0.06 * idx}>
                <article
                  className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-all ${
                    isActive
                      ? "border-[#38bdf8]/60 bg-gradient-to-b from-[#1a2a41]/85 to-[#111827] shadow-lg shadow-[#38bdf8]/10"
                      : "border-[#3772b4]/35 bg-[#111827]"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <StatusBadge status={event.status} />
                      {event.category && (
                        <span className="font-mono text-[11px] text-[#cbd5e1]/75">
                          {event.category}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-white">
                      {event.title}
                    </h3>

                    <div className="mt-2 inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#38bdf8]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{event.dateLabel}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#cbd5e1]">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    {isActive ? (
                      <a
                        href={event.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:brightness-110"
                      >
                        <span>Inscribirme al Torneo</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-center font-mono text-xs text-[#cbd5e1]/70">
                        {event.status === "PRÓXIMAMENTE"
                          ? "Registro habilitado antes del evento"
                          : "Edición concluida · Próxima fecha por anunciar"}
                      </p>
                    )}
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
