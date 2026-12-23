// Portfólio AdrianGPB — menu mobile, efeito de digitação, animações e navegação

const menuBotao = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

if (menuBotao && menu) {
  menuBotao.addEventListener("click", () => {
    const aberto = menu.classList.toggle("aberto");
    menuBotao.setAttribute("aria-expanded", String(aberto));
    menuBotao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    menuBotao.innerHTML = aberto
      ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
      : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("aberto");
      menuBotao.setAttribute("aria-expanded", "false");
      menuBotao.setAttribute("aria-label", "Abrir menu");
      menuBotao.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
    });
  });
}

// Efeito de digitação no cargo
const digitando = document.getElementById("digitando");
const frases = [
  "Estudante de Programação",
  "HTML · CSS · JavaScript",
  "Construindo projetos reais",
];

if (digitando && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frase = 0;
  let letra = frases[0].length;
  let apagando = true;

  const passo = () => {
    const texto = frases[frase];
    digitando.textContent = texto.slice(0, letra);

    if (apagando) {
      letra -= 1;
      if (letra === 0) {
        apagando = false;
        frase = (frase + 1) % frases.length;
        setTimeout(passo, 350);
        return;
      }
      setTimeout(passo, 38);
    } else {
      letra += 1;
      if (letra === frases[frase].length) {
        apagando = true;
        setTimeout(passo, 2200);
        return;
      }
      setTimeout(passo, 72);
    }
  };

  setTimeout(passo, 2200);
}

// Animação de entrada das seções
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("apareceu");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// Destacar a seção atual no menu
const linksMenu = document.querySelectorAll(".menu a[href^='#']");
const secoes = [...linksMenu]
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observadorSecoes = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        linksMenu.forEach((link) =>
          link.classList.toggle("ativo", link.getAttribute("href") === `#${entrada.target.id}`)
        );
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
secoes.forEach((secao) => observadorSecoes.observe(secao));

// Botão voltar ao topo
const voltarTopo = document.querySelector(".voltar-topo");
if (voltarTopo) {
  window.addEventListener(
    "scroll",
    () => voltarTopo.classList.toggle("visivel", window.scrollY > 500),
    { passive: true }
  );
}

// Ano atual no rodapé
const ano = document.getElementById("ano");
if (ano) ano.textContent = new Date().getFullYear();
