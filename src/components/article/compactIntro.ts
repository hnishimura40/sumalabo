import { button } from "./mobileReader";

// Keep the article, its sources and the no-script layout intact.
export function compactIntro(guide: HTMLElement) {
  const article = guide.closest<HTMLElement>(".article-shell")!;
  const links = article.querySelector<HTMLElement>(".article-section-links")!;
  const help = document.createElement("details");
  help.className = "plan-help";
  const summary = document.createElement("summary");
  summary.textContent = "料金の条件・SIMと乗り換えの基本";
  help.append(summary);
  guide.after(help);
  for (const selector of [".sim-hero p", ".sim-basis", ".comparison-intro p", ".editorial-opening",
    ".article-header .meta-row", ".article-breadcrumb"]) {
    help.append(...article.querySelectorAll(selector));
  }
  article.classList.add("compact-plans");
  links.id = "plan-menu";
  for (const section of article.querySelectorAll(".mobile-campaigns, .campaign-reader-checks")) {
    const back = document.createElement("a");
    back.href = "#plan-menu";
    back.className = "plan-back";
    back.textContent = "↑ 料金・初期費用に戻る";
    section.querySelector("h2")?.after(back);
  }
  const nav = document.querySelector<HTMLElement>(".site-header .site-nav")!;
  const menu = button("☰", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("menu-open", open);
    if (open) nav.querySelector("a")?.focus({ preventScroll: true });
  });
  menu.className = "plan-menu";
  menu.setAttribute("aria-label", "メインメニュー");
  menu.setAttribute("aria-expanded", "false");
  nav.id ||= "site-menu";
  menu.setAttribute("aria-controls", nav.id);
  nav.parentElement!.append(menu);
  const close = () => {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("menu-open");
  };
  document.addEventListener("click", e => { if (e.target !== menu) close(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) { close(); menu.focus(); }
  });
  return [...links.querySelectorAll("a")];
}
