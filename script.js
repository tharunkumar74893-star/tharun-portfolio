const menuToggle=document.getElementById('menuToggle');const nav=document.getElementById('nav');menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));const progress=document.getElementById('progress');window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?window.scrollY/max*100:0)+'%'});document.getElementById('year').textContent=new Date().getFullYear();

// Premium project detail popups
const projectDetails = [
  {
    title: 'GASC Smart Campus',
    category: 'ANDROID APPLICATION · 2026',
    description: 'A college-focused Android application designed to bring useful campus services into one mobile experience. The project is being developed as a practical student-focused app.',
    tags: ['Kotlin', 'Android', 'Mobile UI'],
    links: [{label:'Repository details on request',url:'#'}]
  },
  {
    title: 'GASC College Website',
    category: 'WEB DEVELOPMENT · LIVE PROJECT',
    description: 'A college website built to present institutional information through a responsive web interface.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    links: [{label:'Open live website',url:'https://tharunkumar74893-star.github.io/gasc-college-management/'},{label:'GitHub profile',url:'https://github.com/tharunkumar74893-star'}]
  },
  {
    title: 'Face Recognition Backend',
    category: 'PYTHON · BACKEND REPOSITORY',
    description: 'A Python backend project exploring face-recognition-related functionality and backend development concepts.',
    tags: ['Python', 'Backend', 'Computer Vision'],
    links: [{label:'View GitHub repository',url:'https://github.com/tharunkumar74893-star/gasc-face-backend'}]
  },
  {
    title: 'Student Management System',
    category: 'WEB APPLICATION · LIVE PROJECT',
    description: 'A web-based student management project focused on organizing student-related information in a simple interface.',
    tags: ['JavaScript', 'HTML5', 'CSS3'],
    links: [{label:'Open live website',url:'https://tharunkumar74893-star.github.io/Student-management-system/'}]
  },
  {
    title: 'Jeevi Crafty Bangles',
    category: 'E-COMMERCE · LIVE PROJECT',
    description: 'A shopping website concept showcasing handmade bangle products through an online storefront.',
    tags: ['HTML5', 'CSS3', 'E-commerce UI'],
    links: [{label:'Open live website',url:'https://tharunkumar74893-star.github.io/jeevi-crafty-bangles/'}]
  }
];
const projectCards = [...document.querySelectorAll('.project-card')];
const modal = document.getElementById('projectModal');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalDescription = document.getElementById('modalDescription');
const modalTags = document.getElementById('modalTags');
const modalLinks = document.getElementById('modalLinks');
function openProjectModal(index) {
  const item = projectDetails[index];
  if (!item || !modal) return;
  modalTitle.textContent = item.title;
  modalCategory.textContent = item.category;
  modalDescription.textContent = item.description;
  modalTags.innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join('');
  modalLinks.innerHTML = item.links.filter(link => link.url !== '#').map(link =>
    `<a href="${link.url}" target="_blank" rel="noopener">${link.label} ↗</a>`
  ).join('');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  modal.querySelector('.modal-close').focus();
}
function closeProjectModal() {
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}
projectCards.forEach((card, index) => {
  const trigger = card.querySelector('.project-details-btn');
  if (trigger) trigger.addEventListener('click', () => openProjectModal(index));
});
document.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProjectModal));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeProjectModal();
});
