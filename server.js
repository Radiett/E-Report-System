const LS_KEY = 'e_reports_data';
let reports = JSON.parse(localStorage.getItem(LS_KEY)) || [];

const form = document.getElementById('reportForm');
const list = document.getElementById('list');
const noData = document.getElementById('noData');
const search = document.getElementById('search');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const data = {
    id: Date.now(),
    title: document.getElementById('title').value.trim(),
    brand: document.getElementById('brand').value.trim(),
    year: document.getElementById('year').value,
    price: document.getElementById('price').value,
    condition: document.getElementById('condition').value,
    notes: document.getElementById('notes').value.trim(),
    image: document.getElementById('imageLink').value.trim(),
    updatedAt: new Date().toISOString()
  };

  reports.unshift(data);
  localStorage.setItem(LS_KEY, JSON.stringify(reports));
  form.reset();
  renderList();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  form.reset();
});

search.addEventListener('input', renderList);

function renderList() {
  list.innerHTML = '';
  const keyword = search.value.toLowerCase();
  const filtered = reports.filter(r =>
    r.title.toLowerCase().includes(keyword) ||
    r.brand.toLowerCase().includes(keyword) ||
    r.notes.toLowerCase().includes(keyword)
  );

  if (filtered.length === 0) {
    noData.style.display = 'block';
    return;
  }
  noData.style.display = 'none';

  filtered.forEach((r) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `
      <img src="${r.image || 'https://i.ibb.co/0GVL3sm/default-motor.jpg'}" alt="Motor" onerror="this.src='https://i.ibb.co/0GVL3sm/default-motor.jpg'">
      <div class="item-content">
        <h3>${r.title}</h3>
        <p><b>Merek:</b> ${r.brand}</p>
        <p><b>Tahun:</b> ${r.year}</p>
        <p><b>Kondisi:</b> ${r.condition}</p>
        <p>${r.notes}</p>
        <p class="price">Rp ${Number(r.price).toLocaleString('id-ID')}</p>
      </div>
    `;
    list.appendChild(div);
  });
}

renderList();


const items = document.querySelectorAll('.about-text, .ceo-card');
window.addEventListener('scroll', () => {
  items.forEach(i => {
    const top = i.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) i.classList.add('show');
  });
});
