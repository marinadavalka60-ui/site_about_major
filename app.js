(() => {
    // Mobile nav
    const burger = document.getElementById("burger");
    const nav = document.getElementById("nav");
  
    if (burger && nav) {
      burger.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(isOpen));
      });
  
      // Close menu after clicking a link (mobile)
      nav.querySelectorAll("a").forEach(a => {
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }
  
    // Smooth scroll for in-page anchors (with reduced motion support)
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
    document.querySelectorAll('a[href^="#"]').forEach(link => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
  
        const target = document.querySelector(id);
        if (!target) return;
  
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
          block: "start"
        });
      });
    });
  
    // Gallery modal
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");
    const modalCaption = document.getElementById("modalCaption");
  
    function openModal(src, alt) {
      if (!modal || !modalImg || !modalCaption) return;
  
      modalImg.src = src;
      modalImg.alt = alt || "";
      modalCaption.textContent = alt || "";
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  
    function closeModal() {
      if (!modal) return;
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (modalImg) modalImg.src = "";
    }
  
    document.querySelectorAll(".shot").forEach(btn => {
      btn.addEventListener("click", () => {
        const full = btn.getAttribute("data-full");
        const alt = btn.getAttribute("data-alt");
        if (full) openModal(full, alt);
      });
    });
  
    if (modal) {
      modal.addEventListener("click", (e) => {
        const el = e.target;
        if (el && el.hasAttribute("data-close")) closeModal();
      });
  
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.getAttribute("aria-hidden") === "false") {
          closeModal();
        }
      });
    }
  })();
  