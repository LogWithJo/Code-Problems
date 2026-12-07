interface BenchResult<T> {
  label: string;
  runs: number;
  avgMs: number;
  minMs: number;
  maxMs: number;
  lastResult: T;
}

export function benchMark<T>(
  label: string,
  fn: () => T,
  runs = 100,
  warmupRuns = 10,
): BenchResult<T> {
  // 1. Warmup (lets V8 JIT-compile hot paths)
  for (let i = 0; i < warmupRuns; i++) {
    fn();
  }

  // 2. Timed runs
  const times: number[] = new Array(runs);
  let lastResult!: T;

  for (let i = 0; i < runs; i++) {
    const start = performance.now();
    lastResult = fn();
    const end = performance.now();
    times[i] = end - start;
  }

  const total = times.reduce((sum, t) => sum + t, 0);
  const avgMs = total / runs;
  const minMs = Math.min(...times);
  const maxMs = Math.max(...times);

  console.table({
    [label]: {
      runs,
      'avg (ms)': Number(avgMs.toFixed(4)),
      'min (ms)': Number(minMs.toFixed(4)),
      'max (ms)': Number(maxMs.toFixed(4)),
    },
  });

  return { label, runs, avgMs, minMs, maxMs, lastResult };
}
