import { SectionReveal } from "@/components/landing/SectionReveal";
import { SevilleOrange } from "./SevilleOrange";

/* ─── Step Illustrations (restaurant-specific, cream on colored cards) ─── */

function StepDiscover() {
  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
      {/* ── Supplier tile 1: active / selected ── */}
      <rect x="4" y="4" width="68" height="52" rx="6" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="1.5" />
      {/* Supplier avatar */}
      <circle cx="20" cy="20" r="8" fill="currentColor" opacity="0.18" />
      <text x="20" y="23" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="700" opacity="0.5">F</text>
      {/* Supplier name + category */}
      <line x1="32" y1="16" x2="62" y2="16" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      <line x1="32" y1="23" x2="52" y2="23" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      {/* Category tags */}
      <rect x="10" y="36" width="26" height="10" rx="5" fill="currentColor" opacity="0.12" />
      <text x="23" y="43" textAnchor="middle" fill="currentColor" fontSize="6" opacity="0.6">Frescos</text>
      <rect x="40" y="36" width="22" height="10" rx="5" fill="currentColor" opacity="0.12" />
      <text x="51" y="43" textAnchor="middle" fill="currentColor" fontSize="6" opacity="0.6">Secos</text>

      {/* ── Supplier tile 2: background ── */}
      <rect x="78" y="4" width="68" height="52" rx="6" fill="currentColor" opacity="0.07" stroke="currentColor" strokeWidth="1" />
      <circle cx="94" cy="20" r="8" fill="currentColor" opacity="0.10" />
      <line x1="106" y1="16" x2="136" y2="16" stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
      <line x1="106" y1="23" x2="126" y2="23" stroke="currentColor" strokeWidth="0.9" opacity="0.2" />
      <rect x="84" y="36" width="28" height="10" rx="5" fill="currentColor" opacity="0.06" />

      {/* ── Verified badge ── */}
      <circle cx="66" cy="50" r="7" fill="currentColor" opacity="0.20" />
      <path d="M 62 50 L 65 53 L 70 47" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* ── Search bar at bottom ── */}
      <rect x="4" y="66" width="108" height="18" rx="9" fill="currentColor" opacity="0.08" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="18" cy="75" r="5" stroke="currentColor" strokeWidth="1.3" />
      <line x1="22" y1="79" x2="26" y2="83" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
      <text x="34" y="78" fill="currentColor" fontSize="7" opacity="0.4">Buscar proveedor…</text>

      {/* ── Partial tile 3: peeking ── */}
      <rect x="4" y="92" width="68" height="28" rx="6" fill="currentColor" opacity="0.05" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="78" y="92" width="68" height="28" rx="6" fill="currentColor" opacity="0.03" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    </svg>
  );
}

