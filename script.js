// ==============================
// NAVBAR — scroll effect + hamburger
// ==============================
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ==============================
// SMOOTH ACTIVE NAV LINKS
// ==============================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-nav)');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// ==============================
// INTERSECTION OBSERVER — fade in
// ==============================
const observerOptions = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      fadeObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add fade-in to key elements
document.querySelectorAll(
  '.about-image-wrap, .about-text, .skill-category, .service-card, ' +
  '.pf-card, .testimonial-card, .contact-info, .contact-form, ' +
  '.section-header, .pf-category-block'
).forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  fadeObserver.observe(el);
});

// ==============================
// SKILL BARS — animate on view
// ==============================
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(el => skillObserver.observe(el));

// ==============================
// PORTFOLIO FILTER — blocs par catégorie
// ==============================
const filterBtns = document.querySelectorAll('.filter-btn');
const catBlocks = {
  vitrine:   document.getElementById('cat-vitrine'),
  ecommerce: document.getElementById('cat-ecommerce'),
  app:       document.getElementById('cat-app'),
};

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');

    Object.entries(catBlocks).forEach(([key, block]) => {
      if (!block) return;
      if (filter === 'all' || filter === key) {
        block.classList.remove('hidden');
        block.style.animation = 'none';
        block.offsetHeight; // reflow
        block.style.animation = 'fadeInUp .4s ease forwards';
      } else {
        block.classList.add('hidden');
      }
    });
  });
});

// ==============================
// CONTACT FORM — fake submit
// ==============================
const form = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Envoi en cours...';
  btn.disabled = true;

  setTimeout(() => {
    btn.style.display = 'none';
    formSuccess.style.display = 'block';
    form.reset();
  }, 1200);
});

// ==============================
// HERO — typing cursor blink (already CSS)
// Parallax on hero blobs
// ==============================
const blob1 = document.querySelector('.blob-1');
const blob2 = document.querySelector('.blob-2');

window.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 30;
  const y = (e.clientY / window.innerHeight - 0.5) * 30;
  if (blob1) blob1.style.transform = `translate(${x}px, ${y}px)`;
  if (blob2) blob2.style.transform = `translate(${-x}px, ${-y}px)`;
});

// ==============================
// COUNTER ANIMATION — hero stats
// ==============================
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const increment = Math.ceil(target / 50);
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = current + suffix;
  }, 30);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const nums = entry.target.querySelectorAll('.stat-num');
      nums.forEach(num => {
        const text = num.textContent;
        const match = text.match(/(\d+)(.+)?/);
        if (match) {
          animateCounter(num, parseInt(match[1]), match[2] || '');
        }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);
