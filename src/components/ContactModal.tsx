"use client";

import React, { useId } from "react";
import { MessageCircle, Users, Sparkles, Clock, ArrowUpRight } from "lucide-react";
import { CLUB_CONFIG, getWhatsAppJoinUrl } from "@/data/club-config";
import { useModals } from "./ModalContext";
import { NativeDialog } from "./NativeDialog";

export function ContactModal() {
  const { isContactOpen, closeContactModal } = useModals();
  const titleId = useId();
  const whatsappHref = getWhatsAppJoinUrl();

  return (
    <NativeDialog
      open={isContactOpen}
      onClose={closeContactModal}
      titleId={titleId}
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-5 pr-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#38bdf8]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          <span>POSTULACIÓN E INGRESO AL CLUB</span>
        </div>

        <h1 id={titleId} className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Da tu primer paso en {CLUB_CONFIG.identity.name}
        </h1>

        <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
          No importa si estás empezando desde cero en programación o si ya
          resolves problemas en Codeforces: lo único que necesitas son ganas de
          aprender, pensar en equipo y superarte cada semana.
        </p>

        <div className="rounded-xl border border-[#3772b4]/35 bg-[#1a2a41]/55 p-4 text-sm text-[#cbd5e1]">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">Horarios de entrenamiento</p>
              <p className="mt-0.5 text-xs sm:text-sm">
                {CLUB_CONFIG.identity.scheduleDetails.virtualDay} ·{" "}
                {CLUB_CONFIG.identity.scheduleDetails.inPersonDays}
              </p>
              <p className="mt-1 font-mono text-xs text-[#38bdf8]">
                {CLUB_CONFIG.identity.scheduleDetails.timeRange}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-1">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#004596] to-[#3772b4] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#004596]/35 transition-all hover:brightness-110 sm:text-base"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span>Consultar por WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 opacity-80" aria-hidden="true" />
          </a>

          <a
            href={CLUB_CONFIG.identity.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#3772b4]/50 bg-[#090d16]/80 px-5 py-2.5 text-sm font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/60 hover:text-white"
          >
            <Users className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
            <span>{CLUB_CONFIG.identity.discordLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
          </a>
        </div>

        <p className="text-center text-xs text-[#cbd5e1]/75">
          Te responderá directamente el líder del club ({CLUB_CONFIG.leader.name})
          para guiarte según tu nivel actual.
        </p>
      </div>
    </NativeDialog>
  );
}
