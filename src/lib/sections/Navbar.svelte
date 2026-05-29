<script lang="ts">
  import { onMount } from 'svelte';
  import { profile } from '$lib/data/profile';

  let activeSection = $state('home');
  let scrolled = $state(false);
  let mobileMenuOpen = $state(false);
  let scrollProgress = $state(0);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' }
  ];

  function handleScroll() {
    // 1. Manage scroll navbar styling state
    scrolled = window.scrollY > 20;

    // 2. Manage Scroll Progress Bar percentage
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    scrollProgress = height > 0 ? (winScroll / height) * 100 : 0;

    // 3. Highlight current active section in view
    const scrollPosition = window.scrollY + 160; // offset for nav height
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollPosition >= top && scrollPosition < bottom) {
          activeSection = item.id;
        }
      }
    }
  }

  function scrollToSection(id: string, e: MouseEvent) {
    e.preventDefault();
    mobileMenuOpen = false;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  onMount(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run immediately to evaluate initial position
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  });
</script>

<header
  class="fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b border-transparent {scrolled ? 'bg-[#050508]/70 backdrop-blur-md !border-slate-800/40 py-4' : 'py-6'}"
>
  <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
    <!-- Brand / Identity -->
    <a
      href="#home"
      class="flex items-center gap-2 group font-display font-bold tracking-widest text-lg text-white"
      onclick={(e) => scrollToSection('home', e)}
    >
      <span class="text-[#00f0ff] font-mono group-hover:cyber-glow-text transition-all duration-300">&lt;</span>
      <span class="hover:text-[#00f0ff] transition-colors duration-300">{profile.name}</span>
      <span class="text-[#3b82f6] font-mono group-hover:cyber-glow-blue-text transition-all duration-300">/&gt;</span>
    </a>

    <!-- Desktop Navigation Links -->
    <nav class="hidden md:flex items-center gap-1 bg-slate-900/25 border border-slate-800/40 rounded-full px-1.5 py-1 backdrop-blur-sm">
      {#each navItems as item}
        <a
          href="#{item.id}"
          class="relative px-4 py-1.5 rounded-full font-display text-xs tracking-wider uppercase font-medium transition-all duration-300 select-none"
          class:text-[#00f0ff]={activeSection === item.id}
          class:text-slate-400={activeSection !== item.id}
          class:hover:text-white={activeSection !== item.id}
          onclick={(e) => scrollToSection(item.id, e)}
        >
          <!-- active item capsule backdrop glow -->
          {#if activeSection === item.id}
            <span
              class="absolute inset-0 bg-[#00f0ff]/5 rounded-full border border-[#00f0ff]/20 shadow-[0_0_8px_rgba(0,240,255,0.05)]"
              style="z-index: -1;"
            ></span>
          {/if}
          {item.label}
        </a>
      {/each}
    </nav>

    <!-- Social Actions Desktop -->
    <div class="hidden md:flex items-center gap-4">
      <a
        href="#contact"
        onclick={(e) => scrollToSection('contact', e)}
        class="relative inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#00f0ff] border border-[#00f0ff]/20 hover:border-[#00f0ff] hover:bg-[#00f0ff]/5 px-4 py-2 rounded-lg transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)]"
      >
        <span class="w-1.5 h-1.5 rounded-full bg-[#00f0ff] animate-pulse"></span>
        HIRE_ALEEP
      </a>
    </div>

    <!-- Mobile Drawer Trigger Button -->
    <button
      class="md:hidden flex items-center justify-center w-10 h-10 rounded-lg border border-slate-800 text-slate-400 hover:text-white transition-colors"
      onclick={() => mobileMenuOpen = !mobileMenuOpen}
      aria-label="Toggle mobile menu"
    >
      {#if mobileMenuOpen}
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      {:else}
        <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      {/if}
    </button>
  </div>

  <!-- Realtime Scrolling Glow Progress Bar -->
  <div class="absolute bottom-0 left-0 w-full h-[1px] bg-slate-800/30">
    <div
      class="h-full bg-gradient-to-r from-[#3b82f6] to-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.8)] transition-all duration-100 ease-out"
      style="width: {scrollProgress}%"
    ></div>
  </div>

  <!-- Mobile Drawer Menu Dropdown -->
  {#if mobileMenuOpen}
    <div class="absolute top-full left-0 w-full bg-[#07080e]/95 backdrop-blur-xl border-b border-slate-800/80 md:hidden py-6 px-6 space-y-4 shadow-2xl animate-fade-in select-none">
      <nav class="flex flex-col gap-2">
        {#each navItems as item}
          <a
            href="#{item.id}"
            class="px-4 py-3 rounded-lg font-display text-sm font-semibold tracking-wider uppercase transition-colors {activeSection === item.id ? 'text-[#00f0ff] bg-[#00f0ff]/5' : 'text-slate-400'}"
            onclick={(e) => scrollToSection(item.id, e)}
          >
            {item.label}
          </a>
        {/each}
      </nav>
      
      <div class="pt-4 border-t border-slate-800/60 flex items-center justify-between">
        <span class="text-[10px] font-mono text-slate-500">SECURE CONNECT ESTABLISHED</span>
        <a
          href="#contact"
          onclick={(e) => scrollToSection('contact', e)}
          class="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#00f0ff] border border-[#00f0ff]/30 px-4 py-2 rounded-lg"
        >
          HIRE_ALEEP
        </a>
      </div>
    </div>
  {/if}
</header>
