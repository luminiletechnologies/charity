const leaderModal = document.getElementById('leaderModal');
const leaderClose = document.getElementById('leaderClose');
const leaderImg = document.getElementById('leaderImg');
const leaderName = document.getElementById('leaderName');
const leaderRole = document.getElementById('leaderRole');
const leaderBio = document.getElementById('leaderBio');
const leaderEmail = document.getElementById('leaderEmail');

document.querySelectorAll('.leader-card').forEach(card => {
  card.addEventListener('click', () => {
    const d = card.dataset;
    leaderImg.src = d.image || 'images/leaders/default.jpg';
    leaderName.textContent = d.name;
    leaderRole.textContent = d.role;
    leaderBio.textContent = d.bio;
    leaderEmail.href = `mailto:${d.email || 'info@nzadi.org'}`;
    leaderModal.classList.add('active');
    leaderModal.setAttribute('aria-hidden', 'false');
  });
});

function closeLeaderModal() {
  leaderModal.classList.remove('active');
  leaderModal.setAttribute('aria-hidden', 'true');
}
leaderClose.addEventListener('click', closeLeaderModal);
leaderModal.addEventListener('click', (e) => {
  if (e.target === leaderModal) closeLeaderModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLeaderModal();
});