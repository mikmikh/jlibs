import { JHeap } from "./JHeap.js";

export function dijkstra(start, graph) {
  const dists = {};
  const prev = {};
  const heap = new JHeap((lhs, rhs) => dists[lhs] < dists[rhs]);

  Object.keys(graph).forEach((u) => {
    dists[u] = u === start ? 0 : 1e9;
    heap.push(u);
  });

  while (heap.length() > 0) {
    const u = heap.pop();
    graph[u].forEach(([v, w]) => {
      const alt = dists[u] + w;
      if (alt < dists[v]) {
        dists[v] = alt;
        prev[v] = u;
        heap.remove(v);
        heap.push(v);
      }
    });
  }
  return { dists, prev };
}
