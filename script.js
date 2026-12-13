const header = document.querySelector(".site-header");
const nav = document.querySelector(".site-nav");
const toggle = document.querySelector(".nav-toggle");
const form = document.getElementById("contact-form");
const formError = document.getElementById("form-error");
const formSuccess = document.getElementById("form-success");
const year = document.getElementById("year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
});

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
  });
});

function selectInquiry(value) {
  const input = form?.querySelector(`input[name="inquiry"][value="${value}"]`);
  if (input) input.checked = true;
}

document.querySelectorAll("[data-inquiry]").forEach((el) => {
  el.addEventListener("click", () => {
    selectInquiry(el.getAttribute("data-inquiry"));
  });
});

const revealTargets = document.querySelectorAll(
  ".about, .philosophy, .role, .contact, .pull-quote"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  formError.hidden = true;
  formSuccess.hidden = true;

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailOk || !message) {
    formError.hidden = false;
    formError.textContent = "Please add your name, a valid email, and a short message.";
    return;
  }

  const inquiries = JSON.parse(localStorage.getItem("pv-inquiries") || "[]");
  inquiries.push({
    name,
    email,
    phone: String(data.get("phone") || "").trim(),
    inquiry: data.get("inquiry"),
    message,
    sentAt: new Date().toISOString(),
  });
  localStorage.setItem("pv-inquiries", JSON.stringify(inquiries));

  form.reset();
  selectInquiry("counseling");
  formSuccess.hidden = false;
});
