/* ==========================================================================
   THAYNNA LIMA | LASH DESIGN — Comportamentos do site
   Conteúdo (preços, fotos, depoimentos) fica em js/dados.js
   ========================================================================== */
(function () {
  "use strict";

  const S = window.SITE;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const FOTOS = "fotos/web/";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const preco = (v) => v.toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const icon = (id, cls = "i") => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

  /* ---------- Animações de entrada ---------- */
  let revealObs = null;
  if ("IntersectionObserver" in window && !reduceMotion) {
    revealObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); revealObs.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
  }
  function observeReveal(els) {
    els.forEach((el) => {
      if (!revealObs) { el.classList.add("is-visible"); return; }
      el.classList.add("reveal");
      revealObs.observe(el);
    });
  }

  /* ---------- WhatsApp ---------- */
  function wa(msg) {
    return `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}`;
  }
  const msgServico = (s) => `Olá, Thaynna! Vim pelo site e gostaria de agendar: ${s.nome} (R$ ${preco(s.preco)}). Quais horários estão disponíveis?`;
  const msgCurso = (c) => `Olá, Thaynna! Tenho interesse no ${c.nome} (${c.duracao}). Pode me passar mais informações?`;

  /* ---------- Serviços ---------- */
  const catalog = $("#service-catalog");
  const tabsWrap = $("#service-tabs");
  const nomeCategoria = Object.fromEntries(S.categorias.map((c) => [c.id, c.nome]));

  function cardServico(s) {
    const temFoto = Boolean(s.foto);
    const media = temFoto
      ? `<div class="svc-media"><img src="${FOTOS + esc(s.foto)}" alt="Resultado real de ${esc(s.nome)} realizado por Thaynna Lima" width="420" height="530" loading="lazy" decoding="async"><span class="svc-tag">${esc(nomeCategoria[s.categoria] || "")}</span></div>`
      : "";
    const kicker = temFoto ? "" : `<p class="svc-kicker">${esc(nomeCategoria[s.categoria] || "")}</p>`;
    return `<article class="svc-card${temFoto ? "" : " is-text"}">
      ${media}
      <div class="svc-body">
        ${kicker}
        <h4>${esc(s.nome)}</h4>
        <p>${esc(s.descricao)}</p>
        <div class="svc-foot">
          <span class="svc-price"><small>R$</small>${preco(s.preco)}</span>
          <a class="svc-book" href="${wa(msgServico(s))}" target="_blank" rel="noopener" aria-label="Agendar ${esc(s.nome)} pelo WhatsApp">Agendar ${icon("i-arrow")}</a>
        </div>
      </div>
    </article>`;
  }

  function renderServicos(filtro = "todos") {
    const cats = S.categorias.filter((c) => filtro === "todos" || c.id === filtro);
    catalog.innerHTML = cats.map((c) => {
      const itens = S.servicos.filter((s) => s.categoria === c.id);
      if (!itens.length) return "";
      return `<section class="cat-block" aria-labelledby="cat-${c.id}">
        <div class="cat-head"><h3 id="cat-${c.id}">${esc(c.nome)}</h3><span>${itens.length} ${itens.length === 1 ? "opção" : "opções"}</span></div>
        <div class="card-grid">${itens.map(cardServico).join("")}</div>
      </section>`;
    }).join("");
    observeReveal($$(".cat-block", catalog));
  }

  /* Uma categoria por vez: a página fica curta e o preço continua a um toque */
  if (catalog && tabsWrap) {
    const ativas = S.categorias.filter((c) => S.servicos.some((s) => s.categoria === c.id));
    tabsWrap.insertAdjacentHTML("beforeend", ativas
      .map((c, i) => `<button class="tab" type="button" data-filter="${c.id}" aria-pressed="${i === 0}">${esc(c.nome.replace("Extensão de cílios", "Cílios"))}</button>`).join(""));
    tabsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      $$(".tab", tabsWrap).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      renderServicos(btn.dataset.filter);
    });
    if (ativas.length) renderServicos(ativas[0].id);
  }

  /* ---------- Portfólio + lightbox ---------- */
  const gallery = $("#gallery");
  const lb = $("#lightbox");
  let visiveis = [];
  let atual = 0;

  if (gallery) {
    gallery.innerHTML = S.galeria.map((g, i) => `<button class="g-item" type="button" data-i="${i}" data-cat="${esc(g.categoria)}" aria-label="Ampliar foto: ${esc(g.legenda)}">
        <img src="${FOTOS + esc(g.foto)}" alt="${esc(g.legenda)} — trabalho de Thaynna Lima" loading="lazy" decoding="async">
        <span class="g-label"><span>${esc(g.legenda)}</span>${icon("i-zoom")}</span>
      </button>`).join("");

    const atualizaVisiveis = () => { visiveis = $$(".g-item", gallery).filter((b) => !b.hidden).map((b) => Number(b.dataset.i)); };
    atualizaVisiveis();

    $("#gallery-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest(".tab");
      if (!btn) return;
      $$("#gallery-tabs .tab").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      $$(".g-item", gallery).forEach((it) => { it.hidden = btn.dataset.filter !== "todos" && it.dataset.cat !== btn.dataset.filter; });
      atualizaVisiveis();
    });

    gallery.addEventListener("click", (e) => {
      const it = e.target.closest(".g-item");
      if (!it) return;
      mostrar(visiveis.indexOf(Number(it.dataset.i)));
      lb.showModal();
      document.body.classList.add("menu-open");
    });
  }

  function mostrar(pos) {
    atual = (pos + visiveis.length) % visiveis.length;
    const g = S.galeria[visiveis[atual]];
    const img = $("img", lb);
    img.src = FOTOS + (g.grande || g.foto);
    img.alt = `${g.legenda} — trabalho de Thaynna Lima`;
    $(".lb-caption", lb).textContent = g.legenda;
    $(".lb-count", lb).textContent = `${atual + 1} / ${visiveis.length}`;
  }

  if (lb) {
    $(".lb-close", lb).addEventListener("click", () => lb.close());
    $(".lb-prev", lb).addEventListener("click", () => mostrar(atual - 1));
    $(".lb-next", lb).addEventListener("click", () => mostrar(atual + 1));
    lb.addEventListener("close", () => document.body.classList.remove("menu-open"));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") mostrar(atual + 1);
      if (e.key === "ArrowLeft") mostrar(atual - 1);
    });
    /* gesto de deslizar no celular */
    let x0 = null;
    const fig = $(".lb-figure", lb);
    fig.addEventListener("pointerdown", (e) => { x0 = e.clientX; });
    fig.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 45) mostrar(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Cursos ---------- */
  const courseGrid = $("#course-grid");
  if (courseGrid) {
    courseGrid.innerHTML = S.cursos.map((c) => `<article class="course-card reveal">
        <div class="course-top"><span class="course-num" aria-hidden="true">${esc(c.numero)}</span><span class="course-type">${esc(c.tipo)}</span></div>
        <h3>${esc(c.nome)}</h3>
        <p class="course-duration">${icon("i-clock")} Duração: ${esc(c.duracao)}</p>
        <p>${esc(c.descricao)}</p>
        <a class="btn btn-light" href="${wa(msgCurso(c))}" target="_blank" rel="noopener" aria-label="Tenho interesse no ${esc(c.nome)}, falar pelo WhatsApp">${icon("i-whatsapp")} Tenho interesse</a>
      </article>`).join("");
  }

  /* ---------- Pedido de agendamento (monta a mensagem do WhatsApp) ---------- */
  const bookingForm = $("#booking-form");
  if (bookingForm) {
    const selServico = $("#booking-servico", bookingForm);
    S.categorias.forEach((c) => {
      const itens = S.servicos.filter((s) => s.categoria === c.id);
      if (!itens.length) return;
      const grupo = document.createElement("optgroup");
      grupo.label = c.nome;
      itens.forEach((s) => {
        const op = document.createElement("option");
        op.value = `${s.nome} (R$ ${preco(s.preco)})`;
        op.textContent = `${s.nome} — R$ ${preco(s.preco)}`;
        grupo.appendChild(op);
      });
      selServico.appendChild(grupo);
    });
    if (S.cursos.length) {
      const grupo = document.createElement("optgroup");
      grupo.label = "Cursos VIP";
      S.cursos.forEach((c) => {
        const op = document.createElement("option");
        op.value = c.nome;
        op.textContent = c.nome;
        grupo.appendChild(op);
      });
      selServico.appendChild(grupo);
    }
    const ajuda = document.createElement("option");
    ajuda.value = "ajuda para escolher a técnica ideal para mim";
    ajuda.textContent = "Não sei — quero ajuda para escolher";
    selServico.appendChild(ajuda);
    bookingForm.hidden = false;
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nome = $("#booking-nome", bookingForm).value.trim();
      const periodo = $("#booking-periodo", bookingForm).value;
      let msg = nome
        ? `Olá, Thaynna! Sou ${nome}, vim pelo site e gostaria de agendar: ${selServico.value}.`
        : `Olá, Thaynna! Vim pelo site e gostaria de agendar: ${selServico.value}.`;
      if (periodo) msg += ` Tenho preferência pelo período da ${periodo}.`;
      msg += " Quais horários estão disponíveis?";
      window.open(wa(msg), "_blank", "noopener");
    });
  }

  /* ---------- Links de WhatsApp com mensagem pronta (data-wa-msg) ---------- */
  $$("[data-wa-msg]").forEach((a) => { a.href = wa(a.dataset.waMsg); });

  /* ---------- Dúvidas frequentes ---------- */
  const faqList = $("#faq-list");
  const duvidas = (S.duvidas || []).filter((d) => d && d.pergunta && d.resposta);
  if (faqList && duvidas.length) {
    faqList.innerHTML = duvidas.map((d) => `<details class="faq-item">
        <summary><span>${esc(d.pergunta)}</span>${icon("i-plus", "faq-icon")}</summary>
        <p>${esc(d.resposta)}</p>
      </details>`).join("");
    observeReveal([faqList]);
  } else if (faqList) {
    $("#duvidas").hidden = true;
  }

  /* ---------- Depoimentos: a seção só aparece quando houver depoimentos reais ---------- */
  const tWrap = $("#testimonials");
  const depoimentos = (S.depoimentos || []).filter((d) => d && d.texto);
  if (tWrap && depoimentos.length) {
    tWrap.innerHTML = `<div class="t-grid">${depoimentos.map((d) => `<figure class="t-card reveal"><blockquote>${esc(d.texto)}</blockquote><figcaption><strong>${esc(d.nome || "Cliente")}</strong>${d.servico ? " · " + esc(d.servico) : ""}</figcaption></figure>`).join("")}</div>`;
    $("#depoimentos").hidden = false;
    $$("[data-depo-link]").forEach((el) => { el.hidden = false; });
  }

  /* ---------- Tema claro / escuro ---------- */
  const root = document.documentElement;
  const themeBtn = $(".theme-toggle");
  const metaTheme = $('meta[name="theme-color"]');
  function aplicaTema(tema, salvar) {
    root.dataset.theme = tema;
    const escuro = tema === "escuro";
    themeBtn.setAttribute("aria-pressed", String(escuro));
    themeBtn.setAttribute("aria-label", escuro ? "Ativar tema claro" : "Ativar tema escuro");
    metaTheme.setAttribute("content", escuro ? "#17120F" : "#FBF8F4");
    if (salvar) { try { localStorage.setItem("tema", tema); } catch (e) { /* modo privado */ } }
  }
  if (themeBtn) {
    aplicaTema(root.dataset.theme === "escuro" ? "escuro" : "claro", false);
    themeBtn.addEventListener("click", () => aplicaTema(root.dataset.theme === "escuro" ? "claro" : "escuro", true));
    /* acompanha o sistema enquanto a pessoa não escolher manualmente */
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      let salvo = null;
      try { salvo = localStorage.getItem("tema"); } catch (err) { /* ignore */ }
      if (!salvo) aplicaTema(e.matches ? "escuro" : "claro", false);
    });
  }

  /* ---------- Cabeçalho + menu ---------- */
  const header = $(".site-header");
  const toggle = $(".menu-toggle");
  const menu = $("#menu");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    $(".sr-only", toggle).textContent = open ? "Fechar menu" : "Abrir menu";
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* Destaque do item de menu da seção visível */
  const links = $$('.main-nav ul a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + en.target.id)));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });
    const hero = $("#inicio"); if (hero) spy.observe(hero);
  }

  observeReveal($$(".reveal"));

  /* ---------- Ano no rodapé ---------- */
  $("#ano").textContent = new Date().getFullYear();

  /* ---------- Dados estruturados (gerados a partir de dados.js) ---------- */
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OfferCatalog",
        "@id": S.url + "#servicos",
        "name": "Procedimentos Thaynna Lima Lash Design",
        "itemListElement": S.categorias.map((c) => ({
          "@type": "OfferCatalog",
          "name": c.nome,
          "itemListElement": S.servicos.filter((s) => s.categoria === c.id).map((s) => ({
            "@type": "Offer",
            "price": s.preco,
            "priceCurrency": "BRL",
            "itemOffered": { "@type": "Service", "name": s.nome, "description": s.descricao, "provider": { "@id": S.url + "#negocio" } }
          }))
        }))
      },
      ...S.cursos.map((c) => ({
        "@type": "Course",
        "name": c.nome,
        "description": `${c.descricao} Duração: ${c.duracao}.`,
        "provider": { "@type": "Organization", "name": "Thaynna Lima Lash Design", "sameAs": S.url }
      })),
      ...(duvidas.length ? [{
        "@type": "FAQPage",
        "mainEntity": duvidas.map((d) => ({
          "@type": "Question",
          "name": d.pergunta,
          "acceptedAnswer": { "@type": "Answer", "text": d.resposta }
        }))
      }] : [])
    ]
  };
  const tag = document.createElement("script");
  tag.type = "application/ld+json";
  tag.textContent = JSON.stringify(ld);
  document.head.appendChild(tag);
})();
