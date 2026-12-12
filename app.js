const ARTWORKS = [
  {
    id: "mural-01",
    title: "10-Meter Collaborative Exhibition Mural",
    category: "mural",
    medium: "Acrylic & Wall Emulsion on Wall Surface",
    dimensions: "10m × 2.4m",
    year: "2025",
    image: "images/mural-1.jpg",
    notes:
      "A monumental narrative mural conceptualized, drafted, and executed alongside a 50-student team for public exhibition. Built around sweeping visual rhythm, layered color blocking, and architectural scale."
  },
  {
    id: "painting-01",
    title: "Monsoon Light Study",
    category: "painting",
    medium: "Oil on Stretched Canvas",
    dimensions: "24 × 36 in",
    year: "2025",
    image: "images/painting-1.jpg",
    notes:
      "An exploration of diffused coastal light, wet reflections, and warm-cool chromatic balance painted in layered glazes."
  },
  {
    id: "pencil-01",
    title: "Charcoal & Graphite Figure Study",
    category: "pencil",
    medium: "Graphite & Charcoal on Textured Paper",
    dimensions: "16 × 20 in",
    year: "2024",
    image: "images/pencil-1.jpg",
    notes:
      "Observational tonal study focusing on anatomical structure, subtle shadow transitions, and expressive line weight."
  }
];

const CATEGORY_LABELS = {
  painting: "Painting",
  mural: "Mural",
  pencil: "Pencil Drawing"
};

let activeCategory = "all";
let filteredWorks = [...ARTWORKS];
let currentLightboxIndex = 0;

const pageTabs = document.querySelectorAll(".page-tab");
const pagePortfolio = document.getElementById("page-portfolio");
const pageAbout = document.getElementById("page-about");

pageTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    pageTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    const target = tab.dataset.page;
    if (target === "about") {
      pagePortfolio.hidden = true;
      pageAbout.hidden = false;
    } else {
      pageAbout.hidden = true;
      pagePortfolio.hidden = false;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

const gridEl = document.getElementById("gallery-grid");
const countEl = document.getElementById("work-count");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCategory = document.getElementById("lb-category");
const lbTitle = document.getElementById("lb-title");
const lbSpecs = document.getElementById("lb-specs");
const lbNotes = document.getElementById("lb-notes");

function renderGallery() {
  filteredWorks =
    activeCategory === "all"
      ? ARTWORKS
      : ARTWORKS.filter((item) => item.category === activeCategory);

  const label =
    activeCategory === "all"
      ? "all works"
      : `${CATEGORY_LABELS[activeCategory].toLowerCase()}s`;
  countEl.textContent = `Showing ${filteredWorks.length} ${label}`;

  gridEl.innerHTML = filteredWorks
    .map(
      (art, idx) => `
      <article class="art-card" tabindex="0" data-index="${idx}">
        <div class="art-thumb-wrap">
          <img src="${art.image}" alt="${art.title}" loading="lazy" />
        </div>
        <div class="art-info">
          <span class="badge">${CATEGORY_LABELS[art.category] || art.category}</span>
          <h2 class="art-title">${art.title}</h2>
          <p class="art-meta">${art.medium} &bull; ${art.year}</p>
          <p class="art-excerpt">${art.notes}</p>
          <span class="read-more-hint">View Artwork &amp; Description &rarr;</span>
        </div>
      </article>
    `
    )
    .join("");
}

function openLightbox(index) {
  currentLightboxIndex = index;
  const art = filteredWorks[index];
  if (!art) return;

  lbImg.src = art.image;
  lbImg.alt = art.title;
  lbCategory.textContent = CATEGORY_LABELS[art.category] || art.category;
  lbTitle.textContent = art.title;
  lbSpecs.textContent = `${art.medium} • ${art.dimensions} • ${art.year}`;
  lbNotes.textContent = art.notes;

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepLightbox(direction) {
  if (!filteredWorks.length) return;
  currentLightboxIndex =
    (currentLightboxIndex + direction + filteredWorks.length) % filteredWorks.length;
  openLightbox(currentLightboxIndex);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderGallery();
  });
});

gridEl.addEventListener("click", (e) => {
  const card = e.target.closest(".art-card");
  if (card) openLightbox(Number(card.dataset.index));
});

gridEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const card = e.target.closest(".art-card");
    if (card) openLightbox(Number(card.dataset.index));
  }
});

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.querySelector(".lightbox-backdrop").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => stepLightbox(-1));
document.getElementById("lb-next").addEventListener("click", () => stepLightbox(1));

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

document.getElementById("year").textContent = new Date().getFullYear();
renderGallery();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
