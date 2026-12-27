const grid = document.getElementById('programGrid');
const filterBtns = document.querySelectorAll('.program-filters .filter-btn');
const modal = document.getElementById('programModal');
const progClose = document.getElementById('progClose');

const modalImg = document.getElementById('modalProgramImage');
const modalTag = document.getElementById('modalCategoryTag');
const modalName = document.getElementById('modalProgramName');
const modalCost = document.getElementById('modalProgramCost');
const modalSummary = document.getElementById('modalProgramSummary');
const modalWhat = document.getElementById('modalProgramWhat');
const modalAchievements = document.getElementById('modalProgramAchievements');
const modalImpact = document.getElementById('modalProgramImpact');
const modalDonate = document.getElementById('modalProgramDonate');

// 1. RENDER CARDS
function renderPrograms(filter = 'all') {
  grid.innerHTML = '';
  PROGRAMS_DATA
    .filter(p => filter === 'all' || p.category === filter)
    .forEach(p => {
      const card = document.createElement('div');
      card.className = 'program-card';
      card.innerHTML = `
        <div class="program-img-wrap">
          <img src="${p.image}" alt="${p.name}">
          <span class="program-tag">${p.categoryLabel}</span>
        </div>
        <div class="program-card-body">
          <h3>${p.name}</h3>
          <p class="program-cost">${p.cost}</p>
          <p>${p.summary}</p>
          <span class="read-more">Read more & support →</span>
        </div>
      `;
      card.addEventListener('click', () => openModal(p));
      grid.appendChild(card);
    });
}

// 2. FILTER
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderPrograms(btn.dataset.filter);
  });
});

// 3. OPEN MODAL
function openModal(p) {
  modalImg.src = p.image;
  modalTag.textContent = p.categoryLabel;
  modalName.textContent = p.name;
  modalCost.textContent = p.cost;
  modalSummary.textContent = p.summary;
  modalWhat.textContent = p.what;
  modalImpact.textContent = p.impact;
  modalDonate.href = `donate.html?type=${p.donateType}&amount=${p.defaultAmount}`;

  modalAchievements.innerHTML = '';
  p.achievements.forEach(a => {
    const li = document.createElement('li');
    li.textContent = a;
    modalAchievements.appendChild(li);
  });

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
}

// 4. CLOSE MODAL
function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
}
progClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// INIT
renderPrograms('all');