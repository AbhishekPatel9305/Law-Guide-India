const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const faqButtons = document.querySelectorAll(".faq-question");
const yearTarget = document.querySelector("#year");

if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
        const isOpen = siteNav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            siteNav.classList.remove("open");
            navToggle.setAttribute("aria-expanded", "false");
        });
    });
}

faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const answer = item?.querySelector(".faq-answer");
        const isOpen = item?.classList.toggle("open");

        button.setAttribute("aria-expanded", String(Boolean(isOpen)));

        if (answer) {
            answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : "0px";
        }
    });
});

