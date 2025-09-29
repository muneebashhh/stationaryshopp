document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // Navbar username + logout
  // =========================
  const usernameSpan = document.getElementById("navbar-username");
  const logoutItem = document.getElementById("logout-item");
  const logoutBtn = document.getElementById("logout-btn");
  const loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser) {
    if (usernameSpan) usernameSpan.textContent = `Hello, ${loggedInUser}`;
    if (logoutItem) logoutItem.classList.remove("d-none");
  }

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
      e.preventDefault();
      localStorage.removeItem("loggedInUser");
      location.reload();
    });
  }

  // =========================
  // Dark Mode Always ON
  // =========================
  document.body.classList.add("dark-mode");
  localStorage.setItem("theme", "dark");

  // =========================
  // Cart System
  // =========================
  let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

  window.addToCart = function (productName, price) {
    const existingItem = cartItems.find((item) => item.name === productName);
    if (existingItem) {
      existingItem.qty += 1;
    } else {
      cartItems.push({ name: productName, price: price, qty: 1 });
    }
    updateCart();
  };

  window.removeFromCart = function (index) {
    cartItems.splice(index, 1);
    updateCart();
  };

  function updateCart() {
    const countEl = document.getElementById("cart-count");
    const itemsEl = document.getElementById("cart-items");
    const subtotalEl = document.getElementById("cart-subtotal");
    const taxEl = document.getElementById("cart-tax");
    const totalEl = document.getElementById("cart-total");

    // Update count
    if (countEl) countEl.textContent = cartItems.reduce((sum, i) => sum + i.qty, 0);

    // Update items
    if (itemsEl) {
      if (cartItems.length === 0) {
        itemsEl.innerHTML = `<li class="text-muted"><em>Cart is empty</em></li>`;
      } else {
        itemsEl.innerHTML = cartItems
          .map(
            (item, i) => `
          <li class="d-flex justify-content-between align-items-center border-bottom py-1">
            <span>${item.name} (x${item.qty})</span>
            <span>Rs. ${(item.price * item.qty).toFixed(2)}</span>
            <button class="btn btn-sm btn-danger" onclick="removeFromCart(${i})">❌</button>
          </li>`
          )
          .join("");
      }
    }

    // Totals
    let subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    let tax = subtotal * 0.05;
    let total = subtotal + tax;

    if (subtotalEl) subtotalEl.textContent = `Rs. ${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `Rs. ${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `Rs. ${total.toFixed(2)}`;

    // Persist in localStorage
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }

  updateCart(); // initial render

  // =========================
  // Cart Box Toggle
  // =========================
  const cartBtn = document.getElementById("cart-btn");
  cartBtn?.addEventListener("click", () => {
    const cartBox = document.getElementById("cart-box");
    if (cartBox) cartBox.style.display = cartBox.style.display === "block" ? "none" : "block";
  });

  // Close cart if clicked outside
  document.addEventListener("click", (e) => {
    const cartBox = document.getElementById("cart-box");
    if (cartBox && e.target !== cartBtn && !cartBox.contains(e.target)) {
      cartBox.style.display = "none";
    }
  });

  // =========================
  // Modal PDF Downloads
  // =========================
  const modalDownloadBtns = document.querySelectorAll(".download-btn");
  modalDownloadBtns.forEach((btn) => {
    if (!loggedInUser) {
      btn.classList.add("btn-secondary");
      btn.classList.remove("btn-outline-danger");
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Please login first to download this PDF.");
        window.location.href = "login.html";
      });
    }
  });

  // =========================
  // Standalone PDF Download
  // =========================
  const downloadBtn = document.getElementById("download-pdf");
  if (downloadBtn) {
    if (!loggedInUser) {
      downloadBtn.disabled = true;
      downloadBtn.classList.add("btn-secondary");
      downloadBtn.addEventListener("click", (e) => {
        e.preventDefault();
        alert("Please login first to download the PDF.");
      });
    } else {
      downloadBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const link = document.createElement("a");
        link.href = "/files/sample.pdf"; // replace with actual path
        link.download = "sample.pdf";
        link.click();
      });
    }
  }
});
