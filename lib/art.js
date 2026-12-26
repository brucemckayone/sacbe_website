// Starts everything that moves on the home page.
import life from "./life";
import river from "./river";
import { stage } from "./vignettes";

export default function art() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll(".vig").forEach((v, i) => { v.innerHTML = stage(5 + i); });
  const near = new IntersectionObserver((seen) => seen.forEach((e) => { if (e.isIntersecting) { e.target.querySelectorAll("img").forEach((i) => { i.loading = "eager"; }); near.unobserve(e.target); } }), { rootMargin: "150% 0px" });
  document.querySelectorAll(".chapter, .branch").forEach((e) => near.observe(e));
  life({ still });
  river({ still });
}
