// ======== LOGIN PAGE LOGIC ========
const loginForm = document.querySelector('form[action="/login_action.php"]');

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    const username = document.querySelector('input[name="uname"]').value.trim();
    const password = document.querySelector('input[name="psw"]').value.trim();

    if (!username || !password) {
      alert("Please enter both username and password!");
      event.preventDefault();
      return;
    }

    if (username === "admin" && password === "12345") {
      alert("✅ Login successful! Redirecting...");
      window.location.href = "index.html";
    } else {
      alert("❌ Incorrect username or password!");
      event.preventDefault();
    }
  });

  // Toggle password visibility
  const passwordInput = document.querySelector('input[name="psw"]');
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.textContent = "👁️ Show";
  toggle.style.marginLeft = "10px";
  passwordInput.insertAdjacentElement("afterend", toggle);

  toggle.addEventListener("click", () => {
    if (passwordInput.type === "password") {
      passwordInput.type = "text";
      toggle.textContent = "🙈 Hide";
    } else {
      passwordInput.type = "password";
      toggle.textContent = "👁️ Show";
    }
  });
}

// ======== SIGN-UP PAGE LOGIC ========
const signupForm = document.querySelector('form[action="/signup_action.php"]');

if (signupForm) {
  signupForm.addEventListener("submit", function (event) {
    const fullName = document.querySelector('input[name="fname"]').value.trim();
    const username = document.querySelector('input[name="uname"]').value.trim();
    const email = document.querySelector('input[name="email"]').value.trim();
    const password = document.querySelector('input[name="psw"]').value;
    const confirm = document.querySelector('input[name="psw-repeat"]').value;
    const terms = document.querySelector('input[name="terms"]').checked;

    if (!fullName || !username || !email || !password || !confirm) {
      alert("Please fill out all fields!");
      event.preventDefault();
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match!");
      event.preventDefault();
      return;
    }

    if (!terms) {
      alert("You must agree to the Terms & Privacy before signing up.");
      event.preventDefault();
      return;
    }

    alert(`✅ Welcome, ${fullName}! Your account has been created.`);
    window.location.href = "log-in.html";
  });

  // Password visibility toggle for Sign Up
  const pswInputs = document.querySelectorAll('input[type="password"]');
  pswInputs.forEach((input) => {
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.textContent = "👁️ Show";
    toggle.style.marginLeft = "10px";
    input.insertAdjacentElement("afterend", toggle);

    toggle.addEventListener("click", () => {
      if (input.type === "password") {
        input.type = "text";
        toggle.textContent = "🙈 Hide";
      } else {
        input.type = "password";
        toggle.textContent = "👁️ Show";
      }
    });
  });
}

// ======== LOGOUT PAGE LOGIC ========
const logoutPage = document.querySelector('h2');
if (logoutPage && logoutPage.textContent.includes("Log Out")) {
  const logoutBtn = document.querySelector(".btn.logout");
  const cancelBtn = document.querySelector(".btn.cancel");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", (event) => {
      event.preventDefault();
      const confirmLogout = confirm("Are you sure you want to log out?");
      if (confirmLogout) {
        alert("✅ You have been successfully logged out!");
        window.location.href = "stay-safe.html";
      }
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", (event) => {
      event.preventDefault();
      alert("❎ Logout cancelled. You are still signed in.");
      window.location.href = "e-hotlines.html";
    });
  }
}


// 🔍 Search Hotline
const searchInput = document.getElementById("searchHotline");
const hotlineBoxes = document.querySelectorAll(".box");

searchInput.addEventListener("keyup", function() {
  const filter = searchInput.value.toLowerCase();
  hotlineBoxes.forEach(box => {
    if (box.textContent.toLowerCase().includes(filter)) {
      box.style.display = "";
    } else {
      box.style.display = "none";
    }
  });
});

  function toggleMenu() {
    const navMenu = document.getElementById("navMenu");
    const hamburger = document.getElementById("hamburger");
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  }

