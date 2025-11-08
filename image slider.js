const slides = document.querySelector(".slides");
const slideImgs = document.querySelectorAll(".slide");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const dotsContainer = document.getElementById("dots");

const total = slideImgs.length;
let index = 0;

/* ---------- build dots ---------- */
for (let i = 0; i < total; i++) {
  const dot = document.createElement("button");
  dot.dataset.index = i;
  if (i === 0) dot.classList.add("active");
  dotsContainer.appendChild(dot);
}

/* ---------- helpers ---------- */
function goToSlide(i) {
  index = (i + total) % total; // wrap around
  slides.style.transform = `translateX(-${index * 100}%)`;
  updateDots();
}

function updateDots() {
  dotsContainer.querySelectorAll("button").forEach(btn =>
    btn.classList.toggle("active", +btn.dataset.index === index)
  );
}

/* ---------- event listeners ---------- */
prevBtn.onclick = () => goToSlide(index - 1);
nextBtn.onclick = () => goToSlide(index + 1);

dotsContainer.onclick = e => {
  if (e.target.tagName === "BUTTON") {
    goToSlide(+e.target.dataset.index);
  }
};

/* ---------- optional: auto‑slide ---------- */
let auto = setInterval(() => goToSlide(index + 1), 4000);

["mouseenter", "mouseleave"].forEach(evt =>
  slides.addEventListener(evt, e => {
    clearInterval(auto);
    if (evt === "mouseleave") auto = setInterval(() => goToSlide(index + 1), 4000);
  })
);
