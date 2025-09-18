const grid = document.getElementById("memory-grid");
const punteggioEl = document.getElementById("punteggio");
const completatoEl = document.getElementById("completato");
const tentativiFinaliEl = document.getElementById("tentativi-finali");

let tentativi = 0;
let trovate = 0;

// Coppie: emoji + testo
const cardsData = [
  { type: "emoji", value: "😄", pair: "Gioia" },
  { type: "text", value: "Gioia", pair: "😄" },
  { type: "emoji", value: "😢", pair: "Tristezza" },
  { type: "text", value: "Tristezza", pair: "😢" },
  { type: "emoji", value: "😠", pair: "Rabbia" },
  { type: "text", value: "Rabbia", pair: "😠" },
  { type: "emoji", value: "😨", pair: "Paura" },
  { type: "text", value: "Paura", pair: "😨" },
  { type: "emoji", value: "😲", pair: "Sorpresa" },
  { type: "text", value: "Sorpresa", pair: "😲" },
  { type: "emoji", value: "😌", pair: "Calma" },
  { type: "text", value: "Calma", pair: "😌" },
];

let cards = [...cardsData];
cards.sort(() => 0.5 - Math.random());

// Disegna carte
cards.forEach((card) => {
  const carta = document.createElement("div");
  carta.classList.add("carta");
  carta.innerHTML = `
    <div class="carta-inner">
      <div class="carta-back">?</div>
      <div class="carta-front">${card.value}</div>
    </div>
  `;
  carta.dataset.value = card.value;
  carta.dataset.pair = card.pair;
  grid.appendChild(carta);
});

let firstCard = null;
let lock = false;

grid.addEventListener("click", (e) => {
  const clicked = e.target.closest(".carta");
  if (!clicked || lock || clicked.classList.contains("matched")) return;

  clicked.classList.add("flipped");

  if (!firstCard) {
    firstCard = clicked;
  } else {
    const secondCard = clicked;
    lock = true;
    tentativi++;
    punteggioEl.textContent = `Tentativi: ${tentativi}`;

    if (
      firstCard.dataset.pair === secondCard.dataset.value ||
      secondCard.dataset.pair === firstCard.dataset.value
    ) {
      // Match
      setTimeout(() => {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        trovate += 2;
        firstCard = null;
        lock = false;

        if (trovate === cards.length) {
          // Gioco completato
          tentativiFinaliEl.textContent = tentativi;
          completatoEl.classList.remove("nascosto");
          grid.style.display = "none";
        }
      }, 800);
    } else {
      // No match
      setTimeout(() => {
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        firstCard = null;
        lock = false;
      }, 1000);
    }
  }
});

function fine() {
  localStorage.setItem("attivita", 3);
  window.location.href = "congratulazioni.html";
}
