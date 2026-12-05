---
title: "Búsqueda en Profundidad (DFS)"
level: "Nivel 2: Grafos y Árboles"
order: 1
description: "Recorrido fundamental en grafos, detección de ciclos y conteo de componentes conexas."
practiceLinks:
  - name: "CSES - Counting Rooms"
    url: "https://cses.fi/problemset/task/1192"
  - name: "CSES - Building Roads"
    url: "https://cses.fi/problemset/task/1666"
---

## ¿Qué es DFS?

La **Búsqueda en Profundidad (Depth-First Search)** explora un grafo avanzando tan profundo como sea posible por cada rama antes de retroceder (*backtracking*). Se implementa de forma muy limpia mediante recursión o con una pila explícita (`stack`).

### Propiedades Clave
- **Complejidad Temporal:** $O(V + E)$, donde $V$ es el número de vértices (nodos) y $E$ el número de aristas.
- **Complejidad Espacial:** $O(V)$ para el arreglo `visited` y la pila de llamadas recursivas.
- **Aplicaciones directas en ICPC:**
  1. Contar **componentes conexas** en grafos o cuadrículas (grids).
  2. Detectar **ciclos** en grafos dirigidos y no dirigidos.
  3. Obtener **ordenamiento topológico** en DAGs.
  4. Calcular tamaños de subárboles y tiempos de entrada/salida (`tin` / `tout`).

## Representación del Grafo

Para $V \le 2 \times 10^5$, usa siempre **listas de adyacencia** (`vector<vector<int>> adj(n + 1)`), nunca una matriz de adyacencia que consumiría $O(V^2)$ de memoria y provocaría **Memory Limit Exceeded (MLE)**.

> **Nota sobre grids:** Cuando el problema entrega una matriz de $N \times M$ caracteres (como en *Counting Rooms*), no es necesario construir explícitamente la lista de adyacencia: basta iterar sobre los 4 desplazamientos `dx = {-1, 1, 0, 0}` y `dy = {0, 0, -1, 1}`.
