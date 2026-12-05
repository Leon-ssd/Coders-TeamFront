/**
 * ============================================================================
 * CONFIGURACIÓN CENTRALIZADA DE CODERS-TEAM
 * ============================================================================
 * Este es el ÚNICO archivo de configuración que el administrador del club
 * necesita editar cada semestre (3–6 meses) para actualizar:
 *  - Número de WhatsApp y enlace de Discord/Comunidad
 *  - Líder actual (Beca 100% - Puesto Retable) y los 9 Becados (Beca 40%)
 *  - Fechas, estados y enlaces de inscripción de los 3 torneos anuales
 *  - Quick Problem (reto semanal/mensual para visitantes)
 *  - Galería de fotos de viajes ICPC y competencias
 *
 * Las imágenes referenciadas aquí deben colocarse dentro de `/public/images/`.
 * ============================================================================
 */

export type TournamentStatus =
  | "INSCRIPCIONES ABIERTAS"
  | "PRÓXIMAMENTE"
  | "FINALIZADO";

export interface ClubMember {
  id: string;
  name: string;
  /** Ruta relativa desde /public, ej: "/images/members/leader.png" */
  photo: string;
  /** Ej: "Líder 100% Beca" o "Becado 40%" */
  role: string;
  /** Porcentaje numérico de beca (100 o 40) */
  scholarshipPercent: 100 | 40;
  /** Indica si el puesto puede ser retado en competencias internas */
  isChallengeable?: boolean;
  /** Especialidad algorítmica principal */
  specialty: string;
  /** Handle de Codeforces (sin @) */
  codeforcesHandle: string;
  /** URL al perfil de Codeforces (opcional, se infiere si se omite) */
  codeforcesUrl?: string;
}

export interface TournamentEvent {
  id: string;
  title: string;
  dateLabel: string;
  status: TournamentStatus;
  description: string;
  registrationUrl: string;
  /** Etiqueta breve de categoría o frecuencia */
  category?: string;
}

export interface QuickProblem {
  title: string;
  difficulty: "Fácil" | "Media" | "Difícil" | string;
  /** Enunciado breve claro para motivar al visitante a resolverlo hoy */
  statement: string;
  /** Nombre del juez online (ej: "Codeforces", "CSES") */
  judgeName: string;
  judgeUrl: string;
  /** Pista colapsable para orientar a principiantes */
  hint: string;
  tags?: string[];
}

export interface GalleryItem {
  imageUrl: string;
  caption: string;
  location: string;
}

export interface ClubConfig {
  identity: {
    name: string;
    tagline: string;
    university: string;
    sponsorName: string;
    sponsorTagline: string;
    logoPath: string;
    /** Número de WhatsApp en formato internacional sin '+' ni espacios (ej: "59170000000") */
    whatsappNumber: string;
    /** Mensaje predeterminado codificado automáticamente al abrir wa.me */
    whatsappDefaultMessage: string;
    discordUrl: string;
    discordLabel: string;
    scheduleSummary: string;
    scheduleDetails: {
      virtualDay: string;
      inPersonDays: string;
      timeRange: string;
      location: string;
    };
  };
  leader: ClubMember;
  scholars: ClubMember[];
  tournaments: TournamentEvent[];
  quickProblem: QuickProblem;
  gallery: GalleryItem[];
}

