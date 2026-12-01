/* ==========================================================================
   CALENI — LÓGICA INTERACTIVA, DIAGNÓSTICO 1–5, CARRITO Y CUPONES
   ========================================================================== */

// Número de WhatsApp de atención (cámbialo por el número real en formato internacional)
const WHATSAPP_NUMBER = "51912138703";

// Catálogo unificado y ordenado por jerarquía: Kits principales primero, luego Cintillos y Complementos
const PRODUCTS = [
  {
    id: "kit-anticaida",
    category: "kits",
    featuredClass: "featured-kit",
    ribbon: "KIT PRINCIPAL • AHORRA S/ 23",
    image: "assets/kit.jpeg",
    tagClass: "tag-kit",
    tagText: "Kit Completo • Fortalecimiento",
    name: "Kit Caleni Diagnóstico & Anticaída",
    description: "Sistema completo liderado por nuestros cintillos detectores de daño (1–5), con peine micro-dosificador y sérum concentrado.",
    includes: [
      "★ 10 Cintillos detectores de daño (producto principal)",
      "✓ 1 Peine micro-dosificador ergonómico",
      "✓ 1 Sérum Fortalecedor 30 ml (1–2 veces/sem.)"
    ],
    oldPrice: 112.00,
    price: 89.00
  },
  {
    id: "kit-anticaspa",
    category: "kits",
    featuredClass: "featured-kit",
    ribbon: "KIT PRINCIPAL • AHORRA S/ 23",
    image: "assets/kit.jpeg",
    tagClass: "tag-kit",
    tagText: "Kit Completo • Purificante",
    name: "Kit Caleni Diagnóstico & Anticaspa",
    description: "Mide el nivel de daño de tu fibra con los cintillos Caleni y equilibra tu raíz con el peine dosificador y sérum purificante.",
    includes: [
      "★ 10 Cintillos detectores de daño (producto principal)",
      "✓ 1 Peine micro-dosificador ergonómico",
      "✓ 1 Sérum Purificante 30 ml (1–2 veces/sem.)"
    ],
    oldPrice: 112.00,
    price: 89.00
  },
  {
    id: "cintillos-pack",
    category: "cintillos",
    featuredClass: "featured-cintillo",
    ribbon: "PRODUCTO PRINCIPAL • UNIDAD",
    image: "assets/cintillo.jpeg",
    tagClass: "tag-cintillo",
    tagText: "Diagnóstico Capilar • 20 Tiras",
    name: "Pack 20 Cintillos Detectores de Daño",
    description: "Nuestra innovación central en formato de reposición: identifica en 5 segundos el nivel de daño (1 al 5) cada 15 días.",
    includes: [
      "★ 20 cintillos reactivos individuales",
      "✓ Escala colorimétrica (1: Sano → 5: Severo)",
      "✓ Registro de fecha y zona evaluada"
    ],
    price: 28.00
  },
  {
    id: "peine-dosificador",
    category: "complementos",
    featuredClass: "",
    ribbon: "COMPLEMENTO • UNIDAD",
    image: "assets/peine.jpeg",
    tagClass: "tag-general",
    tagText: "Accesorio Dosificador",
    name: "Peine Micro-Dosificador Caleni",
    description: "Complemento reutilizable con depósito integrado para distribuir el sérum directo a la raíz sin desperdicio.",
    includes: [
      "✓ Cuerpo transparente ergonómico",
      "✓ Cabezal dosificador de flujo controlado",
      "✓ Fácil lavado tras cada uso semanal"
    ],
    price: 35.00
  },
  {
    id: "serum-anticaida",
    category: "complementos",
    featuredClass: "",
    ribbon: "COMPLEMENTO • 30 ML",
    image: "assets/purificante antigrasa.jpeg",
    tagClass: "tag-caida",
    tagText: "Sérum Repuesto • Anticaída",
    name: "Sérum Elixir Fortalecedor (30 ml)",
    description: "Repuesto botánico concentrado para recargar tu peine Caleni. Rinde hasta 3 meses aplicándolo 1–2 veces por semana.",
    includes: [
      "✓ Gotero de precisión (30 ml)",
      "✓ Uso semanal: máx. 1 a 2 veces/semana",
      "✓ Libre de parabenos y siliconas"
    ],
    price: 49.00
  },
  {
    id: "serum-anticaspa",
    category: "complementos",
    featuredClass: "",
    ribbon: "COMPLEMENTO • 30 ML",
    image: "assets/purificante antigrasa.jpeg",
    tagClass: "tag-caspa",
    tagText: "Sérum Repuesto • Anticaspa",
    name: "Sérum Elixir Purificante Anticaspa (30 ml)",
    description: "Repuesto botánico purificante para recargar tu peine Caleni. Controla descamación y grasa sin resecar las puntas.",
    includes: [
      "✓ Gotero de precisión (30 ml)",
      "✓ Uso semanal: máx. 1 a 2 veces/semana",
      "✓ Sensación fresca en la raíz"
    ],
    price: 49.00
  }
];

