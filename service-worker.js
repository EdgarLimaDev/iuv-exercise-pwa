
const cacheVersion = 4;

/**
 * @param {string[]} resources 
 */
async function addResourcesToCache(resources)
{
	const cache = await caches.open(`v${cacheVersion}`);
	await cache.addAll(resources);
}

/**
 * @param {Request} request 
 * @returns {Promise<Response>}
 */
async function tryCache(request)
{
	const response = await caches.match(request);

	if (response) {
		return response;
	}

	return await fetch(event.request);
}

async function enableNavigationPreload()
{
	if (self.registration.navigationPreload) {
		await self.registration.navigationPreload.enable();
	}
}

self.addEventListener('activate', async (event) =>
{
	await enableNavigationPreload();
});

self.addEventListener('install', async (event) =>
{
	await addResourcesToCache([
		'./assets/css/fonts/bin/Montserrat-Light.ttf',
		'./assets/css/fonts/bin/Montserrat-Light.woff2',
		'./assets/css/fonts/montserrat.css',
		'./assets/css/stylesheet.css',
		'./assets/js/confetti.js',
		'./assets/js/main.js',
		'./favicon.ico',
		'./icon/high.svg',
		'./icon/low.webp',
		'./index.html',
		'./manifest.json',
		'./service-worker.js',
	]);
});

self.addEventListener('fetch', async (event) =>
{
	event.respondWith(await tryCache(event.request));
});