function StepCatalog() {
  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
      {/* ── Product catalogue panel ── */}
      <rect x="4" y="4" width="92" height="112" rx="6" fill="currentColor" opacity="0.10" stroke="currentColor" strokeWidth="1.3" />

      {/* Header bar */}
      <rect x="4" y="4" width="92" height="16" rx="6" fill="currentColor" opacity="0.08" />
      <text x="14" y="15" fill="currentColor" fontSize="7" fontWeight="600" opacity="0.5">Catálogo</text>

      {/* Product row 1 */}
      <rect x="12" y="28" width="10" height="10" rx="2" fill="currentColor" opacity="0.15" />
      <line x1="28" y1="30" x2="58" y2="30" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      <text x="28" y="38" fill="currentColor" fontSize="6" opacity="0.35">0,85 €/kg</text>
      <rect x="72" y="28" width="16" height="10" rx="3" fill="currentColor" opacity="0.18" />
      <text x="80" y="36" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="600" opacity="0.6">+</text>

      {/* Product row 2 — selected/highlighted */}
      <rect x="8" y="46" width="84" height="22" rx="4" fill="currentColor" opacity="0.10" />
      <rect x="12" y="50" width="10" height="10" rx="2" fill="currentColor" opacity="0.20" />
      <line x1="28" y1="52" x2="54" y2="52" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      <text x="28" y="60" fill="currentColor" fontSize="6" opacity="0.35">1,20 €/ud</text>
      <rect x="72" y="50" width="16" height="10" rx="3" fill="currentColor" opacity="0.25" />
      <text x="80" y="58" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="700" opacity="0.7">3</text>

      {/* Product row 3 */}
      <rect x="12" y="76" width="10" height="10" rx="2" fill="currentColor" opacity="0.15" />
      <line x1="28" y1="78" x2="62" y2="78" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
      <text x="28" y="86" fill="currentColor" fontSize="6" opacity="0.35">3,50 €/L</text>
      <rect x="72" y="76" width="16" height="10" rx="3" fill="currentColor" opacity="0.18" />
      <text x="80" y="84" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="600" opacity="0.6">+</text>

      {/* Product row 4 (faded) */}
      <rect x="12" y="96" width="10" height="10" rx="2" fill="currentColor" opacity="0.08" />
      <line x1="28" y1="98" x2="50" y2="98" stroke="currentColor" strokeWidth="1" opacity="0.25" />

      {/* ── Cart sidebar ── */}
      <rect x="104" y="4" width="52" height="80" rx="6" fill="currentColor" opacity="0.14" stroke="currentColor" strokeWidth="1.3" />
      <text x="114" y="18" fill="currentColor" fontSize="7" fontWeight="600" opacity="0.55">Carrito</text>

      {/* Cart items */}
      <line x1="112" y1="30" x2="140" y2="30" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <text x="146" y="32" fill="currentColor" fontSize="6" opacity="0.4">×2</text>
      <line x1="112" y1="42" x2="136" y2="42" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <text x="146" y="44" fill="currentColor" fontSize="6" opacity="0.4">×3</text>
      <line x1="112" y1="54" x2="142" y2="54" stroke="currentColor" strokeWidth="1" opacity="0.4" />
      <text x="146" y="56" fill="currentColor" fontSize="6" opacity="0.4">×1</text>

      {/* Cart total */}
      <line x1="112" y1="66" x2="148" y2="66" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />
      <text x="112" y="78" fill="currentColor" fontSize="7" fontWeight="700" opacity="0.6">24,80 €</text>

      {/* Checkout button */}
      <rect x="104" y="92" width="52" height="20" rx="6" fill="currentColor" opacity="0.20" />
      <text x="130" y="105" textAnchor="middle" fill="currentColor" fontSize="7" fontWeight="600" opacity="0.65">Pedir</text>
    </svg>
  );
}