export const CLUB_CONFIG: ClubConfig = {
  identity: {
    name: "Coders-Team",
    tagline: "Club de Algoritmia ICPC",
    university: "Ingeniería de Sistemas & Carreras Afines",
    sponsorName: "CodeRoad",
    sponsorTagline: "Auspiciador oficial del ICPC a nivel Bolivia",
    logoPath: "/images/logo-coders-team.png",
    whatsappNumber: "59170234504",
    whatsappDefaultMessage:
      "Hola, me interesa saber más sobre Coders-Team y cómo participar en el club de algoritmia.",
    discordUrl: "https://discord.gg/coders-team",
    discordLabel: "Unirse a la Comunidad en Discord",
    scheduleSummary: "Lunes, Miércoles y Viernes · 16:00 a 18:00",
    scheduleDetails: {
      virtualDay: "Lunes (Modalidad Virtual)",
      inPersonDays: "Miércoles y Viernes (Presencial en Laboratorio)",
      timeRange: "16:00 – 18:00",
      location: "Laboratorio de Cómputo · Facultad de Ingeniería",
    },
  },

  // --------------------------------------------------------------------------
  // LÍDER ACTUAL (BECA 100% - PUESTO RETABLE)
  // --------------------------------------------------------------------------
  leader: {
    id: "leader-1",
    name: "Max Caceres",
    photo: "/images/logo-coders-team.png",
    role: "Líder 100% Beca",
    scholarshipPercent: 100,
    isChallengeable: true,
    specialty: "DP y Geometria",
    codeforcesHandle: "Leonn33",
    codeforcesUrl: "https://codeforces.com/",
  },

  // --------------------------------------------------------------------------
  // 9 BECADOS VIGENTES (BECA 40% - SALÓN DE LA FAMA)
  // --------------------------------------------------------------------------
  scholars: [
    {
      id: "scholar-1",
      name: "Valeria Rojas",
      photo: "/images/members/member-1.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Segment Trees & Estructuras",
      codeforcesHandle: "val_segtree",
    },
    {
      id: "scholar-2",
      name: "Mateo Fernández",
      photo: "/images/members/member-2.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Programación Dinámica",
      codeforcesHandle: "mateo_dp",
    },
    {
      id: "scholar-3",
      name: "Camila Vargas",
      photo: "/images/members/member-3.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Teoría de Números & Combinatoria",
      codeforcesHandle: "camila_math",
    },
    {
      id: "scholar-4",
      name: "Sebastián Quispe",
      photo: "/images/members/member-4.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Flujos Máximos & Matching",
      codeforcesHandle: "sebas_flow",
    },
    {
      id: "scholar-5",
      name: "Lucía Paredes",
      photo: "/images/members/member-5.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Strings & Hashing / KMP",
      codeforcesHandle: "lucia_kmp",
    },
    {
      id: "scholar-6",
      name: "Diego Aramayo",
      photo: "/images/members/member-6.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Geometría Computacional",
      codeforcesHandle: "diego_geo",
    },
    {
      id: "scholar-7",
      name: "Sofía Torrico",
      photo: "/images/members/member-7.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Búsqueda Binaria & Greedy",
      codeforcesHandle: "sofia_greedy",
    },
    {
      id: "scholar-8",
      name: "Andrés Chávez",
      photo: "/images/members/member-8.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "BFS / DFS & Caminos Mínimos",
      codeforcesHandle: "andres_bfs",
    },
    {
      id: "scholar-9",
      name: "Nicolás Gutiérrez",
      photo: "/images/members/member-9.svg",
      role: "Becado 40%",
      scholarshipPercent: 40,
      specialty: "Bitmasks & Meet-in-the-Middle",
      codeforcesHandle: "nico_bits",
    },
  ],

  // --------------------------------------------------------------------------
  // CALENDARIO DE TORNEOS (3 HITOS ANUALES)
  // --------------------------------------------------------------------------
  tournaments: [
    {
      id: "contest-clasificatorio",
      title: "Contest Abierto Clasificatorio",
      dateLabel: "Abril – Mayo (Anual)",
      status: "INSCRIPCIONES ABIERTAS",
      category: "Selección Oficial ICPC",
      description:
        "Competencia abierta a toda la universidad (club regular y autodidactas) para definir los equipos oficiales que viajarán con todo pagado representando a la institución en el ICPC.",
      registrationUrl: "https://codeforces.com/",
    },
    {
      id: "programming-challenge",
      title: "Programming Challenge",
      dateLabel: "Agosto – Septiembre (Anual)",
      status: "PRÓXIMAMENTE",
      category: "Torneo Interno Principal",
      description:
        "Nuestro torneo interno insignia de 5 horas al estilo ICPC. Pone a prueba el trabajo en equipo, resistencia algorítmica y define ascensos en el ranking oficial de becas.",
      registrationUrl: "https://codeforces.com/",
    },
    {
      id: "contest-continue",
      title: "Contest continue;",
      dateLabel: "6 meses post-Programming Challenge",
      status: "FINALIZADO",
      category: "Torneo de Seguimiento",
      description:
        "Torneo interno ágil de mitad de ciclo pensado para medir el progreso técnico, integrar a nuevos ingresantes y mantener el ritmo competitivo hacia la siguiente temporada.",
      registrationUrl: "https://codeforces.com/",
    },
  ],

  // --------------------------------------------------------------------------
  // QUICK PROBLEM (RETO RÁPIDO PARA VISITANTES)
  // --------------------------------------------------------------------------
  quickProblem: {
    title: "Counting Rooms (Contando Habitaciones)",
    difficulty: "Nivel Intro · Grafos / Grid",
    statement:
      "Se te entrega un mapa rectangular de n × m celdas compuesto por pisos ('.') y paredes ('#'). Dos celdas de piso pertenecen a la misma habitación si son adyacentes horizontal o verticalmente. ¿Cuántas habitaciones distintas hay en el edificio?",
    judgeName: "CSES Problem Set",
    judgeUrl: "https://cses.fi/problemset/task/1192",
    hint: "Modela la cuadrícula como un grafo implícito: cada celda '.' es un nodo conectado con sus 4 vecinos (arriba, abajo, izquierda, derecha). Recorre toda la matriz y cada vez que encuentres un '.' sin visitar, incrementa tu contador y lanza un DFS o BFS para marcar toda esa habitación como visitada.",
    tags: ["DFS / BFS", "Componentes Conexas", "O(n·m)"],
  },

  // --------------------------------------------------------------------------
  // GALERÍA DE VIAJES Y COMPETENCIAS (SHOWCASE DEL HERO)
  // --------------------------------------------------------------------------
  gallery: [
    {
      imageUrl: "/images/gallery/Equipos-en-viaje.jpeg",
      caption:
        "Equipos oficiales de Coders-Team compitiendo en sede nacional con todos los gastos cubiertos.",
      location: "Sucre · Bolivia",
    },
    {
      imageUrl: "/images/gallery/icpc-regional.webp",
      caption:
        "Celebrando los primeros Accepted (globos) durante la maratón de 5 horas.",
      location: "santacruz · Bolivia",
    },
    {
      imageUrl: "/images/gallery/Tarija-champions-2026.jpg",
      caption:
        "Logro como mejores de Tarija en la competencia regional de ICPC 2026",
      location: "Sucre · Bolivia",
    },
  ],
};

/**
 * Genera el enlace oficial de WhatsApp tomando el número y mensaje desde CLUB_CONFIG.
 */
export function getWhatsAppJoinUrl(customMessage?: string): string {
  const cleanPhone = CLUB_CONFIG.identity.whatsappNumber.replace(/\D/g, "");
  const message = encodeURIComponent(
    customMessage ?? CLUB_CONFIG.identity.whatsappDefaultMessage
  );
  return `https://wa.me/${cleanPhone}?text=${message}`;
}
