<script>
	import { onMount } from 'svelte';

	// Short link to the organizing call Zoom room. Change the URL here if the meeting changes.
	const zoomUrl = 'https://stand-earth.zoom.us/j/82362500948?pwd=zcZ84HIMUvuHLPPbfx17ABbl81wZ26.1&jst=2';

	onMount(() => {
		window.location.replace(zoomUrl);
	});
</script>

<svelte:head>
	<title>Joining the organizing call…</title>
	<meta name="robots" content="noindex" />
	<meta http-equiv="refresh" content="0; url={zoomUrl}" />
</svelte:head>

<section class="redirect">
	<p>Taking you to the Zoom call… <a href={zoomUrl}>Click here if nothing happens.</a></p>
</section>

<style>
	.redirect {
		min-height: 60vh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 10rem 1rem 4rem;
		font-family: 'Carlito', sans-serif;
		font-size: 1.3rem;
		text-align: center;
	}

	.redirect a {
		color: #1298ff;
	}
</style>
