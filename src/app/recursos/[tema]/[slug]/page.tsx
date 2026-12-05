import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Clock, Layers } from "lucide-react";
import { getAllResourceParams, getResourceBySlug } from "@/lib/resources";
import { ResourceViewer } from "@/components/ResourceViewer";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllResourceParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tema: string; slug: string }>;
}): Promise<Metadata> {
  const { tema, slug } = await params;
  const resource = getResourceBySlug(tema, slug);

  if (!resource) {
    return {
      title: "Recurso no encontrado | Coders-Team",
    };
  }

  return {
    title: `${resource.title} | Coders-Team`,
    description: resource.description,
  };
}

export default async function ResourceDetailPage({
  params,
}: {
  params: Promise<{ tema: string; slug: string }>;
}) {
  const { tema, slug } = await params;
  const resource = getResourceBySlug(tema, slug);

  if (!resource) {
    notFound();
  }

  return (
    <div className="bg-tech-grid min-h-[calc(100vh-4rem)] py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#ruta-estudio"
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111827] px-3.5 py-2 text-xs font-medium text-[#cbd5e1] transition-colors hover:border-[#38bdf8]/50 hover:text-white sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver a la Ruta de Estudio</span>
          </Link>

          <Link
            href="/herramientas"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#3772b4]/45 bg-[#111827] px-3.5 py-2 font-mono text-xs font-semibold text-[#38bdf8] transition-colors hover:border-[#38bdf8] hover:text-white"
          >
            <span>Calculadora &amp; Cheat Sheet</span>
          </Link>
        </div>

        <header className="mb-8 space-y-4 rounded-2xl border border-[#3772b4]/40 bg-gradient-to-br from-[#1a2a41]/85 to-[#111827] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-1 text-[#38bdf8]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{resource.level}</span>
            </span>
            <span className="rounded-full border border-white/10 bg-[#090d16]/70 px-3 py-1 font-mono text-[#cbd5e1]">
              /docs/{resource.topic}/{resource.slug}.md
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[#cbd5e1]/80">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{resource.readingTimeMinutes} min</span>
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            {resource.title}
          </h1>

          {resource.description && (
            <p className="text-sm leading-relaxed text-[#cbd5e1] sm:text-base">
              {resource.description}
            </p>
          )}

          <div className="flex items-center gap-2 text-xs text-[#cbd5e1]/80">
            <BookOpen className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
            <span>
              Recurso oficial de la biblioteca abierta de Coders-Team
            </span>
          </div>
        </header>

        <ResourceViewer resource={resource} />
      </div>
    </div>
  );
}
