import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DOCS_DIR = path.join(process.cwd(), "docs");
const LIBRARY_DIR = path.join(process.cwd(), "library");

export interface PracticeLink {
  name: string;
  url: string;
}

export interface ResourceItem {
  /** Carpeta temática física en /docs (ej. "grafos") */
  topic: string;
  /** Nombre del archivo sin extensión (ej. "dfs") */
  slug: string;
  /** Título desde Frontmatter */
  title: string;
  /** Nivel desde Frontmatter (ej. "Nivel 2: Grafos y Árboles") */
  level: string;
  /** Orden numérico dentro del nivel */
  order: number;
  /** Descripción breve desde Frontmatter */
  description: string;
  /** Enlaces a problemas de práctica en jueces online */
  practiceLinks: PracticeLink[];
  /** Cuerpo Markdown sin Frontmatter */
  markdownContent: string;
  /** Contenido del archivo .cpp homónimo en /library si existe */
  cppCode: string | null;
  /** Ruta relativa del .cpp para mostrar en UI (ej. "/library/grafos/dfs.cpp") */
  cppPath: string | null;
  /** Tiempo estimado de lectura en minutos */
  readingTimeMinutes: number;
}

export interface ResourceLevelGroup {
  level: string;
  /** Número extraído del nivel para ordenamiento consistente (ej. 0, 1, 2) */
  levelRank: number;
  items: ResourceItem[];
}

function walkMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }

  return files;
}

function extractLevelRank(level: string): number {
  const match = level.match(/nivel\s+(\d+)/i);
  if (match) return Number.parseInt(match[1], 10);
  return 999;
}

function estimateReadingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function parsePracticeLinks(raw: unknown): PracticeLink[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(
      (item): item is { name?: unknown; url?: unknown } =>
        typeof item === "object" && item !== null
    )
    .map((item) => ({
      name: typeof item.name === "string" ? item.name : "Problema de Práctica",
      url: typeof item.url === "string" ? item.url : "#",
    }))
    .filter((item) => item.url !== "#");
}

function readResourceFile(fullPath: string): ResourceItem | null {
  const relativePath = path.relative(DOCS_DIR, fullPath);
  const parts = relativePath.split(path.sep);

  // Esperamos /docs/[tema]/[algoritmo].md
  if (parts.length < 2) return null;

  const topic = parts[0];
  const slug = parts.slice(1).join("/").replace(/\.md$/, "");

  const rawMarkdown = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(rawMarkdown);

  // Buscar archivo .cpp con la misma ruta relativa en /library/
  const cppFullPath = path.join(LIBRARY_DIR, topic, `${slug}.cpp`);
  const hasCpp = fs.existsSync(cppFullPath);
  const cppCode = hasCpp ? fs.readFileSync(cppFullPath, "utf8") : null;

  const title =
    typeof data.title === "string" && data.title.trim()
      ? data.title.trim()
      : slug;
  const level =
    typeof data.level === "string" && data.level.trim()
      ? data.level.trim()
      : "Nivel 0: General";
  const order =
    typeof data.order === "number" && Number.isFinite(data.order)
      ? data.order
      : 99;
  const description =
    typeof data.description === "string" ? data.description.trim() : "";

  return {
    topic,
    slug,
    title,
    level,
    order,
    description,
    practiceLinks: parsePracticeLinks(data.practiceLinks),
    markdownContent: content.trim(),
    cppCode,
    cppPath: hasCpp ? `/library/${topic}/${slug}.cpp` : null,
    readingTimeMinutes: estimateReadingTime(content),
  };
}

/**
 * Lee todos los archivos .md en /docs/**, busca su .cpp correspondiente en /library/**
 * y devuelve la lista completa ordenada por nivel y order.
 */
export function getAllResources(): ResourceItem[] {
  const mdFiles = walkMarkdownFiles(DOCS_DIR);
  const items = mdFiles
    .map(readResourceFile)
    .filter((item): item is ResourceItem => item !== null);

  return items.sort((a, b) => {
    const rankDiff = extractLevelRank(a.level) - extractLevelRank(b.level);
    if (rankDiff !== 0) return rankDiff;
    if (a.order !== b.order) return a.order - b.order;
    return a.title.localeCompare(b.title, "es");
  });
}

/**
 * Agrupa dinámicamente todos los recursos por el campo `level` del Frontmatter,
 * independientemente de la carpeta física en /docs/.
 */
export function getResourcesGroupedByLevel(): ResourceLevelGroup[] {
  const all = getAllResources();
  const groupMap = new Map<string, ResourceItem[]>();

  for (const item of all) {
    const existing = groupMap.get(item.level) ?? [];
    existing.push(item);
    groupMap.set(item.level, existing);
  }

  return Array.from(groupMap.entries())
    .map(([level, items]) => ({
      level,
      levelRank: extractLevelRank(level),
      items: items.sort((a, b) => a.order - b.order),
    }))
    .sort((a, b) => {
      if (a.levelRank !== b.levelRank) return a.levelRank - b.levelRank;
      return a.level.localeCompare(b.level, "es");
    });
}

/**
 * Obtiene un recurso específico por su tema y slug para las rutas estáticas
 * `/recursos/[tema]/[slug]`.
 */
export function getResourceBySlug(
  topic: string,
  slug: string
): ResourceItem | null {
  const mdPath = path.join(DOCS_DIR, topic, `${slug}.md`);
  if (!fs.existsSync(mdPath)) return null;
  return readResourceFile(mdPath);
}

/**
 * Devuelve todos los parámetros estáticos `{ tema, slug }` para `generateStaticParams`.
 */
export function getAllResourceParams(): Array<{ tema: string; slug: string }> {
  return getAllResources().map((resource) => ({
    tema: resource.topic,
    slug: resource.slug,
  }));
}
