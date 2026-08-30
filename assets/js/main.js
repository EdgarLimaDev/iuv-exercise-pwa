
/**
 * @type {HTMLParagraphElement}
 */
const dateParagraph = document.getElementById('date');

/**
 * @type {HTMLParagraphElement}
 */
const timeParagraph = document.getElementById('time');


const clockElements = {
	/**
	 * @type {SVGGElement}
	 */
	hours: document.getElementById('stick-hours'),
	/**
	 * @type {SVGGElement}
	 */
	minutes: document.getElementById('stick-minutes'),
	/**
	 * @type {SVGGElement}
	 */
	seconds: document.getElementById('stick-seconds'),
};

const monthLabels = [
	'enero',
	'febrero',
	'marzo',
	'abril',
	'mayo',
	'junio',
	'julio',
	'agosto',
	'septiembre',
	'octubre',
	'noviembre',
	'diciembre',
];


function updateDateTime()
{
	const date = new Date();

	// Texto del tiempo
	const time = date.toLocaleTimeString();

	const day = date.getDate();
	const month = date.getMonth();
	const year = date.getFullYear();

	const dateFormatted = `${day} de ${monthLabels[month]} de ${year}`;

	dateParagraph.textContent = dateFormatted;
	timeParagraph.textContent = time;


	// El reloj que me quedo padrísimo pero que no importa mucho porque esto es solo una tarea y de todas formas lo
	// hice a pesar de ser una tarea aunque igual me gustó como quedó

	let secondsDegrees = (date.getSeconds() + date.getMilliseconds() / 1000) / 60;
	let minutesDegrees = (date.getMinutes() + secondsDegrees) / 60;
	let hoursDegrees = (date.getHours() + minutesDegrees) / 12;

	secondsDegrees *= 360;
	minutesDegrees *= 360;
	hoursDegrees *= 360;

	clockElements.hours.style.transform = `rotate(${hoursDegrees}deg)`;
	clockElements.minutes.style.transform = `rotate(${minutesDegrees}deg)`;
	clockElements.seconds.style.transform = `rotate(${secondsDegrees}deg)`;

	window.requestAnimationFrame(updateDateTime);
}

window.requestAnimationFrame(updateDateTime);
updateDateTime();

// Service worker
(async () =>
{
	if (navigator.serviceWorker) {
		try {
			const registration = await navigator.serviceWorker.register('service-worker.js', {
				scope: './',
			});
		} catch (e) {
			console.error(e);
		}
	}
})();
