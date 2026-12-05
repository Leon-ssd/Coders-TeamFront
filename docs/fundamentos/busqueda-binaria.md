---
title: "Búsqueda Binaria (Binary Search)"
level: "Nivel 1: Búsqueda, Greedy y Dos Punteros"
order: 1
description: "Divide el espacio de búsqueda a la mitad en cada paso: O(log N) sobre arreglos ordenados o funciones monótonas."
practiceLinks:
  - name: "CSES - Array Division"
    url: "https://cses.fi/problemset/task/1085"
  - name: "Codeforces EDU - Binary Search"
    url: "https://codeforces.com/edu/course/2/lesson/6"
---

## Idea Principal

La **Búsqueda Binaria** permite encontrar un valor o el punto de transición en un dominio ordenado en tiempo $O(\log N)$. En lugar de revisar elemento por elemento en $O(N)$, descartamos la mitad del rango en cada iteración.

Para $N = 10^9$, $\log_2(10^9) \approx 30$ pasos. ¡Solo 30 comparaciones!

## Búsqueda Binaria sobre la Respuesta (Binary Search on Answer)

Es una de las técnicas más frecuentes en regionales ICPC. Si te piden **"minimiza el máximo..."** o **"maximiza el mínimo..."**, pregúntate:

> *Si fijo un valor candidato $X$, ¿puedo verificar rápidamente si $X$ es válido mediante una función booleana `ok(X)`?*

Si la función `ok(X)` es **monótona** (por ejemplo: `false, false, false, true, true, true`), entonces el primer `true` se encuentra con búsqueda binaria:

$$
\text{mid} = l + \frac{r - l}{2}
$$

## Evitar Bugs Clásicos

1. **Overflow en `mid`:** Usa `l + (r - l) / 2` en vez de `(l + r) / 2`.
2. **Ciclos infinitos:** Define claramente tu invariante `[lo, hi]` o usa `lower_bound` / `upper_bound` de la STL cuando trabajes directamente sobre un `vector` ordenado.
