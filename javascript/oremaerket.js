// URL til Supabase-tabellen
const endpoint =
  "https://lattoiauszszhtwsxzyw.supabase.co/rest/v1/Virksomheder?";

// Opretter indstillinger til forespørgslen
const options = {
  headers: {
    apikey: "sb_publishable_CNQM-r-sGps8JuWjFslScg_Z2GRkmkq",
  },
};

// Henter data fra Supabase
const data = await fetch(endpoint, options).then((response) => response.json());
console.log(data);

// Finder HTML-elementet med id="cards"
const cardsContainer = document.getElementById("partner-cards");

// Gennemgår alle rækker fra databasen og opretter et kort for hver række
data.forEach((item) => {
  cardsContainer.innerHTML += `
    <article class="card">
      <img src="${item.logo}" alt="${item.cardname}">
    </article>
  `;
});
