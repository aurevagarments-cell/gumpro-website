import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/por-que-gominolas-8.css?raw";

export const Route = createFileRoute("/por-que-gominolas-8")({
  head: () => ({ meta: [{ title: "¿Por qué elegir Vitaminas en Gominolas? | Beneficios Gumpro" }] }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "cms-id-8", "data-site-import-responsive-incomplete": "class-range-state", "id": "cms" } } },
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
        <a className={"gp-promo-band gp-promo-band--cd"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className={"gp-promo-band__name"}>Special Christmas</span>{"\n        "}<span className={"gp-promo-band__txt"}><span className={"gp-promo-band__prod"}>Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className={"gp-promo-band__cd"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className={"gp-promo-band__cta"}><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className={"gp-promo-band-space"} aria-hidden="true" />
        <nav className={"gumpro-breadcrumb"} aria-label="Ruta de navegación">
          <ol>
            <li>
              <a href="/">
                <span>Inicio</span>
              </a>
            </li>
            <li>
              <a href="/content/category/2-nuestro-mundo">
                <span>NUESTRO MUNDO</span>
              </a>
            </li>
            <li>
              <span>Por qué gominolas · Más eficaces que cápsulas</span>
            </li>
          </ol>
        </nav>
        <div className={"\x63olumns-container container-fullwidth"}>
          <div id="center-column" className={"center-column page page--full-width"}>
            <div className={"gp2 gp2-cms gp2-cms--8"}>
              <nav className={"c-chap"} aria-label="Nuestro mundo">
                <span className={"c-chap__t"}>Nuestro mundo</span>
                <ol>
                  <li>
                    <a href="/nuestra-historia-7"><b>01</b>Nuestra historia</a>
                  </li>
                  <li>
                    <a aria-current="page" href="#"><b>02</b>Por qué gominolas</a>
                  </li>
                  <li>
                    <a href="/id-y-calidad-9"><b>03</b>I+D y calidad</a>
                  </li>
                </ol>
              </nav>
              <section className={"sec c-hero"} aria-labelledby="h-gominolas">
                <div className={"c-hero__txt"}>
                  <p className={"eyebrow rv in"}>Por qué gominolas</p>
                  <h1 className={"rv in"} style={{ "--i": "1" } as CSSProperties} id="h-gominolas">El suplemento que <span className={"grad"}>no tomas</span> no te sirve de nada.</h1>
                  <p className={"c-lead rv in"} style={{ "--i": "2" } as CSSProperties}>La única diferencia real entre conseguir resultados y no conseguirlos se llama <em>constancia</em>. Y la constancia no depende de tu fuerza de voluntad. Depende de que el formato no te ponga obstáculos.</p>
                  <ul className={"c-stats rv in"} style={{ "--i": "3" } as CSSProperties}>
                    <li>
                      <b>2×</b>
                      <span>Más absorción*</span>
                    </li>
                    <li className={"c-stats__s"}>
                      <b>p&lt;0,0001</b>
                      <span>Significancia</span>
                    </li>
                    <li>
                      <span className={"sr"}>31</span>
                      <b aria-hidden="true">31</b>
                      <span>Participantes, ensayo cruzado</span>
                    </li>
                  </ul>
                  <p className={"fine rv in"} style={{ "--i": "4" } as CSSProperties}>* Vitamina D3 en gominola frente a comprimido. <a href="#ciencia">Ver el estudio</a></p>
                </div>
                <figure className={"c-fig c-fig--hero rv in"} style={{ "--i": "1" } as CSSProperties}>
                  <picture className={"c-ph"}>
                    <source type="image/avif" srcSet="/site-assets/4ce70cf1115e1e0f.avif 640w, /site-assets/8a9dd0f2e1d0092b.avif 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <source type="image/webp" srcSet="/site-assets/8dcebcc9573f2211.webp 640w, /site-assets/6dd7f5375c788545.webp 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <img src="/site-assets/6dd7f5375c788545.webp" width="1100" height="1466" alt="Una mujer sonríe en la cocina con un café en la mano y un frasco de Colágeno de Gumpro en la encimera" fetchPriority="high" decoding="async" />
                  </picture>
                  <figcaption>
                    <span className={"c-q"}>Sin agua. Con el café en la mano.</span>
                  </figcaption>
                </figure>
              </section>
              <section className={"sec c-soft"} aria-labelledby="h-formato">
                <div className={"c-in c-split"}>
                  <div className={"c-split__txt"}>
                    <p className={"eyebrow rv in"}>El problema real</p>
                    <h2 className={"rv in"} id="h-formato">No es el producto. <span className={"grad"}>Es el formato.</span></h2>
                    <p className={"rv in"}>Llevas tiempo sabiendo que <strong>el colágeno, el magnesio y el omega 3 funcionan.</strong> Lo has leído. Lo has notado cuando has sido constante. El problema no es si funciona. El problema es que el formato actual hace que lo dejes.</p>
                    <p className={"rv in"}>Las cápsulas necesitan agua. Los polvos necesitan vaso, cuchara, tiempo y estómago para aguantar el olor. Los dos necesitan condiciones perfectas que <strong>no existen en una mañana real.</strong></p>
                    <blockquote className={"c-pull rv in"}>¿Resultado? <span className={"grad"}>El frasco acaba a medias.</span> La culpa se queda entera.</blockquote>
                  </div>
                  <figure className={"c-fig rv in"}>
                    <picture className={"c-ph"}>
                      <source type="image/avif" srcSet="/site-assets/8193d98dcc6b9b88.avif 640w, /site-assets/97531b792a0b9c84.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <source type="image/webp" srcSet="/site-assets/bf0f9d53b1342f37.webp 640w, /site-assets/7d8c00733b507167.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <img src="/site-assets/7d8c00733b507167.webp" width="1100" height="1466" alt="Botes de suplementos a medias olvidados al fondo de un armario de cocina" loading="lazy" decoding="async" />
                    </picture>
                    <figcaption>
                      <span className={"c-q"}>Al fondo del armario.</span>
                    </figcaption>
                  </figure>
                </div>
              </section>
              <ImportedSectionGominolasFrenteAPastillas />
              <ImportedSectionNoEsMagiaEs />
              <section className={"sec"} aria-labelledby="h-dato">
                <div className={"c-in"}>
                  <div className={"c-head c-head--c rv in"}>
                    <p className={"eyebrow"}>Lo que el dato implica</p>
                    <h2 id="h-dato">La constancia hace el resultado. El formato hace <span className={"grad"}>la constancia.</span></h2>
                    <p>Si el formato que más absorbe es también el que más apetece tomar cada día, el que no necesita agua, el que cabe en el bolso y se come en dos segundos, entonces ya no tienes que elegir entre <em>algo que funciona</em> y <em>algo llevadero</em>.</p>
                  </div>
                  <div className={"c-eq rv in"} role="img" aria-label="Antes, lo que funciona en la ciencia y lo que encaja en tu mañana iban por separado. Con Gumpro son la misma cosa.">
                    <div className={"c-eq__a"}>
                      <div className={"c-eq__t"}>
                        <small>Antes</small>
                        <span>Lo que <b>funciona</b> en la ciencia</span>
                      </div>
                    </div>
                    <div className={"c-eq__b"}>
                      <div className={"c-eq__t"}>
                        <small>Y por otro lado</small>
                        <span>Lo que <b>encaja</b> en tu mañana</span>
                      </div>
                    </div>
                    <div className={"c-eq__l"}>
                      <i />
                    </div>
                    <div className={"c-eq__ne"}>≠</div>
                    <div className={"c-eq__c"}>
                      <small>Con Gumpro</small>
                      <span>Son la misma cosa</span>
                    </div>
                  </div>
                  <p className={"c-eq__again-w"}>
                    <button type="button" className={"c-eq__again"}>Verlo otra vez</button>
                  </p>
                </div>
              </section>
              <ImportedSectionEn60A90 />
              <ImportedSectionOsitosGumproFrenteA />
              <ImportedSectionLoQueNosPreguntandel />
              <section className={"cta c-cta rv in"} aria-labelledby="h-cta8">
                <p className={"eyebrow"}>El siguiente paso</p>
                <h2 id="h-cta8">Empieza por la fórmula. Que la constancia venga sola.</h2>
                <p>Descubre la gama Gumpro: la misma seriedad que cualquier cápsula de referencia, en un formato que tu mañana real puede sostener.</p>
                <div className={"c-cta__b"}><a className={"btn white"} href="/3-productos">Ver los productos</a><a className={"btn c-line-w"} href="#gama">Comparar las fórmulas</a></div>
                <p className={"fine"}>En la ficha de cada fórmula puedes elegir la suscripción y ahorrar un 10 %. <a href="/politica-de-suscripciones-6">Cómo funciona</a></p>
              </section>
              <div id="formulas">
                <ImportedSectionCincoFRmulassinLetra />
              </div>
              <ImportedNav2 />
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
              <li className={"cms-page current"}>
                <a href="#">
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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="679">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/por-que-gominolas-8" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={"navbar-toggle"} id="navToggle" aria-label="Menú">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedSectionGominolasFrenteAPastillas() {
  return (
    <section className={"sec"} id="ciencia" aria-labelledby="h-ciencia">
      <div className={"c-in"}>
        <div className={"c-head c-head--row rv in"}>
          <div>
            <p className={"eyebrow"}>Lo que demuestra la ciencia</p>
            <h2 id="h-ciencia">Gominolas <span className={"grad"}>frente a</span> pastillas</h2>
          </div>
          <p>Existe la creencia de que las gominolas son la versión menor del suplemento. <em>Un estudio clínico publicado en Nutrients (2019) desmontó ese mito con datos.</em> Ensayo aleatorizado y cruzado con 31 participantes que comparó la absorción de vitamina D en formato gominola frente a pastilla estándar.</p>
        </div>
        <div className={"c-sci"}>
          <div className={"c-sci__chart rv in"}>
            <figure className={"chart"} aria-labelledby="chart-t">
              <figcaption>
                <div>
                  <b id="chart-t">Vitamina D3 en sangre tras una sola dosis</b>
                  <span>Aumento medio sobre el valor inicial, en ng/mL</span>
                </div>
                <ul className={"chart-key"}>
                  <li className={"k-g"}>Gominola</li>
                  <li className={"k-t"}>Comprimido</li>
                </ul>
              </figcaption>
              <div className={"plot"}>
                <div className={"plot-y"} aria-hidden="true">
                  <span style={{ bottom: "0%" }}>0</span>
                  <span style={{ bottom: "20%" }}>10</span>
                  <span style={{ bottom: "40%" }}>20</span>
                  <span style={{ bottom: "60%" }}>30</span>
                  <span style={{ bottom: "80%" }}>40</span>
                  <span style={{ bottom: "100%" }}>50</span>
                </div>
                <div className={"plot-box"}><svg className={"plot-grid"} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="0" y2="0" /><line x1="0" x2="100" y1="20" y2="20" /><line x1="0" x2="100" y1="40" y2="40" /><line x1="0" x2="100" y1="60" y2="60" /><line x1="0" x2="100" y1="80" y2="80" /><line x1="0" x2="100" y1="100" y2="100" /></svg><svg className={"plot-data"} viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Gráfica de líneas. Con la gominola la vitamina D3 en sangre sube hasta 43,5 ng/mL a las 10 horas; con el comprimido, hasta 19,8.">{"\n            "}<defs><linearGradient id="gpArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--naranja-base)" stopOpacity=".16" /><stop offset="1" stopColor="var(--naranja-base)" stopOpacity="0" /></linearGradient></defs>{"\n            "}<polygon className={"area"} points="0,100.00 6.25,67.20 12.5,26.60 20.833,13.00 50,40.20 100,69.20 100,100 0,100" />{"\n            "}<polyline className={"ln-t"} points="0,100.00 6.25,87.80 12.5,67.40 20.833,60.40 50,71.20 100,84.40" />{"\n            "}<polyline className={"ln-g"} points="0,100.00 6.25,67.20 12.5,26.60 20.833,13.00 50,40.20 100,69.20" />{"\n          "}</svg><i className={"dot t"} style={{ left: "6.25%", bottom: "12.2%" }} /><i className={"dot t"} style={{ left: "12.5%", bottom: "32.6%" }} /><i className={"dot t on"} style={{ left: "20.833%", bottom: "39.6%" }} /><i className={"dot t"} style={{ left: "50%", bottom: "28.8%" }} /><i className={"dot t"} style={{ left: "100%", bottom: "15.6%" }} /><i className={"dot g"} style={{ left: "6.25%", bottom: "32.8%" }} /><i className={"dot g"} style={{ left: "12.5%", bottom: "73.4%" }} /><i className={"dot g on"} style={{ left: "20.833%", bottom: "87%" }} /><i className={"dot g"} style={{ left: "50%", bottom: "59.8%" }} /><i className={"dot g"} style={{ left: "100%", bottom: "30.8%" }} /><span className={"lab"} style={{ left: "20.833%", bottom: "calc(87% + 12px)" }}>43,5</span><span className={"lab"} style={{ left: "20.833%", bottom: "calc(39.6% + 12px)" }}>19,8</span><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "0%", width: "9.375%" }} data-g="16,4" data-t="6,1" aria-label="A las 3 horas: gominola 16,4 ng/mL, comprimido 6,1 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "9.375%", width: "7.292%" }} data-g="36,7" data-t="16,3" aria-label="A las 6 horas: gominola 36,7 ng/mL, comprimido 16,3 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "16.667%", width: "18.75%" }} data-g="43,5" data-t="19,8" aria-label="A las 10 horas: gominola 43,5 ng/mL, comprimido 19,8 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "35.417%", width: "39.583%" }} data-g="29,9" data-t="14,4" aria-label="A las 24 horas: gominola 29,9 ng/mL, comprimido 14,4 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "75%", width: "25%" }} data-g="15,4" data-t="7,8" aria-label="A las 48 horas: gominola 15,4 ng/mL, comprimido 7,8 ng/mL" /><i className={"cross"} style={{ left: "20.833%" }} /></div>
                <div className={"plot-x"} aria-hidden="true">
                  <span style={{ left: "0%" }}>0</span>
                  <span style={{ left: "6.25%" }}>3</span>
                  <span style={{ left: "12.5%" }}>6</span>
                  <span style={{ left: "20.833%" }}>10</span>
                  <span style={{ left: "50%" }}>24</span>
                  <span style={{ left: "100%" }}>48 h</span>
                </div>
              </div>
              <p className={"plot-xt"} aria-hidden="true">Horas después de tomarla</p>
              <div className={"pick"}>
                <div className={"pick-h"} role="group" aria-label="Elige una hora para leer los dos valores">
                  <button type="button" data-i="0" aria-pressed="false">3 h</button>
                  <button type="button" data-i="1" aria-pressed="false">6 h</button>
                  <button type="button" data-i="2" aria-pressed="true" className={"on"}>10 h</button>
                  <button type="button" data-i="3" aria-pressed="false">24 h</button>
                  <button type="button" data-i="4" aria-pressed="false">48 h</button>
                </div>
                <p className={"pick-out"} role="status">
                  <span className={"po-h"} id="po-h">A las 10 horas</span>
                  <span className={"po-v"}><i className={"kg"} /><b id="po-g">43,5</b> gominola</span>
                  <span className={"po-v"}><i className={"kt"} /><b id="po-t">19,8</b> comprimido</span>
                  <span className={"po-x"}><b id="po-x">2,2 veces</b> más con la gominola</span>
                </p>
              </div>
              <details className={"sci-data"}>
                <summary>Ver los datos en tabla</summary>
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Horas tras la dosis</th>
                      <th scope="col">Gominola</th>
                      <th scope="col">Comprimido</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">3 h</th>
                      <td>16,4 ng/mL</td>
                      <td>6,1 ng/mL</td>
                    </tr>
                    <tr>
                      <th scope="row">6 h</th>
                      <td>36,7 ng/mL</td>
                      <td>16,3 ng/mL</td>
                    </tr>
                    <tr>
                      <th scope="row">10 h</th>
                      <td>43,5 ng/mL</td>
                      <td>19,8 ng/mL</td>
                    </tr>
                    <tr>
                      <th scope="row">24 h</th>
                      <td>29,9 ng/mL</td>
                      <td>14,4 ng/mL</td>
                    </tr>
                    <tr>
                      <th scope="row">48 h</th>
                      <td>15,4 ng/mL</td>
                      <td>7,8 ng/mL</td>
                    </tr>
                  </tbody>
                </table>
              </details>
            </figure>
          </div>
          <ul className={"c-data"}>
            <li className={"rv in"} style={{ "--i": "1" } as CSSProperties}>
              <p className={"c-data__k"}>Pico máximo · Cmax</p>
              <div className={"c-bar g"} style={{ "--v": "1" } as CSSProperties}>
                <span>Gominola</span>
                <b>47,3</b>
                <i />
              </div>
              <div className={"c-bar"} style={{ "--v": ".495" } as CSSProperties}>
                <span>Pastilla</span>
                <b>23,4</b>
                <i />
              </div>
              <p className={"c-data__u"}>ng/mL</p>
            </li>
            <li className={"rv in"} style={{ "--i": "2" } as CSSProperties}>
              <p className={"c-data__k"}>Absorción acumulada · AUC</p>
              <div className={"c-bar g"} style={{ "--v": "1" } as CSSProperties}>
                <span>Gominola</span>
                <b>1.474</b>
                <i />
              </div>
              <div className={"c-bar"} style={{ "--v": ".525" } as CSSProperties}>
                <span>Pastilla</span>
                <b>774</b>
                <i />
              </div>
              <p className={"c-data__u"}>ng·h/mL · prácticamente el doble</p>
            </li>
            <li className={"rv c-data__d in"} style={{ "--i": "3" } as CSSProperties}>
              <p className={"c-data__k"}>Diseño del ensayo</p>
              <p className={"c-data__big"}><span className={"sr"}>31</span><b aria-hidden="true">31</b> participantes</p>
              <p className={"c-data__u"}>Aleatorizado y cruzado: cada persona tomó los dos formatos, así que se compara consigo misma.</p>
            </li>
          </ul>
        </div>
        <p className={"fine sci-src"}>Wagner CL y otros. «Bioequivalence Studies of Vitamin D Gummies and Tablets in Healthy Adults». <i>Nutrients</i> 2019; 11(5): 1023. Ensayo cruzado con 31 adultos y una dosis única de 20.000 UI de vitamina D3. El estudio comparó gominolas y comprimidos de vitamina D3 de otras marcas: mide el formato, no es un ensayo de las gominolas Gumpro.</p>
      </div>
    </section>
  );
}

