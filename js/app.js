let allData = [];

async function cargarMundiales(){
  const res = await fetch('./data/worldcups.json');
  allData = await res.json();
  renderCards(allData);
}

function crearCard(m){
  const card = document.createElement('article');
  card.className = 'card';
  card.setAttribute('data-aos','fade-up');

  const flagHtml = m.championFlag ? `<img src="${m.championFlag}" alt="Bandera de ${m.champion}" class="flag">` : '';
  const posterHtml = m.poster ? `<img src="${m.poster}" alt="Póster Mundial ${m.year}" class="poster">` : '';

  card.innerHTML = `
    <div class="head">
      <div>
        <div class="year">${m.year} - ${m.champion} ${flagHtml}</div>
        <div class="host">Sede: ${m.host}</div>
        ${posterHtml}
      </div>
    </div>
    <div class="content">
      <div class="meta">
        <span><strong>Campeón:</strong> ${m.champion}</span>
        <span><strong>Subcampeón:</strong> ${m.runnerUp}</span>
        <span><strong>Goleador:</strong> ${m.topScorer}</span>
        <span><strong>Resultado final:</strong> ${m.scoreFinal || '—'}</span>
      </div>
      <div class="summary">${m.summary || ''}</div>
    </div>
  `;
  return card;
}

function renderCards(data){
  const timeline = document.getElementById('timeline');
  timeline.innerHTML = '';
  if(!data.length) timeline.innerHTML = '<p style="color:var(--muted)">No se encontraron resultados.</p>';
  else data.forEach(m => timeline.appendChild(crearCard(m)));
  if(window.AOS) AOS.refresh();
}

function applyFilters(){
  const champ = document.getElementById('champion-filter').value.trim().toLowerCase();
  const dec = document.getElementById('decade-filter').value;
  const query = document.getElementById('search-input').value.trim().toLowerCase();

  let filtered = allData.filter(m => {
    let okDec = dec === 'all' || Math.floor(m.year/10)*10 === Number(dec);
    let okChamp = !champ || m.champion.toLowerCase().includes(champ);
    let okQuery = !query || `${m.year} ${m.host} ${m.champion} ${m.runnerUp} ${m.summary}`.toLowerCase().includes(query);
    return okDec && okChamp && okQuery;
  });

  renderCards(filtered);
}

function setupListeners(){
  document.getElementById('decade-filter').addEventListener('change', applyFilters);
  document.getElementById('champion-filter').addEventListener('input', applyFilters);
  document.getElementById('search-input').addEventListener('input', applyFilters);
  document.getElementById('clear-filters').addEventListener('click', ()=>{
    document.getElementById('decade-filter').value='all';
    document.getElementById('champion-filter').value='';
    document.getElementById('search-input').value='';
    renderCards(allData);
  });
  document.getElementById('search-clear').addEventListener('click', ()=>{document.getElementById('search-input').value='';applyFilters();});

  const btn = document.getElementById('toggle-theme');
  const prefers = localStorage.getItem('wc_theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  if(prefers === 'light') document.body.classList.add('light');
  btn.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
  btn.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
    btn.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
    localStorage.setItem('wc_theme', document.body.classList.contains('light') ? 'light' : 'dark');
  });
}

setupListeners();
cargarMundiales();