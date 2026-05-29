<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import { achievements } from '$lib/data/achievements';
</script>

<section id="achievements" class="relative py-24 bg-[#050508]">
  <div class="max-w-5xl mx-auto px-6">
    
    <!-- Section Header -->
    <div class="flex items-center gap-4 mb-20 select-none">
      <div class="flex flex-col">
        <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">TOURNAMENT_LOGS</span>
        <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
          Achievements
        </h2>
      </div>
      <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
    </div>

    <!-- Vertical Timeline -->
    <div class="relative pl-6 md:pl-0 border-l border-slate-800 md:border-l-0 md:after:content-[''] md:after:absolute md:after:top-0 md:after:bottom-0 md:after:left-1/2 md:after:-translate-x-1/2 md:after:w-[1px] md:after:bg-slate-800 select-none">
      {#each achievements as ach, index}
        <div class="relative mb-16 last:mb-0 md:flex md:justify-between items-center group">
          
          <!-- Glowing Node bullet in center of timeline -->
          <div class="absolute -left-[31px] md:left-1/2 md:-translate-x-1/2 top-4 w-4.5 h-4.5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center z-10 group-hover:border-[#00f0ff] group-hover:shadow-[0_0_10px_rgba(0,240,255,0.8)] transition-all duration-300">
            <span class="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse"></span>
          </div>

          <!-- Left Space (Desktop only) -->
          <div class="hidden md:block w-[45%] text-right font-mono text-xs pr-6" class:order-last={index % 2 === 0} class:text-left={index % 2 === 0} class:pl-6={index % 2 === 0} class:pr-0={index % 2 === 0}>
            <span class="text-[#00f0ff] font-semibold">{ach.date}</span>
            <span class="block text-slate-500 uppercase tracking-widest text-[9px] mt-1">{ach.level} CHAMPIONSHIP</span>
          </div>

          <!-- Timeline Card (Right Space / Main content) -->
          <div class="w-full md:w-[45%] group" class:order-first={index % 2 === 0}>
            <!-- Glowing Card containing award details -->
            <Card
              glowColor="rgba(0, 240, 255, 0.08)"
              className="border-slate-800/80 transition-all duration-300 hover:border-[#00f0ff]/30"
            >
              <div class="space-y-3">
                <!-- Award header / Badges -->
                <div class="flex items-center justify-between text-[10px] font-mono text-slate-500 select-none">
                  <span class="px-2 py-0.5 rounded-full border border-[#00f0ff]/20 bg-[#00f0ff]/5 tracking-wider text-[#00f0ff]">
                    {ach.rank}
                  </span>
                  <!-- Date on mobile/tablet screen -->
                  <span class="md:hidden text-slate-400">{ach.date}</span>
                </div>

                <!-- Award titles -->
                <div class="space-y-1">
                  <h3 class="text-lg font-display font-extrabold text-white tracking-wide leading-snug hover:text-[#00f0ff] transition-colors">
                    {ach.title}
                  </h3>
                  <p class="text-xs text-slate-500 font-mono">{ach.competition}</p>
                </div>

                <!-- Description -->
                <p class="text-xs text-slate-400 leading-relaxed font-sans">
                  {ach.description}
                </p>

                <!-- Tags row -->
                <div class="flex flex-wrap gap-1 pt-2 select-none">
                  {#each ach.tags as tag}
                    <span class="px-2 py-0.5 rounded bg-slate-950 border border-slate-900 text-[9px] font-mono text-slate-500 group-hover:text-white transition-colors">
                      #{tag}
                    </span>
                  {/each}
                </div>
              </div>
            </Card>
          </div>
        </div>
      {/each}
    </div>

  </div>
</section>