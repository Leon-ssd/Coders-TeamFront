"use client";

import React, { useState } from "react";
import { Crown, Award, Code2, Swords, ExternalLink } from "lucide-react";
import { CLUB_CONFIG, ClubMember } from "@/data/club-config";
import { MotionReveal } from "../MotionReveal";

function MemberAvatar({
  member,
  large = false,
}: {
  member: ClubMember;
  large?: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const initials = member.name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();

  const sizeClass = large ? "h-20 w-20 text-xl" : "h-12 w-12 text-sm";

  if (imgError) {
    return (
      <div
        className={`${sizeClass} flex shrink-0 items-center justify-center rounded-2xl border border-[#38bdf8]/40 bg-gradient-to-br from-[#004596] to-[#1a2a41] font-mono font-bold text-white`}
        aria-hidden="true"
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={member.photo}
      alt={`Foto de ${member.name}`}
      loading="lazy"
      onError={() => setImgError(true)}
      className={`${sizeClass} shrink-0 rounded-2xl border border-white/15 bg-[#090d16] object-cover`}
    />
  );
}

export function HallOfFameSection() {
  const { leader, scholars } = CLUB_CONFIG;

  return (
    <section
      id="salon-de-la-fama"
      className="border-y border-white/10 bg-[#0c1220] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <MotionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#f59e0b] uppercase">
              Transparencia &amp; Mérito · Salón de la Fama
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Líder Actual y Becados Vigentes
            </h2>
            <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              Nuestras becas se renuevan según desempeño real en rankings y
              torneos internos. Entrena, compite y gana tu lugar en el Top 10.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-[#f59e0b]/40 bg-[#f59e0b]/10 px-3.5 py-2 text-xs font-semibold text-[#f59e0b]">
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>10 Becas Activas (1 × 100% + 9 × 40%)</span>
          </div>
        </MotionReveal>

        {/* Tarjeta Protagonista: Líder Actual (100% Beca · Retable) */}
        <MotionReveal delay={0.05} className="mt-8">
          <article className="relative overflow-hidden rounded-2xl border-2 border-[#f59e0b]/60 bg-gradient-to-r from-[#1a2a41] via-[#111827] to-[#111827] p-5 shadow-xl shadow-[#f59e0b]/10 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="relative">
                  <MemberAvatar member={leader} large />
                  <span
                    className="absolute -top-2 -right-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#f59e0b] text-[#090d16] shadow"
                    title="Líder del Club"
                  >
                    <Crown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f59e0b] px-2.5 py-0.5 text-xs font-extrabold tracking-wide text-[#090d16] uppercase">
                      {leader.role}
                    </span>
                    {leader.isChallengeable && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#38bdf8]/45 bg-[#38bdf8]/15 px-2.5 py-0.5 text-xs font-semibold text-[#38bdf8]">
                        <Swords className="h-3 w-3" aria-hidden="true" />
                        <span>Retable</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                    {leader.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#cbd5e1]">
                    {leader.specialty}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:flex-col sm:items-end">
                <a
                  href={leader.codeforcesUrl ?? "https://codeforces.com/"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#3772b4]/50 bg-[#090d16]/80 px-3.5 py-2 font-mono text-xs font-semibold text-[#38bdf8] transition-colors hover:border-[#38bdf8] hover:text-white"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>CF: @{leader.codeforcesHandle}</span>
                  <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
                <p className="text-xs text-[#cbd5e1]/75">
                  Puesto #1 · Desafío abierto por mérito competitivo
                </p>
              </div>
            </div>
          </article>
        </MotionReveal>

        {/* Cuadrícula de los 9 Becados (40%) */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scholars.map((member, index) => (
            <MotionReveal key={member.id} delay={0.03 * index}>
              <article className="flex h-full items-start gap-3.5 rounded-2xl border border-[#3772b4]/35 bg-[#111827] p-4 transition-all hover:border-[#38bdf8]/55 hover:bg-[#162136]">
                <MemberAvatar member={member} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#38bdf8]">
                      #{index + 2} · {member.role}
                    </span>
                    <span className="rounded-md bg-[#f59e0b]/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#f59e0b]">
                      {member.scholarshipPercent}%
                    </span>
                  </div>

                  <h3 className="mt-1 truncate text-base font-bold text-white">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#cbd5e1]">
                    {member.specialty}
                  </p>
                  <p className="mt-2 font-mono text-xs text-[#cbd5e1]/80">
                    CF:{" "}
                    <span className="text-[#7dd3fc]">
                      @{member.codeforcesHandle}
                    </span>
                  </p>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
