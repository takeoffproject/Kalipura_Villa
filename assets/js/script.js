AOS.init({
  duration: 1000,
  once: true,
});

const navbar = document.getElementById("mainNavbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled");
  } else {
    navbar.classList.remove("navbar-scrolled");
  }
});

const track = document.getElementById("sliderTrack");
let cards = Array.from(document.querySelectorAll(".slider-card"));
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let index;
let autoSlideInterval;

/* Responsive visible card */
function getVisibleCards() {
  return window.innerWidth <= 768 ? 1 : 3;
}

/* Clone cards for loop */
function setupClones() {
  track.innerHTML = "";

  const visible = getVisibleCards();
  const headClones = cards
    .slice(0, visible)
    .map((card) => card.cloneNode(true));
  const tailClones = cards.slice(-visible).map((card) => card.cloneNode(true));

  tailClones.forEach((clone) => track.appendChild(clone));
  cards.forEach((card) => track.appendChild(card));
  headClones.forEach((clone) => track.appendChild(clone));

  cards = Array.from(track.children);
  index = visible;
}

function updateSlider(animate = true) {
  const cardWidth = cards[0].offsetWidth;

  if (!animate) {
    track.classList.add("no-transition");
  } else {
    track.classList.remove("no-transition");
  }

  track.style.transform = `translateX(-${index * cardWidth}px)`;
}

/* Next Slide */
function nextSlide() {
  index++;
  updateSlider();

  const visible = getVisibleCards();

  if (index === cards.length - visible) {
    setTimeout(() => {
      index = visible;
      updateSlider(false);
    }, 500);
  }
}

/* Prev Slide */
function prevSlide() {
  index--;
  updateSlider();

  const visible = getVisibleCards();

  if (index === 0) {
    setTimeout(() => {
      index = cards.length - visible * 2;
      updateSlider(false);
    }, 500);
  }
}

/* Auto Slide */
function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

/* Event */
nextBtn.addEventListener("click", () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

prevBtn.addEventListener("click", () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});

/* Init */
window.addEventListener("resize", () => {
  setupClones();
  updateSlider(false);
});

setupClones();
updateSlider(false);
startAutoSlide();
