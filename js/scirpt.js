const buttons = document.querySelectorAll(".accordion-head");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const panel = button.nextElementSibling;
    const isOpen = panel.classList.contains("active");

    // tutup semua dulu
    buttons.forEach(function (btn) {
      btn.nextElementSibling.classList.remove("active");
    });

    // buka yang ini, tapi hanya kalau tadinya belum terbuka
    if (!isOpen) {
      panel.classList.add("active");
    }
  });
});