function ImportedSectionNoEsMagiaEs() {
  return (
    <section className={"sec c-soft"} aria-labelledby="h-enzimas">
      <div className={"c-in"}>
        <div className={"c-head c-head--row rv in"}>
          <div>
            <p className={"eyebrow"}>El motivo es fisiológico</p>
            <h2 id="h-enzimas">No es magia. <span className={"grad"}>Es enzimas.</span></h2>
          </div>
          <p>El formato masticable activa la producción de <strong>enzimas digestivas desde el primer contacto en la boca</strong>. La absorción empieza antes. Y cuando la fórmula es seria, sin rellenos que interfieran y con activos en sus formas más biodisponibles, el vehículo gominola <em>no penaliza en nada</em>. Al contrario.</p>
        </div>
        <div className={"c-path rv in"}>
          <div className={"c-path__track"} aria-hidden="true">
            <i />
          </div>
          <ol className={"c-path__l"}>
            <li><span className={"c-path__i"} aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M6 13c3-4 17-4 20 0-2 7-6 11-10 11S8 20 6 13z" /><path d="M6 13c4 3 16 3 20 0" /><path d="M12 14.5v2.5M16 15v2.5M20 14.5v2.5" /></svg></span><span className={"c-path__n"}>1</span><h3>Masticación</h3><p>El acto de masticar libera amilasa y lipasa salivales. La digestión empieza en la boca, no en el estómago.</p></li>
            <li><span className={"c-path__i"} aria-hidden="true"><svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="5" /><circle cx="6.5" cy="9" r="1.6" /><circle cx="25" cy="8" r="2" /><circle cx="26" cy="22" r="1.5" /><circle cx="8" cy="24" r="2.2" /><circle cx="16" cy="4.5" r="1.2" /></svg></span><span className={"c-path__n"}>2</span><h3>Disolución temprana</h3><p>La matriz gominola se fragmenta y dispersa los activos antes de llegar al duodeno. La cápsula tiene que abrirse primero.</p></li>
            <li><span className={"c-path__i"} aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M3 26h26" /><path d="M6 26v-9a2.5 2.5 0 0 1 5 0v9M13.5 26v-12a2.5 2.5 0 0 1 5 0v12M21 26v-9a2.5 2.5 0 0 1 5 0v9" /><path d="M16 4v5M13.5 6.5 16 9l2.5-2.5" /></svg></span><span className={"c-path__n"}>3</span><h3>Absorción intestinal</h3><p>Con activos bien dispersados y enzimas ya activas, la mucosa intestinal absorbe más cantidad del nutriente y más rápido.</p></li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionEn60A90() {
  return (
    <section className={"sec dark c-tl-sec"} aria-labelledby="h-recorrido">
      <div className={"c-in c-tlw"}>
        <div className={"c-tlw__side"}>
          <p className={"eyebrow rv in"}>El recorrido real</p>
          <h2 className={"rv in"} id="h-recorrido">En 60 a 90 días de constancia, <span className={"grad"}>los resultados hablan.</span></h2>
          <p className={"rv in"}>Las personas que empiezan con Gumpro no lo dejan. No porque les obliguemos, sino porque <strong>no duele hacerlo</strong>. Esto es lo que ocurre cuando el formato deja de ser un obstáculo.</p>
          <figure className={"c-fig c-tlfig rv in"}>
            <picture className={"c-ph"}>
              <source type="image/avif" srcSet="/site-assets/da7afa7cbefee280.avif 640w, /site-assets/716564a3d925bcb7.avif 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
              <source type="image/webp" srcSet="/site-assets/7978b616ffde4643.webp 640w, /site-assets/5f9910436fa08835.webp 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
              <img src="/site-assets/5f9910436fa08835.webp" width="1100" height="1466" alt="Un hombre se estira junto a la ventana al amanecer con un frasco de Gumpro en el alféizar" loading="lazy" decoding="async" />
            </picture>
            <figcaption className={"c-tlb"} aria-hidden="true">
              <div className={"c-tlb__bear"}>
                <div className={"fillbear c-fb wave"}><img className={"fb-ghost"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"fb-line"} src="/site-assets/0470be691572e9db.webp" width="680" height="800" loading="lazy" alt="" /><div className={"fb-liquid"} style={{ transform: "translateY(calc(100% - 26px))" }}><div className={"fb-in"} style={{ transform: "translateY(calc(-100% + 26px))" }}><img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div><div className={"fb-band"}><div className={"fb-in"} style={{ transform: "translateY(calc(-100% + 26px))" }}><img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className={"fb-bub b1"} /><i className={"fb-bub b2"} /><i className={"fb-bub b3"} /></div></div>
              </div>
              <span className={"c-tlb__t"}>
                <small>Constancia</small>
                <b className={"c-q"}>Día 1–7</b>
              </span>
            </figcaption>
          </figure>
        </div>
        <ol className={"c-tl"} data-live="" style={{ "--p": "1.000" } as CSSProperties}>
          <li className={"on"}>
            <span className={"c-tl__d"}>Día 1–7</span>
            <h3>Adaptación</h3>
            <p>El cuerpo recibe el activo en su forma más biodisponible. <strong>El hábito empieza a fijarse</strong> sin fricción.</p>
          </li>
          <li className={"on"}>
            <span className={"c-tl__d"}>Día 30</span>
            <h3>Primeros signos</h3>
            <p>Se notan cambios sutiles: <strong>energía estable, mejor descanso, piel</strong> con mejor textura.</p>
          </li>
          <li className={"on"}>
            <span className={"c-tl__d"}>Día 60</span>
            <h3>Consolidación</h3>
            <p>Los efectos se acumulan. <strong>El cuerpo responde de forma sostenida</strong>. La rutina es automatismo.</p>
          </li>
          <li className={"on"}>
            <span className={"c-tl__d"}>Día 90</span>
            <h3>Resultados</h3>
            <p>Resultados visibles. <strong>Cabello, piel, articulaciones, descanso, energía.</strong> La diferencia es constancia.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionOsitosGumproFrenteA() {
  return (
    <section className={"sec"} aria-labelledby="h-cara">
      <div className={"c-in c-vsw"}>
        <div className={"c-vsw__t"}>
          <div className={"c-head rv in"}>
            <p className={"eyebrow"}>Cara a cara</p>
            <h2 id="h-cara">Ositos Gumpro <span className={"grad"}>frente a</span> cápsulas y polvos</h2>
          </div>
          <div className={"c-vs-wrap rv in"}>
            <table className={"c-vs"} role="table">
              <caption className={"sr"}>Cápsula o polvo frente a los ositos de Gumpro</caption>
              <thead role="rowgroup">
                <tr role="row">
                  <th scope="col" role="columnheader">
                    <span className={"sr"}>Característica</span>
                  </th>
                  <th scope="col" role="columnheader">Cápsula o polvo</th>
                  <th scope="col" role="columnheader" className={"c-vs__g"}>Gumpro</th>
                </tr>
              </thead>
              <tbody role="rowgroup">
                <tr role="row">
                  <th scope="row" role="rowheader">Necesita agua</th>
                  <td role="cell"><i aria-hidden="true" className={"c-x"} />Sí, siempre</td>
                  <td role="cell" className={"c-vs__g"}><i aria-hidden="true" className={"c-ok"} />No</td>
                </tr>
                <tr role="row">
                  <th scope="row" role="rowheader">Tiempo de toma</th>
                  <td role="cell"><i aria-hidden="true" className={"c-x"} />1–5 min</td>
                  <td role="cell" className={"c-vs__g"}><i aria-hidden="true" className={"c-ok"} />2 segundos</td>
                </tr>
                <tr role="row">
                  <th scope="row" role="rowheader">Sabor y olor</th>
                  <td role="cell"><i aria-hidden="true" className={"c-x"} />Medicinal o forzado</td>
                  <td role="cell" className={"c-vs__g"}><i aria-hidden="true" className={"c-ok"} />Sabor a fruta</td>
                </tr>
                <tr role="row">
                  <th scope="row" role="rowheader">Pico de absorción de vitamina D*</th>
                  <td role="cell"><i aria-hidden="true" className={"c-x"} />23,4 ng/mL</td>
                  <td role="cell" className={"c-vs__g"}><i aria-hidden="true" className={"c-ok"} />47,3 ng/mL</td>
                </tr>
                <tr role="row">
                  <th scope="row" role="rowheader">Tasa de abandono</th>
                  <td role="cell"><i aria-hidden="true" className={"c-x"} />Alta (botes a medias)</td>
                  <td role="cell" className={"c-vs__g"}><i aria-hidden="true" className={"c-ok"} />Constancia real</td>
                </tr>
              </tbody>
            </table>
            <p className={"fine"}>* Gominola frente a comprimido de vitamina D3 (Nutrients, 2019). <a href="#ciencia">Ver el estudio</a></p>
          </div>
        </div>
        <figure className={"c-fig rv in"} style={{ "--i": "1" } as CSSProperties}>
          <picture className={"c-ph"}>
            <source type="image/avif" srcSet="/site-assets/585cedf5354900a1.avif 640w, /site-assets/e907ed4791101f90.avif 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
            <source type="image/webp" srcSet="/site-assets/330f00691fbd6556.webp 640w, /site-assets/527e13117b976edb.webp 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
            <img src="/site-assets/527e13117b976edb.webp" width="1100" height="1466" alt="Un hombre sonríe sentado en la esterilla después de entrenar y coge un osito de un frasco de Gumpro Creatina" loading="lazy" decoding="async" />
          </picture>
          <figcaption>
            <span className={"c-q"}>Dos segundos después de entrenar.</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function ImportedSectionLoQueNosPreguntandel() {
  return (
    <section className={"sec faq"} id="dudas" aria-labelledby="h-dudas">
      <div className={"faq-grid"}>
        <div className={"faq-side"}>
          <p className={"eyebrow"}>Sin rodeos</p>
          <h2 id="h-dudas">Lo que nos preguntan<br /><span className={"grad"}>del formato.</span></h2>
          <p className={"faq-lead"}>Respuestas cortas. Si la tuya no está, <a href="/contactenos">escríbenos</a>.</p>
          <div className={"faq-card"}>
            <img className={"hz"} src="/site-assets/006581eaba76990a.webp" width="800" height="1000" loading="lazy" alt="Frasco de Colágeno de Gumpro" />
            <div>
              <b>30 días para probarlo</b>
              <span>Si no te convence, te devolvemos el dinero. También con el frasco abierto.</span>
              <a className={"btn buy sm"} href="#formulas">Elige tu fórmula</a>
            </div>
          </div>
        </div>
        <div className={"faq-list"}>
          <details open {...({ name: "faq" } as any)}>
            <summary>¿Una gominola puede llevar lo mismo que una cápsula?</summary>
            <p>Depende de la fórmula. Muchas gominolas de colágeno se quedan en 200 o 500 mg; nuestro Colágeno lleva 2.000 mg por toma. En todos nuestros frascos la dosis va escrita en grande, así que puedes comparar etiquetas.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿No será una chuche con buen marketing?</summary>
            <p>Es lo que pensaríamos nosotros. Por eso empezamos por la fórmula y después conseguimos que supiera bien. Y cada lote pasa por un laboratorio externo independiente antes de salir.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>Me cuesta tragar cápsulas. ¿Esto es más fácil?</summary>
            <p>Sí. Se mastica como una gominola y sabe a fruta.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Lleva azúcar?</summary>
            <p>Nuestro Colágeno está endulzado con edulcorantes (maltitol y sucralosa), como indica su etiqueta. Un consumo excesivo puede producir efectos laxantes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuántas tengo que tomar?</summary>
            <p>Dos ositos al día; tres en Creatina. No necesitas agua y puedes tomarlos a la hora que quieras. Cada frasco dura un mes.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionCincoFRmulassinLetra() {
  return (
    <section className={"sec story"} id="gama" aria-labelledby="h-gama">
      <div className={"story-in"}>
        <p className={"eyebrow"}>La diferencia está en la etiqueta</p>
        <h2 id="h-gama">Cinco fórmulas<br /><span className={"soft"}>sin letra pequeña.</span></h2>
        <div className={"tabs"} role="tablist" aria-label="Fórmulas"><button role="tab" id="t0" aria-controls="panel" aria-selected="true" className={"on"}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1}>Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1}>Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1}>Rendimiento</button><button role="tab" id="t4" aria-controls="panel" aria-selected="false" tabIndex={-1}>Visión</button></div>
        <div className={"story-grid"} id="panel" role="tabpanel" aria-labelledby="t0">
          <div className={"fb-col"}>
            <div className={"fillbear"} id="f-bear" aria-hidden="true"><img className={"fb-ghost"} id="f-ghost" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"fb-line"} id="f-line" src="/site-assets/0470be691572e9db.webp" width="680" height="800" loading="lazy" alt="" /><div className={"fb-liquid"} style={{ transform: "translateY(calc(0% - 26px))" }}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img id="f-img" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div><div className={"fb-band"}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img id="f-img2" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className={"fb-bub b1"} /><i className={"fb-bub b2"} /><i className={"fb-bub b3"} /></div></div>
            <p className={"fb-dose"}>
              <b id="f-num">2.000 mg</b>
              <span id="f-unit">de colágeno en 2 ositos</span>
            </p>
          </div>
          <div className={"story-copy"}>
            <p className={"avail"} id="f-av">Frutos del bosque · En casa en 24 h</p>
            <h3 id="f-name">Colágeno</h3>
            <p className={"claim"} id="f-claim">El zinc contribuye al mantenimiento del cabello, de las uñas y de la piel en condiciones normales.</p>
            <ul className={"facts"} id="f-facts">
              <li><b>60</b>ositos por frasco</li>
              <li><b>2</b>al día</li>
              <li><b>30</b>días por frasco</li>
            </ul>
            <p className={"story-buy"} id="f-cta">
              <span className={"price"}>26,90 €</span>
              <a className={"btn white sm"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1">Ver Colágeno</a>
            </p>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">Activo</th>
                <th scope="col" id="f-dose">Por 2 ositos</th>
                <th scope="col">% VRN</th>
              </tr>
            </thead>
            <tbody id="f-rows">
              <tr>
                <th scope="row">Péptidos de colágeno hidrolizado</th>
                <td>2.000 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Magnesio</th>
                <td>120 mg</td>
                <td>32 %</td>
              </tr>
              <tr>
                <th scope="row">Ácido hialurónico</th>
                <td>100 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Vitamina C</th>
                <td>80 mg</td>
                <td>100 %</td>
              </tr>
              <tr>
                <th scope="row">Coenzima Q10</th>
                <td>30 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Zinc</th>
                <td>25 mg</td>
                <td>250 %</td>
              </tr>
              <tr>
                <th scope="row">Vitamina A</th>
                <td>300 µg</td>
                <td>38 %</td>
              </tr>
              <tr>
                <th scope="row">Vitamina D3</th>
                <td>100 µg</td>
                <td>2.000 %</td>
              </tr>
              <tr>
                <th scope="row">Biotina</th>
                <td>30 µg</td>
                <td>60 %</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={"fine"}>VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
      </div>
    </section>
  );
}

function ImportedNav2() {
  return (
    <nav className={"sec c-next"} aria-labelledby="h-next">
      <div className={"c-in"}>
        <p className={"eyebrow"} id="h-next">Sigue leyendo</p>
        <ul className={"c-next__l"}>
          <li className={"rv in"} style={{ "--i": "0" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":9720}}"}>
            <a className={"c-next__c"} href="/id-y-calidad-9">{"\n            "}<picture className={"c-ph"}>{"\n  "}<source type="image/avif" srcSet="/site-assets/26f5dbb5113b0e8b.avif 640w, /site-assets/6351a91e46a7b493.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/cddbb6bfb940c707.webp 640w, /site-assets/edaa056352850e3e.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/edaa056352850e3e.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className={"c-next__k"}>03 · I+D y calidad</span>{"\n            "}<b className={"c-next__h"}>Obsesionados con lo que hay dentro.</b>{"\n            "}<span className={"c-next__go"} aria-hidden="true">Leer</span>{"\n          "}</a>
          </li>
          <li className={"rv in"} style={{ "--i": "1" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":9720}}"}>
            <a className={"c-next__c"} href="/nuestra-historia-7">{"\n            "}<picture className={"c-ph"}>{"\n  "}<source type="image/avif" srcSet="/site-assets/6cfd39ef4380c397.avif 640w, /site-assets/23fbfb5ca4bf22d5.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/52548081455ce8cf.webp 640w, /site-assets/f3dec99aeaba9aa1.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/f3dec99aeaba9aa1.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className={"c-next__k"}>01 · Nuestra historia</span>{"\n            "}<b className={"c-next__h"}>Algunas marcas nacen de una idea. Esta nació de escuchar.</b>{"\n            "}<span className={"c-next__go"} aria-hidden="true">Leer</span>{"\n          "}</a>
          </li>
        </ul>
      </div>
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
