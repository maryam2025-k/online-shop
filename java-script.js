document.addEventListener("DOMContentLoaded", () => {
  const themeBtn = document.getElementById("toggleTheme");

  // Check saved theme
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }

  // Toggle and save theme
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
      } else {
        localStorage.setItem("theme", "light");
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.querySelector(".sign-box form");
  const registerForm = document.getElementById("registerForm");
  const registerSection = document.querySelector(".registration-section");
  const signUpLink = document.querySelector(".sign-up a");

  // --- Toggle registration form when "Create one" is clicked ---
  if (signUpLink) {
    signUpLink.addEventListener("click", (e) => {
      e.preventDefault();
      loginForm.style.display = "none";
      registerSection.style.display = "block";
    });
  }

  // --- Registration form validation ---
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name");
      const email = registerForm.querySelector("input[type='email']");
      const password = registerForm.querySelector("input[type='password']");
      const nameError = document.getElementById("nameError");
      const emailError = document.getElementById("emailError");
      const passwordError = document.getElementById("passwordError");

      let valid = true;

      // Name check
      if (name.value.trim() === "") {
        nameError.textContent = "Name is required.";
        valid = false;
      } else {
        nameError.textContent = "";
      }

      // Email check
      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.value.match(emailPattern)) {
        emailError.textContent = "Enter a valid email.";
        valid = false;
      } else {
        emailError.textContent = "";
      }

      // Password check
      if (password.value.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        valid = false;
      } else {
        passwordError.textContent = "";
      }

      if (valid) {
        alert("Registration successful!");
        registerForm.reset();
        registerSection.style.display = "none";
        loginForm.style.display = "block";
      }
    });
  }

  // --- Simple login redirect ---
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if (email === "" || password === "") {
        alert("Please fill in all fields.");
      } else {
        alert("Welcome back!");
        sessionStorage.setItem("user", email);
        window.location.href = "product.html"; // redirects after login
      }
    });
  }
});
