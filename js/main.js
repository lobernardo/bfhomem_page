(() => {
  const botao = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu");
  const abrir = (sim) => botao.setAttribute("aria-expanded", String(sim));
  const aberto = () => botao.getAttribute("aria-expanded") === "true";

  const estreita = matchMedia("(max-width: 1079px)");
  const ajustar = () => { botao.hidden = !estreita.matches; abrir(false); };
  ajustar();
  estreita.addEventListener("change", ajustar);

  botao.addEventListener("click", () => abrir(!aberto()));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) abrir(false); });
  document.addEventListener("click", (e) => { if (aberto() && !e.target.closest(".topo")) abrir(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aberto()) { abrir(false); botao.focus(); }
  });

  // Cabeçalho transparente sobre o hero, com fundo ao rolar.
  const topo = document.querySelector(".topo");
  const rolar = () => topo.classList.toggle("rolou", scrollY > 12);
  rolar();
  addEventListener("scroll", rolar, { passive: true });

  // Marca no menu a seção em leitura.
  const links = [...menu.querySelectorAll("a")];
  const leitura = new IntersectionObserver((itens) => {
    for (const { target, isIntersecting } of itens) {
      const link = links.find((a) => a.hash === `#${target.id}`);
      if (isIntersecting) link?.setAttribute("aria-current", "true");
      else link?.removeAttribute("aria-current");
    }
  }, { rootMargin: "-45% 0px -54% 0px" });
  document.querySelectorAll("main section[id]").forEach((s) => leitura.observe(s));

  document.getElementById("ano").textContent = new Date().getFullYear();
})();