// Escala 1 a 5 del cintillo detector (del tono más claro al más oscuro)
const DIAGNOSTIC_LEVELS = {
  1: {
    badge: "Nivel 1 • Tono Claro (Sano)",
    title: "Fibra Capilar Saludable",
    desc: "Tu cintillo muestra la tonalidad más clara de la escala: la cutícula del cabello se mantiene íntegra y sin desgaste detectable.",
    rec: "Aplica el sérum con el peine micro-dosificador 1 vez por semana como mantenimiento preventivo. No requiere uso diario."
  },
  2: {
    badge: "Nivel 2 • Tono Arena (Daño Leve)",
    title: "Desgaste Superficial Inicial",
    desc: "Se aprecia una ligera variación de tono en el cintillo, señal temprana de resequedad o estrés mecánico en la hebra.",
    rec: "Usa el peine dosificador con tu sérum Caleni 1 a 2 veces por semana y repite la prueba con cintillo en 15 días."
  },
  3: {
    badge: "Nivel 3 • Tono Ocre (Daño Moderado)",
    title: "Debilitamiento Estructural Moderado",
    desc: "El cintillo confirma daño activo en la fibra capilar. Es el momento oportuno para intervenir antes de que el quiebre avance.",
    rec: "Aplica el sérum con el peine micro-dosificador 2 veces por semana (máximo) y mide tu avance cada 15 días."
  },
  4: {
    badge: "Nivel 4 • Tono Marrón (Daño Alto)",
    title: "Fibra Capilar Sensibilizada",
    desc: "La tonalidad oscura indica pérdida importante de integridad en la hebra. Requiere nutrición focalizada directamente en la raíz.",
    rec: "Protocolo constante de 2 aplicaciones semanales (máximo) con Kit Caleni durante 4 semanas + control quincenal."
  },
  5: {
    badge: "Nivel 5 • Tono Oscuro Profundo (Daño Severo)",
    title: "Alerta Máxima de Daño Capilar",
    desc: "Tonalidad más oscura de la leyenda Caleni: indica daño severo acumulado. Evita planchas, decoloraciones y calor excesivo.",
    rec: "Sigue el protocolo de 2 aplicaciones semanales con tu Kit Caleni y escríbenos por WhatsApp para asesoría gratuita."
  }
};

// Cupones válidos
const COUPONS = {
  "CALENI15": { type: "percent", value: 15, minSubtotal: 0, label: "15% de descuento" },
  "RAIZ20": { type: "fixed", value: 20, minSubtotal: 85, label: "S/ 20.00 de descuento en Kits" }
};

let cart = [];
let activeCoupon = null;

// Inicializar aplicación
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  renderProducts("all");
  setupFilters();
  setupDiagnostic();
  setupCart();
  setupForms();
  setupMobileMenu();
  setupNavbarScroll();
  startMotivationalTicker();
});

