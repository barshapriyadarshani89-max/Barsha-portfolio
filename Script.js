//scroll progress bar
const scrollBar = document.getElementById('scroll-bar');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollBar.style.width = pct + '%';
});

//dark mode
const toggle = document.getElementById('theme-toggle');
const icon   = document.getElementById('toggle-icon');
const label  = document.getElementById('toggle-label');
const saved  = localStorage.getItem('theme');

function applyTheme(dark) {
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  icon.textContent  = dark ? '☀️' : '🌙';
  label.textContent = dark ? 'Light' : 'Dark';
}

applyTheme(saved === 'dark');

toggle.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  applyTheme(!isDark);
  localStorage.setItem('theme', !isDark ? 'dark' : 'light');
});

// smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - 70,
      behavior: 'smooth'
    });
  });
});

// typing
const roles = [
  'Java Full-Stack Developer',
  'Spring Boot & REST API Engineer',
  'Spring MVC & Hibernate Developer',
  'Oracle SQL & PostgreSQL Expert',
  'UI Builder — HTML · CSS · JS',
];

let roleIdx = 0, charIdx = 0, isDeleting = false;
const el = document.getElementById('typing-text');

function type() {
  const current = roles[roleIdx];
  el.textContent = current.slice(0, charIdx);

  if (!isDeleting) {
    charIdx++;
    if (charIdx > current.length) {
      isDeleting = true;
      setTimeout(type, 2200);
      return;
    }
    setTimeout(type, 48);
  } else {
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      setTimeout(type, 320);
      return;
    }
    setTimeout(type, 22);
  }
}
type();

//scroll fade in
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// section heading underline
document.querySelectorAll('.section-line').forEach(line => {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) line.classList.add('active');
    });
  }, { threshold: 0.5 });
  obs.observe(line);
});

//tilt effect on cards
document.querySelectorAll('.skill-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r  = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * -5;
    const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) *  5;
    card.style.transition = 'transform 0.08s ease';
    card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.45s ease';
    card.style.transform  = '';
  });
});

//nav active link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
});