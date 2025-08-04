const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".card");
const searchInput = document.querySelector(".search-bar input");
const searchButton = document.querySelector(".search-btn");
const heroSection = document.getElementById("heroSection");
const heroBackgrounds = document.querySelectorAll(".hero-background");
const heroContents = document.querySelectorAll(".hero-content");
const style = document.createElement("style");
const destinationWrapper = document.getElementById("destBtn");
const destContent = document.querySelector(".dest-content");

destinationWrapper.addEventListener("mouseenter", () => {
  destContent.style.display="block"
});
destinationWrapper.addEventListener("mouseleave", () => {
  destContent.style.display="none"
})

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.textContent.trim();
    updateActiveButton(button);
    filterCards(category);
    const selectedCategory = button.getAttribute("data-category");
    switchHeroSection(selectedCategory);
  });
});

function filterCards(category) {
  cards.forEach((card) => {
    const placeElement = card.querySelector("#place");
    const placeText = placeElement?.textContent.trim() || "";
    const cardCategory = placeText.replace("In ", "").toLowerCase();

    if (
      !placeElement ||
      (category !== "All" && cardCategory !== category.toLowerCase())
    ) {
      card.classList.add("hidden");
    } else {
      card.classList.remove("hidden");
    }
  });
}

function updateActiveButton(clickedButton) {
  filterButtons.forEach((btn) => btn.classList.remove("active"));
  clickedButton.classList.add("active");
}
function searchCards(searchTerm) {
  const term = searchTerm.toLowerCase().trim();
  cards.forEach((card) => {
    const title =
      card.querySelector(".card-title")?.textContent.toLowerCase() || "";
    const country =
      card.querySelector(".country-name")?.textContent.toLowerCase() || "";
    const place = card.querySelector("#place")?.textContent.toLowerCase() || "";
    const matches =
      title.includes(term) || country.includes(term) || place.includes(term);

    if (term === "" || matches) {
      card.classList.remove("search-hidden");
    } else {
      card.classList.add("search-hidden");
    }
  });
}
if (searchInput) {
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchCards(e.target.value);
    }
  });
}

if (searchButton) {
  searchButton.addEventListener("click", () => {
    searchCards(searchInput.value);
  });
}

function switchHeroSection(category) {
  heroBackgrounds.forEach((bg) => bg.classList.remove("active"));
  heroContents.forEach((content) => content.classList.remove("active"));

  if (category === "all") {
    heroSection.classList.add("default");
    heroSection.style.height = "35vh";
    document.getElementById("heroDefault")?.classList.add("active");
    document.getElementById("heroContentDefault")?.classList.add("active");
  } else {
    heroSection.classList.remove("default");
    heroSection.style.height = "65vh";
    const capCategory = category.charAt(0).toUpperCase() + category.slice(1);
    document.getElementById(`hero${capCategory}`)?.classList.add("active");
    document
      .getElementById(`heroContent${capCategory}`)
      ?.classList.add("active");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  cards.forEach((card) => {
    card.classList.remove("hidden");
    card.classList.remove("search-hidden");
  });

  filterCards("All");
  switchHeroSection("all");

  let allBtn;
  for (const btn of filterButtons) {
    const category = btn.getAttribute("data-category");
    if (category && category.toLowerCase() === "all") {
      allBtn = btn;
      break;
    }
  }
  if (allBtn) {
    updateActiveButton(allBtn);
  }
});
