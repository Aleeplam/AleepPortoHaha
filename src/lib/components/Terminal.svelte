<script lang="ts">
  import { profile } from '$lib/data/profile';
  import { skillCategories } from '$lib/data/skills';

  let activeTab = $state<'about' | 'skills' | 'diagnostics'>('about');

  const tabs = [
    { id: 'about' as const, label: 'about.sh' },
    { id: 'skills' as const, label: 'skills.json' },
    { id: 'diagnostics' as const, label: 'diagnostics.log' }
  ];

  // Helper for JSON syntax highlight rendering
  const formattedSkillsJson = $derived(
    JSON.stringify(
      {
        developer: profile.name,
        specialties: ["ASP.NET Web API", "Jetpack Compose"],
        stack: skillCategories.reduce((acc, cat) => {
          acc[cat.category] = cat.skills.map(s => `${s.name} (${s.level}%)`);
          return acc;
        }, {} as Record<string, string[]>)
      },
      null,
      2
    )
  );
</script>

<div class="w-full rounded-xl border border-slate-800 bg-[#07080e]/95 shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden font-mono text-xs text-slate-300">
  <!-- Terminal Title Bar Header -->
  <div class="flex items-center justify-between px-4 py-3 bg-[#0d0e15] border-b border-slate-800/80 select-none">
    <!-- Close/Minimize/Maximize dots -->
    <div class="flex items-center gap-1.5">
      <span class="w-2.5 h-2.5 rounded-full bg-[#ef4444]/70 border border-[#ef4444]/40"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-[#f59e0b]/70 border border-[#f59e0b]/40"></span>
      <span class="w-2.5 h-2.5 rounded-full bg-[#10b981]/70 border border-[#10b981]/40"></span>
    </div>

    <!-- Active title -->
    <div class="text-[10px] text-slate-500 tracking-wider font-semibold uppercase">
      aleep@secure-kernel:~
    </div>

    <!-- Right alignment spacer -->
    <div class="w-12"></div>
  </div>

  <!-- Terminal Tab Navigation -->
  <div class="flex bg-[#090a10] border-b border-slate-800/40 select-none">
    {#each tabs as tab}
      <button
        onclick={() => activeTab = tab.id}
        class="px-4 py-2 border-r border-slate-800/60 font-semibold transition-all duration-300 relative text-[10px] tracking-wider uppercase
          {activeTab === tab.id ? 'bg-[#07080e] text-[#00f0ff] border-t-2 border-t-[#00f0ff]' : 'text-slate-500 hover:text-slate-300 hover:bg-[#07080e]/50'}"
      >
        {tab.label}
      </button>
    {/each}
  </div>

  <!-- Terminal Display Screen Content -->
  <div class="p-6 h-[260px] overflow-y-auto leading-relaxed select-text select-all">
    {#if activeTab === 'about'}
      <div class="space-y-4">
        <div>
          <span class="text-[#00f0ff]">$</span> <span class="text-slate-400">./about.sh --verbose</span>
        </div>
        <div class="text-[#10b981] font-bold">
          [LOADER] INITIALIZING DECRYPTED PROFILE NARRATIVE...
        </div>
        <div class="pl-3 border-l-2 border-[#10b981]/40 text-slate-300 italic">
          "{profile.bio}"
        </div>
        <div class="text-slate-500 text-[10px] tracking-wide uppercase pt-2">
          IDENTITY LOADED STABLE - SSL VERIFIED
        </div>
      </div>
    {:else if activeTab === 'skills'}
      <div class="space-y-4">
        <div>
          <span class="text-[#3b82f6]">$</span> <span class="text-slate-400">cat skills.json</span>
        </div>
        <pre class="text-slate-300 select-all overflow-x-auto whitespace-pre-wrap"><code class="block text-emerald-400">{formattedSkillsJson}</code></pre>
      </div>
    {:else if activeTab === 'diagnostics'}
      <div class="space-y-2 text-[11px] text-slate-400 font-sans">
        <div class="font-mono">
          <span class="text-red-400">$</span> <span class="text-slate-400">tail -n 10 diagnostics.log</span>
        </div>
        <div class="space-y-1 font-mono pt-1 text-slate-400">
          <p><span class="text-slate-600">[01.15.16]</span> <span class="text-[#00f0ff]">[SYSTEM]</span> SVELTE_5_RUNE_ENGINE_ONLINE</p>
          <p><span class="text-slate-600">[01.15.16]</span> <span class="text-emerald-400">[COMPILER]</span> VITE_HOT_RELOADER_STABLE</p>
          <p><span class="text-slate-600">[01.15.17]</span> <span class="text-[#3b82f6]">[SECURITY]</span> CUSTOM_ROUTER_JWT_FILTER_INTEGRITY_100</p>
          <p><span class="text-slate-600">[01.15.17]</span> <span class="text-amber-500">[NETWORK]</span> SECURE SMTP SSL PIPE: TUNNEL ESTABLISHED</p>
          <p><span class="text-slate-600">[01.15.18]</span> <span class="text-purple-400">[MEMORY]</span> SHARDSALLOC: 0 LEAKS (GC_OPTIMIZED)</p>
          <p class="text-[#00f0ff] font-bold"><span class="text-slate-600">[01.15.18]</span> [STATUS] ALEEP PORTFOLIO v2.4.0 FULLY OPERATIONAL</p>
        </div>
      </div>
    {/if}
  </div>
</div>