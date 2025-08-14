let cont = document.querySelector(".carousel-image");
let before = document.querySelector(".before");
let next = document.querySelector(".next");
let images = document.querySelectorAll(".carousel img");

let currentIndex = 0;

function updateCarousel() {
  let imageWidth = images[0].clientWidth;
  cont.style.transform = `translateX(${-currentIndex * imageWidth}px)`;
}

next.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  updateCarousel();
});

before.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  updateCarousel();
});