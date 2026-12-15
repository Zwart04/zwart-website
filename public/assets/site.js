(() => {
  "use strict";
  const root = document.documentElement;

  document.getElementById("y").textContent = new Date().getFullYear();

  const banner = document.querySelector(".banner");
  const motion = document.querySelector(".motion");
  motion.hidden = false;
  motion.addEventListener("click", () => {
    const paused = banner.classList.toggle("paused");
    motion.setAttribute("aria-label", paused ? "Lanjutkan animasi" : "Jeda animasi");
  });

  /* Tema: ikut sistem, bisa dioverride, tersimpan. */
  const btn = document.getElementById("theme");
  const syncTheme = () => {
    const dark = root.dataset.theme === "dark";
    const label = dark ? "Aktifkan tema terang" : "Aktifkan tema gelap";
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  };
  btn.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("zwart-theme", root.dataset.theme); } catch (e) {}
    syncTheme();
  });
  syncTheme();

})();
