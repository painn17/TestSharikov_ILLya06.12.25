const cardsContainer = document.getElementById("cardsContainer");
const searchInput = document.getElementById("searchInput");
const loadMoreBtn = document.getElementById("loadMoreBtn");

const categoryButtons = document.querySelectorAll(".filters__btn");

let currentCategory = "all";
let currentSearch = "";
let visibleCount = 6;

function updateCategoryCounters() {
  const counts = window.COURSES.reduce(
    (acc, course) => {
      acc.total += 1;
      acc[course.category] = (acc[course.category] || 0) + 1;
      return acc;
    },
    { total: 0 }
  );

  categoryButtons.forEach((btn) => {
    const category = btn.dataset.category;

    let count = category === "all" ? counts.total : counts[category] || 0;

    const oldSup = btn.querySelector("sup");
    if (oldSup) oldSup.remove();

    const sup = document.createElement("sup");
    sup.className = "filters__count";
    sup.textContent = count;

    btn.appendChild(sup);
  });
}

updateCategoryCounters();
renderCards();

function renderCards() {
  cardsContainer.innerHTML = "";

  let filtered = window.COURSES.filter((card) => {
    const matchesCategory = currentCategory === "all" || card.category === currentCategory;

    const matchesSearch = card.title.toLowerCase().includes(currentSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  filtered.slice(0, visibleCount).forEach((card) => {
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
            <div class="card__img">
                <img src="${card.img}" alt="${card.title}">
            </div>
            <div class="card__body">
                <span class="card__tag card__tag_${card.category}">
                    ${card.category}
                </span>

                <h3 class="card__title">${card.title}</h3>

                <div class="card__info">
                    <span class="card__price">$${card.price}</span>
                    <span class="card__author">| by ${card.author}</span>
                </div>
            </div>
        `;
    cardsContainer.appendChild(el);
  });

  loadMoreBtn.style.display = filtered.length > visibleCount ? "block" : "none";
}

renderCards();

/* === CATEGORY FILTERS === */

categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("filters__btn_active"));
    btn.classList.add("filters__btn_active");

    currentCategory = btn.dataset.category;
    visibleCount = 6;
    renderCards();
  });
});

/* === SEARCH === */

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value.trim();
  visibleCount = 6;
  renderCards();
});

/* === LOAD MORE === */

loadMoreBtn.addEventListener("click", () => {
  visibleCount += 6;
  renderCards();
});