function StepConfirm() {
  return (
    <svg viewBox="0 0 160 120" fill="none" aria-hidden="true">
      {/* ── Order receipt ── */}
      <rect x="20" y="4" width="80" height="96" rx="5" fill="currentColor" opacity="0.12" stroke="currentColor" strokeWidth="1.3" />

      {/* Receipt header */}
      <text x="60" y="20" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="700" opacity="0.6">Pedido #1247</text>
      <line x1="30" y1="26" x2="90" y2="26" stroke="currentColor" strokeWidth="0.8" opacity="0.25" />

      {/* Order items */}
      <line x1="30" y1="36" x2="64" y2="36" stroke="currentColor" strokeWidth="1.1" opacity="0.45" />
      <text x="82" y="38" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">×2</text>
      <text x="90" y="38" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">1,70</text>

      <line x1="30" y1="48" x2="58" y2="48" stroke="currentColor" strokeWidth="1.1" opacity="0.45" />
      <text x="82" y="50" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">×3</text>
      <text x="90" y="50" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">3,60</text>

      <line x1="30" y1="60" x2="68" y2="60" stroke="currentColor" strokeWidth="1.1" opacity="0.45" />
      <text x="82" y="62" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">×1</text>
      <text x="90" y="62" textAnchor="end" fill="currentColor" fontSize="6" opacity="0.4">3,50</text>

      {/* Total */}
      <line x1="30" y1="72" x2="90" y2="72" stroke="currentColor" strokeWidth="1" opacity="0.3" />
      <text x="30" y="84" fill="currentColor" fontSize="7" fontWeight="700" opacity="0.55">Total</text>
      <text x="90" y="84" textAnchor="end" fill="currentColor" fontSize="8" fontWeight="700" opacity="0.65">24,80 €</text>

      {/* Tear edge */}
      <path d="M 20 100 L 26 97 L 32 100 L 38 97 L 44 100 L 50 97 L 56 100 L 62 97 L 68 100 L 74 97 L 80 100 L 86 97 L 92 100 L 98 97 L 100 100" stroke="currentColor" strokeWidth="1.2" fill="none" />

      {/* ── Large confirmation badge ── */}
      <circle cx="126" cy="56" r="26" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="2" />
      <path d="M 114 56 L 122 64 L 138 48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* ── Delivery indicator ── */}
      <rect x="108" y="90" width="44" height="16" rx="8" fill="currentColor" opacity="0.12" />
      <circle cx="118" cy="98" r="3" fill="currentColor" opacity="0.35" />
      <text x="125" y="101" fill="currentColor" fontSize="6" fontWeight="600" opacity="0.5">En camino</text>
    </svg>
  );
}

