const WHATSAPP = "5511948685722";

const form = document.getElementById("f");
const nameInput = document.getElementById("n");
const messageInput = document.getElementById("m");
const aviso = document.getElementById("aviso");
const whatsappFloat = document.querySelector(".whatsapp-float");

function buildWhatsappUrl(message) {
  const baseUrl = `https://wa.me/${WHATSAPP}`;
  return message ? `${baseUrl}?text=${encodeURIComponent(message)}` : baseUrl;
}

if (whatsappFloat) {
  whatsappFloat.href = buildWhatsappUrl("Olá! Gostaria de conhecer os serviços da KAKUAA Agência.");
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !message) {
      aviso.textContent = "Preencha seu nome e informe o que sua empresa precisa.";
      (!name ? nameInput : messageInput).focus();
      return;
    }

    if (!WHATSAPP) {
      aviso.textContent = "O número de WhatsApp da agência ainda não foi configurado.";
      return;
    }

    const texto = `Olá! Sou ${name}. ${message}`;
    aviso.textContent = "Abrindo o WhatsApp...";
    window.open(buildWhatsappUrl(texto), "_blank", "noopener,noreferrer");
  });
}
