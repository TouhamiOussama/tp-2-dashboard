
let nom = document.getElementById("nom");
let email = document.getElementById("email");
let password = document.getElementById("password");
let passwordConf = document.getElementById("passwordConf");


const formLogin = document.getElementById("login");
if (formLogin) {
    formLogin.addEventListener("submit", (e) => {
        e.preventDefault();
        let isValidEmail = verifier(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Adresse e-mail invalide");
        let isValidPass = verifier(password, password.value.length >= 8 && /\d/.test(password.value) ? "" : "8 caractères minimum, dont un chiffre")

        if (!isValidEmail || !isValidPass) return;
        window.location.href = "dashboard.html"

    });
}

const formRegister = document.getElementById("register");
if (formRegister) {
    formRegister.addEventListener("submit", (e) => {
        e.preventDefault();

        let isValidNom = verifier(nom, nom.value.trim().length >= 2 ? "" : "Le nom ne doit pas etre vide");
        let isValidEmail = verifier(email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value) ? "" : "Adresse e-mail invalide");
        let isValidPass = verifier(password, password.value.length >= 8 && /\d/.test(password.value) ? "" : "8 caractères minimum, dont un chiffre");
        let isValidPassConf = verifier(passwordConf, passwordConf.value === password.value && passwordConf.value.length > 0 ? "" : "Les mots de passe ne correspondent pas");

        if (!isValidNom || !isValidEmail || !isValidPass || !isValidPassConf) return;
        window.location.href = "dashboard.html"

    });
}