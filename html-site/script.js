/* ─────────────────────────────────────────────────────────────
 *  SANNDA STUDIO
 *  WhatsApp number: international format, digits only
 *  (e.g. "919876543210"). While empty, the "Start a project"
 *  buttons open an email instead.
 * ───────────────────────────────────────────────────────────── */
const WHATSAPP_NUMBER = "";
const WHATSAPP_MESSAGE = "Hi Sannda Studio! I'd like to talk about a project.";

/* ───────── WhatsApp links ───────── */
if (WHATSAPP_NUMBER) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  document.querySelectorAll("[data-whatsapp]").forEach((a) => {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const label = a.dataset.whatsappLabel;
    const span = a.querySelector("[data-label]");
    if (label && span) span.textContent = label;
  });
}

/* ───────── Navbar: background once scrolled ───────── */
const navbar = document.getElementById("navbar");
const SCROLLED = ["border-white/5", "bg-ink/75", "backdrop-blur-xl"];
let menuOpen = false;

function paintNavbar() {
  const solid = window.scrollY > 24 || menuOpen;
  navbar.classList.toggle("border-transparent", !solid);
  SCROLLED.forEach((c) => navbar.classList.toggle(c, solid));
}
paintNavbar();
window.addEventListener("scroll", paintNavbar, { passive: true });

/* ───────── Mobile menu ───────── */
const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const barTop = toggle.querySelector('[data-bar="top"]');
const barBottom = toggle.querySelector('[data-bar="bottom"]');

function setMenu(open) {
  menuOpen = open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.classList.toggle("visible", open);
  menu.classList.toggle("opacity-100", open);
  menu.classList.toggle("invisible", !open);
  menu.classList.toggle("opacity-0", !open);
  barTop.classList.toggle("rotate-45", open);
  barTop.classList.toggle("-translate-y-1.5", !open);
  barBottom.classList.toggle("-rotate-45", open);
  barBottom.classList.toggle("translate-y-1.5", !open);
  document.body.style.overflow = open ? "hidden" : "";
  paintNavbar();
}

toggle.addEventListener("click", () => setMenu(!menuOpen));
document.querySelectorAll("[data-close-menu]").forEach((el) =>
  el.addEventListener("click", () => setMenu(false)),
);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuOpen) setMenu(false);
});

/* ───────── Marquee: duplicate the words for a seamless loop ───────── */
const marquee = document.getElementById("marquee");
if (marquee) {
  [...marquee.children].forEach((el) => marquee.appendChild(el.cloneNode(true)));
}

/* ───────── Scroll reveal ───────── */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
);
document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => io.observe(el));

/* ───────── Footer year ───────── */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
