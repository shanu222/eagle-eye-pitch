// Hero: play intro with sound on request
const hero = document.getElementById("heroVid");
const unmute = document.getElementById("unmute");
unmute?.addEventListener("click", () => {
  hero.muted = false;
  hero.loop = false;
  hero.currentTime = 0;
  hero.controls = true;
  hero.play();
  unmute.classList.add("hide");
});

// Phones: load and play only when on screen
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting) {
        if (v.preload === "none") v.preload = "auto";
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    }
  },
  { threshold: 0.35 }
);
document.querySelectorAll("video[data-lazy]").forEach((v) => io.observe(v));

// Explainer dialog
const dlg = document.getElementById("vdlg");
const player = document.getElementById("vplayer");
const title = document.getElementById("vtitle");
document.querySelectorAll("[data-video]").forEach((b) =>
  b.addEventListener("click", () => {
    const name = b.getAttribute("data-video");
    title.textContent = b.getAttribute("data-title") || "";
    player.src = `media/${name}-explainer.mp4`;
    if (!hero.paused && hero.muted) hero.pause();
    dlg.showModal();
    player.play().catch(() => {});
  })
);
const close = () => {
  player.pause();
  player.removeAttribute("src");
  player.load();
  dlg.close();
  if (hero.muted) hero.play().catch(() => {});
};
document.getElementById("vclose").addEventListener("click", close);
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) close();
});
dlg.addEventListener("cancel", (e) => {
  e.preventDefault();
  close();
});