function setupNavbarScroll() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });
}

function startMotivationalTicker() {
  const quotes = [
    "✨ Ciencia a la medida de tu raíz. Tu cabello tiene necesidad, Caleni tiene soluciones • Código: CALENI15",
    "🌿 Cintillos detectores de daño en 5 segundos (escala 1–5) • Envíos a todo el Perú",
    "♡ Tratamiento inteligente: aplica tu sérum con el peine 1–2 veces por semana • Cupón RAIZ20 en Kits"
  ];
  let idx = 0;
  const tickerEl = document.getElementById("motivational-ticker");
  setInterval(() => {
    idx = (idx + 1) % quotes.length;
    tickerEl.textContent = quotes[idx];
  }, 5500);
}

// Renderizar catálogo unificado
function renderProducts(filter) {
  const grid = document.getElementById("products-grid");
  const filtered = filter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(prod => `
    <article class="product-card ${prod.featuredClass}">
      <div class="prod-img-wrap">
        <img src="${prod.image}" alt="${prod.name}" loading="lazy" />
        ${prod.ribbon ? `<span class="prod-ribbon">${prod.ribbon}</span>` : ""}
      </div>
      <div class="prod-body">
        <div>
          <span class="prod-tag ${prod.tagClass}">${prod.tagText}</span>
          <h3>${prod.name}</h3>
          <p>${prod.description}</p>
          <ul class="prod-includes">
            ${prod.includes.map(item => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="prod-footer">
          <div class="price-block">
            ${prod.oldPrice ? `<span class="old-price">Antes S/ ${prod.oldPrice.toFixed(2)}</span>` : ""}
            <span class="prod-price">S/ ${prod.price.toFixed(2)}</span>
          </div>
          <button class="btn btn-primary btn-sm" onclick="addToCart('${prod.id}')">
            Agregar
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

function setupFilters() {
  const btns = document.querySelectorAll(".filter-btn");
  btns.forEach(btn => {
    btn.addEventListener("click", () => {
      btns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.filter);
    });
  });
}

// Simulador de Cintillos Detectores (1–5)
function setupDiagnostic() {
  const stripBtns = document.querySelectorAll(".strip-btn");
  stripBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      stripBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const data = DIAGNOSTIC_LEVELS[btn.dataset.level];
      document.getElementById("res-badge").textContent = data.badge;
      document.getElementById("res-title").textContent = data.title;
      document.getElementById("res-desc").textContent = data.desc;
      document.getElementById("res-rec").textContent = data.rec;
    });
  });
}

// Carrito de Compras
function setupCart() {
  const drawer = document.getElementById("cart-drawer");
  const overlay = document.getElementById("cart-overlay");

  const openCart = () => {
    drawer.classList.add("open");
    overlay.classList.add("open");
  };
  const closeCart = () => {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
  };

  document.getElementById("open-cart-btn").addEventListener("click", openCart);
  document.getElementById("close-cart-btn").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);

  document.getElementById("apply-coupon-btn").addEventListener("click", () => {
    const code = document.getElementById("coupon-input").value.trim().toUpperCase();
    const feedback = document.getElementById("coupon-feedback");
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (COUPONS[code]) {
      const coupon = COUPONS[code];
      if (subtotal < coupon.minSubtotal) {
        activeCoupon = null;
        feedback.style.color = "#C62828";
        feedback.textContent = `El cupón ${code} aplica en compras desde S/ ${coupon.minSubtotal.toFixed(2)}.`;
        updateCartUI();
        return;
      }
      activeCoupon = { code, ...coupon };
      feedback.style.color = "#2E7D32";
      feedback.textContent = `✓ Cupón ${code} aplicado (${activeCoupon.label})`;
      updateCartUI();
    } else {
      activeCoupon = null;
      feedback.style.color = "#C62828";
      feedback.textContent = "Código no válido. Usa CALENI15 o RAIZ20.";
      updateCartUI();
    }
  });

  document.getElementById("checkout-whatsapp-btn").addEventListener("click", () => {
    if (cart.length === 0) {
      alert("Tu carrito está vacío. Agrega un Kit Caleni o cintillos detectores primero.");
      return;
    }

    let message = "Hola *Caleni* 🌿, quisiera realizar el siguiente pedido:\n\n";
    cart.forEach(item => {
      message += `• ${item.qty}x ${item.name} — S/ ${(item.price * item.qty).toFixed(2)}\n`;
    });

    const totals = calculateTotals();
    if (activeCoupon) {
      message += `\n🎟️ Cupón aplicado: *${activeCoupon.code}* (-S/ ${totals.discount.toFixed(2)})`;
    }
    message += `\n💰 *Total a pagar: S/ ${totals.total.toFixed(2)}*\n\nQuedo atento(a) para coordinar el envío. ¡Gracias!`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  });

  updateCartUI();
}

window.addToCart = function(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-overlay").classList.add("open");
};

window.changeQty = function(productId, delta) {
  const idx = cart.findIndex(item => item.id === productId);
  if (idx === -1) return;

  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  updateCartUI();
};

function calculateTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  let discount = 0;

  if (activeCoupon && subtotal >= activeCoupon.minSubtotal && subtotal > 0) {
    if (activeCoupon.type === "percent") {
      discount = subtotal * (activeCoupon.value / 100);
    } else if (activeCoupon.type === "fixed") {
      discount = Math.min(subtotal, activeCoupon.value);
    }
  } else if (activeCoupon && subtotal < activeCoupon.minSubtotal) {
    activeCoupon = null;
    const feedback = document.getElementById("coupon-feedback");
    if (feedback) feedback.textContent = "";
  }

  return {
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount)
  };
}

function updateCartUI() {
  const container = document.getElementById("cart-items");
  const countBadge = document.getElementById("cart-count");

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  countBadge.textContent = totalItems;

  if (cart.length === 0) {
    container.innerHTML = `<p style="text-align:center; color: var(--text-muted); margin-top: 2rem;">Tu carrito está vacío.<br>Explora nuestros Kits Caleni y Cintillos Detectores.</p>`;
  } else {
    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <small>S/ ${item.price.toFixed(2)} c/u</small>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="changeQty('${item.id}', -1)">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.id}', 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const { subtotal, discount, total } = calculateTotals();
  document.getElementById("cart-subtotal").textContent = `S/ ${subtotal.toFixed(2)}`;
  document.getElementById("cart-total").textContent = `S/ ${total.toFixed(2)}`;

  const discountRow = document.getElementById("discount-row");
  if (discount > 0) {
    discountRow.style.display = "flex";
    document.getElementById("cart-discount").textContent = `- S/ ${discount.toFixed(2)}`;
  } else {
    discountRow.style.display = "none";
  }
}

// Formularios
function setupForms() {
  document.getElementById("whatsapp-consult-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("user-name").value.trim();
    const issue = document.getElementById("hair-issue").value.trim();

    const text = `Hola *Caleni* 🌿, mi nombre es *${name}*. Quisiera orientación personalizada porque mi cabello presenta lo siguiente:\n\n"${issue}"\n\n¿Qué rutina me recomiendan?`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank");
  });

  document.getElementById("newsletter-form").addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("coupon-reveal").style.display = "block";
    document.getElementById("newsletter-email").value = "";
  });

  document.getElementById("copy-coupon-btn").addEventListener("click", () => {
    navigator.clipboard.writeText("CALENI15");
    document.getElementById("copy-coupon-btn").textContent = "¡Copiado!";
  });
}

function setupMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const links = document.getElementById("nav-links");
  btn.addEventListener("click", () => {
    links.classList.toggle("active");
  });
  links.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      links.classList.remove("active");
    });
  });
}