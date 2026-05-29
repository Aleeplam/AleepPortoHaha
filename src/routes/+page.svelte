<script lang="ts">
  import Navbar from '$lib/sections/Navbar.svelte';
  import Hero from '$lib/sections/Hero.svelte';
  import About from '$lib/sections/About.svelte';
  import Skills from '$lib/sections/Skills.svelte';
  import Projects from '$lib/sections/Projects.svelte';
  import Certificates from '$lib/sections/Certificates.svelte';
  import Achievements from '$lib/sections/Achievements.svelte';
  import Contact from '$lib/sections/Contact.svelte';
  import Footer from '$lib/sections/Footer.svelte';
</script>

<!-- Floating Header Navbar -->
<Navbar />

<!-- Core Page Body Frame -->
<main class="flex-grow">
  <Hero />
  <About />
  <Skills />
  <Projects />
  <Certificates />
  <Achievements />
  <Contact />
</main>

<!-- Systems Credit Footer -->
<Footer />
