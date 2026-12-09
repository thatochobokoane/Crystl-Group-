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
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const fields = [
        ["Enquiry type", data.get("enquiryType")],
        ["Artist", data.get("artist")],
        ["Event date", data.get("eventDate")],
        ["Venue / location", data.get("venue")],
        ["Event type / project", data.get("eventType")],
        ["Name", data.get("name")],
        ["Email", data.get("email")],
        ["Telephone / WhatsApp", data.get("phone")],
        ["Message", data.get("message")]
      ];

      const body = fields
        .filter(([, value]) => value && String(value).trim())
        .map(([label, value]) => `${label}: ${value}`)
        .join("\n");

      const subject = encodeURIComponent(`CRYSTL Group enquiry — ${data.get("enquiryType")}`);
      const mailBody = encodeURIComponent(body);
      window.location.href = `mailto:piuskebise.md@crystlgroup.com?subject=${subject}&body=${mailBody}`;
    });
  }
});
