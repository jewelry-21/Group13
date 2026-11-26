const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

function showForm(formName) {
    const isLogin = formName === "login";

    loginForm.classList.toggle("hidden", !isLogin);
    registerForm.classList.toggle("hidden", isLogin);

    formTitle.textContent = isLogin
        ? "Sign in to your account"
        : "Create your account";

    formSubtitle.textContent = isLogin
        ? "Enter your details to access your account."
        : "Register to access your barangay services.";

    document.getElementById("loginMessage").textContent = "";
    document.getElementById("registerMessage").textContent = "";
}

document.querySelectorAll(".switch-button").forEach((button) => {
    button.addEventListener("click", () => showForm(button.dataset.form));
});

loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!loginForm.reportValidity()) return;

    document.getElementById("loginMessage").textContent =
        "Sign-in form submitted. Connect this page to your authentication system.";
});

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!registerForm.reportValidity()) return;

    document.getElementById("registerMessage").textContent =
        "Registration form submitted. Connect this page to your backend to save accounts.";
});

document.getElementById("forgotLink").addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("loginMessage").textContent =
        "Password recovery can be connected to your email or account system.";
});