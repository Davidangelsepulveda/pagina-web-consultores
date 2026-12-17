// Menú móvil
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');

if (hamburgerBtn && navMenu) {
  hamburgerBtn.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// Animación de KPIs al llegar a la sección
const kpiStrip = document.getElementById('kpiStrip');
const kpiNums = document.querySelectorAll('.kpi-num');
let kpisAnimated = false;

function runKpiCounters() {
  kpiNums.forEach((el) => {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const steps = 45;
    let frame = 0;

    const timer = setInterval(() => {
      frame += 1;
      const current = Math.min(target, Math.round((target / steps) * frame));
      el.textContent = `${current}${suffix}`;
      if (frame >= steps) {
        clearInterval(timer);
      }
    }, 24);
  });
}

if (kpiStrip && kpiNums.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !kpisAnimated) {
          kpisAnimated = true;
          runKpiCounters();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.25 }
  );
  observer.observe(kpiStrip);
}

// Filtro de noticias
const filterChips = document.querySelectorAll('.filter-chip');
const newsItems = document.querySelectorAll('.news-item');

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => {
    filterChips.forEach((btn) => btn.classList.remove('active'));
    chip.classList.add('active');

    const selected = chip.dataset.filter;
    newsItems.forEach((item) => {
      const category = item.dataset.category;
      const show = selected === 'all' || category === selected;
      item.classList.toggle('hidden-news', !show);
    });
  });
});

// Asistente flotante
const fabBot = document.getElementById('fabBot');
const assistantBox = document.getElementById('assistantBox');
const closeAssistant = document.getElementById('closeAssistant');

if (fabBot && assistantBox) {
  fabBot.addEventListener('click', () => {
    assistantBox.classList.toggle('open');
  });
}

if (closeAssistant && assistantBox) {
  closeAssistant.addEventListener('click', () => {
    assistantBox.classList.remove('open');
  });
}