/* ══════════════════════════════════════════════
   HELADOS EL PRÍNCIPE – script.js
══════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Navbar scroll effect ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── Hamburger menu ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const open = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', open);
    // Animate bars
    const bars = hamburger.querySelectorAll('span');
    if (open) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      bars[1].style.opacity   = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
    }
  });
  // Close menu on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(b => {
        b.style.transform = ''; b.style.opacity = '';
      });
    });
  });

  /* ── Active nav link on scroll ── */
  const sections = document.querySelectorAll('section[id]');
  const allNavLinks = document.querySelectorAll('.nav-links a');
  const activateLink = () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
    });
    allNavLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  };
  window.addEventListener('scroll', activateLink);

  /* ── Flavor filter tabs ── */
  const tabBtns   = document.querySelectorAll('.tab-btn');
  const flavorCards = document.querySelectorAll('.flavor-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active tab
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const cat = btn.dataset.cat;
      flavorCards.forEach(card => {
        if (cat === 'all' || card.dataset.cat === cat) {
          card.style.display = '';
          // Re-trigger animation
          card.style.animation = 'none';
          void card.offsetWidth;
          card.style.animation = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  /* ── Scroll reveal ── */
  const revealEls = document.querySelectorAll(
    '.about-card, .flavor-card, .contact-item, .orders-info, .cta-card, .section-header'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = e.target.dataset.delay || 0;
        setTimeout(() => e.target.classList.add('visible'), Number(delay));
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ── Hero entrance animation ── */
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(40px)';
    setTimeout(() => {
      heroContent.style.transition = 'opacity 0.9s ease, transform 0.9s ease';
      heroContent.style.opacity  = '1';
      heroContent.style.transform = 'translateY(0)';
    }, 150);
  }

  /* ── Smooth scroll for anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  /* ── WhatsApp float show/hide ── */
  const waFloat = document.getElementById('whatsapp-float');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      waFloat.style.opacity = '1';
      waFloat.style.pointerEvents = 'auto';
    } else {
      waFloat.style.opacity = '0';
      waFloat.style.pointerEvents = 'none';
    }
  });
  waFloat.style.opacity = '0';
  waFloat.style.transition = 'opacity 0.3s ease';
  waFloat.style.pointerEvents = 'none';

  /* ── Flavor card hover ripple ── */
  flavorCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 12px 40px rgba(255,255,255,0.2)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });

  /* ── Stats counter animation ── */
  const stats = document.querySelectorAll('.stat-num');
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent;
      const num  = parseInt(text);
      if (isNaN(num)) return;
      const suffix = text.replace(String(num), '');
      let current = 0;
      const step = Math.ceil(num / 30);
      const timer = setInterval(() => {
        current = Math.min(current + step, num);
        el.textContent = current + suffix;
        if (current >= num) clearInterval(timer);
      }, 40);
      statsObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  stats.forEach(s => statsObserver.observe(s));

});
