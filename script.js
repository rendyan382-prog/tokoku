document.addEventListener("DOMContentLoaded", () => {
  // --- Elemen DOM ---
  const productGrid = document.getElementById("product-grid");
  const cartCount = document.getElementById("cart-count");
  const mobileMenuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  // Elemen Modal
  const modal = document.getElementById("productModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalImage = document.getElementById("modal-image");
  const modalCategory = document.getElementById("modal-category");
  const modalProductName = document.getElementById("modal-product-name");
  const modalPrice = document.getElementById("modal-price");
  const modalDescription = document.getElementById("modal-description");
  const modalAddToCartBtn = document.getElementById("modal-add-to-cart");
  const toastContainer = document.getElementById("toast-container");

  // Elemen Cart Sidebar
  const cartIcon = document.getElementById("cart-icon");
  const cartSidebar = document.getElementById("cart-sidebar");
  const closeSidebarBtn = document.getElementById("close-sidebar-btn");
  const cartItemsContainer = document.getElementById("cart-items-container");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const checkoutButton = document.getElementById("checkout-button"); // Elemen baru

  // --- State & Data Produk Statis ---
  let cart = [];
  const products = [
    // ... (data produk tetap sama) ...
    {
      id: 1,
      title: "Laptop ASUS ROG Gaming",
      price: 15000000,
      category: "elektronik",
      description:
        "Laptop gaming high-end dengan processor terbaru dan grafis memukau untuk pengalaman bermain game yang maksimal. Dilengkapi dengan sistem pendingin canggih.",
      image: "https://picsum.photos/seed/laptop1/400/400",
    },
    {
      id: 2,
      title: "Sepatu Running Nike Air Zoom",
      price: 1200000,
      category: "pakaian-pria",
      description:
        "Sepatu lari ringan dan nyaman dengan teknologi Zoom Air untuk responsifitas maksimal pada setiap langkah. Desain stylish untuk olahraga dan sehari-hari.",
      image: "https://picsum.photos/seed/sepatu1/400/400",
    },
    {
      id: 3,
      title: "Tas Wanita Coach Signature",
      price: 3500000,
      category: "pakaian-wanita",
      description:
        "Tas tangan elegan dari Coach dengan desain signature yang ikonik. Terbuat dari bahan kulit premium dengan ruang yang luas.",
      image: "https://picsum.photos/seed/tas1/400/400",
    },
    {
      id: 4,
      title: "Kamera Mirrorless Sony Alpha A6400",
      price: 12000000,
      category: "elektronik",
      description:
        "Kamera mirrorless compact dengan performa luar biasa. Autofast yang cepat dan akurat, sempurna untuk fotografer dan content creator.",
      image: "https://picsum.photos/seed/kamera1/400/400",
    },
    {
      id: 5,
      title: "Jam Tangan Pria Fossil Grant",
      price: 2500000,
      category: "pakaian-pria",
      description:
        "Jam tangan klasik dengan desain chronograph. Menggabungkan gaya vintage dengan ketepatan waktu modern.",
      image: "https://picsum.photos/seed/jam1/400/400",
    },
    {
      id: 6,
      title: "Kalung Emas 18K Asli",
      price: 8000000,
      category: "perhiasan",
      description:
        "Kalung emas murni dengan desain minimalis yang elegan. Cocok untuk hadiah spesial atau melengkapi penampilan Anda.",
      image: "https://picsum.photos/seed/kalung1/400/400",
    },
    {
      id: 7,
      title: "Smartwatch Samsung Galaxy Watch 5",
      price: 4500000,
      category: "elektronik",
      description:
        "Jam tangan pintar dengan fitur pelacak kesehatan lengkap, GPS, dan konektivitas tanpa batas. Tahan air dan debu.",
      image: "https://picsum.photos/seed/watch1/400/400",
    },
    {
      id: 8,
      title: "Gaun Pesta Wanita",
      price: 1800000,
      category: "pakaian-wanita",
      description:
        "Gaun malam yang memukau dengan bahan satin berkualitas tinggi. Potongan yang anggun dan nyaman dipakai.",
      image: "https://picsum.photos/seed/gaun1/400/400",
    },
    {
      id: 9,
      title: "Set Meja Rias Minimalis",
      price: 2200000,
      category: "rumah-tangga",
      description:
        "Set meja rias modern dengan cermin bulat dan laci penyimpanan yang cukup. Sempurna untuk kamar tidur Anda.",
      image: "https://picsum.photos/seed/meja1/400/400",
    },
    {
      id: 10,
      title: "Headphone Sony WH-1000XM4",
      price: 5500000,
      category: "elektronik",
      description:
        "Headphone nirkabel dengan peredam kebisingan terbaik di kelasnya. Kualitas suara premium dan daya tahan baterai yang lama.",
      image: "https://picsum.photos/seed/headphone1/400/400",
    },
    {
      id: 11,
      title: "Cincin Berlian Wanita",
      price: 15000000,
      category: "perhiasan",
      description:
        "Cincin dengan berlian asli yang berkilauan. Dipasang pada emas putih 18K, simbol keabadian cinta.",
      image: "https://picsum.photos/seed/cincin1/400/400",
    },
    {
      id: 12,
      title: "Kemeja Flanel Pria",
      price: 450000,
      category: "pakaian-pria",
      description:
        "Kemeja flanel nyaman dengan dua saku di dada. Cocok untuk gaya kasual dan santai di musim hujan.",
      image: "https://picsum.photos/seed/kemeja1/400/400",
    },
  ];

  // --- Konfigurasi WhatsApp ---
  // GANTI dengan nomor WhatsApp Anda (gunakan format internasional, tanpa + dan 0 di depan)
  // Contoh: untuk nomor 0812-3456-7890, gunakan '628123456789'
  const SELLER_WHATSAPP_NUMBER = "6281234567890";

  // --- Functions ---

  /**
   * Menampilkan produk di dalam grid
   * @param {Array} productsToDisplay - Array objek produk
   */
  function displayProducts(productsToDisplay) {
    productGrid.innerHTML = ""; // Bersihkan produk sebelumnya
    productsToDisplay.forEach((product) => {
      const productCard = document.createElement("div");
      productCard.className =
        "product-card bg-white rounded-lg shadow-sm overflow-hidden flex flex-col cursor-pointer";
      productCard.dataset.productId = product.id;

      productCard.innerHTML = `
                <div class="p-4 bg-white h-48 flex items-center justify-center">
                    <img src="${product.image}" alt="${
        product.title
      }" class="max-h-full max-w-full object-contain">
                </div>
                <div class="p-4 border-t border-gray-200 flex flex-col flex-grow">
                    <span class="text-xs text-gray-500 capitalize">${product.category.replace(
                      "-",
                      " "
                    )}</span>
                    <h3 class="text-md font-semibold text-gray-800 mt-1 flex-grow">${product.title.substring(
                      0,
                      40
                    )}...</h3>
                    <div class="mt-4 flex justify-between items-center">
                        <p class="text-lg font-bold text-blue-600">Rp ${product.price.toLocaleString(
                          "id-ID"
                        )}</p>
                        <button class="add-to-cart-btn bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-full w-9 h-9 flex items-center justify-center transition-colors" data-product-id="${
                          product.id
                        }">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            `;
      productGrid.appendChild(productCard);
    });
  }

  /**
   * Menampilkan modal detail produk
   * @param {number} productId - ID produk yang akan ditampilkan
   */
  function showProductDetail(productId) {
    const product = products.find((p) => p.id == productId);
    if (!product) return;

    modalImage.src = product.image;
    modalCategory.textContent = product.category.replace("-", " ");
    modalProductName.textContent = product.title;
    modalPrice.textContent = `Rp ${product.price.toLocaleString("id-ID")}`;
    modalDescription.textContent = product.description;
    modalAddToCartBtn.dataset.productId = product.id; // Atur ID produk pada tombol

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden"; // Mencegah scroll di latar belakang
  }

  /**
   * Menyembunyikan modal detail produk
   */
  function hideModal() {
    modal.classList.add("hidden");
    document.body.style.overflow = "auto";
  }

  /**
   * Menambahkan produk ke keranjang dan memperbarui UI
   * @param {number} productId - ID produk yang akan ditambahkan
   */
  function addToCart(productId) {
    const product = products.find((p) => p.id == productId);
    if (product) {
      const existingProduct = cart.find((item) => item.id === productId);
      if (existingProduct) {
        showToast(`${product.title} sudah ada di keranjang.`);
        return;
      }

      cart.push(product);
      updateCartCounter();
      renderCart();
      showToast(
        `${product.title.substring(0, 20)}... ditambahkan ke keranjang!`
      );
    }
  }

  /**
   * Memperbarui tampilan counter keranjang di header
   */
  function updateCartCounter() {
    cartCount.textContent = cart.length;
  }

  /**
   * Menampilkan notifikasi toast
   * @param {string} message - Pesan yang akan ditampilkan
   */
  function showToast(message) {
    const toast = document.createElement("div");
    toast.className =
      "toast-notification bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg";
    toast.textContent = message;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  /**
   * Menampilkan item-item di dalam keranjang sidebar
   */
  function renderCart() {
    cartItemsContainer.innerHTML = "";
    let totalPrice = 0;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML =
        '<p class="text-gray-500 text-center py-4">Keranjang Anda kosong.</p>';
    } else {
      cart.forEach((item) => {
        const itemElement = document.createElement("div");
        itemElement.className =
          "flex justify-between items-center border-b py-2";
        itemElement.innerHTML = `
                    <div class="flex-1">
                        <h4 class="text-sm font-semibold">${item.title}</h4>
                        <p class="text-xs text-gray-500">Rp ${item.price.toLocaleString(
                          "id-ID"
                        )}</p>
                    </div>
                    <button class="remove-from-cart-btn text-red-500 hover:text-red-700 p-2" data-product-id="${
                      item.id
                    }">
                        <i class="fas fa-trash"></i>
                    </button>
                `;
        cartItemsContainer.appendChild(itemElement);
        totalPrice += item.price;
      });
    }
    cartTotalPrice.textContent = `Rp ${totalPrice.toLocaleString("id-ID")}`;
  }

  /**
   * Menampilkan Cart Sidebar
   */
  function showCart() {
    cartSidebar.classList.remove("hidden");
    setTimeout(() => {
      cartSidebar
        .querySelector(".transform")
        .classList.remove("translate-x-full");
    }, 10);
  }

  /**
   * Menyembunyikan Cart Sidebar
   */
  function hideCart() {
    cartSidebar.querySelector(".transform").classList.add("translate-x-full");
    setTimeout(() => {
      cartSidebar.classList.add("hidden");
    }, 300);
  }

  /**
   * Menangani proses checkout
   */
  function handleCheckout() {
    if (cart.length === 0) {
      showToast("Keranjang Anda kosong.");
      return;
    }

    let message = "Halo TokoKu, saya ingin memesan produk berikut:%0A%0A";
    let totalPrice = 0;

    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.title}%0A`;
      message += `   Harga: Rp ${item.price.toLocaleString("id-ID")}%0A%0A`;
      totalPrice += item.price;
    });

    message += `------------------------%0A`;
    message += `Total Harga: Rp ${totalPrice.toLocaleString("id-ID")}`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${SELLER_WHATSAPP_NUMBER}?text=${encodedMessage}`;

    // Buka link WhatsApp di tab baru
    window.open(whatsappUrl, "_blank");

    // Kosongkan keranjang setelah checkout
    cart = [];
    updateCartCounter();
    renderCart();
    hideCart();
    showToast("Anda diarahkan ke WhatsApp untuk menyelesaikan pesanan.");
  }

  // --- Event Listeners ---

  // Toggle menu mobile
  mobileMenuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Buka keranjang saat ikon diklik
  cartIcon.addEventListener("click", showCart);

  // Tutup keranjang saat tombol close diklik
  closeSidebarBtn.addEventListener("click", hideCart);

  // Tutup keranjang saat backdrop diklik
  cartSidebar.addEventListener("click", (e) => {
    if (e.target === cartSidebar || e.target.classList.contains("bg-black")) {
      hideCart();
    }
  });

  // Event listener untuk tombol checkout
  checkoutButton.addEventListener("click", handleCheckout);

  // Menangani klik pada grid produk
  productGrid.addEventListener("click", (e) => {
    const addToCartBtn = e.target.closest(".add-to-cart-btn");
    if (addToCartBtn) {
      e.stopPropagation();
      const productId = addToCartBtn.dataset.productId;
      addToCart(productId);
      return;
    }

    const card = e.target.closest(".product-card");
    if (card) {
      const productId = card.dataset.productId;
      showProductDetail(productId);
    }
  });

  // Menambah ke keranjang dari modal
  modalAddToCartBtn.addEventListener("click", () => {
    const productId = modalAddToCartBtn.dataset.productId;
    addToCart(productId);
    hideModal();
  });

  // Event untuk menutup modal
  closeModalBtn.addEventListener("click", hideModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      hideModal();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      hideModal();
    }
  });

  // Menangani hapus item dari keranjang
  cartItemsContainer.addEventListener("click", (e) => {
    const removeBtn = e.target.closest(".remove-from-cart-btn");
    if (removeBtn) {
      const productId = parseInt(removeBtn.dataset.productId);
      const productToRemove = cart.find((item) => item.id === productId);
      cart = cart.filter((item) => item.id !== productId);
      renderCart();
      updateCartCounter();
      showToast(`${productToRemove.title} dihapus dari keranjang.`);
    }
  });

  // --- Pemuatan Awal ---
  displayProducts(products);
  renderCart();
});
