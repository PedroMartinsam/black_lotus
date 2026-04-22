/* ============================================================
   BLACK LOTUS WEB – script.js
   Funcionalidades: header scroll, menu mobile, scroll reveal,
   filtros de produtos, FAQ accordion, modal, formulário, toast
   ============================================================ */

'use strict';

/* ── UTILS ────────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ── HEADER: fixo com mudança de estilo ao scroll ─────────── */
(function initHeader() {
  const header = $('#header');
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── MENU MOBILE ──────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = $('#hamburger');
  const nav       = $('#nav');

  // Overlay de fundo para fechar ao clicar fora
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:98;background:rgba(0,0,0,.5);
    backdrop-filter:blur(4px);opacity:0;pointer-events:none;
    transition:opacity .35s;
  `;
  document.body.appendChild(overlay);

  const open  = () => {
    nav.classList.add('open');
    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    overlay.style.opacity = '1';
    overlay.style.pointerEvents = 'all';
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    nav.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    overlay.style.opacity = '0';
    overlay.style.pointerEvents = 'none';
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () =>
    nav.classList.contains('open') ? close() : open()
  );
  overlay.addEventListener('click', close);

  // Fecha ao clicar em link
  $$('.nav__link, .header__cta').forEach(link =>
    link.addEventListener('click', close)
  );

  // ESC fecha
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') close();
  });
})();

/* ── SCROLL REVEAL ────────────────────────────────────────── */
(function initScrollReveal() {
  const revealEls = $$('.reveal');
  if (!revealEls.length) return;

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, idx) => {
        if (entry.isIntersecting) {
          // Delay escalonado para grupos
          const delay = (idx % 4) * 80;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -60px 0px', threshold: 0.1 }
  );

  revealEls.forEach(el => io.observe(el));
})();

/* ── FILTROS DE PRODUTOS ──────────────────────────────────── */
(function initFilters() {
  const filterBtns  = $$('.filter-btn');
  const productCards = $$('.product-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Atualiza botão ativo
      filterBtns.forEach(b => b.classList.remove('filter-btn--active'));
      btn.classList.add('filter-btn--active');

      // Filtra cards com animação
      productCards.forEach((card, i) => {
        const match = filter === 'all' || card.dataset.category === filter;

        if (match) {
          card.classList.remove('hidden');
          card.style.animationDelay = `${i * 60}ms`;
          // Re-trigger reveal
          card.classList.remove('visible');
          requestAnimationFrame(() => {
            setTimeout(() => card.classList.add('visible'), i * 60);
          });
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
})();

/* ── FAQ ACCORDION ────────────────────────────────────────── */
(function initFAQ() {
  const faqItems = $$('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-item__question');

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Fecha todos
      faqItems.forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-item__question').setAttribute('aria-expanded', 'false');
      });

      // Abre o clicado (toggle)
      if (!isOpen) {
        item.classList.add('open');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
})();

/* ── MODAL DE PRODUTO ─────────────────────────────────────── */

const productData = {
  barbearia: {
    title: 'Site para Barbearia',
    gradient: 'linear-gradient(135deg, #1a0533, #2d0a47)',
    price: 'R$ 297',
    description: 'Modelo premium desenvolvido especialmente para barbearias modernas. Com agendamento online integrado ao WhatsApp, galeria de cortes, apresentação dos profissionais e seção de depoimentos.',
    benefits: [
      '100% responsivo e otimizado para celular',
      'Agendamento via WhatsApp com 1 clique',
      'Galeria de cortes e serviços',
      'Entrega em até 24 horas',
      'Personalização de cores e textos incluída',
      'Otimização básica para Google (SEO)',
    ],
    wa: 'Quero+o+site+para+Barbearia+da+Black+Lotus+Web'
  },
  restaurante: {
    title: 'Site para Lanchonete',
    gradient: 'linear-gradient(135deg, #0d2b0d, #1a4d1a)',
    price: 'R$ 297',
    description: 'Site ideal para lanchonetes, hamburguerias e pequenos restaurantes. Cardápio digital elegante, botão de pedido via WhatsApp, horários de funcionamento e localização no mapa.',
    benefits: [
      'Cardápio digital com categorias',
      'Pedido direto pelo WhatsApp',
      'Integração com Google Maps',
      '100% responsivo — perfeito no celular',
      'Entrega em até 24 horas',
      'Fácil atualização de preços',
    ],
    wa: 'Quero+o+site+para+Lanchonete+da+Black+Lotus+Web'
  },
  loja: {
    title: 'Site para Loja',
    gradient: 'linear-gradient(135deg, #0d0d2e, #1a1a4d)',
    price: 'R$ 397',
    description: 'Vitrine digital completa para lojas físicas ou online. Exiba seus produtos com fotos e descrições, receba pedidos via WhatsApp e aceite Pix direto no site.',
    benefits: [
      'Vitrine com até 12 produtos',
      'Pedidos e pagamentos via Pix/WhatsApp',
      'Categorias de produtos',
      '100% responsivo',
      'Entrega em até 24 horas',
      'Preparado para expansão do catálogo',
    ],
    wa: 'Quero+o+site+para+Loja+da+Black+Lotus+Web'
  },
  Pizzaria: {
  title: 'Site para Pizzaria',
  gradient: 'linear-gradient(135deg, #2e0d0d, #4d1a1a)',
  price: 'R$ 297',
  description: 'Site completo para pizzarias com cardápio digital, destaque para sabores e combos e pedidos rápidos via WhatsApp. Ideal para aumentar vendas e agilizar o atendimento.',
  
  benefits: [
    'Cardápio digital com sabores e tamanhos',
    'Pedidos via WhatsApp com 1 clique',
    'Destaque para combos e promoções',
    'Integração com localização (Google Maps)',
    '100% responsivo para celular',
    'Entrega em até 24 horas',
  ],

  wa: 'Quero+o+site+para+Pizzaria+da+Black+Lotus+Web'
},
LavaJato: {
  title: 'Site para Lava Jato',
  gradient: 'linear-gradient(135deg, #0d1f2e, #1a3a4d)',
  price: 'R$ 297',
  description: 'Site completo para lava jatos com lista de serviços, destaque para pacotes e agendamento rápido via WhatsApp. Ideal para aumentar o fluxo de clientes e facilitar o atendimento.',
  
  benefits: [
    'Lista de serviços e pacotes (simples, completo, premium)',
    'Agendamento via WhatsApp com 1 clique',
    'Destaque para promoções e diferenciais',
    'Integração com localização (Google Maps)',
    '100% responsivo para celular',
    'Entrega em até 24 horas',
  ],

  wa: 'Quero+o+site+para+Lava+Jato+da+Black+Lotus+Web'
},
 Hamburgueria: {
  title: 'Site para Hamburgueria',
  gradient: 'linear-gradient(135deg, #2b0d0d, #4d1a1a)',
  price: 'R$ 297',
  description: 'Site completo para hamburguerias com cardápio digital, destaque para combos e pedidos rápidos via WhatsApp. Ideal para aumentar vendas e facilitar o atendimento.',
  
   benefits: [
    'Cardápio digital organizado',
    'Pedidos via WhatsApp com 1 clique',
    'Destaque para combos e promoções',
    'Integração com localização (Google Maps)',
    '100% responsivo para celular',
    'Entrega em até 24 horas',
  ],

  wa: 'Quero+o+site+para+Hamburgueria+da+Black+Lotus+Web'
},
  prestador: {
    title: 'Site para Prestador de Serviços',
    gradient: 'linear-gradient(135deg, #2b0d0d, #4d1a1a)',
    price: 'R$ 297',
    description: 'Apresente seus serviços de forma profissional. Portfólio de trabalhos, lista de serviços com preços, formulário de orçamento e depoimentos de clientes.',
    benefits: [
      'Portfólio de trabalhos realizado',
      'Formulário de solicitação de orçamento',
      'Seção de depoimentos',
      '100% responsivo',
      'Entrega em até 24 horas',
      'SEO básico para aparecer no Google',
    ],
    wa: 'Quero+o+site+para+Prestador+da+Black+Lotus+Web'
  },
  'barbearia-gold': {
    title: 'Barbearia Premium Gold',
    gradient: 'linear-gradient(135deg, #1a0d06, #3d2010)',
    price: 'R$ 497',
    description: 'A versão mais sofisticada para barbearias premium. Layout luxuoso com tons dourados, sistema de agendamento avançado, galeria de fotos profissional e integração completa com redes sociais.',
    benefits: [
      'Design luxuoso com identidade gold',
      'Agendamento automático via WhatsApp',
      'Galeria de fotos de alta resolução',
      'Integração com Instagram',
      'Entrega em até 48 horas',
      'Suporte por 30 dias incluído',
    ],
    wa: 'Quero+o+site+Barbearia+Premium+Gold+da+Black+Lotus+Web'
  },
  pizzaria: {
    title: 'Site para Pizzaria',
    gradient: 'linear-gradient(135deg, #1a0d1a, #3d1a3d)',
    price: 'R$ 297',
    description: 'Site especial para pizzarias e casas de massa. Cardápio interativo com sabores e preços, promoções em destaque, pedidos via WhatsApp e contador de entrega.',
    benefits: [
      'Cardápio interativo de pizzas e massas',
      'Seção de promoções e combos',
      'Pedidos via WhatsApp com lista de itens',
      'Área de taxa de entrega',
      'Entrega em até 24 horas',
      '100% responsivo',
    ],
    wa: 'Quero+o+site+para+Pizzaria+da+Black+Lotus+Web'
  }
};

(function initModal() {
  const overlay = $('#productModal');
  const content = $('#modalContent');
  const closeBtn = $('#modalClose');

  const openModal = (type) => {
    const data = productData[type];
    if (!data) return;

    content.innerHTML = `
      <div class="modal-preview" style="background: ${data.gradient};">
        <div style="text-align:center; padding: 1.5rem;">
          <div style="font-family:var(--font-display);font-size:1.25rem;font-weight:800;color:white;margin-bottom:.5rem;">${data.title}</div>
          <div style="font-size:.85rem;color:rgba(255,255,255,.6);">Preview do modelo</div>
        </div>
      </div>
      <h2>${data.title}</h2>
      <p>${data.description}</p>
      <ul class="modal__benefits">
        ${data.benefits.map(b => `<li>${b}</li>`).join('')}
      </ul>
      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:1.5rem;">
        <div>
          <div style="font-size:.75rem;color:rgba(255,255,255,.3);text-decoration:line-through;">De R$497</div>
          <div style="font-family:var(--font-display);font-size:2rem;font-weight:800;color:white;">${data.price}</div>
          <div style="font-size:.8rem;color:rgba(255,255,255,.5);">Pagamento único · Sem mensalidade</div>
        </div>
      </div>
      <div class="modal__actions">
        <a href="https://wa.me/5517991324217?text=${data.wa}" target="_blank" class="btn btn--neon btn--lg">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          Quero esse site
        </a>
        <button class="btn btn--ghost" onclick="closeProductModal()">Fechar</button>
      </div>
    `;

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Expõe globalmente
  window.openProductModal = openModal;
  window.closeProductModal = closeModal;

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
})();

/* ── TOAST ────────────────────────────────────────────────── */
function showToast(msg, duration = 3000) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}
window.showToast = showToast;

/* ── FORMULÁRIO DE CAPTURA ────────────────────────────────── */
(function initForm() {
  const form    = $('#contactForm');
  const btnText = $('#formBtnText');
  if (!form) return;

  // Máscara simples de WhatsApp
  const wpInput = $('#whatsapp');
  wpInput?.addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').slice(0,11);
    if (v.length > 6) {
      v = `(${v.slice(0,2)}) ${v.slice(2,7)}-${v.slice(7)}`;
    } else if (v.length > 2) {
      v = `(${v.slice(0,2)}) ${v.slice(2)}`;
    } else if (v.length > 0) {
      v = `(${v}`;
    }
    this.value = v;
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome      = $('#nome').value.trim();
    const whatsapp  = $('#whatsapp').value.trim();
    const negocio   = $('#negocio').value;

    // Validação básica
    if (!nome) {
      showToast('⚠️ Por favor, informe seu nome.');
      $('#nome').focus();
      return;
    }
    if (whatsapp.replace(/\D/g, '').length < 10) {
      showToast('⚠️ Informe um WhatsApp válido.');
      $('#whatsapp').focus();
      return;
    }

    // Simula envio e redireciona para WhatsApp
    btnText.textContent = 'Enviando...';
    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;

    setTimeout(() => {
      btnText.textContent = '✓ Proposta enviada!';
      showToast(`✅ Ótimo, ${nome}! Entraremos em contato em breve.`);

      // Monta mensagem para WhatsApp
      const negocioLabel = negocio
        ? ` Tipo de negócio: ${negocio}.`
        : '';
      const msg = encodeURIComponent(
        `Olá! Sou ${nome}, vim pelo site da Black Lotus Web e gostaria de receber uma proposta.${negocioLabel}`
      );
      setTimeout(() => {
        window.open(`https://wa.me/5517991324217?text=${msg}`, '_blank');
        form.reset();
        btnText.textContent = 'Receber proposta';
        btn.disabled = false;
      }, 1200);
    }, 1500);
  });
})();

