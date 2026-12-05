"use client";

import React, { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeHighlight from "rehype-highlight";
import { Check, Copy, Download, FileCode2, ExternalLink } from "lucide-react";
import type { ResourceItem } from "@/lib/resources";

interface ResourceViewerProps {
  resource: ResourceItem;
}

export function ResourceViewer({ resource }: ResourceViewerProps) {
  const [copiedCpp, setCopiedCpp] = useState(false);

  const handleCopyCpp = async () => {
    if (!resource.cppCode) return;
    try {
      await navigator.clipboard.writeText(resource.cppCode);
      setCopiedCpp(true);
      setTimeout(() => setCopiedCpp(false), 2000);
    } catch {
      // Fallback silencioso
    }
  };

  const handleDownloadCpp = () => {
    if (!resource.cppCode) return;
    const blob = new Blob([resource.cppCode], {
      type: "text/x-c++src;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${resource.slug}.cpp`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-10">
      {/* Teoría Markdown + KaTeX + Syntax Highlight */}
      <article className="rounded-2xl border border-[#3772b4]/35 bg-[#111827]/95 p-6 shadow-xl sm:p-8">
        <div className="prose-coders">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[rehypeKatex, rehypeHighlight]}
            components={{
              pre({ children, ...props }) {
                return (
                  <pre
                    role="region"
                    aria-label="Bloque de código"
                    tabIndex={0}
                    {...props}
                  >
                    {children}
                  </pre>
                );
              },
              a({ href, children, ...props }) {
                const isExternal =
                  typeof href === "string" && /^https?:\/\//.test(href);
                return (
                  <a
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    {...props}
                  >
                    {children}
                  </a>
                );
              },
            }}
          >
            {resource.markdownContent}
          </ReactMarkdown>
        </div>
      </article>

      {/* Implementación Oficial C++ (/library) */}
      {resource.cppCode && (
        <section
          aria-labelledby="cpp-implementation-heading"
          className="overflow-hidden rounded-2xl border border-[#38bdf8]/45 bg-[#0b1120] shadow-2xl shadow-black/50"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#1a2a41]/85 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#38bdf8]/35 bg-[#004596]/50 text-[#38bdf8]">
                <FileCode2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="cpp-implementation-heading"
                  className="text-base font-bold text-white sm:text-lg"
                >
                  Implementación Oficial C++ ({resource.cppPath})
                </h2>
                <p className="font-mono text-xs text-[#cbd5e1]/80">
                  Estándar C++20 · Lista para compilar y enviar en jueces ICPC
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyCpp}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#38bdf8]/40 bg-[#004596]/70 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004596] sm:text-sm"
              >
                {copiedCpp ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar código</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadCpp}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#111827] px-3.5 py-2 text-xs font-semibold text-[#cbd5e1] transition-colors hover:border-[#38bdf8] hover:text-white sm:text-sm"
              >
                <Download className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                <span>Descargar .cpp</span>
              </button>
            </div>
          </div>

          <pre
            role="region"
            aria-labelledby="cpp-implementation-heading"
            tabIndex={0}
            className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-[#e2e8f0] sm:text-sm"
          >
            <code>{resource.cppCode}</code>
          </pre>
        </section>
      )}

      {/* Problemas de Práctica recomendados */}
      {resource.practiceLinks.length > 0 && (
        <section
          aria-labelledby="practice-links-heading"
          className="rounded-2xl border border-[#3772b4]/35 bg-[#111827] p-6"
        >
          <h2
            id="practice-links-heading"
            className="text-lg font-bold text-white"
          >
            Problemas Recomendados para Practicar
          </h2>
          <p className="mt-1 text-sm text-[#cbd5e1]">
            Pon a prueba este algoritmo en jueces online oficiales:
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            {resource.practiceLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#3772b4]/50 bg-[#1a2a41]/60 px-4 py-2.5 text-sm font-semibold text-[#38bdf8] transition-colors hover:border-[#38bdf8] hover:text-white"
              >
                <span>{link.name}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
