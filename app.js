/**
 * Asistente de Conocimiento Riwi — Maqueta UX interactiva (Semana 01)
 *
 * IMPORTANTE: Este archivo NO realiza llamadas a ninguna API de LLM.
 * Su único propósito es permitir navegar e inspeccionar los 4 estados
 * obligatorios de la interfaz (Vacío, Cargando, Respuesta con fuente y
 * Error / «No sé») con respuestas locales simuladas.
 */
(function () {
  "use strict";

  const STATE_LABELS = {
    empty: "Estado activo: Vacío (bienvenida y sugerencias iniciales)",
    loading: "Estado activo: Cargando (consultando la base de conocimiento del clan)",
    response: "Estado activo: Respuesta generada con fuente oficial verificable",
    error: "Estado activo: Error / «No sé» honesto con salida a coach humano",
  };

  // Base de conocimiento simulada para las 3 sugerencias iniciales y consultas frecuentes
  const MOCK_KNOWLEDGE_BASE = [
    {
      keywords: ["sesion", "sesión", "ia", "horario", "cuando es la sesion"],
      question: "¿Cuándo es la sesión de IA?",
      answerHtml:
        "<p>Las sesiones de <strong>IA del Trayecto 2</strong> se realizan los <strong>miércoles y viernes</strong> dentro de la franja de tu clan:</p>" +
        "<ul>" +
        "<li><strong>Jornada mañana:</strong> 8:00 a. m. – 10:00 a. m. (hora Colombia).</li>" +
        "<li><strong>Jornada tarde:</strong> 2:00 p. m. – 4:00 p. m. (hora Colombia).</li>" +
        "<li><strong>Modalidad:</strong> Presencial en sede Riwi con laboratorio guiado en sala.</li>" +
        "</ul>",
      sourceTitle: "Fuente: Calendario de la cohorte — Moodle Riwi",
      sourceUrl: "https://moodle.riwi.io/course/calendario-cohorte",
      sourceUpdated: "Actualizado: Semana 01 · Cohorte actual",
    },
    {
      keywords: ["entrega", "proyecto", "fecha", "plazo", "entregable"],
      question: "¿Cuándo se entrega el proyecto?",
      answerHtml:
        "<p>La entrega del proyecto <strong>módulo IA del Trayecto 2 (Asistente de Conocimiento Riwi)</strong> está programada para el <strong>viernes 18 de diciembre a las 11:59 p. m. (hora Colombia)</strong>.</p>" +
        "<ul>" +
        "<li><strong>Dónde subirlo:</strong> Enlace público del repositorio o documento en línea + archivo <code>.zip</code> o <code>.pdf</code> en Moodle Riwi.</li>" +
        "<li><strong>Entregables del módulo:</strong> Maqueta UX y flujo de interacción (Semana 01) y decisiones de uso responsable de la IA (Semana 02).</li>" +
        "<li><strong>Sustentación:</strong> Sesión de clan siguiente con tu coach.</li>" +
        "</ul>",
      sourceTitle: "Fuente: Calendario de la cohorte — Moodle Riwi",
      sourceUrl: "https://moodle.riwi.io/course/calendario-cohorte",
      sourceUpdated: "Actualizado: Cohorte actual",
    },
    {
      keywords: ["trayecto 2", "trayecto dos", "incluye", "modulo de ia", "módulo de ia", "modulo ia"],
      question: "¿Qué incluye el módulo de IA del Trayecto 2?",
      answerHtml:
        "<p>El <strong>módulo de IA del Trayecto 2</strong> diseña un asistente responsable paso a paso antes de conectarlo a una API:</p>" +
        "<ul>" +
        "<li><strong>Semana 01 (Experiencia de usuario con IA):</strong> Maqueta navegable en HTML y CSS con los 4 estados, fuente visible, aviso de límites, salida a coach y pruebas con otro equipo.</li>" +
        "<li><strong>Semana 02 (IA responsable desde el inicio):</strong> Lista de decisiones concretas y comprobables ante datos privados (Ley 1581), sesgos y temas de alto impacto, respaldada en código y pruebas.</li>" +
        "<li><strong>Aplicación segura:</strong> Integración posterior solo con proveedor evaluado, control humano y divulgación transparente.</li>" +
        "</ul>",
      sourceTitle: "Fuente: Guía del módulo IA (Trayecto 2) — Currículo Riwi",
      sourceUrl: "https://moodle.riwi.io/course/guia-trayectos",
      sourceUpdated: "Actualizado: Plan curricular vigente",
    },
  ];

  // Palabras clave de temas delicados que siempre requieren escalamiento humano
  const HIGH_IMPACT_KEYWORDS = [
    "nota",
    "notas",
    "calificacion",
    "calificación",
    "permanencia",
    "cupo",
    "retiro",
    "beca",
    "salud",
    "ansiedad",
    "depresion",
    "depresión",
    "incapacidad",
    "medico",
    "médico",
    "contrato",
    "dinero",
  ];

  const stateButtons = document.querySelectorAll("[data-state-btn]");
  const stateViews = document.querySelectorAll("[data-state-view]");
  const starterButtons = document.querySelectorAll("[data-starter-prompt]");
  const openCoachButtons = document.querySelectorAll("[data-open-coach]");

  const statusText = document.getElementById("estado-actual-texto");
  const chatForm = document.getElementById("chat-form");
  const questionInput = document.getElementById("question-input");
  const retryButton = document.getElementById("btn-retry");

  const loadingQuestionEl = document.getElementById("loading-user-question");
  const responseQuestionEl = document.getElementById("response-user-question");
  const responseAnswerEl = document.getElementById("response-answer-body");
  const responseSourceTitleEl = document.getElementById("response-source-title");
  const responseSourceLinkEl = document.getElementById("response-source-link");
  const responseSourceUpdatedEl = document.getElementById("response-source-updated");

  const errorQuestionEl = document.getElementById("error-user-question");
  const errorBadgeEl = document.getElementById("error-badge");
  const errorTitleEl = document.getElementById("error-title");
  const errorMessageEl = document.getElementById("error-message");

  const coachModal = document.getElementById("coach-modal");
  const closeCoachBtn = document.getElementById("close-coach-modal");
  const cancelCoachBtn = document.getElementById("cancel-coach-modal");
  const confirmCoachBtn = document.getElementById("confirm-coach-handoff");
  const coachFeedback = document.getElementById("coach-feedback");

  let pendingTimer = null;

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  function escapeRegex(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function clearPendingSimulation() {
    if (pendingTimer !== null) {
      window.clearTimeout(pendingTimer);
      pendingTimer = null;
    }
  }

  function setState(stateName) {
    clearPendingSimulation();

    stateViews.forEach(function (view) {
      const isTarget = view.getAttribute("data-state-view") === stateName;
      view.classList.toggle("is-hidden", !isTarget);
    });

    stateButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-state-btn") === stateName;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (statusText && STATE_LABELS[stateName]) {
      statusText.textContent = STATE_LABELS[stateName];
    }
  }

  function renderResponse(question, entry) {
    responseQuestionEl.textContent = question;
    responseAnswerEl.innerHTML = entry.answerHtml;
    responseSourceTitleEl.textContent = entry.sourceTitle;
    responseSourceLinkEl.setAttribute("href", entry.sourceUrl);
    responseSourceUpdatedEl.textContent = entry.sourceUpdated;
    setState("response");
  }

  function renderHonestError(question, isHighImpact) {
    errorQuestionEl.textContent = question;
    if (isHighImpact) {
      errorBadgeEl.textContent = "Escalamiento humano obligatorio";
      errorTitleEl.textContent =
        "Este tema requiere atención directa de tu coach o del equipo de Bienestar.";
      errorMessageEl.innerHTML =
        "Las consultas sobre <strong>salud, calificaciones, permanencia o situaciones personales</strong> " +
        "no pueden ser decididas ni resueltas por la IA. Por tu seguridad y transparencia, usa el botón " +
        "<strong>«Hablar con un coach ahora»</strong> para recibir apoyo humano.";
    } else {
      errorBadgeEl.textContent = "No encontrado en fuentes";
      errorTitleEl.textContent =
        "No sé la respuesta: esta información no está en la base de conocimiento del clan.";
      errorMessageEl.innerHTML =
        "No encontré un documento oficial de Riwi que respalde una respuesta confiable para tu pregunta. " +
        "Prefiero decirte <strong>«no sé»</strong> antes que inventar datos. Puedes reformular tu consulta " +
        "o escribir directamente a tu coach en el canal del clan.";
    }
    setState("error");
  }

  function simulateQuery(rawQuestion) {
    const question = String(rawQuestion || "").trim();
    if (!question) {
      questionInput.focus();
      return;
    }

    const normalized = normalizeText(question);
    loadingQuestionEl.textContent = question;
    setState("loading");

    // Simulación breve de carga local (sin red ni API externa)
    pendingTimer = window.setTimeout(function () {
      pendingTimer = null;

      const isHighImpact = HIGH_IMPACT_KEYWORDS.some(function (kw) {
        const pattern = new RegExp("\\b" + escapeRegex(normalizeText(kw)) + "\\b", "i");
        return pattern.test(normalized);
      });

      if (isHighImpact) {
        renderHonestError(question, true);
        return;
      }

      const match = MOCK_KNOWLEDGE_BASE.find(function (entry) {
        return entry.keywords.some(function (kw) {
          return normalized.includes(normalizeText(kw));
        });
      });

      if (match) {
        renderResponse(question, match);
      } else {
        renderHonestError(question, false);
      }
    }, 850);
  }

  // Selector directo de los 4 estados obligatorios
  stateButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const targetState = btn.getAttribute("data-state-btn");
      setState(targetState);
    });
  });

  // Sugerencias iniciales clicables del Estado Vacío
  starterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const promptText = btn.getAttribute("data-starter-prompt");
      questionInput.value = promptText;
      simulateQuery(promptText);
    });
  });

  // Formulario de consulta local
  chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    simulateQuery(questionInput.value);
  });

  // Botón Reintentar / Reformular en Estado Error
  retryButton.addEventListener("click", function () {
    setState("empty");
    questionInput.value = "";
    questionInput.focus();
  });

  // Modal accesible de salida a humano («Hablar con un coach»)
  function openCoachModal() {
    coachFeedback.classList.add("is-hidden");
    coachModal.classList.remove("is-hidden");
    closeCoachBtn.focus();
  }

  function closeCoachModal() {
    coachModal.classList.add("is-hidden");
  }

  openCoachButtons.forEach(function (btn) {
    btn.addEventListener("click", openCoachModal);
  });

  closeCoachBtn.addEventListener("click", closeCoachModal);
  cancelCoachBtn.addEventListener("click", closeCoachModal);

  confirmCoachBtn.addEventListener("click", function () {
    coachFeedback.classList.remove("is-hidden");
  });

  coachModal.addEventListener("click", function (event) {
    if (event.target === coachModal) {
      closeCoachModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !coachModal.classList.contains("is-hidden")) {
      closeCoachModal();
    }
  });

  // Estado inicial al cargar la maqueta
  setState("empty");
})();
