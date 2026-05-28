
const slider = document.querySelector(".slider");
const slides = document.querySelector(".slides");
const images = slides ? slides.querySelectorAll("img") : [];
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
let index = 0;

function showSlide() {
  if (!slides || !slider) return;
  const slideWidth = slider.clientWidth;
  slides.style.transform = `translateX(-${index * slideWidth}px)`;
}

window.addEventListener("resize", showSlide);

if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    index++;
    if (index >= images.length) {
      index = 0;
    }
    showSlide();
  });
}

if (prevBtn) {
  prevBtn.addEventListener("click", () => {
    index--;
    if (index < 0) {
      index = images.length - 1;
    }
    showSlide();
  });
}

showSlide();