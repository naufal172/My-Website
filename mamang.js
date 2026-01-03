const hero = document.querySelector('.hero');

document.addEventListener('mousemove', (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 30;
  const y = (window.innerHeight / 2 - e.pageY) / 30;

  hero.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
});

document.addEventListener('DOMContentLoaded', () => {
  // moving blue background for .link (parallax on hover)
  document.querySelectorAll('a.link').forEach(link => {
    let raf = null;
    const setVars = (x, y) => {
      link.style.setProperty('--tx', `${x}px`);
      link.style.setProperty('--ty', `${y}px`);
    };

    const onMove = (e) => {
      const r = link.getBoundingClientRect();
      // offset from center, reduce to small movement
      const ox = (e.clientX - (r.left + r.width / 2)) / 10;
      const oy = (e.clientY - (r.top + r.height / 2)) / 10;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setVars(ox, oy);
        raf = null;
      });
    };

    const onEnter = (e) => {
      link.classList.add('active');
      onMove(e);
    };
    const onLeave = () => {
      if (raf) cancelAnimationFrame(raf);
      setVars(0, 0);
      link.classList.remove('active');
    };

    link.addEventListener('mousemove', onMove, { passive: true });
    link.addEventListener('mouseenter', onEnter);
    link.addEventListener('mouseleave', onLeave);
    // touch fallback: show effect on touchstart briefly
    link.addEventListener('touchstart', () => {
      link.classList.add('active');
      setTimeout(() => link.classList.remove('active'), 300);
    }, { passive: true });
  });

  // Contact form handling (idempotent attach)
  (function attachContactForm() {
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    if (!form || form.dataset.attached === 'true') return;
    form.dataset.attached = 'true';

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!status) return;

      const name = form.querySelector('#name')?.value.trim() || '';
      const email = form.querySelector('#email')?.value.trim() || '';
      const message = form.querySelector('#message')?.value.trim() || '';

      if (!name || !email || !message) {
        status.className = 'muted error';
        status.textContent = 'Mohon lengkapi nama, email, dan pesan.';
        status.classList.remove('sr-only');
        return;
      }
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailValid) {
        status.className = 'muted error';
        status.textContent = 'Mohon masukkan alamat email yang valid.';
        status.classList.remove('sr-only');
        return;
      }

      status.className = 'muted';
      status.textContent = 'Mengirim...';
      status.classList.remove('sr-only');

      // simulate sending (replace with real endpoint integration)
      setTimeout(() => {
        status.className = 'muted success';
        status.textContent = `Terima kasih ${name}! Pesan berhasil dikirim (demo).`;
        form.reset();
        setTimeout(() => {
          status.classList.add('sr-only');
          status.className = 'muted sr-only';
          status.textContent = '';
        }, 4200);
      }, 900);
    });
  })();
});