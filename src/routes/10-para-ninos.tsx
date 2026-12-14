import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/10-para-ninos.css?raw";

export const Route = createFileRoute("/10-para-ninos")({
  head: () => ({ meta: [{ title: "Gominolas y vitaminas para niños · Crecimiento y defensas | Gumpro" }] }),
  staticData: { importedDocument: { html: { "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-left-column page-category tax-display-enabled category-id-10 category-para-ninos category-id-parent-3 category-depth-level-3", "id": "category" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <header className={importedViewportWidth <= 767 ? "header is-open" : "header"} id="header">
        <ImportedNav />
      </header>
      <div id="sideCartOverlay" className={"side-cart-overlay"} aria-hidden="true" />
      <aside id="sideCart" className={"side-cart"} role="dialog" aria-modal="true" aria-label="Carrito de compra">
        <div id="sideCartInner" className={"side-cart-inner"}>
          <div className={"side-cart-header"}>
            <p className={"side-cart-title"}>
              Mi carrito
                    </p>
            <button id="sideCartClose" className={"side-cart-close"} type="button" aria-label="Cerrar carrito">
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
            <a className={"side-cart-continue-btn"} href="/">Seguir comprando</a>
          </div>
        </div>
      </aside>
      <main id="wrapper" className={"wrapper"}>
        <a className={"gp-promo-band gp-promo-band--cd"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className={"gp-promo-band__name"}>Special Christmas</span>{"\n        "}<span className={"gp-promo-band__txt"}><span className={"gp-promo-band__prod"}>Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className={"gp-promo-band__cd"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className={"gp-promo-band__cta"}><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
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
                    <span aria-current="page">Para niños</span>
                  </li>
                </ol>
              </nav>
              <header className={"gp2cat__cab"}>
                <h1 className={"gp2cat__titulo"}>Para niños</h1>
                <div className={"gp2cat__desc"}>
                  <p>Apoya el crecimiento y bienestar de tus hijos con nuestras <strong>gummies para niños</strong>. Una forma divertida, segura y deliciosa de asegurar que reciban todos los nutrientes esenciales para su desarrollo, con fórmulas adaptadas específicamente a sus necesidades.</p>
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
                    <a href="/5-antiedad">Antiedad<span aria-hidden="true">2</span></a>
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
                  <li>
                    <a aria-current="page" className={"is-on"} href="#">Para niños<span aria-hidden="true">0</span></a>
                  </li>
                </ul>
              </nav>
              <p className={"gp2-sr"} aria-live="polite" aria-atomic="true" id="gp2cat-anuncio" />
              <div className={"gp2cat__cuerpo"}>
                <aside className={"gp-filters gp2cat__filtros"} id="gp2cat-filtros" aria-labelledby="gp2cat-filtros-t">
                  <div className={"gp-drawer-grabber"} aria-hidden="true" />
                  <div className={"gp-drawer-head"}>
                    <h2 id="gp2cat-filtros-t">Filtros</h2>
                    <button type="button" className={"gp-drawer-close js-gp-close-filters"} aria-label="Cerrar los filtros">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                        <path d="M6 6l12 12M18 6 6 18" />
                      </svg>
                    </button>
                  </div>
                  <div className={"gp-drawer-body"}>
                    <div id="search_filters" style={{ display: "none" }} />
                  </div>
                  <div className={"gp-drawer-footer"}>
                    <button type="button" className={"gp-btn-dark js-gp-close-filters"}>Ver <span className={"js-gp2-total"}>0</span>{" "}<span className={"js-gp2-total-txt"}>fórmulas</span></button>
                  </div>
                </aside>
                <div className={"gp-grid-wrap gp2cat__rejilla"}>
                  <div id="js-product-list-header" />
                  <div id="js-product-list-top" className={"gp2cat__barra"}>
                    <div className={"gp2cat__acciones"}>
                      <button type="button" className={"gp2cat__btn js-gp-open-filters"} aria-controls="gp2cat-filtros" aria-expanded="false" aria-label="Filtros">{"\n        "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>{"\n        "}<span>Filtros</span><span className={"gp2cat__n js-gp2-nfiltros"} hidden>0</span>{"\n      "}</button>
                      <div className={"gp2cat__orden"}>
                        <label htmlFor="gp2cat-orden" className={"gp2cat__orden-txt"} id="bb-customSelect-yAK4f-label">Ordenar</label>
                        <div className={"bb-custom-select-container bb-customSelect"}>
                          <span className={"bb-custom-select-opener"} role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-yAK4f-panel" aria-activedescendant="bb-customSelect-yAK4f-selectedOption" aria-labelledby="bb-customSelect-yAK4f-label" tabIndex={0}>
                            <span>Relevancia</span>
                          </span>
                          <select id="gp2cat-orden" className={"js-gp-sort-select js-gp2-orden"} tabIndex={-1} defaultValue="https://gumpro.es/10-para-ninos?order=product.position.asc">
                            <option value="https://gumpro.es/10-para-ninos?order=product.position.asc" selected>Relevancia</option>
                            <option value="https://gumpro.es/10-para-ninos?order=product.sales.desc">Más vendidos</option>
                          </select>
                          <div id="bb-customSelect-yAK4f-panel" className={"bb-custom-select-panel"} role="listbox">
                            <div className={"bb-custom-select-option bb-is-selected bb-has-focus"} role="option" id="bb-customSelect-yAK4f-selectedOption">Relevancia</div>
                            <div className={"bb-custom-select-option"} role="option">Más vendidos</div>
                          </div>
                        </div>
                        <svg className={"gp2cat__orden-flecha"} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </div>
                    </div>
                    <p className={"gp2cat__total"}><b>0</b> fórmulas</p>
                  </div>
                  <section id="js-active-search-filters" className={"hide gp2cat__activos--vacio"} aria-label="Filtros aplicados" />
                  <div id="js-product-list">
                    <div className={"gp2cat__vacio"}>
                      <svg className={"gp2cat__vacio-ico"} width="44" height="44" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <circle cx="15" cy="12" r="5" />
                        <circle cx="33" cy="12" r="5" />
                        <path d="M24 14c-7 0-12 5-12 11 0 2 .6 3.8 1.6 5.3C11.4 32.4 10 35 10 38c0 3.3 2.7 6 6 6 2.3 0 4.3-1.3 5.3-3.2.9.2 1.8.2 2.7.2s1.8 0 2.7-.2c1 1.9 3 3.2 5.3 3.2 3.3 0 6-2.7 6-6 0-3-1.4-5.6-3.6-7.7 1-1.5 1.6-3.3 1.6-5.3 0-6-5-11-12-11z" />
                      </svg>
                      <p className={"gp2cat__vacio-t gp2cat__vacio--filtros"}>Ninguna fórmula encaja con esos filtros.</p>
                      <p className={"gp2cat__vacio-t gp2cat__vacio--sin"}>Aquí todavía no hay fórmulas.</p>
                      <p className={"gp2cat__vacio-s gp2cat__vacio--filtros"}>Quita alguno y vuelve a probar, o míralas todas.</p>
                      <p className={"gp2cat__vacio-s gp2cat__vacio--sin"}>Mientras, echa un vistazo a las que ya puedes pedir.</p>
                      <div className={"gp2cat__vacio-acc"}><button type="button" className={"gp2cat__vacio-quitar gp2cat__vacio--filtros js-gp2-quitar-filtros"}>Quitar filtros</button><a className={"gp2cat__vacio-todas"} href="/3-productos">Ver todas las fórmulas</a></div>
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
                      <h2>Gominolas y vitaminas para niños: crecimiento, defensas y desarrollo sin azúcar añadido</h2>
                      <p>"Mi hijo no come bien". "Otra vez resfriado en cuanto vuelve al cole". "Pasa el invierno entero medio enfermo". La culpa por no estar haciendo "todo lo posible" es uno de los pesos invisibles de la maternidad y la paternidad moderna. Conseguir que coman fruta y verdura ya es batalla diaria; tragar cápsulas o jarabes con sabor amargo, imposible. Por eso las cápsulas tradicionales son la peor opción para infancia. Nuestras <strong>gominolas para niños</strong> convierten el momento de cuidarse en un premio del día. Formuladas con criterio pediátrico y rigor científico, aportan los nutrientes clave para que crezcan fuertes, sanos y con defensas reales.</p>
                      <h2>Ingredientes formulados para infancia</h2>
                      <ul>
                        <li><strong>Vitamina C y D3:</strong> refuerzan las defensas naturales en cambios estacionales, vuelta al cole y temporada gripal. La vitamina D3 es especialmente importante en climas con poco sol invernal.</li>
                        <li><strong>Vitaminas del grupo B (B6, B9, B12):</strong> contribuyen al desarrollo cognitivo y al metabolismo energético normal.</li>
                        <li><strong>Calcio y vitamina D:</strong> apoyan el crecimiento óseo y la salud dental durante la fase de desarrollo.</li>
                        <li><strong>Zinc:</strong> función inmune normal, crecimiento celular y desarrollo cognitivo.</li>
                        <li><strong>Omega 3 (DHA):</strong> contribuye al desarrollo normal del cerebro y la visión.</li>
                        <li><strong>Sin colorantes artificiales</strong>, sin alérgenos comunes, sin azúcar añadido.</li>
                      </ul>
                      <h2>¿Mi hijo no come bien, debería darle vitaminas?</h2>
                      <p>Si tu hijo come variado aunque "poco", probablemente cubra necesidades básicas. Si rechaza grupos enteros (sin verduras, sin pescado, sin lácteos), un multivitamínico infantil es un seguro razonable mientras trabajas la alimentación. Las <strong>vitaminas para niños</strong> Gumpro están endulzadas con polialcoholes naturales (no sacarosa) y aromas de frutas: cuidamos sus dientes mientras cuidamos su salud. Suplementación limpia, segura y deliciosa: dejará de ser pelea, será premio.</p>
                      <h2>Preguntas frecuentes</h2>
                      <details>
                        <summary>¿Desde qué edad?</summary>
                        <p>Recomendado desde los 4 años en adelante. Para más pequeños, consulta con su pediatra.</p>
                      </details>
                      <details>
                        <summary>¿Cuántas al día?</summary>
                        <p>Sigue la dosis del envase. Importante: mantener fuera del alcance de los niños y supervisar la toma.</p>
                      </details>
                      <details>
                        <summary>¿Vitaminas para que crezcan altos?</summary>
                        <p>Genética + alimentación variada + actividad física + sueño son los pilares. La vitamina D y el calcio apoyan el crecimiento óseo, pero no hay suplemento que "cambie" la estatura genética.</p>
                      </details>
                      <details>
                        <summary>¿Vitamina D en invierno necesaria?</summary>
                        <p>España tiene déficit subclínico generalizado de vitamina D infantil durante meses sin sol. Suplementar entre octubre y abril es recomendación pediátrica común.</p>
                      </details>
                      <details>
                        <summary>¿Defensas bajas, qué dar?</summary>
                        <p>Vitamina C, D, zinc y descanso adecuado son la base. Los probióticos pueden ayudar si hay diarreas recurrentes.</p>
                      </details>
                      <details>
                        <summary>¿Tienen azúcar?</summary>
                        <p>Sin azúcar añadido. Endulzadas con polialcoholes naturales (xilitol/maltitol), de hecho beneficiosos para la flora dental.</p>
                      </details>
                      <details>
                        <summary>¿Mi hijo tiene TDAH, omega 3 ayuda?</summary>
                        <p>Los estudios muestran beneficio modesto del DHA en infancia con TDAH como complemento (no reemplazo) al tratamiento. Consulta con su pediatra.</p>
                      </details>
                      <h2>Por qué confiar en Gumpro</h2>
                      <p>Calidad farmacéutica española, formulación pediátrica revisada, sin alérgenos comunes ni colorantes artificiales. Conoce todo nuestro proceso de control en <a href="/id-y-calidad-9">I+D y calidad</a>.</p>
                      <div className={"seo-cta"}>
                        <p><strong>Suscríbete y ahorra un 10%</strong> en la rutina diaria de cuidado de tus peques.</p>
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
        <div className={"notify-modal-backdrop"} id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden>
          <div className={"notify-modal"}>
            <button type="button" className={"notify-modal-close"} id="notifyClose" aria-label="Cerrar">×</button>
            <div className={"notify-modal-content"} id="notifyModalContent">
              <h3 className={"notify-modal-title"} id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className={"notify-modal-product"} id="notifyProductName" />
              <p className={"notify-modal-desc"}>Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className={"notify-modal-form"} id="notifyForm" method="post" noValidate><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className={"notify-modal-gdpr"}>{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button type="submit" className={"notify-modal-submit"}>Avísame por email</button><p className={"notify-modal-msg"} id="notifyMsg" role="status" aria-live="polite" /></form>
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
      <div id="gumpro-cmp" className={"gumpro-cmp"} data-state="banner" aria-hidden="false" role="dialog" aria-labelledby="gumpro-cmp-title">
        <div className={"gumpro-cmp__banner"} role="region" aria-label="Aviso de cookies">
          <div className={"gumpro-cmp__inner"}>
            <div className={"gumpro-cmp__text"}>
              <h2 id="gumpro-cmp-title" className={"gumpro-cmp__title"}>Cuidamos tu privacidad</h2>
              <p className={"gumpro-cmp__desc"}>
                Usamos cookies propias y de terceros para mejorar tu experiencia, analizar tráfico y mostrar publicidad relevante. Puedes aceptar todas, rechazarlas o personalizar tu elección. Más info en nuestra <a className={"gumpro-cmp__link"} href="/politica-cookies-4">Política de cookies</a> y <a className={"gumpro-cmp__link"} href="/politica-privacidad-3">Política de privacidad</a>.
              </p>
            </div>
            <div className={"gumpro-cmp__actions"}><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--ghost"}>Preferencias</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--secondary"}>Rechazar todo</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--primary"}>Aceptar todo</button></div>
          </div>
        </div>
        <div className={"gumpro-cmp__modal"} role="dialog" aria-labelledby="gumpro-cmp-modal-title" aria-modal="true">
          <div className={"gumpro-cmp__modal-backdrop"} aria-hidden="true" />
          <div className={"gumpro-cmp__modal-dialog"}>
            <header className={"gumpro-cmp__modal-header"}>
              <h2 id="gumpro-cmp-modal-title" className={"gumpro-cmp__modal-title"}>Preferencias de cookies</h2>
              <button type="button" className={"gumpro-cmp__modal-close"} aria-label="Cerrar">×</button>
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
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
              <div className={"gumpro-cmp__category"}>
                <div className={"gumpro-cmp__category-head"}>
                  <div>
                    <h3 className={"gumpro-cmp__category-name"}>Marketing y publicidad</h3>
                    <p className={"gumpro-cmp__category-desc"}>Permiten medir campañas publicitarias y mostrarte anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
            </div>
            <footer className={"gumpro-cmp__modal-footer"}><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--ghost"}>Rechazar todo</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--primary"}>Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <a aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" className={"gp-wa is-oculto"} href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%3A%20" id="gp-wa" rel="noopener" style={{ "--gp-wa-sube": "0px" } as CSSProperties} target="_blank">{"\n    "}<span className={"gp-wa__btn"}><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className={"gp-wa__label"} aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div id="navOverlay" className={"navbar-overlay"} aria-hidden="true" />
      <ul className={"ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete"} id="ui-id-1" tabIndex={0} style={{ display: "none" }} />
    </>
  );
}

function ImportedNav() {
  return (
    <nav className={"navbar"} id="navbar" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":633}}"}>
      <a className={"navbar-logo"} href="/">
        <img src="/site-assets/99b6f324971da01f-256eb0f5112da5c4e6a434e67a1b4142.png" alt="GUMPRO NUTRITION SL" width="140" height="30" decoding="async" />
      </a>
      <div className={"navbar-menu"} id="navLinks">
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
              <li className={"category"}>
                <a href="/5-antiedad">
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
              <li className={"category current"}>
                <a href="#">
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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="322">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/10-para-ninos" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={"navbar-toggle"} id="navToggle" aria-label="Menú">
        <span />
        <span />
        <span />
      </button>
    </nav>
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
      <div className={"footer-social"}><a aria-label="Instagram" href="https://instagram.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>{"\n    "}</a><a aria-label="TikTok" href="https://tiktok.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>{"\n    "}</a><a aria-label="Pinterest" href="https://pinterest.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" /></svg>{"\n    "}</a><a aria-label="YouTube" href="https://youtube.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="var(--noche)" /></svg>{"\n    "}</a></div>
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
