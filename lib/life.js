// What the first screen does once it has settled: a breath of wind now and then, and a slight lean towards the pointer.
export default function life({ still }) {
  const hero = document.querySelector(".hero"), source = hero?.querySelector(".source");
  if (!hero || still) return;
  let here = true;
  new IntersectionObserver(([e]) => { here = e.isIntersecting; hero.classList.toggle("away", !here); }).observe(hero);

  const lean = (x, y) => { source.style.setProperty("--px", x.toFixed(3)); source.style.setProperty("--py", y.toFixed(3)); };
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    addEventListener("pointermove", (e) => { if (here) lean((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); }, { passive: true });
  } else {
    addEventListener("scroll", () => { if (here) lean(0, Math.min(1.6, (scrollY / innerHeight) * 2)); }, { passive: true });
  }

  // a gust takes a few neighbouring leaves, one after another
  const leaves = [...source.querySelectorAll(".leaf")];
  const stir = (leaf, late) => { leaf.style.setProperty("--late", `${late}ms`); leaf.classList.add("stir"); };
  source.addEventListener("animationend", (e) => { if (e.animationName === "stir") e.target.classList.remove("stir"); });
  const gust = () => {
    if (here && !document.hidden) {
      const shown = leaves.filter((l) => l.getClientRects().length), from = Math.floor(Math.random() * shown.length);
      for (let i = 0; i < 9 && shown.length; i++) stir(shown[(from + i) % shown.length], i * 85);
    }
    setTimeout(gust, 2600 + Math.random() * 3200);
  };
  setTimeout(gust, 4800);

  // someone joined from up here: the sun answers and the wind goes right through the tree
  document.addEventListener("joined", (e) => {
    if (!e.target.closest?.(".hero")) return;
    source.classList.add("glad"); setTimeout(() => source.classList.remove("glad"), 1500);
    leaves.filter((l) => l.getClientRects().length).forEach((l, i) => stir(l, i * 14));
  });
}
