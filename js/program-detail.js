const params = new URLSearchParams(window.location.search);
const categoryKey = params.get('category') || 'girl-child';
const data = PROGRAMS_DATA[categoryKey];

const catTitle = document.getElementById('catTitle');
const catTagline = document.getElementById('catTagline');
const programList = document.getElementById('programList');

if (!data) {
  catTitle.textContent = 'Program Not Found';
  catTagline.textContent = 'Return to the programs page.';
} else {
  catTitle.textContent = data.title;
  catTagline.textContent = data.tagline;

  data.programs.forEach(p => {
    const card = document.createElement('div');
    card.className = 'subprogram-card';
    card.innerHTML = `
      <span class="tag ${data.color}">${data.title}</span>
      <h3>${p.name}</h3>
      <p class="prog-cost-line">${p.cost}</p>
      <p>${p.summary}</p>
      <button class="btn-outline-dark">Read More / Support →</button>
    `;

    card.addEventListener('click', () => {
      openProgram(p, data.title);
    });

    programList.appendChild(card);
  });
}

// MODAL
const modal = document.getElementById('programModal');
const progClose = document.getElementById('progClose');
const progTag = document.getElementById('progTag');
const progName = document.getElementById('progName');
const progCost = document.getElementById('progCost');
const progSummary = document.getElementById('progSummary');
const progWhat = document.getElementById('progWhat');
const progImpact = document.getElementById('progImpact');
const progDonate = document.getElementById('progDonate');

function openProgram(p, catTitleText) {
  progTag.textContent = catTitleText;
  progName.textContent = p.name;
  progCost.textContent = p.cost;
  progSummary.textContent = p.summary;
  progWhat.textContent = p.what;
  progImpact.textContent = p.impact;
  progDonate.href = `donate.html?type=${p.donateType}&amount=${p.defaultAmount}`;
  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

function closeProgModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}
progClose.addEventListener('click', closeProgModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeProgModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeProgModal();
});