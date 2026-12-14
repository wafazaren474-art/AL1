const products = [
  // --- KATALOG KUCING (7 ITEM) ---
  {
    id: 1,
    name: "Kucing Persia Peaknose",
    category: "kucing",
    price: "Rp 1.850.000",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80",
    desc: "Usia 4 bulan, sudah vaksin pertama, bulu lebat terawat, jinak dan aktif. Bebas jamur dan kutu."
  },
  {
    id: 5,
    name: "Kucing British Shorthair",
    category: "kucing",
    price: "Rp 3.200.000",
    image: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80",
    desc: "Karakter tenang, pipi chubby, bulu abu-abu tebal, sudah terlatih menggunakan litter box."
  },
  {
    id: 7,
    name: "Kucing Ragdoll Seal Point",
    category: "kucing",
    price: "Rp 3.750.000",
    image: "assets/img/kucing-ragdoll.jpg",
    desc: "Mata biru jernih, bulu lembut super halus, sifat manja dan kalem. Sudah obat cacing & terlatih litter box."
  },
  {
    id: 8,
    name: "Kucing Scottish Fold",
    category: "kucing",
    price: "Rp 2.950.000",
    image: "assets/img/kucing-scottish-fold.jpg",
    desc: "Telinga melipat khas yang menggemaskan, usia 4 bulan, lincah bersahabat, kondisi sehat dan bersih."
  },
  {
    id: 9,
    name: "Kucing Maine Coon",
    category: "kucing",
    price: "Rp 4.500.000",
    image: "assets/img/kucing-maine-coon.jpg",
    desc: "Postur gagah berbulu lebat, cerdas dan ramah pada keluarga. Nafsu makan bagus dan terawat rutin."
  },
  {
    id: 10,
    name: "Kucing Bengal Spotted",
    category: "kucing",
    price: "Rp 3.400.000",
    image: "assets/img/kucing-bengal.jpg",
    desc: "Motif totol eksotis berkilau, sangat aktif dan gesit, cocok untuk penyayang kucing berkarakter energik."
  },
  {
    id: 11,
    name: "Kucing Munchkin Kaki Pendek",
    category: "kucing",
    price: "Rp 2.650.000",
    image: "assets/img/kucing-munchkin.jpg",
    desc: "Kaki pendek unik yang lucu saat berjalan, usia 3,5 bulan, ceria, bersih, dan sudah terbiasa pakan kering."
  },

  // --- KATALOG BURUNG (2 ITEM) ---
  {
    id: 2,
    name: "Burung Lovebird Biola",
    category: "burung",
    price: "Rp 450.000",
    image: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=600&q=80",
    desc: "Sehat, gacor rajin bunyi, warna cerah bersih. Cocok untuk peliharaan di teras rumah."
  },
  {
    id: 12,
    name: "Burung Kenari Yorkshire Gacor",
    category: "burung",
    price: "Rp 520.000",
    image: "assets/img/burung-kenari.jpg",
    desc: "Bulu kuning cerah bersih, suara merdu dan rajin berkicau, kondisi prima dan sudah terbiasa pakan biji."
  },

  // --- KATALOG IKAN HIAS (2 ITEM) ---
  {
    id: 3,
    name: "Ikan Cupang Halfmoon",
    category: "ikan",
    price: "Rp 85.000",
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=600&q=80",
    desc: "Ekor lebar simetris, warna gradasi biru-emas, lincah dan sehat. Sudah termasuk wadah plastik aman."
  },
  {
    id: 13,
    name: "Ikan Koi Kohaku Pilihan",
    category: "ikan",
    price: "Rp 165.000",
    image: "assets/img/ikan-koi.jpg",
    desc: "Pola merah-putih tegas dan bersih, sirip simetris, berenang aktif di kolam maupun akuarium."
  },

  // --- KATALOG KELINCI (2 ITEM) ---
  {
    id: 4,
    name: "Kelinci Holland Lop",
    category: "kelinci",
    price: "Rp 350.000",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=80",
    desc: "Telinga jatuh menggemaskan, usia 3 bulan, makan lahap (hay & pelet), ramah untuk anak-anak."
  },
  {
    id: 14,
    name: "Kelinci Fuzzy Lop Putih",
    category: "kelinci",
    price: "Rp 420.000",
    image: "assets/img/kelinci-fuzzy-lop.jpg",
    desc: "Bulu putih halus tebal, usia 3,5 bulan, jinak dan gemas, sudah terbiasa makan hay timothy serta pelet."
  },

  // --- PAKAN & AKSESORIS (1 ITEM) ---
  {
    id: 6,
    name: "Paket Pakan & Kandang Starter",
    category: "aksesoris",
    price: "Rp 275.000",
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=600&q=80",
    desc: "Kandang besi lipat ukuran M, tempat makan/minum, serta pakan premium halal 1kg."
  }
];

