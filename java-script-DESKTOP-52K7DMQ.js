// =============================
// 🌙 DARK MODE
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("toggleTheme");
  if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
});

// =============================
// 🔐 LOGIN & REGISTRATION
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const loginBox = document.querySelector(".sign-box");
  const registerBox = document.querySelector(".registration-section");
  const createLink = document.getElementById("createAccount");
  const backToLogin = document.querySelector(".back-to-login");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const logoutBtn = document.getElementById("logoutBtn");

  if (registerBox) registerBox.style.display = "none";
  const admin = { email: "admin@gmail.com", password: "12345", name: "Admin" };

  // Toggle between login/register
  createLink?.addEventListener("click", (e) => {
    e.preventDefault();
    loginBox.style.display = "none";
    registerBox.style.display = "block";
  });
  backToLogin?.addEventListener("click", (e) => {
    e.preventDefault();
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  });

  // Register
  registerForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const pass = document.getElementById("regPass").value.trim();
    const confirm = document.getElementById("regPass2").value.trim();
    const err = document.getElementById("regError");

    if (!name || !email || !pass || !confirm) {
      err.textContent = "⚠️ Please fill all fields.";
      err.style.color = "red";
      return;
    }
    if (pass !== confirm) {
      err.textContent = "❌ Passwords do not match.";
      err.style.color = "red";
      return;
    }

    localStorage.setItem("user", JSON.stringify({ name, email, password: pass }));
    alert("✅ Registration successful! Please log in.");
    registerForm.reset();
    registerBox.style.display = "none";
    loginBox.style.display = "block";
  });

  // Login
  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const pass = document.getElementById("loginPass").value.trim();
    const err = document.getElementById("loginError");
    const saved = JSON.parse(localStorage.getItem("user"));
    const redirectPage = sessionStorage.getItem("redirectAfterLogin");

    const valid =
      (saved && saved.email === email && saved.password === pass) ||
      (email === admin.email && pass === admin.password);

    if (valid) {
      const userData = saved || admin;
      sessionStorage.setItem("user", JSON.stringify(userData));
      alert(`👋 Welcome, ${userData.name || "User"}!`);
      sessionStorage.removeItem("redirectAfterLogin");
      window.location.href = redirectPage || "product.html";
    } else {
      err.textContent = "❌ Incorrect email or password.";
      err.style.color = "red";
    }
  });

  // Logout
  logoutBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    sessionStorage.removeItem("user");
    alert("👋 You have been logged out.");
    window.location.href = "index.html";
  });
});

// =============================
// 🧭 AUTO LOGIN CHECK (ALL PAGES EXCEPT HOMEPAGE)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop();
  const user = JSON.parse(sessionStorage.getItem("user"));

  // skip login check only on homepage and signin
  if (currentPage === "index.html" || currentPage === "" || currentPage === "sign_in.html") return;

  if (!user) {
    const banner = document.createElement("div");
    banner.textContent = "🔒 You need to log in to view this page.";
    banner.style.position = "fixed";
    banner.style.top = "0";
    banner.style.left = "0";
    banner.style.width = "100%";
    banner.style.background = "#d9534f";
    banner.style.color = "white";
    banner.style.padding = "12px 0";
    banner.style.textAlign = "center";
    banner.style.fontWeight = "bold";
    banner.style.zIndex = "9999";
    document.body.appendChild(banner);

    // redirect after a short delay
    sessionStorage.setItem("redirectAfterLogin", "product.html");
    setTimeout(() => {
      window.location.href = "sign_in.html";
    }, 2000);
  }
});

// =============================
// 🛍️ SHOP NOW BUTTON
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const shopNow = document.getElementById("shopNowBtn");
  shopNow?.addEventListener("click", () => {
    sessionStorage.setItem("redirectAfterLogin", "product.html");

    const banner = document.createElement("div");
    banner.textContent = "🛍️ Please log in to start shopping!";
    banner.style.position = "fixed";
    banner.style.top = "0";
    banner.style.left = "0";
    banner.style.width = "100%";
    banner.style.background = "#f0ad4e";
    banner.style.color = "white";
    banner.style.padding = "12px 0";
    banner.style.textAlign = "center";
    banner.style.fontWeight = "bold";
    banner.style.zIndex = "9999";
    document.body.appendChild(banner);

    setTimeout(() => {
      window.location.href = "sign_in.html";
    }, 1500);
  });
});

// =============================
// 🛒 CART SYSTEM
// =============================
window.addItem = (name, price) => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const item = cart.find((i) => i.name === name);
  item ? (item.qty += 1) : cart.push({ name, price, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${name} added to your cart!`);
};

document.addEventListener("DOMContentLoaded", () => {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const container = document.querySelector(".card-items");
  const subtotal = document.getElementById("subtotal");
  const total = document.getElementById("total");
  let sum = 0;

  if (!container) return;

  if (cart.length) {
    cart.forEach((item) => {
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <p><strong>${item.name}</strong></p>
        <p>Price: $${item.price.toFixed(2)}</p>
        <p>Qty: ${item.qty}</p>
        <p>Total: $${(item.price * item.qty).toFixed(2)}</p><hr>`;
      container.appendChild(div);
      sum += item.price * item.qty;
    });
  } else {
    container.innerHTML = "<p>Your cart is empty.</p>";
  }

  if (subtotal) subtotal.textContent = sum.toFixed(2) + "$";
  if (total) total.textContent = sum.toFixed(2) + "$";
});

// =============================
// 💳 PAYMENT FORM (IN SHOPPING CARD)
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("paymentForm");
  const msg = document.getElementById("paymentMessage");
  const cardBox = document.getElementById("cardDetails");
  const methods = document.querySelectorAll('input[name="payment"]');

  methods.forEach((m) =>
    m.addEventListener("change", () => {
      cardBox.style.display = m.value === "card" ? "block" : "none";
    })
  );

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const method = document.querySelector('input[name="payment"]:checked').value;

    if (!name || !email || !address) {
      return showMsg("⚠️ Please fill all required fields.", "red");
    }

    if (method === "card") {
      const card = document.getElementById("cardNumber").value.trim();
      const exp = document.getElementById("expDate").value;
      const cvv = document.getElementById("cvv").value.trim();

      if (card.length !== 16 || isNaN(card)) return showMsg("❌ Invalid card number.", "red");
      if (!exp) return showMsg("❌ Please select expiry date.", "red");
      if (cvv.length !== 3 || isNaN(cvv)) return showMsg("❌ Invalid CVV.", "red");
    }

    showMsg("✅ Payment confirmed! Thank you for your purchase.", "green");
    localStorage.removeItem("cart");
    form.reset();
  });

  function showMsg(text, color) {
    msg.textContent = text;
    msg.style.color = color;
    msg.style.fontWeight = "bold";
  }
});
