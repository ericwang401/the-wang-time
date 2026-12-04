<script lang="ts">
	import { resolve } from '$app/paths';
	import Video from '#lib/components/Video.svelte';
	import Wonton from '#lib/components/Wonton.svelte';
	import {
		course,
		edition,
		lead,
		reporter,
		runningTime,
		school,
		stories,
		youtubeId,
		type Story
	} from '#lib/stories.ts';

	const [rail, ...lower] = stories;
	const everything = [lead, ...stories];

	function watchUrl(story: Story): string | null {
		const id = youtubeId(story.video);
		return id ? `https://www.youtube.com/watch?v=${id}` : null;
	}
</script>

<svelte:head>
	<title>The Wang Time · Video journalism by {reporter}</title>
	<meta
		name="description"
		content="A video journalism portfolio by {reporter}: a VO, a VOSOT, a social media story and a news package. {course}, {school}."
	/>
</svelte:head>

{#snippet headline(story: Story, size: 'xl' | 'md' | 'sm')}
	{@const url = watchUrl(story)}
	<p class="kicker">{story.kicker}</p>
	<h2 class="hed hed-{size}">
		{#if url}
			<a href={url} target="_blank" rel="noopener">{story.headline}</a>
		{:else}
			{story.headline}
		{/if}
	</h2>
	<p class="dek">{story.dek}</p>
	<p class="meta">
		<span>By {reporter}</span>
		{#if !url}
			<span class="developing">Developing</span>
		{:else if story.seconds}
			<span>{runningTime(story.seconds)} watch</span>
		{/if}
	</p>
{/snippet}

<div class="page">
	<header class="masthead">
		<div class="nameplate-row">
			<div class="ear ear-left">
				<strong>{edition}</strong>
				<span>Final Edition</span>
			</div>
			<h1 class="nameplate"><a href={resolve('/')}>The Wang Time</a></h1>
			<div class="ear ear-right">
				<strong>Durham, N.C.</strong>
				<span>Video Journalism Portfolio</span>
			</div>
		</div>

		<nav class="sections" aria-label="Stories">
			{#each everything as story (story.id)}
				<a href="#{story.id}">{story.kicker}</a>
			{/each}
		</nav>
	</header>

	<main>
		<section class="top">
			<article class="lead" id={lead.id}>
				<div class="lead-text">
					{@render headline(lead, 'xl')}
				</div>
				<div class="lead-media">
					<Video story={lead} eager />
				</div>
			</article>

			<article class="rail" id={rail.id}>
				<Video story={rail} eager />
				<div class="below-media">
					{@render headline(rail, 'md')}
				</div>
			</article>
		</section>

		<section class="row">
			{#each lower as story (story.id)}
				<article class="col" id={story.id}>
					<Video {story} />
					<div class="below-media">
						{@render headline(story, 'sm')}
					</div>
				</article>
			{/each}

		</section>
	</main>

	<footer class="footer">
		<a class="footer-mark" href={resolve('/')}>
			<Wonton size={26} />
			<span class="footer-name">The Wang Time</span>
		</a>
		<p>© 2026 {reporter} · {course} · {school}</p>
	</footer>
</div>

<style>
	.page {
		max-width: var(--page);
		margin: 0 auto;
		padding: 0 var(--gutter);
	}

	/* ---------- masthead ---------- */

	.nameplate-row {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: end;
		gap: 16px;
		padding: 22px 0 12px;
	}

	.nameplate {
		font-family: var(--masthead);
		font-weight: 400;
		font-size: clamp(40px, 6.4vw, 74px);
		line-height: 1;
		letter-spacing: 0.005em;
		text-align: center;
		white-space: nowrap;
	}

	.ear {
		display: flex;
		flex-direction: column;
		gap: 2px;
		font-family: var(--sans);
		font-size: 12px;
		line-height: 1.35;
		padding-bottom: 6px;
	}

	.ear strong {
		font-weight: 700;
	}

	.ear span {
		color: var(--gray);
	}

	.ear-right {
		text-align: right;
	}

	.sections {
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		gap: 4px 26px;
		padding: 9px 0 10px;
		border-top: 1px solid var(--rule);
		border-bottom: 4px double var(--ink);
		font-family: var(--sans);
		font-size: 12.5px;
		font-weight: 500;
	}

	.sections a:hover {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	/* ---------- story type ---------- */

	.kicker {
		margin-bottom: 6px;
		font-family: var(--sans);
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.06em;
		text-transform: uppercase;
	}

	.hed {
		font-family: var(--serif);
		font-weight: 700;
		letter-spacing: -0.012em;
		text-wrap: balance;
	}

	.hed a:hover {
		color: var(--gray);
	}

	.hed-xl {
		font-size: clamp(28px, 3.1vw, 36px);
		line-height: 1.12;
	}

	.hed-md {
		font-size: 22px;
		line-height: 1.2;
	}

	.hed-sm {
		font-size: 20px;
		line-height: 1.22;
	}

	.dek {
		margin-top: 9px;
		font-family: var(--serif);
		font-size: 15.5px;
		line-height: 1.45;
		color: var(--gray);
		text-wrap: pretty;
	}

	.hed-xl + .dek {
		font-size: 17px;
	}

	.meta {
		display: flex;
		gap: 14px;
		margin-top: 12px;
		font-family: var(--sans);
		font-size: 11px;
		font-weight: 500;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--gray-2);
	}

	.developing {
		color: var(--ink);
		font-weight: 700;
	}

	.developing::before {
		content: '';
		display: inline-block;
		width: 6px;
		height: 6px;
		margin: 0 6px 1px 0;
		border-radius: 50%;
		background: currentColor;
		animation: blink 1.6s ease-in-out infinite;
	}

	@keyframes blink {
		50% {
			opacity: 0.2;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.developing::before {
			animation: none;
		}
	}

	.below-media {
		margin-top: 12px;
	}

	/* ---------- front-page grid ---------- */

	.top {
		display: grid;
		grid-template-columns: minmax(0, 2.4fr) minmax(0, 1fr);
		padding: 20px 0 24px;
		border-bottom: 1px solid var(--ink);
	}

	.lead {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.75fr);
		gap: 22px;
		padding-right: 22px;
	}

	.lead-text {
		padding-top: 2px;
	}

	.rail {
		padding-left: 22px;
		border-left: 1px solid var(--rule);
	}

	.row {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		column-gap: 44px;
		padding: 20px 0 32px;
	}

	.col {
		position: relative;
	}

	/* column rules sit in the middle of the gap, so every column is the same width */
	.col + .col::before {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		left: -22px;
		border-left: 1px solid var(--rule);
	}

	/* ---------- footer ---------- */

	.footer {
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
		gap: 12px 24px;
		padding: 18px 0 40px;
		border-top: 4px double var(--ink);
		font-family: var(--sans);
		font-size: 11.5px;
		color: var(--gray-2);
	}

	.footer-mark {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		color: var(--ink);
	}

	.footer-name {
		font-family: var(--masthead);
		font-size: 26px;
		line-height: 1;
	}

	/* ---------- smaller screens ---------- */

	@media (max-width: 1024px) {
		.top {
			grid-template-columns: minmax(0, 1fr);
		}

		.lead {
			padding-right: 0;
			padding-bottom: 22px;
			border-bottom: 1px solid var(--rule);
		}

		.rail {
			padding: 20px 0 0;
			border-left: 0;
			display: grid;
			grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
			gap: 22px;
			align-items: start;
		}

		.rail .below-media {
			margin-top: 0;
		}
	}

	@media (max-width: 720px) {
		.ear {
			display: none;
		}

		.nameplate-row {
			grid-template-columns: 1fr;
			padding: 18px 0 10px;
		}

		.sections {
			gap: 4px 18px;
		}

		.lead {
			grid-template-columns: minmax(0, 1fr);
			gap: 14px;
		}

		.lead-media {
			order: -1;
		}

		.rail {
			grid-template-columns: minmax(0, 1fr);
			gap: 0;
		}

		.rail .below-media {
			margin-top: 12px;
		}

		.row {
			grid-template-columns: minmax(0, 1fr);
			padding-top: 0;
		}

		.col {
			padding: 22px 0;
		}

		.col + .col {
			border-top: 1px solid var(--rule);
		}

		.col + .col::before {
			display: none;
		}
	}
</style>
