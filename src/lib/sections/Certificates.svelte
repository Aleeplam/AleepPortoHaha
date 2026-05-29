<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import Modal from '$lib/components/Modal.svelte';
  import { certificates, type Certificate } from '$lib/data/certificates';

  let isModalOpen = $state(false);
  let selectedCert = $state<Certificate | null>(null);

  function openCertificate(cert: Certificate) {
    selectedCert = cert;
    isModalOpen = true;
  }

  function closeModal() {
    isModalOpen = false;
  }
</script>

<section id="certificates" class="relative py-24 bg-[#0a0a0f] cyber-grid">
  <div class="max-w-7xl mx-auto px-6">
    
    <!-- Section Header -->
    <div class="flex items-center gap-4 mb-16 select-none">
      <div class="flex flex-col">
        <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">VERIFIED_CREDENTIALS</span>
        <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
          Certificates
        </h2>
      </div>
      <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
    </div>

    <!-- Responsive Grid Gallery -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each certificates as cert}
        <div
          class="group cursor-pointer select-none"
          onclick={() => openCertificate(cert)}
          role="presentation"
        >
          <Card
            glowColor="rgba(0, 240, 255, 0.08)"
            className="h-full flex flex-col justify-between p-0 overflow-hidden hover:-translate-y-1 transition-all duration-300"
          >
            <!-- Image Area / Fallback Area -->
            <div class="relative aspect-[4/3] w-full bg-[#07080e] overflow-hidden border-b border-slate-800/50 flex items-center justify-center">
              {#if cert.image}
                <img
                  src={cert.image}
                  alt={cert.title}
                  loading="lazy"
                  class="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
              {:else}
                <!-- Beautiful Ticket Fallback graphic in thumbnail scale -->
                <div class="absolute inset-0 flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#0e1017] to-[#050609] select-none text-center">
                  <div class="w-10 h-10 rounded-full bg-[#00f0ff]/10 flex items-center justify-center mb-2 border border-[#00f0ff]/20">
                    <svg class="w-5 h-5 text-[#00f0ff]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span class="block text-[10px] font-mono text-slate-500 tracking-wider uppercase font-semibold">VERIFIED_CREDENTIAL</span>
                  <span class="block text-xs font-display font-extrabold text-white mt-1 px-3 truncate max-w-full">{cert.title}</span>
                  <span class="block text-[9px] font-mono text-[#00f0ff] mt-0.5">{cert.issuer}</span>
                </div>
              {/if}
            </div>

            <!-- Content footer in card -->
            <div class="p-6 space-y-4">
              <div class="space-y-1">
                <span class="block text-[9px] font-mono text-slate-500">{cert.date}</span>
                <h3 class="text-base font-display font-bold text-white tracking-wide group-hover:text-[#00f0ff] transition-colors leading-tight">
                  {cert.title}
                </h3>
              </div>
              
              <div class="flex flex-wrap gap-1 select-none">
                {#each cert.tags || [] as tag}
                  <span class="px-2 py-0.5 rounded bg-slate-950 border border-slate-900 text-[9px] font-mono text-slate-400 group-hover:text-white transition-colors">
                    {tag}
                  </span>
                {/each}
              </div>
            </div>
          </Card>
        </div>
      {/each}
    </div>

  </div>
</section>

<!-- Lightbox Zoom Modal Component -->
<Modal
  isOpen={isModalOpen}
  imageSrc={selectedCert?.image || ''}
  imageTitle={selectedCert?.title || ''}
  imageIssuer={selectedCert?.issuer || ''}
  onClose={closeModal}
/>