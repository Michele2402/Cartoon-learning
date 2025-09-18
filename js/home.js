const utente = JSON.parse(localStorage.getItem("utenteRegistrato")) || {
  nome: "",
};
document.getElementById("nome").textContent = utente.nome || "";

function vaiAllaPagina(pagina) {
  if (pagina) window.location.href = pagina;
}
