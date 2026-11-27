"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const form = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const currentYear = document.querySelector("#current-year");

if (currentYear) currentYear.textContent = String(new Date().getFullYear());

function closeMenu() {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

if (form && formStatus) {
  const fields = {
    name: form.elements.namedItem("name"),
    email: form.elements.namedItem("email"),
    message: form.elements.namedItem("message")
  };

  const errorMessages = {
    name: "Please enter your name.",
    email: "Please enter a valid email address.",
    message: "Please add a short message."
  };

  function validateField(field) {
    const error = document.querySelector(`#${field.name}-error`);
    const value = field.value.trim();
    let message = "";

    if (!value) {
      message = errorMessages[field.name];
    } else if (field.name === "email" && !field.validity.valid) {
      message = errorMessages.email;
    }

    field.setAttribute("aria-invalid", String(Boolean(message)));
    field.setAttribute("aria-describedby", `${field.name}-error`);
    error.textContent = message;
    return !message;
  }

  Object.values(fields).forEach((field) => {
    field.addEventListener("input", () => {
      if (field.hasAttribute("aria-invalid")) validateField(field);
      formStatus.textContent = "";
      formStatus.classList.remove("is-error");
    });

    field.addEventListener("blur", () => {
      if (field.value.trim()) validateField(field);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = Object.values(fields).map(validateField).every(Boolean);

    if (!isValid) {
      formStatus.textContent = "Please check the highlighted fields.";
      formStatus.classList.add("is-error");
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    formStatus.textContent = "Thanks — your details are valid in this demo. No message was sent or saved.";
    formStatus.classList.remove("is-error");
  });
}
