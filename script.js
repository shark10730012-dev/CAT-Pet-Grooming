/* JS:HERO-START */
const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "開啟導覽選單" : "關閉導覽選單");
  primaryNavigation.classList.toggle("is-open", !isExpanded);
});

primaryNavigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    primaryNavigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "開啟導覽選單");
  }
});
/* JS:HERO-END */

/* JS:PROJECTS-START */
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      card.hidden = selectedFilter !== "all" && card.dataset.category !== selectedFilter;
    });
  });
});

document.querySelectorAll(".detail-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const details = button.previousElementSibling;
    const isExpanded = button.getAttribute("aria-expanded") === "true";

    details.hidden = isExpanded;
    button.setAttribute("aria-expanded", String(!isExpanded));
    button.innerHTML = isExpanded
      ? '展開學習重點 <span aria-hidden="true">＋</span>'
      : '收合學習重點 <span aria-hidden="true">－</span>';
  });
});
/* JS:PROJECTS-END */

/* JS:CONTACT-START */
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const requiredFields = [
  { input: document.querySelector("#student-name"), error: document.querySelector("#name-error"), message: "請填寫姓名。" },
  { input: document.querySelector("#student-phone"), error: document.querySelector("#phone-error"), message: "請填寫電話。" },
  { input: document.querySelector("#student-email"), error: document.querySelector("#email-error"), message: "請填寫有效的 Email。" }
];

requiredFields.forEach(({ input, error }) => {
  input.addEventListener("input", () => {
    error.textContent = "";
    input.removeAttribute("aria-invalid");
    formStatus.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  let firstInvalidField = null;

  requiredFields.forEach(({ input, error, message }) => {
    const isEmail = input.type === "email";
    const valueIsValid = input.value.trim() !== "" && (!isEmail || input.validity.valid);
    error.textContent = valueIsValid ? "" : message;
    input.setAttribute("aria-invalid", String(!valueIsValid));

    if (!valueIsValid && firstInvalidField === null) {
      firstInvalidField = input;
    }
  });

  if (firstInvalidField) {
    formStatus.textContent = "請檢查並完成標示的必填欄位。";
    firstInvalidField.focus();
    return;
  }

  formStatus.textContent = "資料格式已確認。此示範表單尚未連接寄送服務，請聯絡網站管理者完成預約。";
  contactForm.reset();
});
/* JS:CONTACT-END */

/* JS:BACK-TO-TOP-START */
const backToTopButton = document.querySelector(".back-to-top");

window.addEventListener("scroll", () => {
  backToTopButton.classList.toggle("is-visible", window.scrollY > 420);
}, { passive: true });

backToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "auto" });
});
/* JS:BACK-TO-TOP-END */

document.querySelector(".current-year").textContent = String(new Date().getFullYear());
