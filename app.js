// Configura aquí el WhatsApp oficial del negocio cuando esté disponible.
const WHATSAPP_NUMBER = ""; // Ejemplo: 50370000000 (código de país + número, sin + ni espacios)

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
form?.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const summary = [
    "SOLICITUD DE SERVICIO — ESTUDIAFÁCIL",
    "",
    "Nombre: " + data.get("name"),
    "Contacto: " + data.get("contact"),
    "Nivel educativo: " + data.get("level"),
    "Servicio: " + data.get("service"),
    "Fecha solicitada: " + (data.get("deadline") || "No especificada"),
    "",
    "Detalles:",
    data.get("details")
  ].join("\n");

  result.hidden = false;
  result.textContent = "Tu solicitud está preparada. " +
    (WHATSAPP_NUMBER
      ? "Puedes enviarla al equipo por WhatsApp con el botón que aparecerá abajo."
      : "Copia el resumen y compártelo con el administrador de ESTUDIAFÁCIL. El contacto oficial todavía debe configurarse.");

  let actions = result.querySelector(".result-actions");
  if (!actions) {
    actions = document.createElement("div");
    actions.className = "result-actions";
    actions.style.cssText = "display:flex;gap:10px;flex-wrap:wrap;margin-top:12px";
    result.append(actions);
  }
  actions.replaceChildren();

  const copyButton = document.createElement("button");
  copyButton.type = "button";
  copyButton.className = "button button-primary";
  copyButton.textContent = "Copiar solicitud";
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(summary);
      copyButton.textContent = "¡Copiada!";
    } catch {
      const area = document.createElement("textarea");
      area.value = summary;
      document.body.append(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      copyButton.textContent = "¡Copiada!";
    }
  });
  actions.append(copyButton);

  if (WHATSAPP_NUMBER) {
    const sendLink = document.createElement("a");
    sendLink.className = "button button-primary";
    sendLink.href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(summary);
    sendLink.target = "_blank";
    sendLink.rel = "noopener noreferrer";
    sendLink.textContent = "Enviar por WhatsApp";
    actions.append(sendLink);
  }
  result.scrollIntoView({behavior:"smooth",block:"center"});
});