function FlowArrow() {
  return (
    <svg className="mc-flow__arrow-svg" viewBox="0 0 72 36" fill="none">
      <path className="mc-flow__arrow-line" d="M 2 18 C 14 18, 18 6, 36 6 S 58 18, 70 18" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" fill="none" />
      <path d="M 60 10 L 71 18 L 60 26" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─── Page ─── */

export function LandingPage() {
  return (
    <main>
      {/* ═══ HEADER ═══ */}
      <header className="mc-header">
        <div className="mc-header__inner">
          <a className="mc-logo" href="#">
            MotoCargo
          </a>
          <div className="mc-header__meta">
            <div className="mc-header__meta-item">
              <span className="mc-label">REGIÓN</span>
              <span className="mc-header__meta-value">Andalucía, ES</span>
            </div>
            <div className="mc-header__meta-item">
              <span className="mc-label">COORD</span>
              <span className="mc-header__meta-value">37.3891° N, 5.9845° W</span>
            </div>
            <div className="mc-header__meta-item">
              <span className="mc-label">ESTADO</span>
              <span className="mc-header__meta-value mc-header__meta-value--active">
                &#x25CF; Operativo
              </span>
            </div>
          </div>
        </div>
        <div className="mc-header__line" />
      </header>

      {/* ═══ HERO ═══ */}
      <section className="mc-hero">
        <div className="mc-hero__main">
          <div className="mc-hero__content">
            <p className="mc-eyebrow">PROCUREMENT B2B // SEVILLA</p>
            <h1 className="mc-hero__title">
              El Mercado
              <br />
              <em>más Cerca</em>
              <br />
              de tu Cocina.
            </h1>
            <p className="mc-hero__subtitle">
              Conectamos restaurantes de Sevilla con proveedores locales verificados. Explora
              catálogos, compara productos y cierra pedidos&nbsp;&mdash; todo desde una sola app.
            </p>
          </div>
          <div className="mc-hero__visual">
            <SevilleOrange />
          </div>
        </div>

        <div className="mc-hero__bottom">
          <div className="mc-hero__stats">
            <dl className="mc-specs">
              <dt>PROVEEDORES</dt>
              <dd>+50 Locales Verificados</dd>
              <dt>CATEGORÍAS</dt>
              <dd>Frescos, Secos, Bebidas</dd>
              <dt>PEDIDO</dt>
              <dd>&lt; 3 Minutos de Media</dd>
            </dl>
          </div>
          <div className="mc-hero__ref">
            <span className="mc-label">PRODUCTO REF. MC-APP</span>
            <span className="mc-hero__ref-color">v0.1 (Beta Sevilla)</span>
          </div>
        </div>

        <div className="mc-scroll">
          <div className="mc-scroll__pill" />
        </div>
      </section>

      {/* ═══ PROBLEM ═══ */}
      <SectionReveal>
        <section className="mc-problem">
          <div className="mc-problem__header">
            <h2 className="mc-section-title">
              Demasiadas Llamadas
              <br />
              para un Solo Pedido.
            </h2>
            <span className="mc-eyebrow">SECCIÓN // 002</span>
          </div>

          <div className="mc-problem__grid">
            <article className="mc-problem-card">
              <p className="mc-eyebrow">01 // FRAGMENTACIÓN</p>
              <h3 className="mc-problem-card__title">Procurement Artesanal</h3>
              <p className="mc-problem-card__desc">
                Llamadas, WhatsApp, listas en papel. El aprovisionamiento de un restaurante urbano
                sigue siendo un proceso manual que consume horas cada semana.
              </p>
            </article>

            <article className="mc-problem-card">
              <p className="mc-eyebrow">02 // DISPERSIÓN</p>
              <h3 className="mc-problem-card__title">Proveedores Invisibles</h3>
              <p className="mc-problem-card__desc">
                Sin un catálogo centralizado, cada restaurante reinventa la búsqueda de proveedor
                para cada categoría de producto, cada semana.
              </p>
            </article>

            <article className="mc-problem-card">
              <p className="mc-eyebrow">03 // TIEMPO</p>
              <h3 className="mc-problem-card__title">Horas Fuera de Cocina</h3>
              <p className="mc-problem-card__desc">
                Cada hora dedicada a gestionar compras es una hora menos en el servicio, en el
                plato y en lo que realmente importa.
              </p>
            </article>
          </div>
        </section>
      </SectionReveal>

      <div className="mc-divider" />

      {/* ═══ FEATURES ═══ */}
      <SectionReveal>
        <section className="mc-features">
          <div className="mc-features__header">
            <h2 className="mc-section-title">
              Tres Movimientos,
              <br />
              Un Solo Flujo.
            </h2>
            <span className="mc-eyebrow">SECCIÓN // 003</span>
          </div>

          <div className="mc-flow">
            {/* Step 1 — Descubre */}
            <article className="mc-flow__step">
              <div className="mc-flow__card mc-flow__card--olive">
                <span className="mc-flow__number">01</span>
                <div className="mc-flow__icon">
                  <StepDiscover />
                </div>
              </div>
              <div className="mc-flow__content">
                <p className="mc-eyebrow">DESCUBRE</p>
                <h3 className="mc-flow__title">Proveedores a tu Alcance</h3>
                <p className="mc-flow__desc">
                  Explora proveedores locales verificados por categoría: frescos, secos, bebidas.
                  Un catálogo curado para hostelería sevillana.
                </p>
                <dl className="mc-specs mc-specs--sm mc-flow__specs">
                  <dt>PROVEEDORES</dt>
                  <dd>+50 Verificados</dd>
                  <dt>CATEGORÍAS</dt>
                  <dd>12 Activas</dd>
                </dl>
              </div>
            </article>

            <div className="mc-flow__arrow" aria-hidden="true">
              <FlowArrow />
            </div>

            {/* Step 2 — Pide */}
            <article className="mc-flow__step">
              <div className="mc-flow__card mc-flow__card--terracotta">
                <span className="mc-flow__number">02</span>
                <div className="mc-flow__icon">
                  <StepCatalog />
                </div>
              </div>
              <div className="mc-flow__content">
                <p className="mc-eyebrow">PIDE</p>
                <h3 className="mc-flow__title">Catálogo y Carrito</h3>
                <p className="mc-flow__desc">
                  Entra en el catálogo de cada proveedor, revisa productos con precio y
                  disponibilidad, y añade al carrito sin cambiar de contexto.
                </p>
                <dl className="mc-specs mc-specs--sm mc-flow__specs">
                  <dt>PRODUCTOS</dt>
                  <dd>+200 Disponibles</dd>
                  <dt>CHECKOUT</dt>
                  <dd>3 Pasos</dd>
                </dl>
              </div>
            </article>

            <div className="mc-flow__arrow" aria-hidden="true">
              <FlowArrow />
            </div>

            {/* Step 3 — Confirma */}
            <article className="mc-flow__step">
              <div className="mc-flow__card mc-flow__card--sage">
                <span className="mc-flow__number">03</span>
                <div className="mc-flow__icon">
                  <StepConfirm />
                </div>
              </div>
              <div className="mc-flow__content">
                <p className="mc-eyebrow">CONFIRMA</p>
                <h3 className="mc-flow__title">Pedido Cerrado</h3>
                <p className="mc-flow__desc">
                  Checkout y confirmación instantánea. La reposición se siente tan simple como
                  pedir comida a domicilio.
                </p>
                <dl className="mc-specs mc-specs--sm mc-flow__specs">
                  <dt>CONFIRMACIÓN</dt>
                  <dd>Instantánea</dd>
                  <dt>SEGUIMIENTO</dt>
                  <dd>Tiempo Real</dd>
                </dl>
              </div>
            </article>
          </div>
        </section>
      </SectionReveal>

      {/* ═══ DEMO ═══ */}
      <SectionReveal>
        <section className="mc-demo">
          <div className="mc-demo__copy">
            <h2 className="mc-section-title">
              Demo
              <br />
              del Producto.
            </h2>
            <p className="mc-demo__desc">
              La app ya corre como demo funcional. Busca proveedores, explora catálogos, llena el
              carrito y cierra un pedido completo&nbsp;&mdash; el núcleo del producto, listo para
              validar.
            </p>
            <ul className="mc-demo__bullets">
              <li>Exploración de proveedores por categoría</li>
              <li>Catálogo con precios y disponibilidad</li>
              <li>Carrito y checkout en un solo flujo</li>
              <li>Confirmación de pedido instantánea</li>
            </ul>
          </div>
          <div className="mc-demo__frame">
            <video
              className="mc-demo__video"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src="/demo.mp4" type="video/mp4" />
              <source src="/demo.mov" type="video/quicktime" />
            </video>
          </div>
        </section>
      </SectionReveal>

      {/* ═══ CTA ═══ */}
      <SectionReveal>
        <section className="mc-cta">
          <div className="mc-cta__inner">
            <p className="mc-eyebrow mc-eyebrow--light">
              ¿LISTO PARA SIMPLIFICAR TU COMPRA?
            </p>
            <h2 className="mc-cta__title">
              Lleva MotoCargo
              <br />
              a tu Restaurante.
            </h2>
            <a className="mc-cta__button" href="mailto:rayancastilla@gmail.com">
              SOLICITAR ACCESO ANTICIPADO
            </a>
            <p className="mc-cta__ref">
              PRODUCTO: MC-APP // BETA PRIVADA SEVILLA // 2026
            </p>
          </div>
        </section>
      </SectionReveal>

      {/* ═══ FOOTER ═══ */}
      <footer className="mc-footer">
        <div className="mc-footer__inner">
          <div className="mc-footer__brand">
            <p className="mc-footer__logo">MotoCargo</p>
            <p className="mc-footer__desc">
              Una nueva era del aprovisionamiento urbano. Proveedores locales conectados con
              restaurantes de Sevilla en una plataforma simple y directa.
            </p>
          </div>
          <div className="mc-footer__links">
            <p className="mc-label">EXPLORACIÓN</p>
            <a href="#">Cómo Funciona</a>
            <a href="#">Preguntas Frecuentes</a>
          </div>
          <div className="mc-footer__contact">
            <p className="mc-label">CONTACTO</p>
            <span>La Pobla de Vallbona</span>
            <span>Valencia, España</span>
            <span>rayancastilla@gmail.com</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
