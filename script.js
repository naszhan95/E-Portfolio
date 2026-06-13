const modalShell = document.querySelector("[data-modal]");
const modalContent = document.querySelector("[data-modal-content]");
const modalPanel = document.querySelector(".modal-panel");
const closeButtons = document.querySelectorAll("[data-close-modal]");
let previousFocus = null;

const openModal = (sectionId) => {

  const template = document.querySelector(`#modal-${sectionId}`);

  if (!template || !modalShell || !modalContent) {
    return;
  }

  // Modal dah buka
  if (!modalShell.hidden) {

    modalContent.classList.add("fade-out");

    setTimeout(() => {

      modalContent.replaceChildren(
        template.content.cloneNode(true)
      );

      modalContent.classList.remove("fade-out");

      // force reflow
      void modalContent.offsetWidth;

      modalContent.classList.add("fade-in");

      setTimeout(() => {
        modalContent.classList.remove("fade-in");
      }, 450);

    }, 450);

    return;
  }

  // First open
  previousFocus = document.activeElement;
  modalContent.replaceChildren(
    template.content.cloneNode(true)
  );

  modalShell.hidden = false;
  document.body.classList.add("modal-open");

requestAnimationFrame(() => {

  setTimeout(() => {

    modalShell.classList.add("is-open");

    modalContent.classList.add("fade-in");

    setTimeout(() => {
      modalContent.classList.remove("fade-in");
    }, 450);

    const closeButton =
      modalShell.querySelector(".modal-close");

    closeButton?.focus();

  }, 120);

});
};

const closeModal = () => {
  if (!modalShell || modalShell.hidden) {
    return;
  }

  modalContent.classList.add("fade-out");

  modalShell.classList.remove("is-open");
  document.body.classList.remove("modal-open");

  setTimeout(() => {
    modalShell.hidden = true;
    modalContent.replaceChildren();
    modalContent.classList.remove("fade-out");

    if (previousFocus && "focus" in previousFocus) {
      previousFocus.focus();
    }
  }, 450);
};

document.querySelectorAll("[data-open]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    openModal(trigger.dataset.open);
  });
});

closeButtons.forEach((button) => {
  button.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
    return;
  }

  if (event.key !== "Tab" || !modalShell || modalShell.hidden || !modalPanel) {
    return;
  }

  const focusable = modalPanel.querySelectorAll(
    'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
  );

  if (!focusable.length) {
    return;
  }

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});


