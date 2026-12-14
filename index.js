// ===================================
// MENU CAROUSEL + SEARCH
// ===================================

document.querySelectorAll(".menu-grid2").forEach(category => {

    const area = category.querySelector(".gaban-menu");
    const track = category.querySelector(".menu-track");
    const originalSet = track.querySelector(".menu-set");

    const originalCards = [...originalSet.children];

    const input = category.querySelector(".search-input");
    const searchList = category.querySelector(".search-list");


    // ===================================
    // AUTO CAROUSEL
    // ===================================

    function updateCarousel() {

        // Hapus clone lama
        const oldClone = track.querySelector(".clone-set");

        if (oldClone) {
            oldClone.remove();
        }

        area.classList.remove("is-moving");

        // Jangan hitung saat sedang mencari
        if (area.classList.contains("is-searching")) {
            return;
        }

        // Ukur lebar kartu dan jarak
        const contentWidth = originalSet.scrollWidth;
        const availableWidth = area.clientWidth;

        const overflow = contentWidth > availableWidth;

        if (overflow) {

            const clone = originalSet.cloneNode(true);

            clone.classList.add("clone-set");
            clone.setAttribute("aria-hidden", "true");

            track.appendChild(clone);

            area.classList.add("is-moving");
        }

    }


    // Jalankan saat halaman dimuat
    updateCarousel();


    // Periksa perubahan ukuran layar
    const resizeObserver = new ResizeObserver(() => {
        updateCarousel();
    });

    resizeObserver.observe(area);


    // ===================================
    // SEARCH SUGGESTIONS
    // ===================================

    function showSuggestions(value = "") {

        searchList.innerHTML = "";

        const keyword = value.toLowerCase().trim();

        const results = originalCards.filter(card => {

            const name = card.querySelector(".text-gaban")
                              .textContent.trim();

            return name.toLowerCase().includes(keyword);

        });


        results.forEach(card => {

            const name = card.querySelector(".text-gaban")
                              .textContent.trim();

            const option = document.createElement("button");

            option.type = "button";
            option.className = "search-option";
            option.textContent = name;

            option.addEventListener("pointerdown", event => {

                event.preventDefault();

                input.value = name;

                filterMenu(name);

                searchList.classList.remove("active");

            });

            searchList.appendChild(option);

        });


        if (results.length > 0) {
            searchList.classList.add("active");
        } else {
            searchList.classList.remove("active");
        }

    }


    // ===================================
    // FILTER MENU
    // ===================================

    function filterMenu(value) {

        const keyword = value.toLowerCase().trim();

        let found = 0;

        originalCards.forEach(card => {

            const name = card.querySelector(".text-gaban")
                              .textContent.toLowerCase();

            const match = name.includes(keyword);

            card.classList.toggle("hidden", !match);

            if (match) {
                found++;
            }

        });


        // Hapus pesan lama
        const oldMessage = area.querySelector(".no-result");

        if (oldMessage) {
            oldMessage.remove();
        }


        // Aktifkan mode pencarian
        area.classList.toggle("is-searching", keyword !== "");


        // Sembunyikan daftar clone melalui CSS
        if (keyword !== "") {

            area.classList.remove("is-moving");

        } else {

            updateCarousel();

        }


        // Jika tidak ditemukan
        if (keyword !== "" && found === 0) {

            const message = document.createElement("div");

            message.className = "no-result";
            message.textContent = "Menu tidak ditemukan.";

            area.appendChild(message);

        }

    }


    // ===================================
    // KETIKA SEARCH DIKLIK
    // ===================================

    input.addEventListener("focus", () => {

        area.classList.add("search-open");

        showSuggestions(input.value);

    });


    // ===================================
    // KETIKA MENGETIK
    // ===================================

    input.addEventListener("input", () => {

        filterMenu(input.value);

        showSuggestions(input.value);

    });


    // ===================================
    // KETIKA SEARCH DITUTUP
    // ===================================

    input.addEventListener("blur", () => {

        setTimeout(() => {

            searchList.classList.remove("active");

            area.classList.remove("search-open");

            if (input.value.trim() === "") {

                filterMenu("");

            }

        }, 200);

    });


    // ===================================
    // TOMBOL ESCAPE
    // ===================================

    input.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            input.value = "";

            filterMenu("");

            searchList.classList.remove("active");

            input.blur();

        }

    });

});




// ===================================
// MENGAMBIL ELEMEN POPUP
// ===================================

const modalPemberitahuan = document.querySelector(".modal-pemberitahuan");
const modalContainer = document.querySelector(".modal-container");

const modalMenu = document.querySelector(".modal-menu-gipang");
const modalOverlay = document.querySelector(".modal-overlay");


// ===================================
// DATA SEMUA MENU
// ===================================

