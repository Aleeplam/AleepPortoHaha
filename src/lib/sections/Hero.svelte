<script lang="ts">
  import { onMount } from 'svelte';
  import MatrixCanvas from '$lib/components/MatrixCanvas.svelte';
  import Button from '$lib/components/Button.svelte';
  import { profile } from '$lib/data/profile';

  let currentTitleIndex = $state(0);
  let currentText = $state('');
  let isDeleting = $state(false);
  let typingSpeed = $state(100);

  const titles = profile.titles;

  function tick() {
    const fullTxt = titles[currentTitleIndex];

    if (isDeleting) {
      currentText = fullTxt.substring(0, currentText.length - 1);
      typingSpeed = 40; // delete faster
    } else {
      currentText = fullTxt.substring(0, currentText.length + 1);
      typingSpeed = 100; // type slower
    }

    if (!isDeleting && currentText === fullTxt) {
      isDeleting = true;
      typingSpeed = 2000; // pause at full word
    } else if (isDeleting && currentText === '') {
      isDeleting = false;
      currentTitleIndex = (currentTitleIndex + 1) % titles.length;
      typingSpeed = 400; // brief pause before next word
    }
  }

  onMount(() => {
    let timer = setTimeout(function run() {
      tick();
      timer = setTimeout(run, typingSpeed);
    }, typingSpeed);

    return () => clearTimeout(timer);
  });

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section
  id="home"
  class="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden"
>
  <!-- Active Interactive Particle Network Hook -->
  <MatrixCanvas />

  <!-- Soft Ambient Overlay -->
  <div class="absolute inset-0 bg-gradient-to-b from-[#050508]/10 via-[#050508]/40 to-[#050508] pointer-events-none"></div>

  <div class="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-8 select-none">
    <!-- Visual Subtitle Tag -->
    <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00f0ff]/20 bg-[#00f0ff]/5 text-xs font-mono text-[#00f0ff] uppercase tracking-widest shadow-[0_0_10px_rgba(0,240,255,0.05)]">
      <span class="w-2 h-2 rounded-full bg-[#00f0ff] animate-ping"></span>
      ALEEP_SECURE_KERNEL_LOADED
    </div>

    <!-- Huge Typography Name -->
    <div class="space-y-4">
      <h1 class="text-6xl md:text-8xl font-display font-extrabold tracking-tight text-white leading-none">
    A L E E P
  </h1>
      
      <!-- Typing Role Animation -->
      <h2 class="text-xl md:text-3xl font-mono font-medium text-slate-400 min-h-[40px] flex items-center justify-center gap-1">
        <span>I am a</span>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#00f0ff] to-[#3b82f6] cyber-glow-text border-r-2 border-[#00f0ff] animate-typing-cursor pr-1">
          {currentText}
        </span>
      </h2>
    </div>

    <!-- Brief Pitch -->
    <p class="max-w-2xl mx-auto text-slate-400 text-sm md:text-base leading-relaxed tracking-wide font-sans">
      I focus on Backend Development with ASP.NET Web API, Android apps with Jetpack Compose, and Desktop applications.
    </p>

    <!-- Action Buttons -->
    <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
      <Button
        variant="accent"
        onclick={() => scrollToSection('projects')}
      >
        <span>Lihat Project Saya</span>
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </Button>
      
      <Button
        variant="secondary"
        onclick={() => scrollToSection('contact')}
      >
        <span>Hubungi Saya</span>
      </Button>
    </div>
  </div>

  <!-- Bottom Animated Down Arrow indicator -->
  <button
    type="button"
    class="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-slate-500 font-mono text-[10px] tracking-widest cursor-pointer opacity-70 hover:opacity-100 transition-opacity bg-transparent border-none outline-none focus:text-[#00f0ff]"
    onclick={() => scrollToSection('about')}
  >
    <span>SCROLL_DOWN</span>
    <svg class="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
    </svg>
  </button>
</section>
