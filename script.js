// ===== CONFIGURAÇÃO: altere aqui =====
const WHATSAPP = "5598981331783"; // 55 + DDD + número, só dígitos
const INSTAGRAM = "https://instagram.com/SEUPERFIL";
const MENSAGEM = "Olá! Conheci a Forma Digital pelo site e gostaria de solicitar um orçamento para criar um site para meu negócio.";
// =====================================

const linkWhats = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;
document.querySelectorAll(".js-whats").forEach(a => (a.href = linkWhats));
document.querySelectorAll(".js-insta").forEach(a => (a.href = INSTAGRAM));

// Menu mobile
const toggle = document.querySelector(".toggle");
const menu = document.querySelector("#menu");
function abrirMenu(aberto) {
  menu.classList.toggle("open", aberto);
  toggle.setAttribute("aria-expanded", aberto);
  toggle.textContent = aberto ? "Fechar" : "Menu";
}
toggle.addEventListener("click", () => abrirMenu(!menu.classList.contains("open")));
menu.addEventListener("click", e => e.target.closest("a") && abrirMenu(false));
document.addEventListener("keydown", e => e.key === "Escape" && abrirMenu(false));

// Animação ao rolar
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const obs = new IntersectionObserver(itens => itens.forEach(i => {
    if (i.isIntersecting) { i.target.classList.add("show"); obs.unobserve(i.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

document.querySelector("#ano").textContent = new Date().getFullYear();
