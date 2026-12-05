"use client";

import React, { useId } from "react";
import Link from "next/link";
import { Zap, ExternalLink } from "lucide-react";
import { useModals } from "./ModalContext";
import { NativeDialog } from "./NativeDialog";
import { ToolsSuite } from "./ToolsSuite";

export function ToolsModal() {
  const { isToolsOpen, closeToolsModal } = useModals();
  const titleId = useId();

  return (
    <NativeDialog
      open={isToolsOpen}
      onClose={closeToolsModal}
      titleId={titleId}
      maxWidthClass="max-w-4xl"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pr-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
              <Zap className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kit del Competidor</span>
            </div>
            <h1 id={titleId} className="mt-1 text-xl font-bold text-white sm:text-2xl">
              Herramientas Rápidas ICPC
            </h1>
          </div>

          <Link
            href="/herramientas"
            onClick={closeToolsModal}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3772b4]/50 bg-[#1a2a41]/60 px-3 py-1.5 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-white"
          >
            <span>Abrir página dedicada</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ToolsSuite compact />
      </div>
    </NativeDialog>
  );
}
