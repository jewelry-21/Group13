
// LOGIN AND REGISTER ELEMENTS

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");

// SWITCH FORMS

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

// FORM SWITCHING BUTTONS

document.querySelectorAll(".switch-button").forEach(button => {

    button.addEventListener("click", () => {
        showForm(button.dataset.form);
    });

});

// LOGIN SUBMISSION

loginForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!loginForm.reportValidity()) return;

    document.getElementById("loginMessage").textContent =
        "Sign-in form submitted. Connect your authentication system.";

});

// REGISTER SUBMISSION

registerForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!registerForm.reportValidity()) return;

    document.getElementById("registerMessage").textContent =
        "Registration submitted. Connect your database to save accounts.";

});

// FORGOT PASSWORD

document.getElementById("forgotLink").addEventListener("click", event => {

    event.preventDefault();

    document.getElementById("loginMessage").textContent =
        "Password recovery is not yet connected.";

});

// ======================================
// CHERRY BLOSSOM FALLING ANIMATION
// ======================================

const petalLayer = document.getElementById("petalLayer");

if (petalLayer) {

    const petalCount = 40;

    for (let i = 0; i < petalCount; i++) {

        const petal = document.createElement("span");

        petal.classList.add("petal");

        // Random horizontal position
        petal.style.setProperty(
            "--left",
            Math.random() * 100 + "%"
        );

        // Random petal size
        petal.style.setProperty(
            "--size",
            (8 + Math.random() * 13) + "px"
        );

        // Different falling speeds
        petal.style.setProperty(
            "--duration",
            (8 + Math.random() * 8) + "s"
        );

        // Different starting times
        petal.style.setProperty(
            "--delay",
            (-Math.random() * 16) + "s"
        );

        // Different static positions for reduced-motion mode
        petal.style.setProperty(
            "--static-top",
            Math.random() * 95 + "%"
        );

        petalLayer.appendChild(petal);
    }

}
