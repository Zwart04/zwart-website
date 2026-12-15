(() => {
  "use strict";
  const root = document.documentElement;
  const motion = document.getElementById('motion');
  motion.hidden = false;
  motion.addEventListener('click', () => {
    const paused = root.classList.toggle('paused');
    motion.setAttribute('aria-label', paused ? 'Lanjutkan animasi' : 'Jeda animasi');
  });

  document.getElementById("y").textContent = new Date().getFullYear();

  const wib = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' });
  const caption = document.getElementById('occasion');
  const portrait = document.querySelector('.portrait');
  const calendarUrl = 'https://raw.githubusercontent.com/Zwart04/Zwart04/main/.github/calendar.json';
  let calendar, currentDate, midnight;

  function showOccasion() {
    const event = calendar?.[currentDate];
    const valid = Array.isArray(event) && typeof event[0] === 'string' && /^[a-z-]{1,24}$/.test(event[0])
      && typeof event[1] === 'string' && event[1].length <= 150;
    portrait.dataset.event = valid ? event[0] : 'default';
    caption.textContent = valid ? event[1] : '';
    caption.hidden = !caption.textContent;
  }

  async function syncCalendar() {
    const now = Date.now();
    const date = wib.format(now);
    if (date === currentDate) return;
    currentDate = date;
    clearTimeout(midnight);
    midnight = setTimeout(syncCalendar, Date.parse(date + 'T17:00:00Z') - now);
    showOccasion();
    try {
      const response = await fetch(calendarUrl, { referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(6000) });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (date !== currentDate) return;
      calendar = data;
      showOccasion();
    } catch (error) {
      console.warn('Kalender tidak tersedia:', error.message);
    }
  }
  syncCalendar();
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) syncCalendar();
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
