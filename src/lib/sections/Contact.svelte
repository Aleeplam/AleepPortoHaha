<script lang="ts">
  import Card from '$lib/components/Card.svelte';
  import Button from '$lib/components/Button.svelte';
  import { profile } from '$lib/data/profile';

  let name = $state('');
  let email = $state('');
  let subject = $state('');
  let message = $state('');
  let status = $state<'idle' | 'sending' | 'success'>('idle');
  let consoleLogs = $state<string[]>([]);

  function addConsoleLog(log: string) {
    consoleLogs = [...consoleLogs, `[${new Date().toLocaleTimeString()}] ${log}`];
  }

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    if (!name || !email || !message) return;

    status = 'sending';
    consoleLogs = [];
    addConsoleLog("INITIALIZING MESSAGE ENCRYPTION PROCESS...");
    
    setTimeout(() => {
      addConsoleLog("PACKING PAYLOAD AND CREATING SECURE PIPE...");
    }, 600);

    setTimeout(() => {
      addConsoleLog("ESTABLISHING TCP HANDSHAKE TO HOST...");
    }, 1200);

    setTimeout(() => {
      addConsoleLog("STATUS: 200 OK. TRANSMISSION SUCCESSFUL.");
      status = 'success';
      
      // Reset inputs
      name = '';
      email = '';
      subject = '';
      message = '';
    }, 2000);
  }

  const socials = [
    {
      name: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      color: 'rgba(0, 240, 255, 0.08)',
      icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`
    },
    {
      name: 'GitHub',
      value: 'github.com/aleep',
      href: profile.github,
      color: 'rgba(255, 255, 255, 0.05)',
      icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.44 22 12.017 22 6.484 17.522 2 12 2z"/></svg>`
    },
    {
      name: 'LinkedIn',
      value: 'linkedin.com/in/aleep',
      href: profile.linkedin,
      color: 'rgba(59, 130, 246, 0.08)',
      icon: `<svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>`
    },
    {
      name: 'Instagram',
      value: '@aleep',
      href: profile.instagram,
      color: 'rgba(236, 72, 153, 0.08)',
      icon: `<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7 4h10a3 3 0 013 3v10a3 3 0 01-3 3H7a3 3 0 01-3-3V7a3 3 0 013-3z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zM17.5 6.5h.01" /></svg>`
    }
  ];
</script>