/* ── SMOOTH SCROLL para âncoras ───────────────────────────── */
(function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80; // altura do header
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

/* ── ACTIVE NAV LINK ao scroll ────────────────────────────── */
(function initActiveNav() {
  const sections = $$('section[id]');
  const navLinks = $$('.nav__link');

  const onScroll = () => {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.toggle('nav__link--active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ── EFEITO DE PARTÍCULAS no hero (canvas opcional) ──────── */
(function initHeroParticles() {
  // Verifica se já existe canvas para não duplicar
  const hero = $('.hero');
  if (!hero) return;

  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;opacity:.35';
  hero.querySelector('.hero__bg')?.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let W, H, particles = [], raf;

  const resize = () => {
    W = canvas.width  = hero.offsetWidth;
    H = canvas.height = hero.offsetHeight;
  };

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.r  = Math.random() * 1.5 + .3;
      this.vx = (Math.random() - .5) * .3;
      this.vy = (Math.random() - .5) * .3;
      this.a  = Math.random() * .6 + .1;
      this.color = Math.random() > .5 ? '0,212,255' : '124,58,237';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.a})`;
      ctx.fill();
    }
  }

  const init = () => {
    resize();
    particles = Array.from({ length: 80 }, () => new Particle());
  };

  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    raf = requestAnimationFrame(loop);
  };

  window.addEventListener('resize', resize, { passive: true });
  init();
  loop();
})();

/* ── COUNTER ANIMATION (estatísticas hero) ────────────────── */
(function initCounters() {
  const counters = $$('.stat__number');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const text = el.textContent.trim();
      const num  = parseFloat(text);
      const suffix = text.replace(/[\d.]/g, '');
      if (isNaN(num)) return;

      const duration = 1500;
      const start    = performance.now();
      const from     = 0;

      const update = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const current = from + (num - from) * ease;
        el.textContent = (Number.isInteger(num) ? Math.round(current) : current.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      };
      requestAnimationFrame(update);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => io.observe(c));
})();

/* ── CURSOR GLOW sutil (desktop) ──────────────────────────── */
(function initCursorGlow() {
  if (window.matchMedia('(hover: none)').matches) return;

  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;width:300px;height:300px;border-radius:50%;
    background:radial-gradient(circle,rgba(0,212,255,.04),transparent 60%);
    pointer-events:none;z-index:1;transform:translate(-50%,-50%);
    transition:left .12s,top .12s;will-change:transform;
  `;
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.left = mouseX + 'px';
    glow.style.top  = mouseY + window.scrollY + 'px';
  });
})();

/* ── LOG DE INICIALIZAÇÃO ─────────────────────────────────── */
console.log('%c✦ Black Lotus Web', 'color:#00d4ff;font-size:1.3rem;font-weight:bold;');
console.log('%cSite carregado com sucesso.', 'color:#7c3aed;');
