const products = [
  {
    id: 1,
    name: "Dimsum Ayam Udang Original (4 Pcs)",
    category: "kukus",
    categoryLabel: "Dimsum Kukus",
    price: "Rp 15.000",
    image:
      "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=600&q=80",
    description:
      "Perpaduan daging paha ayam cincang dan udang segar dengan topping wortel parut, disajikan hangat dengan saus sambal bangkok.",
  },
  {
    id: 2,
    name: "Dimsum Mentai Bakar (4 Pcs)",
    category: "kukus",
    categoryLabel: "Dimsum Kukus",
    price: "Rp 20.000",
    image:
      "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80",
    description:
      "Dimsum ayam pilihan yang disiram saus mentai creamy gurih lalu di-torch hingga harum smokey.",
  },
  {
    id: 3,
    name: "Hakau Udang Kristal (4 Pcs)",
    category: "kukus",
    categoryLabel: "Dimsum Kukus",
    price: "Rp 19.000",
    image:
      "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=600&q=80",
    description:
      "Kulit bening kenyal tipis dengan isian potongan udang utuh yang manis, gurih, dan juicy di setiap gigitan.",
  },
  {
    id: 4,
    name: "Lumpia Kulit Tahu Goreng (3 Pcs)",
    category: "goreng",
    categoryLabel: "Dimsum Goreng",
    price: "Rp 16.000",
    image:
      "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=600&q=80",
    description:
      "Isian ayam udang berbumbu wijen yang dibalut kulit tahu renyah di luar dan lembut di dalam.",
  },
  {
    id: 5,
    name: "Ekado Telur Puyuh Crispy (4 Pcs)",
    category: "goreng",
    categoryLabel: "Dimsum Goreng",
    price: "Rp 18.000",
    image:
      "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?auto=format&fit=crop&w=600&q=80",
    description:
      "Bungkusan kulit kembang tahu goreng berisi adonan udang gurih dengan telur puyuh utuh di bagian tengah.",
  },
  {
    id: 6,
    name: "Pangsit Udang Mayones (4 Pcs)",
    category: "goreng",
    categoryLabel: "Dimsum Goreng",
    price: "Rp 17.000",
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    description:
      "Pangsit goreng renyah berisi olahan udang cincang segar, disajikan bersama cocolan saus mayones manis gurih.",
  },
  {
    id: 7,
    name: "Paket Frozen Dimsum Mix (Isi 20 Pcs)",
    category: "frozen",
    categoryLabel: "Paket Frozen",
    price: "Rp 58.000",
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=600&q=80",
    description:
      "Kemasan vakum higienis tahan hingga 1 bulan di freezer berisi campuran varian kukus & goreng, lengkap dengan saus sambal bangkok 150 ml.",
  },
];

const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");

function renderProducts(selectedCategory = "semua") {
  productGrid.innerHTML = "";

  const filtered =
    selectedCategory === "semua"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.src='https://placehold.co/600x400?text=Dimsum+UMKM'">
            <div class="card-body">
                <span class="badge">${product.categoryLabel}</span>
                <h3>${product.name}</h3>
                <p class="price">${product.price}</p>
            </div>
        `;
    card.addEventListener("click", () => openModal(product));
    productGrid.appendChild(card);
  });
}

function openModal(product) {
  document.getElementById("modal-img").src = product.image;
  document.getElementById("modal-category").textContent = product.categoryLabel;
  document.getElementById("modal-title").textContent = product.name;
  document.getElementById("modal-price").textContent = product.price;
  document.getElementById("modal-desc").textContent = product.description;
  modal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.category);
  });
});

// Tampilkan semua produk saat halaman pertama kali dibuka
renderProducts();
