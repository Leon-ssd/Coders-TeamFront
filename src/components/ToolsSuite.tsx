"use client";

import React, { useMemo, useState } from "react";
import {
  Calculator,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Copy,
  Check,
  Terminal,
  BookOpen,
} from "lucide-react";

type ToolTab = "calculator" | "cheatsheet";

const PRESET_NS = [
  { label: "N = 20", value: 20 },
  { label: "N = 500", value: 500 },
  { label: "N = 2,000", value: 2_000 },
  { label: "N = 10⁵", value: 100_000 },
  { label: "N = 10⁶", value: 1_000_000 },
  { label: "N = 10⁹", value: 1_000_000_000 },
  { label: "N = 10¹⁸", value: 1e18 },
];

const CPP_TEMPLATE = `#include <bits/stdc++.h>
using namespace std;

using ll = long long;
using pii = pair<int, int>;
using pll = pair<ll, ll>;

#define all(x) (x).begin(), (x).end()

int main() {
    // Fast I/O: imprescindible para entradas >= 10^5
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int t = 1;
    // cin >> t; // Descomenta para múltiples casos de prueba
    while (t--) {
        // Tu solución aquí
    }
    return 0;
}`;

const STL_CHEATSHEET = [
  {
    name: "vector<T>",
    complexity: "Acceso O(1) · push_back O(1)*",
    usage: "Arreglo dinámico y listas de adyacencia.",
  },
  {
    name: "set<T> / map<K,V>",
    complexity: "Insertar / Buscar O(log N)",
    usage: "Mantener elementos ordenados sin duplicados (árbol rojo-negro).",
  },
  {
    name: "unordered_map<K,V>",
    complexity: "O(1) prom. · O(N) peor caso",
    usage: "Conteo rápido; usa custom hash en Codeforces para evitar hacks.",
  },
  {
    name: "priority_queue<T>",
    complexity: "push / pop O(log N) · top O(1)",
    usage: "Heap máximo por defecto; clave para Dijkstra y problemas Greedy.",
  },
  {
    name: "queue<T> / deque<T>",
    complexity: "push / pop O(1)",
    usage: "BFS estándar (queue) y 0-1 BFS o sliding window (deque).",
  },
  {
    name: "sort(all(v))",
    complexity: "O(N log N)",
    usage: "Ordenamiento rápido (Introsort), base para Two Pointers y Binary Search.",
  },
];

interface ComplexityRow {
  notation: string;
  ops: number;
  example: string;
}

