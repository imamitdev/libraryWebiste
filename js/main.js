document.getElementById('menuBtn')?.addEventListener('click', () => {
  const m = document.getElementById('mobileMenu');
  if(!m) return;
  m.classList.toggle('hidden');
});

// Reveal on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
