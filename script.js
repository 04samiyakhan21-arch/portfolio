
/* =====================================
   SAMIYA FAYYAZ KHAN - PORTFOLIO
   JAVASCRIPT
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

}


/* TYPING ANIMATION */

const typingElement = document.querySelector(".typing");

const roles = [
  "IT Support",
  "Technical Support",
  "Frontend Design",
  "Technical Troubleshooting"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

function typeEffect() {

  if (!typingElement) return;

  const currentRole = roles[roleIndex];

  if (!deleting) {

    typingElement.textContent =
      currentRole.substring(0, characterIndex + 1);

    characterIndex++;

    if (characterIndex === currentRole.length) {
      deleting = true;
      setTimeout(typeEffect, 1600);
      return;
    }

  } else {

    typingElement.textContent =
      currentRole.substring(0, characterIndex - 1);

    characterIndex--;

    if (characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }

  }

  setTimeout(typeEffect, deleting ? 45 : 100);
}

if (typingElement) {

  if (reducedMotion) {
    typingElement.textContent = roles[0];
  } else {
    typeEffect();
  }

}


/* CURRENT YEAR */

const currentYear = document.getElementById("current-year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-link");

if ("IntersectionObserver" in window) {

  const sectionObserver = new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const sectionId = entry.target.id;

          navigationLinks.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${sectionId}`
            );

          });

        }

      });

    },
    {
      rootMargin: "-30% 0px -60% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

}


/* CONTACT FORM - EMAILJS */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {

  contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = contactForm.querySelector(
      'button[type="submit"]'
    );

    if (!submitButton || !formStatus) return;

    if (typeof emailjs === "undefined") {

      formStatus.textContent =
        "Email service is unavailable. Please contact me directly by email.";

      formStatus.style.color = "#c05b5b";
      return;

    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    formStatus.textContent = "";

    try {

      await emailjs.sendForm(
        "service_mucqob5",
        "template_b1kado4",
        contactForm
      );

      formStatus.textContent =
        "Your message has been sent successfully! Thank you for contacting me.";

      formStatus.style.color = "#39845b";

      contactForm.reset();

    } catch (error) {

      console.error("EmailJS Error:", error);

      formStatus.textContent =
        "Unable to send your message. Please try again or email me directly.";

      formStatus.style.color = "#c05b5b";

    } finally {

      submitButton.disabled = false;
      submitButton.innerHTML = 'Send Message <span>↗</span>';

    }

  });

}
