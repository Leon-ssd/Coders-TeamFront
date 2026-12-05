---
title: "Prefix Sums y Two Pointers"
level: "Nivel 1: Búsqueda, Greedy y Dos Punteros"
order: 2
description: "Responde consultas de suma en rangos en O(1) y resuelve subarreglos contiguos en tiempo lineal O(N)."
practiceLinks:
  - name: "CSES - Static Range Sum Queries"
    url: "https://cses.fi/problemset/task/1646"
  - name: "CSES - Subarray Sums I"
    url: "https://cses.fi/problemset/task/1660"
---

## Sumas de Prefijos (Prefix Sums)

Si el arreglo no cambia y necesitas responder $Q$ consultas de la suma en un rango $[l, r]$ ($1$-indexado), precalcula un arreglo `pref` donde:

$$
\text{pref}[i] = \sum_{j=1}^{i} a[j]
$$

Con esto, cualquier rango $[l, r]$ se calcula en **$O(1)$**:

$$
\text{suma}(l, r) = \text{pref}[r] - \text{pref}[l - 1]
$$

Complejidad total: **$O(N + Q)$** en lugar de $O(N \cdot Q)$.

## Dos Punteros (Two Pointers / Sliding Window)

Cuando todos los elementos del arreglo son **no negativos** ($a_i \ge 0$), al expandir el puntero derecho `r` la suma del rango `[l, r]` solo crece, y al avanzar el puntero izquierdo `l` la suma solo decrece.

Gracias a esta monotonía, tanto `l` como `r` avanzan como máximo $N$ veces cada uno, garantizando una complejidad lineal **$O(N)$** aunque veas un `while` dentro de un `for`.
