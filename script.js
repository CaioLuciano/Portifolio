(function () {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeMenu = document.getElementById('closeMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const themeBtn = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');
  const skillFills = [...document.querySelectorAll('.skill-fill')];
  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.add('active');
      mobileMenu.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  }
  if (closeMenu && mobileMenu) {
    closeMenu.addEventListener('click', closeMobile);
  }
  mobileLinks.forEach(a => a.addEventListener('click', closeMobile));
  function closeMobile() {
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  }

  const root = document.documentElement;
  const stored = localStorage.getItem('theme-mode');
  if (stored === 'light') root.classList.add('dark');
  themeBtn.addEventListener('click', () => {
    const isDark = root.classList.toggle('dark');
    localStorage.setItem('theme-mode', isDark ? 'light' : 'dark');
    const icon = themeBtn.querySelector('i');
    if (icon) icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  });

  function animateSkills() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillFills.forEach((el) => {
            const v = el.dataset.fill || 0;
            el.style.width = v + '%';
          });
          observer.disconnect();
        }
      });
    }, {threshold: 0.2});
    const target = document.querySelector('#skills');
    if (target) observer.observe(target);
  }
  animateSkills();

  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'});
        if (mobileMenu.classList.contains('active')) closeMobile();
      }
    });
  });

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').trim();
      const email = (data.get('email') || '').trim();
      const message = (data.get('message') || '').trim();

      if (!name || !email || !message) {
        formStatus.textContent = 'Por favor, preencha todos os campos.';
        formStatus.style.color = '#ffcccb';
        return;
      }

      formStatus.textContent = 'Enviando...';
      formStatus.style.color = '';
      setTimeout(() => {
        formStatus.textContent = 'Mensagem enviada! Obrigado — entrarei em contato em breve.';
        form.reset();
      }, 900);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('active')) closeMobile();
  });

})();