const daftarMenu = {

    // 1. PAI BUAH
    "pai-buah": {
        produk: [
            {
                nama: "Pai Buah",
                gambar: "pai buah.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 2. PAI BROWNIES
    "pai-brownies": {
        produk: [
            {
                nama: "Pai Brownies",
                gambar: "pai brownies.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 3. ROTI O
    "roti-o": {
        produk: [
            {
                nama: "Roti O",
                gambar: "roti o.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 4. ROTI PISANG
    "roti-pisang": {
        produk: [
            {
                nama: "Roti Pisang",
                gambar: "roti pisang.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 5. ROTI SOSIS
    "roti-sosis": {
        produk: [
            {
                nama: "Roti Sosis",
                gambar: "roti sosis.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 6. BOLEN PISANG
    "bolen-pisang": {
        produk: [
            {
                nama: "Bolen Pisang",
                gambar: "bolen pisang.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 7. KUE SUS
    "kue-sus": {
        produk: [
            {
                nama: "Kue Sus",
                gambar: "kue sus.jpg",
                harga: "2.000/pcs"
            }
        ]
    },


    // 8. GIPANG
    "gipang": {
        produk: [
            {
                nama: "Gipang Plastik",
                gambar: "Gipang plastic.png",
                harga: "Rp50.000"
            },

            {
                nama: "Gipang Toples",
                gambar: "gipang toples.jpg",
                harga: "Rp60.000"
            }
        ]
    },


    // 9. MARSHMALLOW
    "marshmallow": {
        produk: [
            {
                nama: "Marshmallow Cokelat toples",
                gambar: "marsmellow choclate.jpg",
                harga: "Rp40.000"
            }
        ]
    },


    // 10. NASTAR
    "nastar": {
        produk: [
            {
                nama: "Nastar toples",
                gambar: "nastar.jpg",
                harga: "Rp80.000"
            }
        ]
    }

};


// ===================================
// MENU YANG SEDANG DIPILIH
// ===================================

let menuTerpilih = null;


// ===================================
// FUNGSI MENAMPILKAN KARTU PRODUK
// ===================================

function tampilkanProduk(menu) {

    // Kosongkan kartu sebelumnya
    modalOverlay.innerHTML = "";


    // Ulangi semua produk dalam menu
    menu.produk.forEach(function(item) {

        // Membuat elemen kartu
        const kartu = document.createElement("div");

        kartu.className = "produk-gipang";


        // Membuat gambar
        const gambar = document.createElement("img");

        gambar.src = item.gambar;
        gambar.alt = item.nama;


        // Membuat nama produk
        const nama = document.createElement("h1");

        nama.textContent = item.nama;


        // Membuat bagian harga
        const bagianHarga = document.createElement("div");

        bagianHarga.className = "produk-harga";


        const judulHarga = document.createElement("h2");

        judulHarga.textContent = "Harga:";


        const harga = document.createElement("h3");

        harga.textContent = item.harga;


        // Membuat tombol pesan
        const tombolPesan = document.createElement("a");

        const nomorWA = "6282310282062"; // Ganti dengan nomor WhatsApp kamu
        const pesanWA = `Halo, saya ingin memesan ${item.nama}.`;

        tombolPesan.href = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesanWA)}`;

        tombolPesan.target = "_blank";
        tombolPesan.textContent = "Pesan";


        // Memasukkan harga ke dalam bagian harga
        bagianHarga.appendChild(judulHarga);
        bagianHarga.appendChild(harga);


        // Memasukkan semua elemen ke kartu
        kartu.appendChild(gambar);
        kartu.appendChild(nama);
        kartu.appendChild(bagianHarga);
        kartu.appendChild(tombolPesan);


        // Memasukkan kartu ke popup
        modalOverlay.appendChild(kartu);

    });

}


// ===================================
// KLIK KARTU MENU
// ===================================

document.addEventListener("click", function(e) {

    const kartuMenu = e.target.closest(".menu-gaban[data-menu]");

    if (!kartuMenu) return;

    e.preventDefault();

    const idMenu = kartuMenu.dataset.menu;

    menuTerpilih = daftarMenu[idMenu];

    if (!menuTerpilih) return;

    modalPemberitahuan.style.display = "block";

});


// ===================================
// KLIK AREA KOSONG PEMBERITAHUAN
// ===================================

modalContainer.addEventListener("click", function(e) {

    if (e.target === modalContainer) {

        if (!menuTerpilih) return;

        modalPemberitahuan.style.display = "none";

        tampilkanProduk(menuTerpilih);

        modalMenu.style.display = "block";

    }

});


// ===================================
// KLIK AREA KOSONG POPUP PRODUK
// ===================================

modalOverlay.addEventListener("click", function(e) {

    if (e.target === modalOverlay) {

        modalMenu.style.display = "none";

    }

});


// ===================================
// TOMBOL ESC
// ===================================

document.addEventListener("keydown", function(e) {

    if (e.key === "Escape") {

        modalPemberitahuan.style.display = "none";

        modalMenu.style.display = "none";

    }

});