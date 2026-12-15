(() => {
  "use strict";
  const root = document.documentElement;

  document.getElementById("y").textContent = new Date().getFullYear();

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
