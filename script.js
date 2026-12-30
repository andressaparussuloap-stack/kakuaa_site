const WHATSAPP = "5511948685722";

const form = document.getElementById("f");
const nameInput = document.getElementById("n");
const companyInput = document.getElementById("empresa");
const serviceSelect = document.getElementById("servico");
const messageInput = document.getElementById("m");
const aviso = document.getElementById("aviso");
const whatsappFloat = document.querySelector(".whatsapp-float");
const bannerVideos = document.querySelectorAll(".hero-video, .page-background-video");
const mobileBannerQuery = window.matchMedia("(max-width: 700px)");

if (bannerVideos.length) {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function updateBannerVideos() {
    bannerVideos.forEach((video) => {
      const source = video.classList.contains("page-background-video")
        ? mobileBannerQuery.matches ? "img/fundo-site-mobile.mp4" : "img/fundo-site.mp4"
        : mobileBannerQuery.matches ? "img/banner-mobile.mp4" : "img/banner.mp4";

      if (video.getAttribute("src") !== source) {
        video.src = source;
        video.load();
      }

      if (reducedMotionQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    });
  }

  mobileBannerQuery.addEventListener("change", updateBannerVideos);
  reducedMotionQuery.addEventListener("change", updateBannerVideos);
  updateBannerVideos();
}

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
    const company = companyInput.value.trim();
    const service = serviceSelect.value;
    const message = messageInput.value.trim();

    if (!name || !service || !message) {
      aviso.textContent = "Preencha seu nome, escolha um serviço e conte seu objetivo.";
      (!name ? nameInput : !service ? serviceSelect : messageInput).focus();
      return;
    }

    if (!WHATSAPP) {
      aviso.textContent = "O número de WhatsApp da agência ainda não foi configurado.";
      return;
    }

    const empresaTexto = company ? `, da empresa ${company}` : "";
    const texto = `Olá! Sou ${name}${empresaTexto}. Tenho interesse em ${service}. Meu objetivo: ${message}`;
    aviso.textContent = "Abrindo o WhatsApp...";
    window.open(buildWhatsappUrl(texto), "_blank", "noopener,noreferrer");
  });
}
