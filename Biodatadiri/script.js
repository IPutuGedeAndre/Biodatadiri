// Tampilkan pesan
document.getElementById("showMessage").addEventListener("click", function() {
  alert("Halo 👋, saya I Putu Gede Andre Setiawan.\nSelamat datang di website biodata saya!");
});

// Ubah tema light/dark
document.getElementById("changeTheme").addEventListener("click", function() {
  document.body.classList.toggle("dark");
  
  if (document.body.classList.contains("dark")) {
    this.textContent = "Ubah ke Tema Terang";
  } else {
    this.textContent = "Ubah Tema Warna";
  }
});