function factorialApprox(n: number): number {
  if (n > 20) return Number.POSITIVE_INFINITY;
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function formatOps(ops: number): string {
  if (!Number.isFinite(ops) || ops > 1e18) return "> 10¹⁸ ops";
  if (ops >= 1e9) return `~${(ops / 1e9).toFixed(1)} × 10⁹ ops`;
  if (ops >= 1e6) return `~${(ops / 1e6).toFixed(1)} × 10⁶ ops`;
  if (ops >= 1e3) return `~${Math.round(ops).toLocaleString("es-BO")} ops`;
  return `${Math.max(1, Math.round(ops))} ops`;
}

export function ToolsSuite({ compact = false }: { compact?: boolean }) {
  const [activeTab, setActiveTab] = useState<ToolTab>("calculator");
  const [nValue, setNValue] = useState<number>(100_000);
  const [customInput, setCustomInput] = useState<string>("100000");
  const [timeLimitSec, setTimeLimitSec] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  const opsBudget = timeLimitSec * 1e8;

  const complexityRows: ComplexityRow[] = useMemo(() => {
    const n = Math.max(1, nValue);
    return [
      { notation: "O(1)", ops: 1, example: "Fórmula directa / Hash" },
      { notation: "O(log N)", ops: Math.max(1, Math.log2(n)), example: "Binary Search / GCD" },
      { notation: "O(√N)", ops: Math.sqrt(n), example: "Divisores / Primalidad" },
      { notation: "O(N)", ops: n, example: "Recorrido lineal / Two Pointers / DFS" },
      {
        notation: "O(N log N)",
        ops: n * Math.max(1, Math.log2(n)),
        example: "Sort / Segment Tree / Dijkstra",
      },
      {
        notation: "O(N √N)",
        ops: n * Math.sqrt(n),
        example: "Algoritmo de Mo / Sqrt Decomposition",
      },
      { notation: "O(N²)", ops: n * n, example: "Dos ciclos anidados / Floyd 2D" },
      { notation: "O(N³)", ops: n * n * n, example: "Floyd-Warshall / Multiplicación matrices" },
      { notation: "O(2ᴺ)", ops: n > 60 ? Number.POSITIVE_INFINITY : Math.pow(2, n), example: "Subconjuntos / Bitmask DP" },
      { notation: "O(N!)", ops: factorialApprox(n), example: "Todas las permutaciones" },
    ];
  }, [nValue]);

  const handlePresetClick = (val: number) => {
    setNValue(val);
    setCustomInput(val >= 1e9 ? val.toExponential() : String(val));
  };

  const handleCustomNChange = (raw: string) => {
    setCustomInput(raw);
    const parsed = Number(raw.replace(/,/g, "").trim());
    if (Number.isFinite(parsed) && parsed >= 1) {
      setNValue(parsed);
    }
  };

  const handleCopyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(CPP_TEMPLATE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback silencioso si clipboard no está disponible
    }
  };

  return (
    <div className="space-y-5">
      {/* Selector de pestañas */}
      <div
        role="tablist"
        aria-label="Herramientas competitivas"
        className="inline-flex w-full flex-wrap gap-2 rounded-xl border border-[#3772b4]/30 bg-[#090d16] p-1.5 sm:w-auto"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "calculator"}
          onClick={() => setActiveTab("calculator")}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
            activeTab === "calculator"
              ? "bg-gradient-to-r from-[#004596] to-[#3772b4] text-white shadow"
              : "text-[#cbd5e1] hover:bg-[#1a2a41]/60 hover:text-white"
          }`}
        >
          <Calculator className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
          <span>Calculadora de Complejidad</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "cheatsheet"}
          onClick={() => setActiveTab("cheatsheet")}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
            activeTab === "cheatsheet"
              ? "bg-gradient-to-r from-[#004596] to-[#3772b4] text-white shadow"
              : "text-[#cbd5e1] hover:bg-[#1a2a41]/60 hover:text-white"
          }`}
        >
          <Terminal className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
          <span>Cheat Sheet C++</span>
        </button>
      </div>

      {activeTab === "calculator" ? (
        <div className="space-y-5">
          {/* Controles de entrada */}
          <div className="grid gap-4 rounded-xl border border-[#3772b4]/30 bg-[#090d16]/80 p-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="n-input"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#cbd5e1]"
              >
                Tamaño máximo de entrada (N)
              </label>
              <input
                id="n-input"
                type="text"
                inputMode="decimal"
                value={customInput}
                onChange={(e) => handleCustomNChange(e.target.value)}
                placeholder="Ej: 100000 o 1e5"
                className="w-full rounded-lg border border-[#3772b4]/45 bg-[#111827] px-3.5 py-2.5 font-mono text-sm text-white placeholder-[#cbd5e1]/40 focus:border-[#38bdf8] focus:outline-none"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {PRESET_NS.map((preset) => {
                  const active = Math.abs(nValue - preset.value) < 0.5;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handlePresetClick(preset.value)}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                        active
                          ? "border-[#38bdf8] bg-[#38bdf8]/15 text-[#38bdf8]"
                          : "border-white/10 bg-[#1a2a41]/50 text-[#cbd5e1] hover:border-[#3772b4] hover:text-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#cbd5e1]">
                Time Limit (Juez)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {[1, 2, 3].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => setTimeLimitSec(sec)}
                    className={`rounded-lg border py-2.5 font-mono text-sm font-semibold transition-all ${
                      timeLimitSec === sec
                        ? "border-[#38bdf8] bg-[#004596]/70 text-white"
                        : "border-white/10 bg-[#111827] text-[#cbd5e1] hover:border-[#3772b4]"
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
              <p className="mt-2 text-xs text-[#cbd5e1]/80">
                Presupuesto estimado:{" "}
                <span className="font-mono font-semibold text-[#38bdf8]">
                  ~{timeLimitSec} × 10⁸ ops
                </span>
              </p>
            </div>
          </div>

          {/* Tabla / Lista de resultados */}
          <div
            className={`grid gap-2.5 ${
              compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-2"
            }`}
          >
            {complexityRows.map((row) => {
              const ratio = row.ops / opsBudget;
              const isSafe = ratio <= 0.35;
              const isTight = ratio > 0.35 && ratio <= 1.0;

              return (
                <div
                  key={row.notation}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                    isSafe
                      ? "border-emerald-500/35 bg-emerald-950/20"
                      : isTight
                        ? "border-amber-500/40 bg-amber-950/20"
                        : "border-rose-500/30 bg-rose-950/20"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-bold text-white sm:text-base">
                        {row.notation}
                      </span>
                      <span className="truncate font-mono text-xs text-[#cbd5e1]/80">
                        ({formatOps(row.ops)})
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#cbd5e1]/85">
                      {row.example}
                    </p>
                  </div>

                  <div className="shrink-0">
                    {isSafe ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Accepted</span>
                      </span>
                    ) : isTight ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-semibold text-amber-300">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Ajustado</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300">
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>TLE</span>
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Plantilla Base Fast I/O */}
          <div className="rounded-xl border border-[#3772b4]/40 bg-[#090d16] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#1a2a41]/70 px-4 py-2.5">
              <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                template-icpc.cpp · Fast I/O + Tipos Seguros
              </span>
              <button
                type="button"
                onClick={handleCopyTemplate}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/40 bg-[#004596]/60 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004596]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                    <span>¡Copiado!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar plantilla</span>
                  </>
                )}
              </button>
            </div>
            <pre
              role="region"
              aria-label="Plantilla base de C++ competitivo"
              tabIndex={0}
              className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e2e8f0] sm:text-sm"
            >
              <code>{CPP_TEMPLATE}</code>
            </pre>
          </div>

          {/* Límites de Tipos de Datos */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-[#3772b4]/30 bg-[#090d16]/80 p-3.5">
              <p className="font-mono text-xs font-bold text-[#38bdf8]">
                int (32-bit)
              </p>
              <p className="mt-1 font-mono text-sm text-white">
                INT_MAX ≈ 2.14 × 10⁹
              </p>
              <p className="mt-1 text-xs text-[#cbd5e1]/80">
                Suficiente hasta N ≤ 10⁹, ¡cuidado al multiplicar!
              </p>
            </div>
            <div className="rounded-xl border border-[#3772b4]/30 bg-[#090d16]/80 p-3.5">
              <p className="font-mono text-xs font-bold text-[#f59e0b]">
                long long (64-bit)
              </p>
              <p className="mt-1 font-mono text-sm text-white">
                LLONG_MAX ≈ 9.22 × 10¹⁸
              </p>
              <p className="mt-1 text-xs text-[#cbd5e1]/80">
                Obligatorio para sumas grandes, prefix sums y multiplicaciones.
              </p>
            </div>
            <div className="rounded-xl border border-[#3772b4]/30 bg-[#090d16]/80 p-3.5">
              <p className="font-mono text-xs font-bold text-emerald-300">
                double / long double
              </p>
              <p className="mt-1 font-mono text-sm text-white">
                15–19 dígitos decimales
              </p>
              <p className="mt-1 text-xs text-[#cbd5e1]/80">
                Usa setprecision(10) &lt;&lt; fixed al imprimir flotantes.
              </p>
            </div>
          </div>

          {/* Tabla STL */}
          <div className="overflow-hidden rounded-xl border border-[#3772b4]/35 bg-[#090d16]">
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#1a2a41]/60 px-4 py-2.5">
              <BookOpen className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
              <h3 className="text-sm font-semibold text-white">
                Estructuras STL Esenciales
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-[#111827] text-[#cbd5e1]">
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      Estructura
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      Complejidad
                    </th>
                    <th scope="col" className="px-4 py-2.5 font-semibold">
                      Uso en ICPC
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {STL_CHEATSHEET.map((item) => (
                    <tr key={item.name} className="hover:bg-[#1a2a41]/35">
                      <td className="px-4 py-2.5 font-mono font-semibold text-[#38bdf8]">
                        {item.name}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-white">
                        {item.complexity}
                      </td>
                      <td className="px-4 py-2.5 text-[#cbd5e1]">
                        {item.usage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
