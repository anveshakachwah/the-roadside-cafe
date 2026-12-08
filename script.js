const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
const filters=[...document.querySelectorAll('.filter')];
const cards=[...document.querySelectorAll('.menu-card')];
const search=document.querySelector('#menuSearch');
const noResults=document.querySelector('#noResults');
let activeFilter='all';
function updateMenu(){const query=search.value.trim().toLowerCase();let shown=0;cards.forEach(card=>{const categoryMatch=activeFilter==='all'||card.dataset.category===activeFilter;const textMatch=!query||card.dataset.name.includes(query)||card.textContent.toLowerCase().includes(query);const visible=categoryMatch&&textMatch;card.hidden=!visible;if(visible)shown++});noResults.hidden=shown!==0}
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(item=>item.classList.remove('active'));button.classList.add('active');activeFilter=button.dataset.filter;updateMenu()}));
search.addEventListener('input',updateMenu);
document.querySelector('#year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
