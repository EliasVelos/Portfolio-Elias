const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const portfolioYear = document.getElementById('portfolio-year');
if (portfolioYear) portfolioYear.textContent = new Date().getFullYear();

const internshipDuration = document.getElementById('internship-duration');
if (internshipDuration) {
  const today = new Date();
  const anniversaryPassed = today.getMonth() > 0 || (today.getMonth() === 0 && today.getDate() >= 26);
  const years = today.getFullYear() - 2026 - (anniversaryPassed ? 0 : 1);
  const months = (today.getFullYear() - 2026) * 12 + today.getMonth() - (today.getDate() < 26 ? 1 : 0);

  internshipDuration.textContent = years >= 1
    ? `${years} ${years === 1 ? 'ANO' : 'ANOS'} DE ESTÁGIO`
    : months >= 10 ? 'QUASE 1 ANO DE ESTÁGIO' : 'ESTÁGIO EM ANDAMENTO';
}

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#site-nav');

if (menuToggle && navigation) {
  const closeMenu = () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
    navigation.classList.remove('is-open');
  };

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
}
