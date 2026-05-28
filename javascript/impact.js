// URL til Supabase-tabellen
const endpoint =
  "https://rucsqwfljyuvcfxzeuqf.supabase.co/rest/v1/dankortData?";

// Opretter indstillinger til forespørgslen
const options = {
  headers: {
    apikey: "sb_publishable_JYhWUFdiaXmTQsKT1BKBRg_rmJiXoHw",
  },
};

// Henter data fra Supabase
const data = await fetch(endpoint, options).then((response) => response.json());
console.log(data);

// Finder HTML-elementet med id="cards"
const cardsContainer = document.getElementById("cards");

// Render cards in a 2x2 grid
cardsContainer.innerHTML = '<div class="impact-cards-grid"></div>';
const grid = cardsContainer.querySelector(".impact-cards-grid");

data.forEach((item) => {
  grid.innerHTML += `
    <div class="impact-card">
      <div class="impact-card-left">
        <img src="${item.icon}" alt="${item.cardname}" class="impact-card-icon" />
        <div class="impact-card-value">${item.value}</div>
      </div>
      <div class="impact-card-right">
        <div class="impact-card-title">${item.cardname}</div>
        <div class="impact-card-desc">${item.description}</div>
        <button class="impact-card-btn">LÆS MERE</button>
      </div>
    </div>
  `;
});
