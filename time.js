document.addEventListener('DOMContentLoaded', () => {
	const elDays = document.getElementById('days');
	const elHours = document.getElementById('hours');
	const elMinutes = document.getElementById('minutes');
	const elSeconds = document.getElementById('seconds');

	function pad(n){ return String(n).padStart(2,'0'); }

	function updateCountdown(){
		const now = new Date();
		const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
		let diff = Math.max(0, Math.floor((next - now) / 1000)); // seconds

		const days = Math.floor(diff / 86400);
		diff -= days * 86400;
		const hours = Math.floor(diff / 3600);
		diff -= hours * 3600;
		const minutes = Math.floor(diff / 60);
		const seconds = diff - minutes * 60;

		if (elDays) elDays.textContent = pad(days);
		if (elHours) elHours.textContent = pad(hours);
		if (elMinutes) elMinutes.textContent = pad(minutes);
		if (elSeconds) elSeconds.textContent = pad(seconds);
	}

	updateCountdown();
	setInterval(updateCountdown, 1000);
});

