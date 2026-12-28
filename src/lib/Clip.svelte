<script lang="ts">
	import Pause from '@lucide/svelte/icons/pause';
	import Play from '@lucide/svelte/icons/play';

	type Props = { name: string; site: string; video: string; still: string; alt: string };
	let { name, site, video, still, alt }: Props = $props();

	let player: HTMLVideoElement;
	let playing = $state(false);
	let stopped = false; // by the visitor, so scrolling must not start it again

	const play = () => player.play().catch(() => {}); // a browser that saves data or battery may refuse
	function toggle() {
		stopped = playing;
		if (playing) player.pause();
		else play();
	}

	// Set here and not on the tag: there, Svelte sets it again when the play button changes, which reloads the clip and stops it.
	$effect(() => {
		player.src = video;
	});

	// Plays only while it is on the screen, and never by itself for people who ask for less movement.
	$effect(() => {
		stopped = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const watch = new IntersectionObserver((changes) => (changes.at(-1)?.isIntersecting && !stopped ? play() : player.pause()), { threshold: 0.35 });
		watch.observe(player);
		return () => watch.disconnect();
	});
</script>

<div class="clip">
	<a href={site} aria-label="Open {name}">
		<video bind:this={player} onplay={() => (playing = true)} onpause={() => (playing = false)} poster={still} aria-label={alt} width="1200" height="750" muted loop playsinline preload="none" disablepictureinpicture></video>
	</a>
	<button onclick={toggle} aria-label="{playing ? 'Pause' : 'Play'} the {name} clip">{#if playing}<Pause class="size-5" />{:else}<Play class="size-5" />{/if}</button>
</div>

<style>
	.clip {
		position: relative;
		overflow: hidden;
		border: 1px solid var(--color-line);
		border-radius: 0.75rem;
		transition: border-color 0.15s;
	}
	.clip:hover {
		border-color: var(--c);
	}
	a,
	video {
		display: block;
	}
	video {
		width: 100%;
		height: auto;
		aspect-ratio: 8 / 5;
	}
	button {
		position: absolute;
		right: 0.5rem;
		bottom: 0.5rem;
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		border-radius: 50%;
		background: rgb(20 20 22 / 0.8);
		color: var(--color-ink);
		cursor: pointer;
	}
	button:hover {
		background: var(--color-page);
	}
</style>
