/* =========================================================
   WEST FIT — Vanilla JS
   - Intro fade-out
   - Navbar com efeito ao scrollar
   - Menu hambúrguer mobile
   - Reveal suave on scroll
   - Slider de equipamentos com fade
   - Formulário → WhatsApp
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Intro ---------- */
  const intro = document.getElementById("intro");
  if (intro) {
    setTimeout(() => intro.classList.add("is-hidden"), 1500);
    setTimeout(() => intro.remove(), 2200);
  }

  /* ---------- Ano dinâmico no footer ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Navbar scroll ---------- */
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Slider Equipamentos ---------- */
  const slider = document.getElementById("equipSlider");
  if (slider) {
    const slides = slider.querySelectorAll("img");
    let i = 0;
    setInterval(() => {
      slides[i].classList.remove("is-active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-active");
    }, 4500);
  }

  /* ---------- Form → WhatsApp ---------- */
  const form = document.getElementById("contactForm");
  if (form) {
    const PHONE = "5524999231872";
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const nome = (data.get("nome") || "").toString().trim();
      const objetivo = (data.get("objetivo") || "").toString().trim();
      const duvida = (data.get("duvida") || "").toString().trim();

      if (!nome || !duvida) {
        form.reportValidity();
        return;
      }

      const partes = [
        `Olá, meu nome é ${nome} e gostaria de tirar dúvidas sobre ${duvida.toLowerCase()} da academia.`,
      ];
      if (objetivo) partes.push(`Meu objetivo é: ${objetivo}.`);

      const url = `https://wa.me/${PHONE}?text=${encodeURIComponent(
        partes.join(" ")
      )}`;
      window.open(url, "_blank", "noopener");
    });
  }
})();
