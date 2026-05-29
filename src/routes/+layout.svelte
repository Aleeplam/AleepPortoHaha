<script lang="ts">
	import './layout.css';

	let { children } = $props();
</script>

<div class="relative min-h-screen overflow-x-hidden bg-[#050508] text-slate-200">
	<!-- Background Futuristic Ambience -->
	<div class="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
		<!-- Cyan Ambient Orb (Top Right) -->
		<div class="absolute -top-[10%] -right-[5%] w-[50vw] h-[50vw] max-w-[600px] rounded-full bg-[#00f0ff]/4 blur-[130px] animate-glow-pulse"></div>
		
		<!-- Blue Ambient Orb (Center Left) -->
		<div class="absolute top-[40%] -left-[10%] w-[60vw] h-[60vw] max-w-[700px] rounded-full bg-[#3b82f6]/3 blur-[150px]" style="animation: float 10s ease-in-out infinite;"></div>
		
		<!-- Subtle Cyber Overlay Grid -->
		<div class="absolute inset-0 cyber-grid cyber-radial-mask opacity-15"></div>
	</div>

	<!-- Global Content Container -->
	<div class="relative z-10 w-full min-h-screen flex flex-col">
		{@render children()}
	</div>
</div>
