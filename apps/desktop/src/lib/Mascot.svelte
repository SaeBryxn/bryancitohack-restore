<script lang="ts">
  // Bryancito: the pixel-art hacker that keeps you company while a Mac is revived.
  import { MASCOT_FRAMES, MASCOT_SPEED, MASCOT_W, MASCOT_H, type MascotState } from "./mascot";

  let { mood = "idle", scale = 4, caption = "", stack = false }: { mood?: MascotState; scale?: number; caption?: string; stack?: boolean } = $props();

  let i = $state(0);

  $effect(() => {
    const frames = MASCOT_FRAMES[mood];
    i = 0;
    const id = setInterval(() => (i = (i + 1) % frames.length), MASCOT_SPEED[mood]);
    return () => clearInterval(id);
  });

  // Merge horizontal runs of the same color into one rect per run.
  type Run = { x: number; y: number; w: number; c: string };
  const cache = new Map<string, Run[]>();
  function runs(rows: string[]): Run[] {
    const key = rows.join("|");
    const hit = cache.get(key);
    if (hit) return hit;
    const out: Run[] = [];
    rows.forEach((row, y) => {
      let x = 0;
      while (x < row.length) {
        const c = row[x];
        if (c === ".") { x++; continue; }
        let w = 1;
        while (row[x + w] === c) w++;
        out.push({ x, y, w, c });
        x += w;
      }
    });
    cache.set(key, out);
    return out;
  }

  let frame = $derived(runs(MASCOT_FRAMES[mood][i % MASCOT_FRAMES[mood].length]));
</script>

<div class="mascot" class:stack class:bob={mood === "idle"} class:hop={mood === "done"} aria-hidden={caption ? undefined : "true"}>
  <svg
    width={MASCOT_W * scale}
    height={MASCOT_H * scale}
    viewBox="0 0 {MASCOT_W} {MASCOT_H}"
    shape-rendering="crispEdges"
    role="img"
    aria-label={caption || "Bryancito"}
  >
    {#each frame as r}
      <rect x={r.x} y={r.y} width={r.w} height="1" fill="var(--m-{r.c.toLowerCase()})" />
    {/each}
  </svg>
  {#if caption}<div class="cap">{caption}</div>{/if}
</div>

<style>
  .mascot {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: 18px;
  }
  .mascot.stack {
    flex-direction: column;
    gap: 10px;
  }
  svg {
    display: block;
    image-rendering: pixelated;
  }
  .cap {
    font-family: var(--font-mono);
    font-size: 12.5px;
    color: var(--ink2);
    letter-spacing: 0.02em;
  }
  .stack .cap {
    text-align: center;
    color: var(--mut);
  }
  .bob svg {
    animation: m-bob 2.4s steps(2, jump-none) infinite;
  }
  .hop svg {
    animation: m-hop 0.84s steps(2, jump-none) infinite;
  }
  @keyframes m-bob {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-2px); }
  }
  @keyframes m-hop {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }
</style>
