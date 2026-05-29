<script lang="ts">
  import { profile } from '$lib/data/profile';

  function scrollToTop(e: MouseEvent) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<footer class="relative py-12 bg-[#050508] border-t border-slate-900 select-none">
  <div class="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
    <!-- Brand / Identity -->
    <div class="flex items-center gap-1 font-mono text-[10px] text-slate-500">
      <span>ALEEP_CORE_SYS</span>
      <span>v2.4.0-STABLE</span>
    </div>

    <!-- Copyright / Info -->
    <div class="text-center md:text-left text-xs text-slate-500 font-sans">
      <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
      <span class="hidden md:inline mx-2">•</span>
      <span class="block md:inline mt-1 md:mt-0 text-[10px] font-mono text-slate-600">Built with SvelteKit & Tailwind CSS</span>
    </div>

    <!-- Back to top trigger -->
    <div>
      <a
        href="#home"
        onclick={scrollToTop}
        class="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-slate-800 bg-[#0d0e16]/40 text-slate-400 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all duration-300 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
        aria-label="Back to top"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </a>
    </div>
  </div>
</footer>
