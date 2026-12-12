import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/5-antiedad.css?raw";
import { useImportedNotify, useImportedShell } from "../lib/imported-shell";

export const Route = createFileRoute("/5-antiedad")({
  head: () => ({
    meta: [
      { title: "Gominolas antiedad con colágeno y Q10 | Gumpro" },
      { name: "description", content: "Descubre las fórmulas antiedad Gumpro con colágeno y G-Vision en gominolas, con ingredientes y dosis claros." },
      { property: "og:title", content: "Gominolas antiedad con colágeno y Q10 | Gumpro" },
      { property: "og:description", content: "Fórmulas en gominola para piel, articulaciones y bienestar visual." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-left-column page-category tax-display-enabled category-id-5 category-antiedad category-id-parent-3 category-depth-level-3", "id": "category" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const shell = useImportedShell();
  const notify = useImportedNotify();
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <header className={importedViewportWidth <= 767 ? "header is-open" : "header"} id="header">
        <ImportedNav navOpen={shell.navOpen} onNavToggle={shell.toggleNav} onCartOpen={shell.openCart} />
      </header>
      <div id="sideCartOverlay" className={`side-cart-overlay${shell.cartOpen ? " is-open" : ""}`} aria-hidden="true" onClick={shell.closeCart} />
      <aside id="sideCart" className={`side-cart${shell.cartOpen ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Carrito de compra" aria-hidden={!shell.cartOpen}>
        <div id="sideCartInner" className={"side-cart-inner"}>
          <div className={"side-cart-header"}>
            <p className={"side-cart-title"}>
              Mi carrito
                    </p>
            <button id="sideCartClose" className={"side-cart-close"} type="button" aria-label="Cerrar carrito" onClick={shell.closeCart}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className={"side-cart-empty"}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className={"side-cart-empty-title"}>Tu carrito está vacío</p>
            <p className={"side-cart-empty-sub"}>Añade productos para continuar</p>
            <a className={"side-cart-continue-btn"} href="/" onClick={shell.closeCart}>Seguir comprando</a>
          </div>
        </div>
      </aside>
      <main id="wrapper" className={"wrapper"}>
        <a className={"gp-promo-band gp-promo-band--cd"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className={"gp-promo-band__name"}>Special Christmas</span>{"\n        "}<span className={"gp-promo-band__txt"}><span className={"gp-promo-band__prod"}>Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className={"gp-promo-band__cd"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className={"gp-promo-band__cta"}><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className={"gp-promo-band-space"} aria-hidden="true" />
        <div className={"\x63olumns-container"}>
          <div id="center-column" className={"center-column page \x63ol-md-8 \x63ol-lg-9"}>
            <div className={"gp-category-page gp2cat"}>
              <nav className={"gp2cat__migas"} aria-label="Estás en">
                <ol>
                  <li>
                    <a href="/">Inicio</a>
                  </li>
                  <li>
                    <a className={"gp2-capital"} href="/3-productos">PRODUCTOS</a>
                  </li>
                  <li>
                    <span aria-current="page">Antiedad</span>
                  </li>
                </ol>
              </nav>
              <header className={"gp2cat__cab"}>
                <h1 className={"gp2cat__titulo"}>Antiedad</h1>
                <div className={"gp2cat__desc"}>
                  <p>Frena el paso del tiempo y revitaliza tu belleza natural con nuestras <strong>gummies antiedad</strong>. Una deliciosa dosis diaria de juventud, formulada científicamente para combatir las arrugas, mejorar la firmeza de la piel y proteger tus células de la oxidación.</p>
                </div>
              </header>
              <nav className={"gp2cat__obj"} aria-label="Elige por objetivo">
                <ul>
                  <li>
                    <a href="/3-productos">Todas</a>
                  </li>
                  <li>
                    <a href="/4-cabello-piel-y-unas">Cabello, piel y uñas<span aria-hidden="true">1</span></a>
                  </li>
                  <li>
                    <a aria-current="page" className={"is-on"} href="#">Antiedad<span aria-hidden="true">2</span></a>
                  </li>
                  <li>
                    <a href="/6-energia">Energía<span aria-hidden="true">4</span></a>
                  </li>
                  <li>
                    <a href="/7-metabolismo">Metabolismo<span aria-hidden="true">3</span></a>
                  </li>
                  <li>
                    <a href="/8-descanso-y-relajacion">Descanso y relajación<span aria-hidden="true">1</span></a>
                  </li>
                  <li>
                    <a href="/9-multivitaminas">Multivitaminas<span aria-hidden="true">3</span></a>
                  </li>
                </ul>
              </nav>
              <p className={"gp2-sr"} aria-live="polite" aria-atomic="true" id="gp2cat-anuncio" />
              <div className={"gp2cat__cuerpo"}>
                <ImportedAsideFiltros filtersOpen={shell.filtersOpen} onClose={shell.closeFilters} />
                <div className={"gp-grid-wrap gp2cat__rejilla"}>
                  <div id="js-product-list-header" />
                  <div id="js-product-list-top" className={"gp2cat__barra"}>
                    <div className={"gp2cat__acciones"}>
                      <button type="button" className={"gp2cat__btn js-gp-open-filters"} aria-controls="gp2cat-filtros" aria-expanded={shell.filtersOpen} aria-label="Filtros" onClick={shell.openFilters}>{"\n        "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>{"\n        "}<span>Filtros</span><span className={"gp2cat__n js-gp2-nfiltros"} hidden>0</span>{"\n      "}</button>
                      <div className={"gp2cat__orden"}>
                        <label htmlFor="gp2cat-orden" className={"gp2cat__orden-txt"} id="bb-customSelect-EkdQa-label">Ordenar</label>
                        <div className={"bb-custom-select-container bb-customSelect"}>
                          <select id="gp2cat-orden" className={"js-gp-sort-select js-gp2-orden"} defaultValue="https://gumpro.es/5-antiedad?order=product.position.asc" onChange={(event) => { const target = new URL(event.target.value, window.location.origin); window.location.assign(`${target.pathname}${target.search}`); }}>
                            <option value="https://gumpro.es/5-antiedad?order=product.position.asc" selected>Relevancia</option>
                            <option value="https://gumpro.es/5-antiedad?order=product.sales.desc">Más vendidos</option>
                          </select>
                        </div>
                        <svg className={"gp2cat__orden-flecha"} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                    <p className={"gp2cat__total"}><b>2</b> fórmulas</p>
                  </div>
                  <section id="js-active-search-filters" className={"hide gp2cat__activos--vacio"} aria-label="Filtros aplicados" />
                  <div id="js-product-list">
                    <div className={"products-grid"}>
                      <ImportedArticle />
                      <article className={"gp-product-card js-product-miniature gp-product-card--coming-soon reviews-loading"} data-c="gvision">
                        <div className={"gp-badge-row"}>
                          <div className={"gp-badge-stack"}>
                            <span className={"gp-badge gp-badge--subs"}>Suscripción −10%</span>
                          </div>
                          <button type="button" className={"gp-wishlist"} aria-label="Añadir a favoritos">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
                            </svg>
                          </button>
                        </div>
                        <a aria-hidden="true" className={"gp-product-media"} href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
                          <picture>
                            <source srcSet="/site-assets/4e98ea2d45e96c82.webp" type="image/webp" />
                            <img src="/site-assets/1a5abdeaea582f46.jpg" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" width="250" height="250" loading="lazy" />
                          </picture>
                          <div className={"gp-pt-overlay"}>
                            <span className={"gp-pt gp-pt--lav"}>Lima &amp; Limón</span>
                          </div>
                        </a>
                        <div className={"gp-p-name"}><a href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica">G-Vision</a><span className={"gp-p-price"}>
                        31,41 €
                    </span></div>
                        <div className={"gp-p-cat"}>Antiedad</div>
                        <ul className={"gp-benefits"}>
                          <li className={"gp-benefit"}>Visión protegida</li>
                          <li className={"gp-benefit"}>Menos fatiga visual</li>
                          <li className={"gp-benefit"}>Mácula cuidada</li>
                        </ul>
                        <button type="button" className={"gp-add-cart js-notify-trigger"} aria-label="Avísame cuando G-Vision esté disponible" onClick={() => notify.openNotify("G-Vision")}>
            Avísame
          </button>
                      </article>
                    </div>
                  </div>
                  <div id="js-product-list-bottom" />
                </div>
              </div>
              <ul className={"gp2cat__confianza"} aria-label="Comprar en Gumpro">
                <li>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" />
                    <circle cx="7" cy="17.5" r="1.6" />
                    <circle cx="17" cy="17.5" r="1.6" />
                  </svg>
                  <span><b>Envío gratis en 24 h</b>Siempre, sin pedido mínimo.</span>
                </li>
                <li>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3l7 3v5c0 4.4-3 8.3-7 9.5C8 19.3 5 15.4 5 11V6z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                  <span><b>30 días para probarlo</b>Si no te convence, te devolvemos el dinero. También con el frasco abierto.</span>
                </li>
                <li>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" />
                  </svg>
                  <span><b>4,7 de 5 en Amazon</b>31 valoraciones de Colágeno.</span>
                </li>
                <li>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v5h-5" />
                  </svg>
                  <span><b>Suscripción: −10 %</b>Sin permanencia: la pausas o la cancelas desde tu cuenta.</span>
                </li>
              </ul>
              <div className={"gp2cat__seo"}>
                <div id="js-product-list-footer">
                  <div className={"category__footer"}>
                    <div className={"category__additional-description rich-text"}>
                      <h2>Gominolas antiedad con colágeno y Q10: revierte el tiempo desde dentro</h2>
                      <p>El primer momento en que te miras al espejo y piensas "esta no soy yo del todo" es el aviso. No son arrugas profundas todavía, pero la piel se ve más fina, menos firme, con una luminosidad que ya no es la misma. A partir de los 25 años el organismo produce un 1% menos de colágeno cada año. A los 40 has perdido el 15-20%. Nuestras <strong>gominolas antiedad</strong> aportan la combinación más estudiada en cosmética nutricional: <strong>péptidos de colágeno hidrolizado tipo I y III</strong>, coenzima Q10, ácido hialurónico y antioxidantes. Trabajan donde las cremas no llegan: en la dermis profunda y a nivel celular.</p>
                      <h2>Ingredientes activos antienvejecimiento</h2>
                      <ul>
                        <li><strong>Colágeno hidrolizado tipo I y III:</strong> los tipos estructurales de la piel madura. Estudios clínicos muestran mejoras en elasticidad e hidratación tras 8-12 semanas.</li>
                        <li><strong>Coenzima Q10:</strong> molécula clave para la producción de energía celular. Sus niveles caen drásticamente con la edad. Protege las mitocondrias dérmicas del envejecimiento prematuro.</li>
                        <li><strong>Ácido hialurónico:</strong> efecto hidratante volumétrico desde el interior, no solo superficial.</li>
                        <li><strong>Vitamina C:</strong> cofactor obligatorio para la síntesis natural de colágeno y potente antioxidante.</li>
                        <li><strong>Vitamina E y zinc:</strong> protección frente a radicales libres responsables del fotoenvejecimiento solar.</li>
                      </ul>
                      <h2>¿Cuándo empezar con un antiedad oral?</h2>
                      <p>La pregunta correcta no es "cuándo empezar" sino "cuándo es tarde". La respuesta: nunca. Empezar a los 30 da resultados preventivos espectaculares; empezar a los 50 ralentiza visiblemente la pérdida de firmeza y mejora la luminosidad. El colágeno hidrolizado tiene efectos acumulativos demostrados a partir de las 8-12 semanas de uso continuo. No reemplaza un tratamiento estético, pero es el complemento nutricional más respaldado por la dermatología actual.</p>
                      <h2>Preguntas frecuentes</h2>
                      <details>
                        <summary>¿Funcionan tan bien como botox o ácido hialurónico inyectado?</summary>
                        <p>No. Son tratamientos diferentes: las inyecciones tienen efecto inmediato local; las gominolas trabajan estructura y firmeza global a medio-largo plazo. Combinables sin problema.</p>
                      </details>
                      <details>
                        <summary>¿Colágeno marino o porcino, cuál es mejor?</summary>
                        <p>Nosotros usamos <strong>péptidos de colágeno hidrolizado tipo I y III</strong> con peso molecular optimizado para absorción. La fuente importa menos que el grado de hidrólisis y la dosis EFSA.</p>
                      </details>
                      <details>
                        <summary>¿Cuánto colágeno hay que tomar al día?</summary>
                        <p>Los estudios eficaces usan 2,5-10 g diarios. Nuestras gominolas aportan dosis dentro de ese rango eficaz.</p>
                      </details>
                      <details>
                        <summary>¿Sirven para arrugas profundas?</summary>
                        <p>Mejoran elasticidad e hidratación, lo que suaviza líneas finas y reduce la flacidez. Arrugas muy marcadas requieren además tratamiento tópico o estético.</p>
                      </details>
                      <details>
                        <summary>¿Tienen sabor a colágeno o a pescado?</summary>
                        <p>No. Sabor natural a frutos del bosque, completamente neutro.</p>
                      </details>
                      <details>
                        <summary>¿Combinables con otros suplementos?</summary>
                        <p>Sí. Sinergia perfecta con nuestras <a href="/4-cabello-piel-y-unas">gominolas para cabello, piel y uñas</a>.</p>
                      </details>
                      <h2>Por qué Gumpro</h2>
                      <p>Dosis EFSA, calidad farmacéutica española, péptidos con biodisponibilidad optimizada. Conoce <a href="/id-y-calidad-9">nuestro proceso de I+D</a> y entiende <a href="/por-que-gominolas-8">por qué la gominola supera a la cápsula</a>.</p>
                      <div className={"seo-cta"}>
                        <p><strong>Suscríbete y ahorra un 10%</strong> en tu ritual antiedad diario.</p>
                      </div>
                      <p className={"seo-disclaimer"}>
                        <em>Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada y un estilo de vida saludable.</em>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <div id="footer">
        <ImportedFooter />
        <div className={"notify-modal-backdrop"} id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden={!notify.notifyProduct} onClick={(event) => { if (event.target === event.currentTarget) notify.closeNotify(); }}>
          <div className={"notify-modal"}>
            <button type="button" className={"notify-modal-close"} id="notifyClose" aria-label="Cerrar" onClick={notify.closeNotify}>×</button>
            <div className={"notify-modal-content"} id="notifyModalContent">
              <h3 className={"notify-modal-title"} id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className={"notify-modal-product"} id="notifyProductName">{notify.notifyProduct}</p>
              <p className={"notify-modal-desc"}>Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className={"notify-modal-form"} id="notifyForm" method="post" noValidate><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input ref={notify.notifyEmailRef} type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className={"notify-modal-gdpr"}>{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button type="submit" className={"notify-modal-submit"}>Avísame por email</button><p className={"notify-modal-msg"} id="notifyMsg" role="status" aria-live="polite" /></form>
            </div>
            <div className={"notify-modal-success"} id="notifyModalSuccess" hidden>
              <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <h3>¡Anotado!</h3>
              <p id="notifySuccessMsg">Te avisaremos en cuanto repongamos stock.</p>
            </div>
          </div>
        </div>
      </div>
      <div id="gumpro-cmp" className={"gumpro-cmp"} data-state={shell.cookieState} aria-hidden={shell.cookieState === "hidden"} role="dialog" aria-labelledby="gumpro-cmp-title">
        <div className={"gumpro-cmp__banner"} role="region" aria-label="Aviso de cookies">
          <div className={"gumpro-cmp__inner"}>
            <div className={"gumpro-cmp__text"}>
              <h2 id="gumpro-cmp-title" className={"gumpro-cmp__title"}>Cuidamos tu privacidad</h2>
              <p className={"gumpro-cmp__desc"}>
                Usamos cookies propias y de terceros para mejorar tu experiencia, analizar tráfico y mostrar publicidad relevante. Puedes aceptar todas, rechazarlas o personalizar tu elección. Más info en nuestra <a className={"gumpro-cmp__link"} href="/politica-cookies-4">Política de cookies</a> y <a className={"gumpro-cmp__link"} href="/politica-privacidad-3">Política de privacidad</a>.
              </p>
            </div>
            <div className={"gumpro-cmp__actions"}><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--ghost"} onClick={shell.openCookiePreferences}>Preferencias</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--secondary"} onClick={() => shell.saveCookieChoice("none")}>Rechazar todo</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--primary"} onClick={() => shell.saveCookieChoice("all")}>Aceptar todo</button></div>
          </div>
        </div>
        <div className={"gumpro-cmp__modal"} role="dialog" aria-labelledby="gumpro-cmp-modal-title" aria-modal="true">
          <div className={"gumpro-cmp__modal-backdrop"} aria-hidden="true" onClick={shell.closeCookieModal} />
          <div className={"gumpro-cmp__modal-dialog"}>
            <header className={"gumpro-cmp__modal-header"}>
              <h2 id="gumpro-cmp-modal-title" className={"gumpro-cmp__modal-title"}>Preferencias de cookies</h2>
              <button type="button" className={"gumpro-cmp__modal-close"} aria-label="Cerrar" onClick={shell.closeCookieModal}>×</button>
            </header>
            <div className={"gumpro-cmp__modal-body"}>
              <p className={"gumpro-cmp__modal-intro"}>Elige qué tipos de cookies quieres activar. Tu decisión queda guardada 12 meses y puedes cambiarla cuando quieras desde el pie de página.</p>
              <div className={"gumpro-cmp__category"}>
                <div className={"gumpro-cmp__category-head"}>
                  <div>
                    <h3 className={"gumpro-cmp__category-name"}>Esenciales</h3>
                    <p className={"gumpro-cmp__category-desc"}>Necesarias para el funcionamiento de la web (carrito, sesión, seguridad). No se pueden desactivar.</p>
                  </div>
                  <span className={"gumpro-cmp__badge gumpro-cmp__badge--locked"}>Siempre activas</span>
                </div>
              </div>
              <div className={"gumpro-cmp__category"}>
                <div className={"gumpro-cmp__category-head"}>
                  <div>
                    <h3 className={"gumpro-cmp__category-name"}>Analítica</h3>
                    <p className={"gumpro-cmp__category-desc"}>Nos ayudan a entender cómo se usa la web y a mejorarla (páginas vistas, navegación, errores, tiempo en sitio).</p>
                  </div>
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" checked={shell.analyticsCookies} onChange={(event) => shell.setAnalyticsCookies(event.target.checked)} aria-label="Activar cookies de analítica" />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
              <div className={"gumpro-cmp__category"}>
                <div className={"gumpro-cmp__category-head"}>
                  <div>
                    <h3 className={"gumpro-cmp__category-name"}>Marketing y publicidad</h3>
                    <p className={"gumpro-cmp__category-desc"}>Permiten medir campañas publicitarias y mostrarte anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" checked={shell.marketingCookies} onChange={(event) => shell.setMarketingCookies(event.target.checked)} aria-label="Activar cookies de marketing y publicidad" />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
            </div>
            <footer className={"gumpro-cmp__modal-footer"}><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--ghost"} onClick={() => shell.saveCookieChoice("none")}>Rechazar todo</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--primary"} onClick={() => shell.saveCookieChoice("custom")}>Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <a aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" className={"gp-wa is-oculto"} href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%3A%20" id="gp-wa" rel="noopener" style={{ "--gp-wa-sube": "0px" } as CSSProperties} target="_blank">{"\n    "}<span className={"gp-wa__btn"}><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className={"gp-wa__label"} aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div id="navOverlay" className={`navbar-overlay${shell.navOpen ? " open" : ""}`} aria-hidden="true" onClick={shell.closeNav} />
      <ul className={"ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete"} id="ui-id-1" tabIndex={0} style={{ display: "none" }} />
    </>
  );
}

function ImportedNav({ navOpen, onNavToggle, onCartOpen }: { navOpen: boolean; onNavToggle: () => void; onCartOpen: () => void }) {
  return (
    <nav className={"navbar"} id="navbar" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":633}}"}>
      <a className={"navbar-logo"} href="/">
        <img src="/site-assets/99b6f324971da01f-256eb0f5112da5c4e6a434e67a1b4142.png" alt="GUMPRO NUTRITION SL" width="140" height="30" decoding="async" />
      </a>
      <div className={`navbar-menu${navOpen ? " open" : ""}`} id="navLinks">
        <ul className={"navbar-links"} id="navLinksUl">
          <li className={"link"}>
            <a href="/">
                Inicio                      </a>
          </li>
          <li className={"category has-dropdown"}>
            <a aria-expanded="false" aria-haspopup="true" href="/3-productos">
                Productos                          <svg className={"navbar-caret"} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">{"\n                "}<path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />{"\n              "}</svg>{"\n                      "}</a>
            <ul className={"navbar-submenu"}>
              <li className={"category"}>
                <a href="/4-cabello-piel-y-unas">
                Cabello, piel y uñas                      </a>
              </li>
              <li className={"category current"}>
                <a href="#">
                Antiedad                      </a>
              </li>
              <li className={"category"}>
                <a href="/6-energia">
                Energía                      </a>
              </li>
              <li className={"category"}>
                <a href="/7-metabolismo">
                Metabolismo                      </a>
              </li>
              <li className={"category"}>
                <a href="/8-descanso-y-relajacion">
                Descanso y relajación                      </a>
              </li>
              <li className={"category"}>
                <a href="/9-multivitaminas">
                Multivitaminas                      </a>
              </li>
              <li className={"category"}>
                <a href="/10-para-ninos">
                Para niños                      </a>
              </li>
            </ul>
          </li>
          <li className={"cms-category has-dropdown"}>
            <a aria-expanded="false" aria-haspopup="true" href="#">
                Nuestro mundo                          <svg className={"navbar-caret"} width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">{"\n                "}<path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />{"\n              "}</svg>{"\n                      "}</a>
            <ul className={"navbar-submenu"}>
              <li className={"cms-page"}>
                <a href="/nuestra-historia-7">
                Nuestra historia                      </a>
              </li>
              <li className={"cms-page"}>
                <a href="/por-que-gominolas-8">
                Por qué gominolas · Más eficaces que cápsulas                      </a>
              </li>
              <li className={"cms-page"}>
                <a href="/id-y-calidad-9">
                I+D y calidad farmacéutica de nuestras gominolas                      </a>
              </li>
            </ul>
          </li>
        </ul>
        <div id="search_widget" className={"search-widgets"}>
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="435">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/5-antiedad" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)" onClick={onCartOpen}>{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={`navbar-toggle${navOpen ? " active" : ""}`} id="navToggle" type="button" aria-label="Menú" aria-expanded={navOpen} aria-controls="navLinks" onClick={onNavToggle}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedAsideFiltros({ filtersOpen, onClose }: { filtersOpen: boolean; onClose: () => void }) {
  return (
    <aside className={`gp-filters gp2cat__filtros${filtersOpen ? " gp-drawer-open" : ""}`} id="gp2cat-filtros" aria-labelledby="gp2cat-filtros-t">
      <div className={"gp-drawer-grabber"} aria-hidden="true" />
      <div className={"gp-drawer-head"}>
        <h2 id="gp2cat-filtros-t">Filtros</h2>
        <button type="button" className={"gp-drawer-close js-gp-close-filters"} aria-label="Cerrar los filtros" onClick={onClose}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
      <div className={"gp-drawer-body"}>
        <div id="search_filters">
          <p className={"\x74ext-uppercase h6 hidden-sm-down"}>Filtrar por</p>
          <section className={"facet clearfix"}>
            <p className={"h6 facet-title hidden-sm-down"}>Beneficios</p>
            <div className={"title hidden-md-up"}>
              <p className={"h6 facet-title"}>Beneficios</p>
              <span className={"navbar-toggler collapse-icons"}>{"\n            "}<i className={"material-icons add"}></i>{"\n            "}<i className={"material-icons remove"}></i>{"\n          "}</span>
            </div>
            <ul id="facet_59084" className={"\x63ollapse"}>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_0">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Articulaciones+Fuertes" rel="nofollow" tabIndex={-1}>
                          Articulaciones Fuertes
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_1">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-M%C3%A1cula+cuidada" rel="nofollow" tabIndex={-1}>
                          Mácula cuidada
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_2">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Menos+celulitis+visible" rel="nofollow" tabIndex={-1}>
                          Menos celulitis visible
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_3">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_3" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Menos+fatiga+visual" rel="nofollow" tabIndex={-1}>
                          Menos fatiga visual
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_4">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_4" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Ojos+sin+sequedad" rel="nofollow" tabIndex={-1}>
                          Ojos sin sequedad
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_5">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_5" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Piel+firme+y+joven" rel="nofollow" tabIndex={-1}>
                          Piel firme y joven
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_59084_6">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_59084_6" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Beneficios-Visi%C3%B3n+protegida" rel="nofollow" tabIndex={-1}>
                          Visión protegida
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
            </ul>
          </section>
          <section className={"facet clearfix"}>
            <p className={"h6 facet-title hidden-sm-down"}>Composición</p>
            <div className={"title hidden-md-up"}>
              <p className={"h6 facet-title"}>Composición</p>
              <span className={"navbar-toggler collapse-icons"}>{"\n            "}<i className={"material-icons add"}></i>{"\n            "}<i className={"material-icons remove"}></i>{"\n          "}</span>
            </div>
            <ul id="facet_88049" className={"\x63ollapse"}>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_88049_0">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_88049_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Composici%C3%B3n-%C3%81cido+Hialur%C3%B3nico" rel="nofollow" tabIndex={-1}>
                          Ácido Hialurónico
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_88049_1">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_88049_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Composici%C3%B3n-Col%C3%A1geno+hidrolizado" rel="nofollow" tabIndex={-1}>
                          Colágeno hidrolizado
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_88049_2">{"\n                                          "}<span className={"custom-checkbox"}>{"\n                        "}<input id="facet_input_88049_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className={"material-icons rtl-no-flip checkbox-checked"}></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Composici%C3%B3n-CoQ10" rel="nofollow" tabIndex={-1}>
                          CoQ10
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
            </ul>
          </section>
          <section className={"facet clearfix"}>
            <p className={"h6 facet-title hidden-sm-down"}>Sabor</p>
            <div className={"title hidden-md-up"}>
              <p className={"h6 facet-title"}>Sabor</p>
              <span className={"navbar-toggler collapse-icons"}>{"\n            "}<i className={"material-icons add"}></i>{"\n            "}<i className={"material-icons remove"}></i>{"\n          "}</span>
            </div>
            <ul id="facet_63057" className={"\x63ollapse"}>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_63057_0">{"\n                                          "}<span className={"custom-radio"}>{"\n                        "}<input id="facet_input_63057_0" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Sabor-Frutos+del+Bosque" rel="nofollow" tabIndex={-1}>
                          Frutos del Bosque
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
              <li>
                <label className={"facet-label"} htmlFor="facet_input_63057_1">{"\n                                          "}<span className={"custom-radio"}>{"\n                        "}<input id="facet_input_63057_1" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className={"_gray-darker search-link js-search-link"} href="?q=Sabor-Lima+%26+Lim%C3%B3n" rel="nofollow" tabIndex={-1}>
                          Lima &amp; Limón
                                                  <span className={"magnitude"}>(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
              </li>
            </ul>
          </section>
          <section className={"facet clearfix"}>
            <p className={"h6 facet-title hidden-sm-down"}>Precio</p>
            <div className={"title hidden-md-up"}>
              <p className={"h6 facet-title"}>Precio</p>
              <span className={"navbar-toggler collapse-icons"}>{"\n            "}<i className={"material-icons add"}></i>{"\n            "}<i className={"material-icons remove"}></i>{"\n          "}</span>
            </div>
            <ul id="facet_2670" className={"faceted-slider \x63ollapse"}>
              <li>
                <p id="facet_label_2670">24,00 € - 32,00 €</p>
                <div id="slider-range_2670" className={"ui-slider ui-slider-horizontal ui-widget ui-widget-content ui-corner-all"} aria-disabled="false">
                  <div className={"ui-slider-range ui-widget-header ui-corner-all"} style={{ left: "0%", width: "100%" }} />
                  <a className={"ui-slider-handle ui-state-default ui-corner-all"} href="#" style={{ left: "0%" }} />
                  <a className={"ui-slider-handle ui-state-default ui-corner-all"} href="#" style={{ left: "100%" }} />
                </div>
              </li>
            </ul>
          </section>
        </div>
      </div>
      <div className={"gp-drawer-footer"}>
        <button type="button" className={"gp-btn-dark js-gp-close-filters"}>Ver <span className={"js-gp2-total"}>2</span>{" "}<span className={"js-gp2-total-txt"}>fórmulas</span></button>
      </div>
    </aside>
  );
}

function ImportedArticle() {
  return (
    <article className={"gp-product-card js-product-miniature reviews-loading"} data-c="collagen">
      <div className={"gp-badge-row"}>
        <div className={"gp-badge-stack"}><span className={"gp-badge gp-badge--promo"}>Special Christmas</span><span className={"gp-badge gp-badge--burgundy"}>TOP SELLER</span></div>
        <button type="button" className={"gp-wishlist"} aria-label="Añadir a favoritos">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
          </svg>
        </button>
      </div>
      <a aria-hidden="true" className={"gp-product-media"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
        <picture>
          <source srcSet="/site-assets/22a3b13aa73d25da.webp" type="image/webp" />
          <img src="/site-assets/b544caa2bbfc0bda.jpg" alt="Frasco de Colágeno de Gumpro, 60 gominolas" width="250" height="250" loading="lazy" />
        </picture>
        <div className={"gp-pt-overlay"}>
          <span className={"gp-pt gp-pt--lav"}>Frutos del Bosque</span>
        </div>
      </a>
      <div className={"gp-p-name"}><a href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica">Colágeno</a><span className={"gp-p-price"}>
                      26,90 €
                  </span></div>
      <a className={"gp-p-promo"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">2.º frasco al 50 % y 3×2</a>
      <div className={"gp-p-cat"}>Cabello, piel y uñas</div>
      <ul className={"gp-benefits"}>
        <li className={"gp-benefit"}>Piel firme y joven</li>
        <li className={"gp-benefit"}>Articulaciones Fuertes</li>
        <li className={"gp-benefit"}>Menos celulitis visible</li>
      </ul>
      <form method="post" className={"add-to-cart-or-refresh"}><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="1" /><input type="hidden" name="id_product_attribute" defaultValue="1" /><input type="hidden" name="qty" defaultValue="1" /><button type="submit" className={"gp-add-cart"} aria-label="Añadir Colágeno al carrito">{"\n        "}<span>Añadir al carrito</span>{"\n        "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n      "}</button></form>
    </article>
  );
}

function ImportedFooter() {
  return (
    <footer className={"footer"} id="footer">
      <div className={"footer-top"}>
        <div className={"footer-newsletter"} id="blockEmailSubscription_displayFooterBefore">
          <h3>Únete a los que ya se cuidan diferente.</h3>
          <p>Novedades, fórmulas nuevas y cero spam. Solo lo que importa.</p>
          <form className={"newsletter-form"} method="post"><input type="email" name="email" defaultValue="" placeholder="Tu dirección de email" required aria-label="Email para newsletter" /><button type="submit" name="submitNewsletter">Suscribirme</button><input type="hidden" name="blockHookName" defaultValue="displayFooterBefore" /><input type="hidden" name="action" defaultValue="0" /></form>
        </div>
        <div className={"\x70s-social-follow"}>
          <h4>Síguenos</h4>
          <ul />
        </div>
        <div className={"footer-hashtag"}>
          <div className={"footer-seal"}>
            <img src="/site-assets/41ecf2bc019c474d-ffafff6536c8992b5471e86e6bb29615.png" alt="GUMPRO NUTRITION SL" width="56" height="56" loading="lazy" />
          </div>
          <p className={"footer-hashtag-text"}>Para ti, #gumpro</p>
        </div>
      </div>
      <div className={"footer-columns"}>
        <div className={"footer-col"}>
          <h4 className={"footer-col-toggle"}>
            TIENDA
            <svg className={"footer-col-arrow"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className={"footer-col-list"}>
            <li>
              <a href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1">Colágeno</a>
            </li>
            <li>
              <a href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2">Triple Magnesio</a>
            </li>
            <li>
              <a href="/metabolismo/omega-3-gummies-corazon-cerebro-3">Omega 3</a>
            </li>
            <li>
              <a href="/energia/creatina-gummies-fuerza-rendimiento-5">Creatina</a>
            </li>
            <li>
              <a href="/antiedad/gvision-gominolas-areds-luteina-zinc-6">G-Vision</a>
            </li>
            <li>
              <a href="/3-productos">Ver todos</a>
            </li>
          </ul>
        </div>
        <div className={"footer-col"}>
          <h4 className={"footer-col-toggle"}>
            SOBRE GUMPRO
            <svg className={"footer-col-arrow"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className={"footer-col-list"}>
            <li>
              <a href="/nuestra-historia-7">Nuestra historia</a>
            </li>
            <li>
              <a href="/id-y-calidad-9">Nuestra fórmula</a>
            </li>
            <li>
              <a href="/blog">Blog</a>
            </li>
          </ul>
        </div>
        <div className={"footer-col"}>
          <h4 className={"footer-col-toggle"}>
            AYUDA
            <svg className={"footer-col-arrow"} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className={"footer-col-list"}>
            <li>
              <a href="/mi-cuenta">Tu cuenta</a>
            </li>
            <li>
              <a href="/envios-y-devoluciones-1">Envíos y devoluciones</a>
            </li>
            <li>
              <a href="/derecho-desistimiento-5">Derecho de desistimiento</a>
            </li>
            <li>
              <a href="/politica-de-suscripciones-6">Suscripciones</a>
            </li>
            <li>
              <a href="/contactenos">Contacto</a>
            </li>
          </ul>
        </div>
      </div>
      <div className={"footer-social"}><a aria-label="Instagram" href="https://instagram.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>{"\n    "}</a><a aria-label="TikTok" href="https://tiktok.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>{"\n    "}</a><a aria-label="Pinterest" href="https://pinterest.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" /></svg>{"\n    "}</a><a aria-label="YouTube" href="https://youtube.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="#3B233D" /></svg>{"\n    "}</a></div>
      <div className={"footer-legal"}>
        <p className={"footer-legal-text"}>
          © 2026, GUMPRO NUTRITION SL ·
          <a href="/politica-privacidad-3">Política de privacidad</a> ·
          <a href="/aviso-legal-2">Aviso legal</a> ·
          <a href="/politica-cookies-4">Política de cookies</a> ·
          <a href="/envios-y-devoluciones-1">Envíos y devoluciones</a></p>
        <div className={"footer-payments"}><span>Visa</span><span>Mastercard</span><span>Bizum</span></div>
      </div>
    </footer>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}

function subscribeMobile(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}
