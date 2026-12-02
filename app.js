// ESTUDIAFÁCIL: formulario de solicitudes
const FORM_ENDPOINT = "https://formsubmit.co/ajax/yamilethlaralm68@gmail.com";
const COPY_RECIPIENTS = "yamilethlaralm87@gmail.com,20404940@clases.edu.sv";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector("#menuToggle");
  const mainNav = document.querySelector("#mainNav");
  const year = document.querySelector("#year");
  const form = document.querySelector("#requestForm");
  const result = document.querySelector("#formResult");

  if (year) year.textContent = new Date().getFullYear();

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav?.classList.toggle("open") ?? false;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  }));

  if (!form || !result) {
    console.error("ESTUDIAFÁCIL: no se encontró el formulario o su área de mensajes.");
    return;
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const button = form.querySelector('button[type="submit"]');
    const data = new FormData(form);
    const submission = {
      _subject: "Nueva solicitud de servicio — ESTUDIAFÁCIL",
      _cc: COPY_RECIPIENTS,
      _template: "table",
      nombre: data.get("name"),
      contacto: data.get("contact"),
      nivel_educativo: data.get("level"),
      servicio: data.get("service"),
      fecha_solicitada: data.get("deadline") || "No especificada",
      detalles: data.get("details")
    };

    result.hidden = false;
    result.textContent = "Enviando tu solicitud…";
    if (button) {
      button.disabled = true;
      button.textContent = "Enviando…";
    }

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(submission)
      });
      const raw = await response.text();
      let answer;
      try { answer = JSON.parse(raw); } catch { answer = { message: raw }; }

      if (!response.ok || !(answer.success === "true" || answer.success === true)) {
        throw new Error(answer.message || "El servicio de correo no confirmó el envío.");
      }

      result.textContent = "¡Solicitud recibida por el servicio de correo! Si es el primer envío, revisa el correo principal para activar FormSubmit. La entrega final depende de esa activación.";
      form.reset();
    } catch (error) {
      console.error("Error al enviar solicitud:", error);
      result.textContent = "No se pudo enviar la solicitud. Revisa tu conexión e inténtalo de nuevo. Si continúa, avisa al administrador. Detalle: " + error.message;
    } finally {
      if (button) {
        button.disabled = false;
        button.innerHTML = 'Enviar solicitud <span>→</span>';
      }
    }
    result.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});
