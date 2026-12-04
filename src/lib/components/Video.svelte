<script lang="ts">
	import { runningTime, youtubeId, type Story } from '#lib/stories.ts';
	import Wonton from './Wonton.svelte';

	// Shows the video's poster frame and loads YouTube's player only when the
	// reader clicks play, so the page stays fast. Without JavaScript the poster
	// is a plain link to the video on YouTube.
	let { story, eager = false }: { story: Story; eager?: boolean } = $props();

	const id = $derived(youtubeId(story.video));
	let playing = $state(false);
	// YouTube makes poster frames in several sizes, and answers a missing one with a
	// 120px gray placeholder, so step down until a real frame loads.
	const posters = $derived(
		id ? ['maxresdefault', 'sddefault', 'hqdefault'].map((n) => `https://i.ytimg.com/vi/${id}/${n}.jpg`) : []
	);
	let attempt = $state(0);
	let poster = $derived(posters[attempt] ?? '');

	function checkPoster(event: Event) {
		const img = event.currentTarget as HTMLImageElement;
		if (event.type === 'error' || img.naturalWidth <= 120) attempt += 1;
	}

	function play(event: MouseEvent) {
		if (event.metaKey || event.ctrlKey || event.shiftKey) return;
		event.preventDefault();
		playing = true;
	}
</script>

<figure class="video">
	{#if !id}
		<div class="frame pending">
			<Wonton size={44} />
			<p class="pending-label">In the edit bay</p>
			<p class="pending-note">This story is still being produced.</p>
		</div>
	{:else if playing}
		<div class="frame">
			<iframe
				src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
				title={story.headline}
				allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
				allowfullscreen
			></iframe>
		</div>
	{:else}
		<a
			class="frame poster"
			href={`https://www.youtube.com/watch?v=${id}`}
			onclick={play}
			aria-label={`Play video: ${story.headline}`}
		>
			{#if poster}
				<img
					src={poster}
					alt=""
					loading={eager ? 'eager' : 'lazy'}
					onload={checkPoster}
					onerror={checkPoster}
				/>
			{/if}
			<span class="badge">
				<svg viewBox="0 0 10 12" width="9" height="11" aria-hidden="true"><path d="M0 0L10 6L0 12Z" fill="currentColor" /></svg>
				{#if story.seconds}{runningTime(story.seconds)}{:else}Watch{/if}
			</span>
		</a>
	{/if}
</figure>

<style>
	.video {
		margin: 0;
	}

	.frame {
		position: relative;
		display: block;
		aspect-ratio: 16 / 9;
		background: var(--ink);
		overflow: hidden;
	}

	.frame img,
	.frame iframe {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		border: 0;
		object-fit: cover;
	}

	.poster img {
		transition: opacity 0.2s ease;
	}

	.poster:hover img {
		opacity: 0.88;
	}

	.badge {
		position: absolute;
		left: 10px;
		bottom: 10px;
		display: inline-flex;
		align-items: center;
		gap: 6px;
		padding: 5px 9px 5px 8px;
		background: rgb(18 18 18 / 0.82);
		color: #fff;
		font-family: var(--sans);
		font-size: 12px;
		font-weight: 600;
		letter-spacing: 0.02em;
		border-radius: 3px;
	}

	.pending {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 6px;
		background: var(--wash);
		color: var(--ink);
		border: 1px solid var(--rule);
		text-align: center;
	}

	.pending-label {
		margin-top: 8px;
		font-family: var(--sans);
		font-size: 12px;
		font-weight: 700;
		letter-spacing: 0.08em;
		text-transform: uppercase;
	}

	.pending-note {
		font-family: var(--serif);
		font-size: 14px;
		color: var(--gray);
	}
</style>
