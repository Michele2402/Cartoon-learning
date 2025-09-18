const utente = JSON.parse(localStorage.getItem("utenteRegistrato")) || {
  nome: "",
};

function vaiAllaPagina(pagina) {
  if (pagina) window.location.href = pagina;
}

document.addEventListener("DOMContentLoaded", () => {
  const selectMenu = document.querySelector(".adult-section select");

  selectMenu.addEventListener("change", (event) => {
    const value = event.target.value;
    if (value) {
      window.location.href = value;
    }
  });
});
