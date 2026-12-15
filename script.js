// GANTI nomor ini dengan nomor WhatsApp toko. Gunakan kode negara 62 tanpa tanda +.
const WHATSAPP_NUMBER = "6281234567890";

const products = [
  { id: 1, name: "Chicken Siomay", category: "Dimsum Kukus", price: 15000, description: "Dimsum ayam lembut dengan rasa gurih.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80" },
  { id: 2, name: "Shrimp Dumpling", category: "Dimsum Kukus", price: 18000, description: "Pilihan dimsum udang dengan tekstur lembut.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=700&q=80" },
  { id: 3, name: "Beef Dumpling", category: "Dimsum Kukus", price: 18000, description: "Dumpling dengan isian daging sapi.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=700&q=80" },
  { id: 4, name: "Dimsum Mentai", category: "Dimsum Kukus", price: 20000, description: "Dimsum dengan saus mentai creamy.", image: "https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=700&q=80" },
  { id: 5, name: "Fried Wonton", category: "Dimsum Goreng", price: 15000, description: "Pangsit goreng renyah untuk teman santai.", image: "https://images.unsplash.com/photo-1625220194771-7ebeedada2b99?auto=format&fit=crop&w=700&q=80" },
  { id: 6, name: "Spring Roll", category: "Dimsum Goreng", price: 15000, description: "Lumpia renyah dengan isian gurih.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=700&q=80" },
  { id: 7, name: "Lemon Tea", category: "Minuman", price: 8000, description: "Teh segar dengan sentuhan lemon.", image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?auto=format&fit=crop&w=700&q=80" },
  { id: 8, name: "Chocolate Drink", category: "Minuman", price: 10000, description: "Minuman cokelat manis dan nikmat.", image: "https://images.unsplash.com/photo-1542990253-0b8be7ecb6c5?auto=format&fit=crop&w=700&q=80" }
];

const cart = {};
const productGrid = document.getElementById("productGrid");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

const rupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency", currency: "IDR", maximumFractionDigits: 0
}).format(value);

function renderProducts(category = "Semua") {
  const visible = category === "Semua" ? products : products.filter(p => p.category === category);
  productGrid.innerHTML = visible.map(p => `
    <article class="product-card">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-category">${p.category}</span>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="product-bottom">
          <span class="price">${rupiah(p.price)}</span>
          <button class="add-button" data-add="${p.id}" aria-label="Tambah ${p.name} ke keranjang">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1900);
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  updateCart();
  showToast("Menu ditambahkan ke keranjang");
}

function updateCart() {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  const count = entries.reduce((sum, [, qty]) => sum + qty, 0);
  const total = entries.reduce((sum, [id, qty]) => {
    const product = products.find(p => p.id === Number(id));
    return sum + product.price * qty;
  }, 0);

  cartCount.textContent = count;
  cartTotal.textContent = rupiah(total);

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-cart">Keranjangmu masih kosong.</p>';
    return;
  }

  cartItems.innerHTML = entries.map(([id, qty]) => {
    const p = products.find(product => product.id === Number(id));
    return `<div class="cart-item">
      <div><b>${p.name}</b><small>${rupiah(p.price)} × ${qty} = ${rupiah(p.price * qty)}</small></div>
      <div class="quantity">
        <button data-change="-1" data-id="${id}" aria-label="Kurangi ${p.name}">−</button>
        <span>${qty}</span>
        <button data-change="1" data-id="${id}" aria-label="Tambah ${p.name}">+</button>
      </div>
    </div>`;
  }).join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("show");
  cartDrawer.setAttribute("aria-hidden", "false");
}
function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("show");
  cartDrawer.setAttribute("aria-hidden", "true");
}

function checkout() {
  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);
  if (!entries.length) {
    showToast("Tambahkan menu ke keranjang terlebih dahulu");
    return;
  }
  if (WHATSAPP_NUMBER === "6281234567890") {
    showToast("Ganti nomor WhatsApp toko di file script.js");
    return;
  }
  let total = 0;
  const lines = entries.map(([id, qty]) => {
    const p = products.find(product => product.id === Number(id));
    total += p.price * qty;
    return `- ${p.name} (${qty}x) = ${rupiah(p.price * qty)}`;
  });
  const message = `Halo Dimsum Suite, saya ingin memesan:\n\n${lines.join("\n")}\n\nTotal sementara: ${rupiah(total)}\n\nNama:\nAlamat:\nCatatan:`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

productGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(Number(button.dataset.add));
});

document.getElementById("filters").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  renderProducts(button.dataset.category);
});

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const id = Number(button.dataset.id);
  cart[id] = (cart[id] || 0) + Number(button.dataset.change);
  if (cart[id] <= 0) delete cart[id];
  updateCart();
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.getElementById("checkoutButton").addEventListener("click", checkout);
document.getElementById("contactWhatsapp").addEventListener("click", event => {
  event.preventDefault();
  if (WHATSAPP_NUMBER === "6281234567890") {
    showToast("Ganti nomor WhatsApp toko di file script.js");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Halo Dimsum Suite, saya ingin bertanya tentang menu.")}`, "_blank", "noopener");
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("displayPhone").textContent = "+62 812-3456-7890 (contoh)";
renderProducts();
updateCart();