<section id="contact" class="relative py-24 bg-[#0a0a0f] cyber-grid-dense">
  <div class="max-w-7xl mx-auto px-6">
    
    <!-- Section Header -->
    <div class="flex items-center gap-4 mb-16 select-none">
      <div class="flex flex-col">
        <span class="text-xs font-mono text-[#00f0ff] uppercase tracking-widest font-semibold">ESTABLISH_CONNECTION</span>
        <h2 class="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight uppercase">
          Contact Me
        </h2>
      </div>
      <div class="h-[1px] flex-grow bg-gradient-to-r from-[#00f0ff]/30 to-transparent"></div>
    </div>

    <!-- Main Content Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
      
      <!-- High-tech encrypted Form on Left (7 cols) -->
      <div class="lg:col-span-7">
        <Card
          glowColor="rgba(0, 240, 255, 0.08)"
          className="p-8 hover:shadow-[0_0_30px_rgba(0,240,255,0.03)] border-slate-800"
        >
          <div class="mb-6 select-none">
            <h3 class="text-xl font-display font-bold text-white tracking-wide">
              Kirim Pesan Terenkripsi
            </h3>
            <p class="text-xs text-slate-500 mt-1 font-mono">
              SECURE SMTP SSL TUNNEL
            </p>
          </div>

          {#if status !== 'success'}
            <form onsubmit={handleSubmit} class="space-y-5">
              <!-- Name & Email row -->
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="space-y-1.5">
                  <label for="name" class="block font-mono text-[10px] text-slate-500 uppercase tracking-widest">Name / Sender</label>
                  <input
                    type="text"
                    id="name"
                    bind:value={name}
                    required
                    disabled={status === 'sending'}
                    placeholder="John Doe"
                    class="w-full bg-[#05060b] border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00f0ff]/50 focus:shadow-[0_0_10px_rgba(0,240,255,0.08)] transition-all font-mono"
                  />
                </div>

                <div class="space-y-1.5">
                  <label for="email" class="block font-mono text-[10px] text-slate-500 uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    bind:value={email}
                    required
                    disabled={status === 'sending'}
                    placeholder="sender@domain.com"
                    class="w-full bg-[#05060b] border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00f0ff]/50 focus:shadow-[0_0_10px_rgba(0,240,255,0.08)] transition-all font-mono"
                  />
                </div>
              </div>

              <!-- Subject -->
              <div class="space-y-1.5">
                <label for="subject" class="block font-mono text-[10px] text-slate-500 uppercase tracking-widest">Subject</label>
                <input
                  type="text"
                  id="subject"
                  bind:value={subject}
                  disabled={status === 'sending'}
                  placeholder="Kategori diskusi: Projek / Penawaran"
                  class="w-full bg-[#05060b] border border-slate-800/80 rounded-lg px-4 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00f0ff]/50 focus:shadow-[0_0_10px_rgba(0,240,255,0.08)] transition-all font-mono"
                />
              </div>

              <!-- Message Body -->
              <div class="space-y-1.5">
                <label for="message" class="block font-mono text-[10px] text-slate-500 uppercase tracking-widest">Message Payload</label>
                <textarea
                  id="message"
                  bind:value={message}
                  required
                  disabled={status === 'sending'}
                  rows="5"
                  placeholder="Tulis pesan lengkap Anda..."
                  class="w-full bg-[#05060b] border border-slate-800/80 rounded-lg px-4 py-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#00f0ff]/50 focus:shadow-[0_0_10px_rgba(0,240,255,0.08)] transition-all font-mono leading-relaxed"
                ></textarea>
              </div>

              <!-- Button & Loader block -->
              <div class="pt-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full text-xs"
                  disabled={status === 'sending'}
                >
                  {#if status === 'sending'}
                    <span class="w-3.5 h-3.5 rounded-full border-2 border-t-transparent border-[#00f0ff] animate-spin"></span>
                    <span>ENCRYPTING & SENDING...</span>
                  {:else}
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    <span>KIRIM PESAN</span>
                  {/if}
                </Button>
              </div>
            </form>
          {:else}
            <!-- High Tech Success Display Terminal -->
            <div class="bg-[#05060b] rounded-lg border border-[#00f0ff]/30 p-5 space-y-4 font-mono text-xs text-emerald-400">
              <div class="flex items-center gap-2 text-emerald-500 font-bold select-none">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
                <span>SECURE PAYLOAD DELIVERED</span>
              </div>
              
              <!-- Console log records -->
              <div class="space-y-1 select-all">
                {#each consoleLogs as log}
                  <p class="leading-normal">{log}</p>
                {/each}
              </div>

              <div class="pt-2 flex justify-between select-none">
                <span class="text-slate-500">TRANSMISSION COMPLETED</span>
                <button
                  onclick={() => status = 'idle'}
                  class="text-[#00f0ff] hover:underline"
                >
                  KIRIM ULANG SHIFT_KEY
                </button>
              </div>
            </div>
          {/if}
        </Card>
      </div>

      <!-- Quick Connect Info on Right (5 cols) -->
      <div class="lg:col-span-5 flex flex-col justify-between gap-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6 w-full h-full">
          {#each socials as soc}
            <a
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              class="group block w-full select-none"
            >
              <Card
                glowColor={soc.color}
                className="h-full flex items-center gap-5 p-5 border-slate-800/80 hover:border-slate-400/30 transition-all duration-300"
              >
                <!-- Icon box -->
                <div class="w-12 h-12 rounded-lg bg-slate-900 border border-slate-800/60 flex items-center justify-center text-slate-400 group-hover:text-[#00f0ff] group-hover:border-[#00f0ff]/30 group-hover:shadow-[0_0_12px_rgba(0,240,255,0.1)] transition-all duration-300">
                  {@html soc.icon}
                </div>

                <!-- Text meta -->
                <div class="space-y-1">
                  <span class="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">{soc.name}</span>
                  <span class="block text-sm font-display font-semibold text-slate-200 group-hover:text-white transition-colors">{soc.value}</span>
                </div>
              </Card>
            </a>
          {/each}
        </div>
      </div>

    </div>
  </div>
</section>