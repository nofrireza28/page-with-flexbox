// Menunggu sampai semua konten halaman dimuat
document.addEventListener("DOMContentLoaded", function () {
  // Ambil elemen-elemen modal
  const modalOverlay = document.getElementById("detail-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const closeModalBtn = document.getElementById("close-modal-btn");

  // Ambil SEMUA tombol "Lihat Detail"
  const openModalButtons = document.querySelectorAll(".open-modal-btn");

  // Fungsi untuk membuka modal
  function openModal(title, description) {
    // Isi konten modal dengan data dari tombol
    modalTitle.textContent = title;
    modalDescription.textContent = description;
    // Tampilkan modal dengan menambahkan kelas ke body
    document.body.classList.add("modal-open");
  }

  // Fungsi untuk menutup modal
  function closeModal() {
    // Sembunyikan modal dengan menghapus kelas dari body
    document.body.classList.remove("modal-open");
  }

  // Tambahkan event listener ke SETIAP tombol "Lihat Detail"
  openModalButtons.forEach((button) => {
    button.addEventListener("click", function (event) {
      event.preventDefault(); // Mencegah link '#' berpindah ke atas halaman

      // Ambil data dari atribut 'data-*' pada tombol yang diklik
      const title = this.getAttribute("data-title");
      const description = this.getAttribute("data-desc");

      // Buka modal dengan data tersebut
      openModal(title, description);
    });
  });

  // Tambahkan event listener ke tombol close (X)
  closeModalBtn.addEventListener("click", closeModal);

  // Tambahkan event listener ke latar belakang modal (overlay)
  // Ini agar modal tertutup jika diklik di luar kotak konten
  modalOverlay.addEventListener("click", function (event) {
    // Hanya tutup jika yang diklik adalah overlay-nya, BUKAN konten modal
    if (event.target === modalOverlay) {
      closeModal();
    }
  });
});
