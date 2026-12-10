const photos = [
  { src: "https://images.pexels.com/photos/2918595/pexels-photo-2918595.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Alpine lake", tag: "nature", alt: "Turquoise alpine lake in the Sierra Nevada" },
  { src: "https://images.pexels.com/photos/13211819/pexels-photo-13211819.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Neon night", tag: "city", alt: "Night street with neon signs and light trails" },
  { src: "https://images.pexels.com/photos/7193043/pexels-photo-7193043.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Red fox", tag: "wildlife", alt: "Close-up of a red fox" },
  { src: "https://images.pexels.com/photos/722497/pexels-photo-722497.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Mirror lake", tag: "nature", alt: "Mountains reflected in a calm lake" },
  { src: "https://images.pexels.com/photos/3079713/pexels-photo-3079713.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Prague sunset", tag: "city", alt: "Street in Prague at sunset" },
  { src: "https://images.pexels.com/photos/14014384/pexels-photo-14014384.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Autumn fox", tag: "wildlife", alt: "Red fox among autumn leaves" },
  { src: "https://images.pexels.com/photos/3380604/pexels-photo-3380604.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Foggy morning", tag: "nature", alt: "Foggy lake with pink blossoms" },
  { src: "https://images.pexels.com/photos/3089470/pexels-photo-3089470.jpeg?auto=compress&cs=tinysrgb&w=800", title: "Evening lights", tag: "city", alt: "Quiet street with street lights in the evening" },
  { src: "https://images.pexels.com/photos/6243524/pexels-photo-6243524.jpeg?auto=compress&cs=tinysrgb&w=800", title: "On the rocks", tag: "wildlife", alt: "Red fox standing among rocks" }
];

const gallery = document.querySelector(".gallery");

photos.forEach((photo) => {
  gallery.innerHTML += `
    <article class="card" data-category="${photo.tag}">
      <a href="${photo.src}"><img src="${photo.src}" alt="${photo.alt}" /></a>
      <div class="card-info">
        <h3 class="card-title">${photo.title}</h3>
        <span class="card-tag">${photo.tag}</span>
      </div>
    </article>`;
});

const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
document.querySelector(".subtitle").textContent = `${cards.length} photos · filter them or click one to open it full screen`;

const countByTag = (tag) => photos.filter((photo) => photo.tag === tag).length;

buttons.forEach((button) => {
  const tag = button.dataset.filter;
  if (tag !== "all") button.textContent += ` (${countByTag(tag)})`;
});

photos.forEach((photo) => console.log(photo.title));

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
  current = (index + list.length) % list.length;
  const img = list[current].querySelector("img");
  const title = list[current].querySelector(".card-title").textContent;

  lbImg.src = img.src.replace("w=800", "w=1600");
  lbImg.alt = img.alt;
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
  card.addEventListener("click", (e) => {
    e.preventDefault();
    openLightbox(card);
  });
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
