const cards = [...document.querySelectorAll(".article-card")];
const filterButtons = [...document.querySelectorAll("[data-filter]")];
const search = document.querySelector("#article-search");
const resultsCount = document.querySelector("#results-count");
const emptyState = document.querySelector("#empty-state");
let selectedCategory = "all";

function updateArchive() {
  const query = search.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  for (const card of cards) {
    const matchesCategory = selectedCategory === "all" || card.dataset.category === selectedCategory;
    const matchesSearch = card.dataset.search.includes(query);
    const isVisible = matchesCategory && matchesSearch;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  }

  resultsCount.textContent = `${visibleCount} ${visibleCount === 1 ? "article" : "articles"} from the archive`;
  emptyState.hidden = visibleCount !== 0;
}

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    selectedCategory = button.dataset.filter;
    for (const item of filterButtons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    updateArchive();
  });
}

search.addEventListener("input", updateArchive);
