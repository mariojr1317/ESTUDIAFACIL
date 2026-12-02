// Envío automático de solicitudes de ESTUDIAFÁCIL mediante FormSubmit.
// El primer envío activa el destinatario principal: debe confirmarse desde su correo.
const FORM_ENDPOINT = "https://formsubmit.co/ajax/yamilethlaralm87@gmail.com";
const COPY_RECIPIENTS = "yamilethlaralm68@gmail.com,20404940@clases.edu.sv";

const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");
menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
});
mainNav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
}));
document.querySelector("#year").textContent = new Date().getFullYear();

const form = document.querySelector("#requestForm");
const result = document.querySelector("#formResult");
const submitButton = form?.querySelector('button[type="submit"]');

form?.addEventListener("submit", async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;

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
  result.textContent = "Enviando tu solicitud a ESTUDIAFÁCIL…";
  submitButton.disabled = true;
  submitButton.textContent = "Enviando…";

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(submission)
    });
    const answer = await response.json();
    if (!response.ok || answer.success !== "true" && answer.success !== true) {
      throw new Error(answer.message || "No se pudo confirmar el envío.");
    }
    result.textContent = "¡Solicitud enviada! Se ha enviado al correo principal y a los dos correos en copia. El equipo de ESTUDIAFÁCIL podrá revisarla y ponerse en contacto contigo.";
    form.reset();
  } catch (error) {
    result.textContent = "No se pudo enviar la solicitud. Comprueba tu conexión e inténtalo de nuevo. Si es el primer envío, el destinatario principal debe activar el formulario desde el correo de confirmación de FormSubmit. Detalle: " + error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Enviar solicitud <span>→</span>';
  }
  result.scrollIntoView({ behavior: "smooth", block: "center" });
});
