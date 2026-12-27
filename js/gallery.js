const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.gallery-card');
const modal = document.getElementById('galleryModal');
const modalClose = document.getElementById('modalClose');
const imageViewer = document.getElementById('imageViewer');
const videoViewer = document.getElementById('videoViewer');
const modalMainImage = document.getElementById('modalMainImage');
const subThumbs = document.getElementById('subThumbs');
const imgCounter = document.getElementById('imgCounter');
const modalVideo = document.getElementById('modalVideo');

const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalCaption = document.getElementById('modalCaption');
const modalReceipt = document.getElementById('modalReceipt');
const modalDonate = document.getElementById('modalDonate');

let currentImages = [];
let currentIndex = 0;

// 1. FILTER LOGIC
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (filter === 'all' || card.dataset.type === filter) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// 2. HELPER — RENDER IMAGE INDEX
function showImage(index) {
  if (!currentImages.length) return;
  if (index < 0) index = currentImages.length - 1;
  if (index >= currentImages.length) index = 0;
  currentIndex = index;

  modalMainImage.src = currentImages[currentIndex];
  imgCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;

  subThumbs.querySelectorAll('img').forEach((thumb, i) => {
    thumb.classList.toggle('active', i === currentIndex);
  });
}

// 3. CARD CLICK -> OPEN MODAL
cards.forEach(card => {
  card.addEventListener('click', () => {
    const d = card.dataset;
    const type = d.type;

    // Common story fields
    modalTag.textContent = d.program || 'Program';
    modalTitle.textContent = d.title;
    modalMeta.textContent = `${d.location} · ${d.date}`;
    modalCaption.textContent = d.caption;
    modalReceipt.href = d.receipt || 'transparency.html';
    modalDonate.href = `donate.html?type=${d.donateType || 'general'}&amount=${d.donateAmount || 6000}`;

    if (type === 'video') {
      // Show video mode
      imageViewer.style.display = 'none';
      subThumbs.style.display = 'none';
      videoViewer.style.display = 'block';
      modalVideo.src = `${d.youtube}?autoplay=1`;
    } else {
      // Show image mode
      videoViewer.style.display = 'none';
      modalVideo.src = '';
      imageViewer.style.display = 'flex';
      subThumbs.style.display = 'flex';

      currentImages = JSON.parse(d.images || '[]');
      subThumbs.innerHTML = '';
      currentImages.forEach((src, i) => {
        const thumb = document.createElement('img');
        thumb.src = src;
        thumb.alt = `Sub-image ${i + 1}`;
        thumb.addEventListener('click', () => showImage(i));
        subThumbs.appendChild(thumb);
      });
      showImage(0);
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
  });
});

// 4. IMAGE ARROWS
document.getElementById('prevImg').addEventListener('click', (e) => {
  e.stopPropagation();
  showImage(currentIndex - 1);
});
document.getElementById('nextImg').addEventListener('click', (e) => {
  e.stopPropagation();
  showImage(currentIndex + 1);
});

// 5. CLOSE MODAL
function closeModal() {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  modalVideo.src = ''; // stop video
}
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});