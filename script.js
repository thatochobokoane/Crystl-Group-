document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const artistSelect = document.getElementById("artist-select");
  document.querySelectorAll("[data-artist]").forEach((link) => {
    link.addEventListener("click", () => {
      if (artistSelect) {
        artistSelect.value = link.dataset.artist;
      }
    });
  });

  const form = document.getElementById("enquiry-form");
  if (form) {
    const submitButton = form.querySelector('button[type="submit"]');
    const status = document.getElementById("form-status");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      // Simple spam trap. Real visitors will leave this hidden field empty.
      const data = new FormData(form);
      if (data.get("_honey")) return;

      const payload = Object.fromEntries(data.entries());
      delete payload._honey;
      payload._subject = `CRYSTL Group website enquiry — ${payload.enquiryType || "General enquiry"}`;
      payload._replyto = payload.email;
      payload._template = "table";

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
      }
      if (status) status.textContent = "Sending your enquiry to CRYSTL Group...";

      try {
        const response = await fetch("https://formsubmit.co/ajax/piuskebise.md@crystlgroup.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        });

        const result = await response.json();
        const accepted = result.success === true || result.success === "true";
        if (!response.ok || !accepted) {
          throw new Error(result.message || "The enquiry could not be submitted.");
        }

        form.reset();
        if (status) status.textContent = "Thank you. Your inquiry has been sent to CRYSTL Group.";
      } catch (error) {
        if (status) status.textContent = "We could not send your inquiry just now. Please email piuskebise.md@crystlgroup.com or call General Inquiries on +266 6912 7456.";
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = 'Send Inquiry <span>↗</span>';
        }
      }
    });
  }
});
