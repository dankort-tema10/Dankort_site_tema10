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

// Gennemgår alle rækker fra databasen og opretter et kort for hver række
data.forEach((item) => {
  cardsContainer.innerHTML += `
    <article class="card">
      <img src="${item.icon}" alt="${item.cardname}">
      <h2>${item.cardname}</h2>
      <p>${item.description}</p>
      <h3>${item.value}</h3>
    </article>
  `;
});
