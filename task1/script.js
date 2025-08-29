// Universal lightbox for both galleries
const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentIdx = -1;

// Open lightbox from any gallery
galleryItems.forEach((item, idx) => {
  item.addEventListener('click', () => openLightbox(idx));
});
function openLightbox(idx) {
  currentIdx = idx;
  updateLightbox();
  lightbox.classList.remove('hidden');
  document.body.style.overflow = "hidden";
}
function updateLightbox() {
  const item = galleryItems[currentIdx];
  lightboxImg.src = item.querySelector('img').src;
  lightboxImg.alt = item.querySelector('img').alt;
  lightboxCaption.textContent = item.querySelector('.caption').textContent;
}
function changeImg(step) {
  currentIdx = (currentIdx + step + galleryItems.length) % galleryItems.length;
  updateLightbox();
}
prevBtn.onclick = () => changeImg(-1);
nextBtn.onclick = () => changeImg(1);
closeBtn.onclick = () => {
  lightbox.classList.add('hidden');
  document.body.style.overflow = "";
};
document.addEventListener('keydown', e => {
  if(lightbox.classList.contains('hidden')) return;
  if(e.key === "Escape") closeBtn.onclick();
  if(e.key === "ArrowRight") nextBtn.onclick();
  if(e.key === "ArrowLeft") prevBtn.onclick();
});