const waNumber = "6281234567890";
const grid = document.getElementById("product-grid");
const filterBtns = document.querySelectorAll(".filter-btn");

const modal = document.getElementById("product-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalImg = document.getElementById("modal-img");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalPrice = document.getElementById("modal-price");
const modalDesc = document.getElementById("modal-desc");
const modalWa = document.getElementById("modal-wa");

function renderProducts(filter = "all") {
  grid.innerHTML = "";
  const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "bg-white/90 backdrop-blur rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-emerald-100 hover:border-amber-300 transition duration-300 transform hover:-translate-y-1.5 flex flex-col animate-fadeUp";
    card.innerHTML = `
      <div class="relative overflow-hidden">
        <img src="${item.image}" alt="${item.name}" class="w-full h-52 object-cover hover:scale-105 transition duration-500" />
        <span class="absolute top-3 left-3 text-xs font-bold uppercase tracking-wider text-white bg-emeraldDeep/90 backdrop-blur-sm px-3 py-1 rounded-full shadow">${item.category}</span>
      </div>
      <div class="p-5 flex flex-col flex-grow">
        <h4 class="text-lg font-bold text-emeraldDeep mb-1">${item.name}</h4>
        <p class="text-amberGold font-extrabold text-lg mb-2">${item.price}</p>
        <p class="text-slate-600 text-xs leading-relaxed line-clamp-2 mb-4">${item.desc}</p>
        <div class="mt-auto flex gap-2">
          <button onclick="openModal(${item.id})" class="flex-1 bg-emerald-50 hover:bg-emerald-100 text-emeraldDeep font-semibold py-2.5 rounded-xl text-sm transition">
            Detail
          </button>
          <a href="https://wa.me/${waNumber}?text=${encodeURIComponent("Assalamu'alaikum, saya tertarik dengan " + item.name + " (" + item.price + ").")}" target="_blank" class="flex-1 text-center bg-emeraldDeep hover:bg-emerald-900 text-white font-semibold py-2.5 rounded-xl text-sm transition">
            Pesan WA
          </a>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

window.openModal = function(id) {
  const item = products.find(p => p.id === id);
  if (!item) return;
  modalImg.src = item.image;
  modalImg.alt = item.name;
  modalCategory.textContent = item.category;
  modalTitle.textContent = item.name;
  modalPrice.textContent = item.price;
  modalDesc.textContent = item.desc;
  modalWa.href = `https://wa.me/${waNumber}?text=${encodeURIComponent("Assalamu'alaikum, saya ingin memesan " + item.name + " (" + item.price + ").")}`;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
};

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  modal.classList.remove("flex");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => {
      b.classList.remove("bg-emeraldDeep", "text-white");
      b.classList.add("bg-white/80", "text-emeraldDeep");
    });
    btn.classList.remove("bg-white/80", "text-emeraldDeep");
    btn.classList.add("bg-emeraldDeep", "text-white");
    renderProducts(btn.dataset.category);
  });
});

renderProducts();