const utente = localStorage.getItem("utente");

if (utente) {
  window.location.href = "pages/home.html";
}

function vaiLogin() {
  window.location.href = "pages/login.html";
}

function vaiRegistrazione() {
  window.location.href = "pages/registrazione.html";
}
