document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const utenteSalvato = JSON.parse(localStorage.getItem("utente"));

  if (
    utenteSalvato &&
    utenteSalvato.email === email &&
    utenteSalvato.password === password
  ) {
    alert("Login effettuato con successo!");
    window.location.href = "home.html";
  } else {
    const utenteFittizio = {
      nome: "Mario",
      cognome: "Rossi",
      email: email,
      password: password,
    };
    localStorage.setItem("utente", JSON.stringify(utenteFittizio));

    alert("Login effettuato con un profilo temporaneo.");
    window.location.href = "home.html";
  }
});
