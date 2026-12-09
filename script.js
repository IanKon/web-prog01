const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
document.querySelector(".subtitle").textContent = `${cards.length} photos · filter them or click one to open it full screen`;

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    buttons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    cards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

const lightbox = document.getElementById("lightbox");
const lbImg = lightbox.querySelector(".lb-img");
const lbCaption = lightbox.querySelector(".lb-caption");
let current = 0;

function visibleCards() {
  return [...cards].filter((card) => !card.classList.contains("hidden"));
}

function showImage(index) {
  const list = visibleCards();
  current = (index + list.length) % list.length;  const img = list[current].querySelector("img");
  const title = list[current].querySelector(".card-title").textContent;

  lbImg.src = img.src.replace("w=800", "w=1600");  lbImg.alt = img.alt;
  lbCaption.textContent = `${title} — ${current + 1} / ${list.length}`;
}

function openLightbox(card) {
  showImage(visibleCards().indexOf(card));
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

cards.forEach((card) => {
  card.addEventListener("click", () => openLightbox(card));
});

lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lb-prev").addEventListener("click", () => showImage(current - 1));
lightbox.querySelector(".lb-next").addEventListener("click", () => showImage(current + 1));

lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") showImage(current - 1);
  if (e.key === "ArrowRight") showImage(current + 1);
});
