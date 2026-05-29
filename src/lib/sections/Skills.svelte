<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import { skillCategories } from '$lib/data/skills';

  // Soft color mapping for tech categories
  const categoryGlows: Record<string, string> = {
    "Backend Development": "rgba(0, 240, 255, 0.08)", // Cyan
    "Mobile Development": "rgba(59, 130, 246, 0.08)", // Blue
    "Database Systems": "rgba(16, 185, 129, 0.08)", // Emerald
    "Development Tools": "rgba(245, 158, 11, 0.08)", // Amber
    "Cyber Security Interest": "rgba(239, 68, 68, 0.08)" // Red
  };

  const categoryTexts: Record<string, string> = {
    "Backend Development": "text-[#00f0ff]",
    "Mobile Development": "text-[#3b82f6]",
    "Database Systems": "text-emerald-400",
    "Development Tools": "text-amber-400",
    "Cyber Security Interest": "text-red-400"
  };

  const categoryBorders: Record<string, string> = {
    "Backend Development": "hover:border-[#00f0ff]/30",
    "Mobile Development": "hover:border-[#3b82f6]/30",
    "Database Systems": "hover:border-emerald-500/30",
    "Development Tools": "hover:border-amber-500/30",
    "Cyber Security Interest": "hover:border-red-500/30"
  };
</script>

<section id="skills" class="relative py-24 bg-[#0a0a0f] cyber-grid-dense">
  <div class="max-w-7xl mx-auto px-6">
    
    <!-- Section Header -->
    <div class="flex items-center gap-4 mb-16 select-none">
      <div class="flex flex-col">
        <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">CAPABILITIES_DATABASE</span>
        <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
          Technical Skills
        </h2>
      </div>
      <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
    </div>

    <!-- Skills Category Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {#each skillCategories as cat}
        <Card
          glowColor={categoryGlows[cat.category]}
          className="border-slate-800/80 transition-all duration-300 {categoryBorders[cat.category]}"
        >
          <div class="space-y-6">
            <!-- Category Title & Description -->
            <div class="space-y-2 select-none">
              <h3 class="text-lg font-display font-bold text-white tracking-wide flex items-center gap-2">
                <span class={categoryTexts[cat.category]}>■</span>
                {cat.category}
              </h3>
              <p class="text-xs text-slate-500 leading-relaxed font-sans">
                {cat.description}
              </p>
            </div>

            <!-- Category Skills List -->
            <div class="space-y-4">
              {#each cat.skills as skill}
                <div class="space-y-1.5 group/skill">
                  <!-- Skill Meta -->
                  <div class="flex items-center justify-between text-xs font-mono">
                    <span class="text-slate-300 group-hover/skill:text-white transition-colors">{skill.name}</span>
                    <span class="text-slate-500 font-semibold">{skill.level}%</span>
                  </div>

                  <!-- Progress Bar Container -->
                  <div class="h-1.5 w-full bg-[#05060b] rounded-full overflow-hidden border border-slate-900/60">
                    <!-- Progress Bar glow track -->
                    <div
                      class="h-full rounded-full transition-all duration-1000 ease-out"
                      style="
                        width: {skill.level}%;
                        background-color: var(--bar-glow, #00f0ff);
                        box-shadow: 0 0 10px var(--bar-glow, #00f0ff);
                        --bar-glow: {cat.category === 'Backend Development' ? '#00f0ff' : cat.category === 'Mobile Development' ? '#3b82f6' : cat.category === 'Database Systems' ? '#10b981' : cat.category === 'Development Tools' ? '#f59e0b' : '#ef4444'};
                      "
                    ></div>
                  </div>
                  
                  <!-- Soft hover descriptive helper -->
                  <p class="text-[10px] text-slate-500 font-sans leading-normal pl-1.5 border-l border-slate-800 hidden group-hover/skill:block animate-fade-in">
                    {skill.description}
                  </p>
                </div>
              {/each}
            </div>
          </div>
        </Card>
      {/each}
    </div>

  </div>
</section>