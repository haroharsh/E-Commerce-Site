// ========================
// SEARCH FUNCTIONALITY
// ========================
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("search-btn");
const products = document.querySelectorAll(".product");

function filterProducts() {
  const value = searchInput.value.toLowerCase();
  products.forEach(product => {
    let name = product.querySelector("h3").textContent.toLowerCase();
    if (name.includes(value)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

if (searchInput && searchBtn) {
  searchInput.addEventListener("keyup", filterProducts);
  searchBtn.addEventListener("click", filterProducts);
}

// ========================
// CART FUNCTIONALITY
// ========================

function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Event delegation for buttons
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    const card = e.target.closest(".product");
    const product = {
      name: card.querySelector("h3").textContent,
      price: card.querySelector("p").textContent.replace("₹", ""),
      image: card.querySelector("img").src
    };
    addToCart(product);
    alert(product.name + " added to cart!");
  }

  if (e.target.classList.contains("buy-now")) {
    const card = e.target.closest(".product");
    const product = {
      name: card.querySelector("h3").textContent,
      price: card.querySelector("p").textContent.replace("₹", ""),
      image: card.querySelector("img").src
    };
    addToCart(product);
    window.location.href = "pay.html";
  }
});

// ========================
// PAYMENT PAGE
// ========================
const summary = document.getElementById("order-summary");
if (summary) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    summary.innerHTML = "<p>No items in cart.</p>";
  } else {
    let total = 0;
    summary.innerHTML = "<h2>Order Summary</h2>";
    cart.forEach(item => {
      total += parseFloat(item.price);
      summary.innerHTML += `
        <div class="item">
          <img src="${item.image}" width="50">
          <span>${item.name} - ₹${item.price}</span>
        </div>
      `;
    });
    summary.innerHTML += `<h3>Total: ₹${total.toFixed(2)}</h3>`;
  }

  const form = document.getElementById("payment-form");
  form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Payment Successful, Thank you for your purchase!");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
  });
}
