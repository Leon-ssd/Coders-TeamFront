"use client";

import React, { useState } from "react";
import { CLUB_CONFIG } from "@/data/club-config";

interface ClubLogoProps {
  size?: number;
  className?: string;
}

/**
 * Muestra `/public/images/logo-coders-team.png` (configurado en club-config.ts).
 * Si el archivo aún no ha sido colocado en /public/images/, renderiza un emblema
 * SVG del oso polar oficial con detalles en azul oscuro y medio.
 */
export function ClubLogo({ size = 40, className = "" }: ClubLogoProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 rounded-xl ${className}`}
      >
        <rect width="64" height="64" rx="14" fill="#1a2a41" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="12.5"
          stroke="#3772b4"
          strokeWidth="2"
        />
        {/* Orejas del oso polar */}
        <circle cx="19" cy="20" r="6.5" fill="#ffffff" stroke="#004596" strokeWidth="2.5" />
        <circle cx="45" cy="20" r="6.5" fill="#ffffff" stroke="#004596" strokeWidth="2.5" />
        <circle cx="19" cy="20" r="2.5" fill="#3772b4" />
        <circle cx="45" cy="20" r="2.5" fill="#3772b4" />
        {/* Cabeza del oso polar */}
        <path
          d="M15 34C15 23.5 22.6 17 32 17C41.4 17 49 23.5 49 34C49 44.5 41.5 51 32 51C22.5 51 15 44.5 15 34Z"
          fill="#ffffff"
          stroke="#004596"
          strokeWidth="2.5"
        />
        {/* Detalles geométricos azul medio/oscuro */}
        <path d="M22 36L27 39L24 44L18 40Z" fill="#3772b4" opacity="0.35" />
        <path d="M42 36L37 39L40 44L46 40Z" fill="#3772b4" opacity="0.35" />
        {/* Ojos */}
        <circle cx="25.5" cy="31" r="2.6" fill="#090d16" />
        <circle cx="38.5" cy="31" r="2.6" fill="#090d16" />
        <circle cx="26.2" cy="30.3" r="0.8" fill="#38bdf8" />
        <circle cx="39.2" cy="30.3" r="0.8" fill="#38bdf8" />
        {/* Hocico y nariz */}
        <ellipse cx="32" cy="40.5" rx="8.5" ry="6.5" fill="#e2e8f0" />
        <path
          d="M28.5 38.2C28.5 36.8 35.5 36.8 35.5 38.2C35.5 40.2 33.4 42 32 42C30.6 42 28.5 40.2 28.5 38.2Z"
          fill="#004596"
        />
        <path d="M32 42V44.5" stroke="#090d16" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <img
      src={CLUB_CONFIG.identity.logoPath}
      alt={`Logo de ${CLUB_CONFIG.identity.name}`}
      width={size}
      height={size}
      onError={() => setHasError(true)}
      className={`shrink-0 rounded-xl object-contain ${className}`}
    />
  );
}
