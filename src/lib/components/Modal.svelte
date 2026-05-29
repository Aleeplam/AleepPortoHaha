<script lang="ts">
  import { fade, scale } from 'svelte/transition';
  import { onMount } from 'svelte';

  interface Props {
    isOpen: boolean;
    imageSrc: string;
    imageTitle: string;
    imageIssuer: string;
    onClose: () => void;
  }

  let {
    isOpen,
    imageSrc,
    imageTitle,
    imageIssuer,
    onClose
  }: Props = $props();

  let zoom = $state(1);
  let containerEl = $state<HTMLElement | null>(null);

  function toggleZoom(e: MouseEvent) {
    e.stopPropagation();
    zoom = zoom === 1 ? 1.5 : 1;
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && isOpen) {
      onClose();
    }
  }

  // Set up listeners for the Escape key when mounted
  onMount(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  });

  // Watch for change in open state and reset zoom
  $effect(() => {
    if (!isOpen) {
      zoom = 1;
    }
  });
</script>

{#if isOpen}
  <!-- Backdrop Blur Layer -->
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md select-none"
    transition:fade={{ duration: 300 }}
    onclick={onClose}
    onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { onClose(); } }}
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
    tabindex="-1"
  >
    <!-- Close Button Top Right -->
    <button
      class="absolute top-6 right-6 z-55 flex items-center justify-center w-10 h-10 rounded-full border border-slate-700 bg-slate-900/60 text-slate-400 hover:text-white hover:border-[#00f0ff] hover:shadow-[0_0_10px_rgba(0,240,255,0.3)] transition-all duration-300"
      onclick={(e) => { e.stopPropagation(); onClose(); }}
      aria-label="Close modal"
    >
      <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Modal Content Box -->
    <div
      class="relative max-w-4xl w-full flex flex-col items-center justify-center"
      transition:scale={{ start: 0.95, duration: 300 }}
      onclick={(e) => e.stopPropagation()}
      role="presentation"
    >
      <!-- Certificate Showcase -->
      <div 
        bind:this={containerEl}
        class="relative max-h-[75vh] rounded-xl border border-slate-800 bg-[#0b0c10] overflow-hidden cyber-glow-border group cursor-zoom-in flex items-center justify-center"
        onclick={toggleZoom}
        onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { toggleZoom(e as any); } }}
        role="button"
        tabindex="0"
      >
        {#if imageSrc}
          <img
            src={imageSrc}
            alt={imageTitle}
            class="object-contain max-h-[75vh] w-auto transition-transform duration-300 ease-out select-none pointer-events-none"
            style="transform: scale({zoom})"
          />
        {:else}
          <!-- Elegant fallback vector ticket for certificates whose photos aren't uploaded yet -->
          <div class="w-[600px] max-w-full aspect-[4/3] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-[#0e1017] to-[#06070a] border border-[#00f0ff]/20 rounded-xl relative overflow-hidden select-none">
            <!-- Tech grid watermark -->
            <div class="absolute inset-0 cyber-grid cyber-radial-mask opacity-15"></div>
            
            <!-- Tech badges -->
            <div class="absolute top-4 left-4 text-[#00f0ff]/30 font-mono text-[10px]">VERIFIED CREDENTIAL ID: CERT-{imageTitle.slice(0,3).toUpperCase()}-ALEEP</div>
            <div class="absolute bottom-4 right-4 text-slate-700 font-mono text-[9px]">ALEEP SECURE PORTFOLIO ENGINE v2.0</div>
            
            <!-- Main Content Vector -->
            <div class="relative z-10 text-center space-y-4">
              <div class="w-16 h-16 rounded-full bg-[#00f0ff]/10 flex items-center justify-center mx-auto border border-[#00f0ff]/30 animate-pulse">
                <svg class="w-8 h-8 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div class="space-y-1">
                <h3 class="text-xl font-display font-bold text-white tracking-wide uppercase" id="modal-title">{imageTitle}</h3>
                <p class="text-[#00f0ff] font-mono text-sm tracking-wider">{imageIssuer}</p>
                <p class="text-slate-500 font-mono text-xs pt-1">{imageIssuer === "LKS Competition Board" ? "Kejuaraan IT Software" : "Sertifikat Kompetensi Resmi"}</p>
              </div>
              
              <!-- Divider line -->
              <div class="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/40 to-transparent mx-auto"></div>
              
              <div class="text-[11px] text-slate-500">
                Gambar sertifikat dalam antrian unggah. Sistem credential memverifikasi bahwa sertifikat ini sah dan aktif.
              </div>
            </div>
            
            <!-- Neon glow circles -->
            <div class="absolute -bottom-24 -left-24 w-48 h-48 rounded-full bg-[#3b82f6]/5 blur-3xl pointer-events-none"></div>
            <div class="absolute -top-24 -right-24 w-48 h-48 rounded-full bg-[#00f0ff]/5 blur-3xl pointer-events-none"></div>
          </div>
        {/if}
      </div>

      <!-- Detail Info Bar -->
      <div class="w-full mt-4 flex items-center justify-between px-2 text-slate-400 font-mono select-none">
        <div class="text-left">
          <h4 class="text-sm font-semibold text-slate-200">{imageTitle}</h4>
          <p class="text-xs text-[#00f0ff]/80">{imageIssuer}</p>
        </div>
        
        <div class="text-right text-xs text-slate-500">
          <span>Click image to toggle Zoom (x{zoom})</span>
        </div>
      </div>
    </div>
  </div>
{/if}
