<script lang="ts">
	// The site's mark: a wonton, pleated filling resting in its folded wrapper.
	// Drawn in currentColor, so it takes the color of the text around it.
	let { size = 24, title = '' }: { size?: number | string; title?: string } = $props();
</script>

<svg
	class="wonton"
	width={size}
	height={size}
	viewBox="0 0 64 64"
	fill="currentColor"
	role={title ? 'img' : undefined}
	aria-hidden={title ? undefined : 'true'}
	aria-label={title || undefined}
>
	<!-- pleated filling -->
	<path d="M16 36C13 33.4 15.4 24.5 19 24.2C17.9 20.4 24.1 15 27 16.9C28.1 13.4 35.8 13.4 36.9 16.9C39.8 15 46 20.4 44.9 24.2C48.5 24.5 50.9 33.4 48 36C46 38.5 39.5 40 32 40S18 38.5 16 36Z" />
	<!-- wrapper, corners turned up -->
	<path d="M3 27.5C11 37 20.5 43 32 43S53 37 61 27.5C58 42 46.5 51 32 51S6 42 3 27.5Z" />
</svg>

<style>
	.wonton {
		display: inline-block;
		vertical-align: middle;
		flex: none;
	}
</style>
