<script lang="ts">
	import avatar from '../lib/avatar.jpg';
	import GraduationCap from '@lucide/svelte/icons/graduation-cap';
	import Download from '@lucide/svelte/icons/download';
	import Mail from '@lucide/svelte/icons/mail';
	import Clip from '../lib/Clip.svelte';
	import { EMAIL, GITHUB, GITHUB_LOGO, projects, skills, steps, systems } from '../lib/content';

	let copied = $state(false);
	async function copy() {
		await navigator.clipboard.writeText(EMAIL);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<svelte:head>
	<title>Benjamin L. Montañez, web developer</title>
	<meta name="description" content="Benjamin L. Montañez is a web developer in the Philippines who builds business systems with SvelteKit, TypeScript and Firebase." />
</svelte:head>

{#snippet github()}<svg viewBox="0 0 24 24" fill="currentColor" class="size-6" aria-hidden="true"><path d={GITHUB_LOGO} /></svg>{/snippet}

<header class="wrap py-3">
	<nav aria-label="Sections" class="-mx-3 flex flex-wrap text-soft">
		{#each [['Work', 'work'], ['Projects', 'projects'], ['Contact', 'contact']] as [name, id] (id)}
			<a href="#{id}" class="flex min-h-11 items-center px-3 hover:text-ink">{name}</a>
		{/each}
	</nav>
</header>

<main>
	<section class="wrap grid items-end gap-x-12 gap-y-10 pt-8 md:grid-cols-[1fr_1.1fr]">
		<div class="md:self-center md:pb-10">
			<div class="flex items-center gap-5">
				<img src={avatar} alt="Manga drawing of a tired girl with a braid, which I use as my avatar" width="550" height="610" class="avatar" />
				<div><h1 class="text-[clamp(1.875rem,3.6vw,3rem)]">Benjamin L. Montañez</h1><p class="mt-2 text-xl font-medium">Web developer</p></div>
			</div>
			<p class="mt-5 max-w-[34rem] text-lg leading-relaxed text-soft">I build and look after business systems with SvelteKit, TypeScript and Firebase. Since 2024, I’ve worked on a company management system and a point of sale.</p>
			<div class="mt-7 flex flex-wrap gap-3">
				<a href="#projects" class="button-main">My projects</a>
				<a href="/Benjamin-Montanez-Resume.pdf" download class="button-plain gap-2"><Download class="size-5" aria-hidden="true" />Download resume</a>
				<div class="flex gap-3">
					<a href="mailto:{EMAIL}" class="button-plain px-3" aria-label="Email me" title="Email me"><Mail class="size-6" aria-hidden="true" /></a>
					<a href={GITHUB} class="button-plain px-3" aria-label="My GitHub" title="My GitHub">{@render github()}</a>
				</div>
			</div>
			<h2 class="mt-9 text-lg">Skills</h2>
			<ul class="mt-4 flex max-w-[38rem] flex-wrap gap-x-5 gap-y-3">
				{#each skills as s (s.name)}<li class="flex items-center gap-2"><svg viewBox="0 0 24 24" fill={s.colour} class="size-6 flex-none" aria-hidden="true"><path d={s.path} /></svg>{s.name}</li>{/each}
			</ul>
		</div>
		<div class="shelf">
			{#each projects as p, i (p.id)}
				<a href="#{p.id}" class={["phone", i !== 1 && "lower"]} style:--c={p.colour} aria-label="Go to {p.name}"><img src={p.phone} alt="" width="780" height="1688" /></a>
			{/each}
		</div>
	</section>

	<section id="work" class="bg-panel py-16 md:py-20">
		<div class="wrap">
			<h2>Work</h2>
			<p class="mt-3 text-xl font-semibold">Full stack web developer at Mage Inc./PCG</p>
			<p class="mt-1 text-lg text-soft">October 2024 to present</p>

			<ol class="steps mt-10">
				{#each steps as s (s.name)}
					<li><span class="dot"><s.icon class="size-6" aria-hidden="true" /></span><div><h3 class="text-xl">{s.name}</h3><p class="mt-2 max-w-[24rem] leading-relaxed text-soft">{s.about}</p></div></li>
				{/each}
			</ol>

			<div class="mt-14 grid gap-5 lg:grid-cols-2">
				{#each systems as s, i (s.name)}
					<div class={['flex flex-col rounded-2xl p-5 sm:p-8', i ? 'bg-[#ff7080] text-page' : 'bg-[#3a5fe0] text-white']}>
						<h3 class="text-[clamp(1.75rem,3.2vw,2.25rem)]">{s.name}</h3>
						<p class="mt-3 leading-relaxed">{s.about}</p>
						<ul class="mt-8 mb-8 grid grid-cols-3 gap-4">
							{#each s.parts as part (part.name)}<li class="font-semibold"><part.icon class="mb-3 size-10 sm:size-14" strokeWidth={1.5} aria-hidden="true" />{part.name}</li>{/each}
						</ul>
						<p class="mt-auto">Built with {s.tools}</p>
					</div>
				{/each}
			</div>
			<p class="mt-5 max-w-[46rem] text-soft">These are private company systems, so there are no screenshots or code to show.</p>
		</div>
	</section>

	<section id="projects" class="py-16 md:py-20">
		<div class="wrap">
		<h2>Projects</h2>
		<p class="mt-3 max-w-[38rem] text-lg text-soft">Three projects you can open and try. The people, prices and sales in them are made up.</p>
		<div class="mt-10 grid gap-16 md:gap-20">
			{#each projects as p (p.id)}
				<article id={p.id} class="grid items-center gap-x-12 gap-y-6 md:grid-cols-[1.45fr_1fr]" style:--c={p.colour}>
					<Clip name={p.name} site={p.site} video={p.video} still={p.still} alt={p.alt} />
					<div>
						<h3 class="text-2xl">{p.name}</h3>
						<p class="mt-3 text-lg leading-relaxed">{p.about}</p>
						<p class="mt-4 text-soft">{p.tools}</p>
						<div class="mt-5 flex flex-wrap gap-3">
							<a href={p.site} class="button bg-(--c) text-page hover:brightness-110" aria-label="Open {p.name}">Open it</a>
							<a href={p.code} class="button-plain" aria-label="See the code of {p.name}">See the code</a>
						</div>
					</div>
				</article>
			{/each}
		</div>
		</div>
	</section>

	<section id="education" class="bg-panel py-12">
		<div class="wrap">
			<h2 class="text-2xl">Education</h2>
			<div class="mt-5 flex items-center gap-4 sm:gap-5">
			<GraduationCap class="size-9 flex-none" strokeWidth={1.5} aria-hidden="true" />
			<div>
				<h3 class="text-lg tracking-normal">Diploma in Information Communication Technology</h3>
				<p class="mt-1 text-soft">Polytechnic University of the Philippines, Bataan. 3-year course, 2020 to 2023.</p>
			</div>
			</div>
		</div>
	</section>
</main>

<footer id="contact" class="wrap flex flex-col items-center py-10 text-center">
	<div class="flex gap-2">
		<a href="mailto:{EMAIL}" class="button px-3 hover:bg-panel" aria-label="Email me" title="Email me"><Mail class="size-6" aria-hidden="true" /></a>
		<a href={GITHUB} class="button px-3 hover:bg-panel" aria-label="My GitHub" title="My GitHub">{@render github()}</a>
	</div>
	<button class="min-h-11 px-3 hover:underline hover:underline-offset-4" onclick={copy} title="Copy my email address"><span aria-live="polite">{copied ? 'Email address copied' : EMAIL}</span></button>
	<p class="mt-1 text-sm text-soft">© 2026 Benjamin Montañez - All rights reserved</p>
</footer>

<style>
	.phone {
		display: block;
		overflow: hidden;
		border: 1px solid var(--color-line);
		transition: border-color 0.15s;
	}
	.phone:hover {
		border-color: var(--c);
	}
	/* The phones stand like books on a shelf: the next section hides their bottoms, and one slides up when you point at it. */
	.shelf {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: clamp(0.75rem, 1.5vw, 1rem);
		clip-path: inset(-4rem -1rem 0);
	}
	.phone {
		margin-bottom: -3rem;
		border-radius: 1.1rem;
		transition:
			translate 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.15),
			border-color 0.15s;
	}
	.phone.lower {
		margin-top: 2.5rem;
		margin-bottom: -5.5rem;
	}
	.phone:is(:hover, :focus-visible, :active) {
		translate: 0 -2.25rem;
	}
	@media (prefers-reduced-motion: reduce) {
		.phone {
			transition: none;
		}
	}
	/* One line runs through all four steps: down the page on phones, across it on bigger screens. */
	.steps {
		display: grid;
	}
	.steps li {
		position: relative;
		display: grid;
		grid-template-columns: auto 1fr;
		gap: 1.25rem;
		padding-bottom: 2rem;
	}
	.steps li:last-child {
		padding-bottom: 0;
	}
	.steps li:not(:last-child)::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: calc(1.5rem - 1px);
		width: 2px;
		background: var(--color-soft);
	}
	.dot {
		position: relative;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		border-radius: 50%;
		background: var(--color-ink);
		color: var(--color-page);
	}
	@media (min-width: 56rem) {
		.steps {
			grid-template-columns: repeat(4, 1fr);
		}
		.steps li {
			grid-template-columns: 1fr;
			align-content: start;
			padding: 0 2rem 0 0;
		}
		.steps li:not(:last-child)::before {
			top: calc(1.5rem - 1px);
			bottom: auto;
			left: 0;
			width: 100%;
			height: 2px;
		}
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.avatar {
		flex: none;
		width: clamp(5.5rem, 9vw, 7.5rem);
		height: auto;
		aspect-ratio: 1;
		border-radius: 50%;
		object-fit: cover;
		object-position: 50% 30%;
	}
	article {
		scroll-margin-top: 1.5rem;
	}
</style>
