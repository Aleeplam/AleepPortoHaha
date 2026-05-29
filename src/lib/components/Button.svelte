<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    variant?: 'primary' | 'secondary' | 'accent';
    href?: string;
    onclick?: (e: MouseEvent) => void;
    className?: string;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    children?: Snippet;
    [key: string]: any;
  }

  let {
    variant = 'primary',
    href = undefined,
    onclick = undefined,
    className = '',
    type = 'button',
    disabled = false,
    children,
    ...restProps
  }: Props = $props();

  const baseStyles = "inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 select-none cursor-pointer focus:outline-none";
  
  const variantStyles = {
    primary: "bg-[#00f0ff] text-slate-950 border border-[#00f0ff]/50 shadow-[0_0_15px_rgba(0,240,255,0.25)] hover:bg-[#00d8e6] hover:shadow-[0_0_25px_rgba(0,240,255,0.5)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
    secondary: "bg-slate-950/80 text-slate-300 border border-slate-800/80 hover:border-[#00f0ff]/40 hover:text-[#00f0ff] hover:shadow-[0_0_15px_rgba(0,240,255,0.1)] active:scale-95 disabled:opacity-50 disabled:pointer-events-none",
    accent: "bg-gradient-to-r from-[#00f0ff] to-[#3b82f6] text-white border border-[#00f0ff]/30 shadow-[0_0_20px_rgba(0,240,255,0.2)] hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
  };

  const combinedClasses = $derived(
    `${baseStyles} ${variantStyles[variant]} ${className}`
  );
</script>

{#if href}
  <a
    {href}
    class={combinedClasses}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button
    {type}
    {disabled}
    {onclick}
    class={combinedClasses}
    {...restProps}
  >
    {@render children?.()}
  </button>
{/if}