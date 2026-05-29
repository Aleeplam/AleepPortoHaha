<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import Button from '$lib/components/Button.svelte';
  import { projects } from '$lib/data/projects';

  let selectedCategory = $state<'all' | 'backend' | 'android' | 'security'>('all');

  // Reactively filter projects using Svelte 5 runes
  const filteredProjects = $derived(
    selectedCategory === 'all'
      ? projects
      : projects.filter(p => p.category === selectedCategory)
  );

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'backend', label: 'Backend APIs' },
    { id: 'android', label: 'Android Apps' },
    { id: 'security', label: 'Security & Python' }
  ] as const;
</script>

<section id="projects" class="relative py-24 bg-[#050508]">
  <div class="max-w-7xl mx-auto px-6">
    
    <!-- Section Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 select-none">
      <div class="flex items-center gap-4 flex-grow">
        <div class="flex flex-col">
          <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">PORTFOLIO_DEPLOYMENTS</span>
          <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
            Featured Projects
          </h2>
        </div>
        <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
      </div>

      <!-- Reactive Category Filter Bar -->
      <div class="flex flex-wrap gap-2 bg-slate-950/60 border border-slate-800/60 p-1.5 rounded-xl backdrop-blur-sm self-start">
        {#each categories as cat}
          <button
            onclick={() => selectedCategory = cat.id}
            class="px-4 py-2 rounded-lg font-display text-xs font-medium tracking-wider uppercase transition-all duration-300 {selectedCategory === cat.id ? 'bg-[#00f0ff]/10 text-[#00f0ff] border border-[#00f0ff]/20' : 'text-slate-400 hover:text-white'}"
          >
            {cat.label}
          </button>
        {/each}
      </div>
    </div>

    <!-- Dynamic Projects Card Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {#each filteredProjects as project (project.id)}
        <Card
          glowColor="rgba(0, 240, 255, 0.07)"
          className="flex flex-col justify-between h-full"
        >
          <!-- Project Content Header -->
          <div class="space-y-4">
            <!-- Icon/Tag label -->
            <div class="flex items-center justify-between text-[10px] font-mono text-slate-500 select-none">
              <span class="tracking-widest uppercase">ID: {project.id.toUpperCase()}</span>
              <span class="px-2 py-0.5 rounded-full border border-slate-800/80 bg-slate-900/60 tracking-wider text-slate-400">
                {project.category.toUpperCase()}
              </span>
            </div>

            <!-- Title & Description -->
            <div class="space-y-2">
              <h3 class="text-2xl font-display font-extrabold text-white tracking-wide hover:text-[#00f0ff] transition-colors">
                {project.title}
              </h3>
              <p class="text-sm text-slate-400 leading-relaxed font-sans">
                {project.description}
              </p>
            </div>

            <!-- Custom Core Features Showcase -->
            <div class="space-y-2 pt-2">
              <h4 class="text-[11px] font-mono text-slate-400 tracking-wider uppercase select-none">Core Implementation:</h4>
              <ul class="space-y-1.5 pl-1.5 text-xs text-slate-400 font-sans">
                {#each project.features as feature}
                  <li class="flex items-start gap-2">
                    <span class="text-[#00f0ff] mt-0.5 select-none font-mono">▸</span>
                    <span>{feature}</span>
                  </li>
                {/each}
              </ul>
            </div>
          </div>

          <!-- Project Technology Foot & Actions -->
          <div class="mt-8 pt-6 border-t border-slate-800/60 space-y-6">
            <!-- Tech tag list -->
            <div class="flex flex-wrap gap-1.5 select-none">
              {#each project.techStack as tech}
                <span class="px-2.5 py-1 rounded bg-[#0d0f17] border border-slate-800/80 text-[10px] font-mono text-[#00f0ff] tracking-wide">
                  {tech}
                </span>
              {/each}
            </div>

            <!-- Links Row -->
            <div class="flex items-center gap-3">
              <Button
                variant="primary"
                href={project.githubUrl}
                className="w-full text-xs"
              >
                <span>Source Code</span>
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </Button>
              
              {#if project.demoUrl}
                <Button
                  variant="secondary"
                  href={project.demoUrl}
                  className="w-full text-xs"
                >
                  <span>Live Demo</span>
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Button>
              {/if}
            </div>
          </div>
        </Card>
      {/each}
    </div>

  </div>
</section>
