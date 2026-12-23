// 1. Product data. To add a product, copy one line and change it.
const products = [
  { id: 1, name: "Wireless Headphones", price: 1999, category: "Electronics", icon: "🎧", color: "#dfe6ff" },
  { id: 2, name: "Smart Watch",         price: 2499, category: "Electronics", icon: "⌚", color: "#ffe9b0" },
  { id: 3, name: "Bluetooth Speaker",   price: 1299, category: "Electronics", icon: "🔊", color: "#d8f3e4" },
  { id: 4, name: "Cotton T-Shirt",      price: 499,  category: "Fashion",     icon: "👕", color: "#ffdcd6" },
  { id: 5, name: "Running Shoes",       price: 1799, category: "Fashion",     icon: "👟", color: "#dfe6ff" },
  { id: 6, name: "Backpack",            price: 999,  category: "Fashion",     icon: "🎒", color: "#ffe9b0" },
  { id: 7, name: "Table Lamp",          price: 799,  category: "Home",        icon: "💡", color: "#d8f3e4" },
  { id: 8, name: "Coffee Mug",          price: 299,  category: "Home",        icon: "☕", color: "#ffdcd6" }
];

// Makes a simple picture. To use your own photo, add image: "photo.jpg" to a product.
function getImage(p) {
  if (p.image) return p.image;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300">
    <rect width="400" height="300" fill="${p.color}"/>
    <text x="200" y="190" font-size="120" text-anchor="middle">${p.icon}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

const money = amount => "₹" + amount.toLocaleString("en-IN");

// 2. Load the saved cart. It looks like { productId: quantity }
let cart = {};
try {
  cart = JSON.parse(localStorage.getItem("cart")) || {};
} catch (error) {
  cart = {};
}

const productList = document.getElementById("productList");
const cartItems = document.getElementById("cartItems");
const search = document.getElementById("search");
let selectedCategory = "All";

// 3. Show products that match the search box and category
function showProducts() {
  const text = search.value.trim().toLowerCase();
  const matches = products.filter(p =>
    (selectedCategory === "All" || p.category === selectedCategory) &&
    p.name.toLowerCase().includes(text)
  );

  productList.innerHTML = matches.map(p => `
    <article class="card">
      <img src="${getImage(p)}" alt="${p.name}">
      <div class="card-body">
        <h3>${p.name}</h3>
        <p>${money(p.price)}</p>
        <button data-id="${p.id}">Add to cart</button>
      </div>
    </article>`).join("") || "<p>No products found. Try another word or choose All.</p>";
}

// 4. Show the cart, the total and the item count
function showCart() {
  let total = 0;
  let count = 0;
  let html = "";

  products.forEach(p => {
    const qty = cart[p.id];
    if (!qty) return;
    total += p.price * qty;
    count += qty;
    html += `
      <div class="cart-row">
        <div class="info"><b>${p.name}</b><br>${money(p.price)} × ${qty} = ${money(p.price * qty)}</div>
        <div class="qty">
          <button data-id="${p.id}" data-action="decrease" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button data-id="${p.id}" data-action="increase" aria-label="Increase quantity">+</button>
        </div>
        <button class="remove" data-id="${p.id}" data-action="remove">Remove</button>
      </div>`;
  });

  cartItems.innerHTML = html || "<p>Your cart is empty. Add something from Products.</p>";
  document.getElementById("cartTotal").textContent = money(total);
  document.getElementById("cartCount").textContent = count;
}

function saveAndShow() {
  try {
    localStorage.setItem("cart", JSON.stringify(cart));
  } catch (error) {
    console.log("Cart could not be saved");
  }
  showCart();
}

// 5. Button clicks
productList.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const id = button.dataset.id;
  cart[id] = (cart[id] || 0) + 1;
  saveAndShow();
  button.textContent = "Added ✓";
  setTimeout(() => button.textContent = "Add to cart", 800);
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const { id, action } = button.dataset;
  if (action === "increase") cart[id]++;
  if (action === "decrease") cart[id]--;
  if (action === "remove" || cart[id] <= 0) delete cart[id];
  saveAndShow();
});

// 6. Search and category filter
search.addEventListener("input", showProducts);

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll("#filters button").forEach(b => b.classList.toggle("active", b === button));
  showProducts();
});

// 7. Run when the page opens
showProducts();
showCart();