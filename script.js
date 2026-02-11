(function(){
	// set year if element exists
	const yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	const root = document.documentElement;
	const btn = document.getElementById('themeToggle');

	// restore saved theme
	const current = localStorage.getItem('theme') || 'light';
	if (current === 'dark') root.setAttribute('data-theme', 'dark');

	// attach toggle only if button exists
	if (btn) {
		btn.addEventListener('click', () => {
			const isDark = root.getAttribute('data-theme') === 'dark';
			if (isDark) {
				root.removeAttribute('data-theme');
				localStorage.setItem('theme', 'light');
			} else {
				root.setAttribute('data-theme', 'dark');
				localStorage.setItem('theme', 'dark');
			}
		});
	}

	// Optional: safe contact form handling if form is present
	const form = document.getElementById('contactForm');
	const msg = document.getElementById('formMessage');
	if (form) {
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			const f = new FormData(form);
			if (!f.get('name') || !f.get('email') || !f.get('message')) {
				if (msg) msg.textContent = 'Lengkapi semua field sebelum mengirim.';
				return;
			}
			if (msg) msg.textContent = 'Terima kasih — pesan ditangani secara lokal (contoh).';
			form.reset();
		});