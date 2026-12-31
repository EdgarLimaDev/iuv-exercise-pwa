'use strict';

const gravity = -1000;
const confettiContainer = document.getElementById('confetti-container');

class ConfettiPiece
{
	position = {
		x: 0,
		y: 0,
	};
	velocity = {
		x: 0,
		y: 0,
	};
	rotation = 0;

	/**
	 * @type {HTMLDivElement}
	 */
	#element;
	#shouldDelete = false;
	#rotationSpeed = 0;
	#fallGravity = 0;

	/**
	 * @param {Position} position 
	 * @param {Position} force 
	 */
	constructor(position, force)
	{
		this.position = position;
		this.velocity = force;
		this.rotation = Math.random() * 180;
		this.#rotationSpeed = Math.sign(position.x) * (26 + Math.random() * 50);

		this.#fallGravity = 0.084 + Math.random() * 0.0614;

		this.#element = document.createElement('div');
		this.#element.classList.add('confetti-piece');
		this.#element.style.scale = (0.7 + Math.random() * 0.3) + '';
		this.#element.style.backgroundColor = `hsl(${Math.round(Math.random() * 360)}deg, 60%, 50%)`;

		confettiContainer.append(this.#element);
	}

	get shouldDelete()
	{
		return this.#shouldDelete;
	}

	/**
	 * 
	 * @param {number} delta 
	 */
	step(delta)
	{
		let gravityToUse = gravity;

		if (this.velocity.y < 0) {
			gravityToUse *= this.#fallGravity;
		}

		this.velocity.y += gravityToUse * delta;

		this.position.x += this.velocity.x * delta;
		this.position.y += this.velocity.y * delta;

		if (this.position.y < -50) {
			this.#shouldDelete = true;
		}

		this.rotation += this.#rotationSpeed * delta;

		this.#element.style.left = `${this.position.x}px`;
		this.#element.style.bottom = `${this.position.y}px`;
		this.#element.style.rotate = `${this.rotation}deg`;
	}

	delete()
	{
		this.#element.remove();
	}
}


/**
 * @type {ConfettiPiece[]}
 */
const confetti = [];
let oldTime = Date.now();

function spawnConfetti()
{
	let spawnTicks = 200 + Math.round(Math.random() * 200);
	const boundaries = confettiContainer.getBoundingClientRect();

	const intervalId = setInterval(() =>
	{
		// Left
		{
			const newConfettiPiece = new ConfettiPiece({
				x: 0,
				y: 0,
			}, {
				x: 50 + Math.random() * 200,
				y: 900 + Math.random() * 700,
			});

			confetti.push(newConfettiPiece);
		}

		// Center
		{
			const newConfettiPiece = new ConfettiPiece({
				x: boundaries.width / 2,
				y: 0,
			}, {
				x: -200 + Math.random() * 400,
				y: 900 + Math.random() * 700,
			});

			confetti.push(newConfettiPiece);
		}

		// Right
		{
			const newConfettiPiece = new ConfettiPiece({
				x: boundaries.width,
				y: 0,
			}, {
				x: -50 - Math.random() * 200,
				y: 900 + Math.random() * 700,
			});

			confetti.push(newConfettiPiece);
		}

		spawnTicks--;
		if (spawnTicks <= 0) {
			clearInterval(intervalId);
		}
	}, 20);
}

// document.getElementById('spawn-confetti').addEventListener('click', spawnConfetti);
const nextYear = new Date().getFullYear() + 1;
let confettiTriggered = false;

function updateConfetti()
{
	const newTime = Date.now();
	const delta = (newTime - oldTime) / 1000;
	oldTime = newTime;

	const currentYear = new Date().getFullYear();

	if (!confettiTriggered && nextYear <= currentYear) {
		confettiTriggered = true;
		spawnConfetti();
	}

	for (const piece of confetti) {
		if (piece.shouldDelete) {
			continue;
		}

		piece.step(delta);

		if (piece.shouldDelete) {
			piece.delete();
		}
	}

	window.requestAnimationFrame(updateConfetti);	
}

window.requestAnimationFrame(updateConfetti);
