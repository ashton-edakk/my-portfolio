// js/main.js
import { projects, experiences } from "./data.js";

/* MODAL HANDLING */

const backdrop = document.getElementById("backdrop");
const modals = document.querySelectorAll(".modal");

function openModal(id) {
  modals.forEach((m) => {
    if (m.id === id) {
      m.classList.remove("hidden");
    } else {
      m.classList.add("hidden");
    }
  });
  backdrop.classList.remove("hidden");
}

function closeModals() {
  modals.forEach((m) => m.classList.add("hidden"));
  backdrop.classList.add("hidden");
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.dataset.openModal);
  });
});

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", closeModals);
});

backdrop.addEventListener("click", closeModals);

/* ABOUT: DAY/NIGHT TOGGLE */

const aboutButtons = document.querySelectorAll("[data-about-mode]");
const aboutPanels = document.querySelectorAll("[data-about-panel]");

aboutButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const mode = btn.dataset.aboutMode;

    aboutButtons.forEach((b) =>
      b.classList.toggle("about-toggle__btn--active", b === btn)
    );

    aboutPanels.forEach((panel) => {
      const isActive = panel.dataset.aboutPanel === mode;
      panel.classList.toggle("hidden", !isActive);
    });
  });
});

/* PROJECTS: DECK UI */

const deckEl = document.getElementById("projects-deck");
let activeProjectIndex = 0;

function renderProjectsDeck() {
  deckEl.innerHTML = "";

  projects.forEach((project, index) => {
    const card = document.createElement("article");
    card.classList.add("project-card");

    if (index === activeProjectIndex) {
      card.classList.add("project-card--active");
    } else if (index < activeProjectIndex) {
      card.classList.add("project-card--left");
    } else {
      card.classList.add("project-card--right");
    }

    card.innerHTML = `
      <header class="project-card__header">
        <h3 class="project-card__title">${project.title}</h3>
        <span class="project-card__date">${project.date}</span>
      </header>
      <div class="project-card__body">
        <p>${project.description}</p>
      </div>
      <div class="project-card__tech">
        Technologies:
        <div class="project-card__badges">
          ${project.tech.map((t) => `<span class="badge">${t}</span>`).join("")}
        </div>
      </div>
      <div class="project-card__footer">
        <a
          class="project-card__link"
          href="${project.github}"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub
        </a>
      </div>
    `;

    card.addEventListener("click", () => {
      activeProjectIndex = index;
      renderProjectsDeck();
    });

    deckEl.appendChild(card);
  });
}

/* EXPERIENCES: EXPANDING ROWS */

const experienceListEl = document.getElementById("experience-list");

function renderExperiences() {
  experienceListEl.innerHTML = "";

  experiences.forEach((exp) => {
    const wrapper = document.createElement("article");
    wrapper.classList.add("experience");

    wrapper.innerHTML = `
      <div class="experience__summary">
        <div class="experience__role">${exp.role}</div>
        <div class="experience__meta">
          <span>${exp.place}</span> • <span>${exp.dates}</span>
        </div>
      </div>
      <div class="experience__details">
        ${exp.details}
      </div>
      <div class="experience__tech">
        <span>Technologies:</span> ${exp.tech.join(", ")}
      </div>
    `;

    // Optional: support tap-to-expand on mobile
    wrapper.addEventListener("click", () => {
      if (window.innerWidth <= 720) {
        wrapper.classList.toggle("experience--open");
        if (wrapper.classList.contains("experience--open")) {
          wrapper.style.maxHeight = "14rem";
        } else {
          wrapper.style.maxHeight = "";
        }
      }
    });

    experienceListEl.appendChild(wrapper);
  });
}

/* INITIAL RENDER */

renderProjectsDeck();
renderExperiences();
