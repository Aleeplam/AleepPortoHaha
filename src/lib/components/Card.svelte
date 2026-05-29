<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    className?: string;
    glowColor?: string; // Custom glow tint, defaults to electric cyan
    onclick?: (e: MouseEvent) => void;
    children?: Snippet;
  }

  let {
    className = "",
    glowColor = "rgba(0, 240, 255, 0.08)",
    onclick = undefined,
    children
  }: Props = $props();

  let cardEl = $state<HTMLElement | null>(null);
  let mouseX = $state(0);
  let mouseY = $state(0);
  let isHovered = $state(false);

  function handleMouseMove(e: MouseEvent) {
    if (!cardEl) return;
    const rect = cardEl.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  }
</script>

<div
  bind:this={cardEl}
  onmousemove={handleMouseMove}
  onmouseenter={() => isHovered = true}
  onmouseleave={() => isHovered = false}
  {onclick}
  class="relative rounded-xl border border-slate-800/40 bg-[#0c0d15]/80 backdrop-blur-md p-6 overflow-hidden transition-all duration-500 hover:border-[#00f0ff]/30 hover:shadow-[0_0_30px_rgba(0,240,255,0.03)] {className}"
  role="presentation"
  style="
    --glow-color: {glowColor};
    --mouse-x: {mouseX}px;
    --mouse-y: {mouseY}px;
  "
>
  <!-- Cyber tick elements inside cards -->
  <span class="absolute top-0 right-8 w-4 h-[1px] bg-gradient-to-r from-transparent to-[#00f0ff]/30"></span>
  <span class="absolute bottom-4 left-0 w-[1px] h-4 bg-gradient-to-b from-[#00f0ff]/30 to-transparent"></span>
  
  <!-- Interactive radial glow gradient that follows the mouse -->
  <div
    class="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
    class:opacity-100={isHovered}
    style="
      background: radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), var(--glow-color), transparent 80%);
    "
  ></div>

  <!-- Inner Content -->
  <div class="relative z-10 h-full flex flex-col">
    {@render children?.()}
  </div>
</div>