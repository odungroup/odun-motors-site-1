
const menuBtn = document.getElementById('menuBtn');
const mobileNav = document.getElementById('mobileNav');
if (menuBtn && mobileNav) menuBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));

const dataEl = document.getElementById('inventory-data');
const grid = document.getElementById('inventoryGrid');
const tmpl = document.getElementById('carCard');
const chips = document.querySelectorAll('.chip');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

let cars = [];
try { cars = JSON.parse(dataEl.textContent); } catch (e) { cars = []; }

function render(list) {
  grid.innerHTML = '';
  list.forEach(c => {
    const n = tmpl.content.cloneNode(true);
    n.querySelector('.car-img').src = c.image;
    n.querySelector('.car-title').textContent = c.title;
    n.querySelector('.price').textContent = '$' + c.price.toLocaleString();
    n.querySelector('.car-badges').textContent = c.category.join(' · ');
    n.querySelector('.year').textContent = c.year;
    n.querySelector('.odo').textContent = c.odo;
    n.querySelector('.fuel').textContent = c.fuel;
    n.querySelector('.grade').textContent = c.grade;
    n.querySelector('.inquire-btn').addEventListener('click', () => {
      location.hash = '#contact';
      const msg = document.querySelector('textarea[name="message"]');
      if (msg) msg.value = `Interested in: ${c.title} (${c.year}) — ${c.odo} — $${c.price.toLocaleString()}`;
    });
    grid.appendChild(n);
  });
}
function filter(category) {
  chips.forEach(ch => ch.classList.toggle('active', ch.dataset.filter === category));
  if (category === 'all') { render(cars); return; }
  render(cars.filter(c => c.category.includes(category)));
}
function filterAll(){ filter('all'); }
chips.forEach(ch => ch.addEventListener('click', () => filter(ch.dataset.filter)));
render(cars);
