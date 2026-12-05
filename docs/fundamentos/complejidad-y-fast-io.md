---
title: "Complejidad Temporal y Fast I/O en C++"
level: "Nivel 0: Fundamentos C++ y Complejidad"
order: 1
description: "Cómo estimar si tu solución pasa el Time Limit (10^8 ops/seg) y configurar entrada/salida ultrarrápida para jueces online."
practiceLinks:
  - name: "CSES - Weird Algorithm"
    url: "https://cses.fi/problemset/task/1068"
  - name: "Codeforces - Watermelon"
    url: "https://codeforces.com/problemset/problem/4/A"
---

## ¿Por qué importa la complejidad temporal?

En programación competitiva (ICPC, Codeforces, CSES), los jueces ejecutan tu programa en servidores que procesan aproximadamente **$10^8$ operaciones elementales por segundo**. Antes de escribir una sola línea de código, debes mirar los límites de $N$ en el enunciado para saber qué complejidad necesitas.

| Límite de $N$ | Complejidad Máxima Segura | Ejemplos Típicos |
| :--- | :--- | :--- |
| $N \le 20$ | $O(2^N)$ o $O(N!)$ | Backtracking, Bitmasks |
| $N \le 500$ | $O(N^3)$ | Floyd-Warshall, DP en rangos |
| $N \le 5{,}000$ | $O(N^2)$ | Ciclos anidados, DP cuadrática |
| $N \le 10^5 - 10^6$ | $O(N \log N)$ u $O(N)$ | Sort, Binary Search, Two Pointers, DFS |
| $N \le 10^{18}$ | $O(\log N)$ u $O(1)$ | Exponenciación binaria, Fórmulas |

## Fast I/O en C++

Por defecto, `cin` y `cout` están sincronizados con `stdio` (`scanf`/`printf`), lo que los hace lentos cuando lees $10^5$ o $10^6$ enteros. Desactiva esa sincronización al inicio de `main()`:

```cpp
ios::sync_with_stdio(false);
cin.tie(nullptr);
```

> **Regla de oro:** Usa `'\n'` en lugar de `endl`. `endl` fuerza un *flush* del buffer en cada línea y puede causar **Time Limit Exceeded (TLE)** en problemas con mucha salida.

## Cuidado con el Overflow (`int` vs `long long`)

Un `int` de 32 bits solo soporta hasta $\approx 2.14 \times 10^9$. Si el problema suma valores hasta $10^9$ o multiplica dos números de $10^5$, ocurrirá **desbordamiento (overflow)**. Usa `long long` ($64$ bits, hasta $\approx 9.22 \times 10^{18}$) siempre que tengas dudas.
