<script lang="ts">
  import Terminal from '$lib/components/Terminal.svelte';
  import { profile } from '$lib/data/profile';
</script>

<section id="about" class="relative py-24 bg-[#050508]">
  <div class="max-w-7xl mx-auto px-6">
    <!-- Header visual -->
    <div class="flex items-center gap-4 mb-16 select-none">
      <div class="flex flex-col">
        <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">SYSTEM_IDENTIFICATION</span>
        <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
          About Me
        </h2>
      </div>
      <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
    </div>

    <!-- Main Content Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      
      <!-- Bio Narrative (Left Columns) -->
      <div class="lg:col-span-7 space-y-6 text-slate-400 font-sans">
        <h3 class="text-xl font-display font-bold text-white tracking-wide">
          IT student and developer focusing on backend, desktop, and Android
        </h3>
        
        <p class="leading-relaxed text-sm md:text-base">
          {profile.bio}
        </p>

        <!-- Stats Bar -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 select-none">
          {#each profile.stats as stat}
            <div class="p-4 rounded-xl border border-slate-800/80 bg-[#0c0d15]/80 text-center transition-all duration-300 hover:border-[#00f0ff]/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.04)]">
              <span class="block text-2xl md:text-3xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#3b82f6]">{stat.value}</span>
              <span class="block text-[9px] font-mono text-slate-500 uppercase tracking-widest mt-1.5 font-semibold">{stat.label}</span>
            </div>
          {/each}
        </div>
      </div>

      <!-- Interactive Mock Terminal on Right (5 Columns) -->
      <div class="lg:col-span-5 w-full">
        <Terminal />
      </div>

    </div>
  </div>
</section>