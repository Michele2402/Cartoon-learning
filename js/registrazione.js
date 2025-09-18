document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const cognome = document.getElementById("cognome").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const utente = {
    nome,
    cognome,
    email,
    password,
  };

  localStorage.setItem("utente", JSON.stringify(utente));

  alert("Registrazione completata!");
  window.location.href = "home.html";
});
