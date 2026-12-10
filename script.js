const esportsWorks = [
  "images/work1.jpg",
  "images/work2.jpg",
  "images/work3.jpg",
  "images/work4.jpg",
  "images/work5.jpg",
  "images/work6.jpg",
  "images/work7.jpg",
  "images/work8.jpg",
  "images/work9.jpg",
  "images/work10.jpg",
  "images/work11.jpg",
  "images/work12.jpg",
  "images/work13.jpg"
];

let currentIndex = 0;
const modal = document.getElementById("galleryModal");
const modalImage = document.getElementById("modalImage");
const modalCounter = document.getElementById("modalCounter");
const thumbStrip = document.getElementById("thumbStrip");

if (modal && modalImage && modalCounter && thumbStrip) {
  esportsWorks.forEach((src, index) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = `Esports Artwork ${index + 1}`;
    img.onclick = () => showSlide(index);
    thumbStrip.appendChild(img);
  });
}

function openEsportsGallery(index = 0) {
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  showSlide(index);
}

function closeEsportsGallery() {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function showSlide(index) {
  if (!modalImage || !modalCounter || !thumbStrip) return;
  if (index < 0) index = esportsWorks.length - 1;
  if (index >= esportsWorks.length) index = 0;
  currentIndex = index;

  modalImage.src = esportsWorks[currentIndex];
  modalCounter.textContent = `${currentIndex + 1} / ${esportsWorks.length} — Universidad de Dagupan Esports`;

  const thumbs = thumbStrip.querySelectorAll("img");
  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === currentIndex);
  });
  if (thumbs[currentIndex]) {
    thumbs[currentIndex].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

function changeSlide(step) {
  showSlide(currentIndex + step);
}

document.addEventListener("keydown", (e) => {
  if (!modal || !modal.classList.contains("open")) return;
  if (e.key === "ArrowRight") changeSlide(1);
  if (e.key === "ArrowLeft") changeSlide(-1);
  if (e.key === "Escape") closeEsportsGallery();
});

if (modalImage) {
  let touchStartX = 0;
  modalImage.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });
  modalImage.addEventListener("touchend", (e) => {
    const touchEndX = e.changedTouches[0].screenX;
    if (touchStartX - touchEndX > 40) changeSlide(1);
    if (touchEndX - touchStartX > 40) changeSlide(-1);
  });
}