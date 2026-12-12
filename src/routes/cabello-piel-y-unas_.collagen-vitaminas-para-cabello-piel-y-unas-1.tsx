import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useImportedShell, useImportedNotify } from "../lib/imported-shell";
import { useImportedGallery } from "../lib/imported-gallery";
import { ImportedPageContext, useImportedPage, useImportedPurchase } from "../lib/imported-page";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/cabello-piel-y-unas.collagen-vitaminas-para-cabello-piel-y-unas-1.css?raw";

export const Route = createFileRoute("/cabello-piel-y-unas_/collagen-vitaminas-para-cabello-piel-y-unas-1")({
  head: () => ({ meta: [{ title: "Colágeno Hidrolizado con Magnesio en Gominolas | Gumpro" }] }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-full-width page-product tax-display-enabled product-id-1 product-colageno product-id-category-4 product-id-manufacturer-1 product-id-supplier-0 product-available-for-order", "id": "product" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const shell = useImportedShell();
  const notify = useImportedNotify();
  const gallery = useImportedGallery();
  const purchase = useImportedPurchase(["26,90 €", "40,35 €", "53,80 €"], "24,05 €", 2);
  useImportedLayout();
  return (
    <ImportedPageContext.Provider value={{ shell, notify, gallery, purchase }}>
      <style>{capturedCSS}</style>
      <header className={importedViewportWidth <= 767 ? "header is-open" : "header"} id="header">
        <ImportedNav />
      </header>
      <div id="sideCartOverlay" className={`side-cart-overlay${shell.cartOpen ? " is-open" : ""}`} aria-hidden="true" onClick={shell.closeCart} />
      <aside id="sideCart" className={`side-cart${shell.cartOpen ? " is-open" : ""}`} aria-hidden={!shell.cartOpen} role="dialog" aria-modal="true" aria-label="Carrito de compra">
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
            <a className={"side-cart-continue-btn"} href="/">Seguir comprando</a>
          </div>
        </div>
      </aside>
      <div className={`nav-overlay${shell.navOpen ? " open" : ""}`} onClick={shell.closeNav} />
      <main id="wrapper" className={"wrapper"}>
        <a className={"gp-promo-band gp-promo-band--cd"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className={"gp-promo-band__name"}>Special Christmas</span>{"\n        "}<span className={"gp-promo-band__txt"}><span className={"gp-promo-band__prod"}>Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className={"gp-promo-band__cd"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className={"gp-promo-band__cta"}><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className={"gp-promo-band-space"} aria-hidden="true" />
        <div className={"gp2 gp2-ficha"} id="contenido">
          <ImportedSectionColGenoEnGominolas />
          <div className={"ticker"} aria-hidden="true">
            <div className={"track"}><span>Envío gratis siempre</span><span>2.000 mg por toma</span><span>Formulado en España</span><span>4,7/5 en Amazon</span><span>Frasco de cristal</span><span>30 días para probarlo</span><span>Envío gratis siempre</span><span>2.000 mg por toma</span><span>Formulado en España</span><span>4,7/5 en Amazon</span><span>Frasco de cristal</span><span>30 días para probarlo</span></div>
          </div>
          <ImportedSectionNueveActivosenUnaF />
          <ImportedSectionCadaActivoConSu />
          <ImportedSectionDosOsitosalDA />
          <ImportedSectionGominolasVsPastillas />
          <ImportedSectionUnPasoenLugarDe />
          <ImportedSectionLoQueCuentanquienesLo />
          <ImportedSectionGumproenLaVidaReal />
          <section className={"sec"} aria-labelledby="h-detras">
            <div className={"head rv in"}>
              <div>
                <p className={"eyebrow"}>Quién hay detrás</p>
                <h2 id="h-detras">Cómo y dónde<br /><span className={"grad"}>se fabrica.</span></h2>
              </div>
              <p>Las fórmulas se desarrollan en España. Se fabrican bajo estándares GMP. Y antes de llegar a tus manos, cada lote pasa por un laboratorio externo independiente.</p>
            </div>
            <div className={"who"}>
              <figure className={"who-pic rv in"}>
                <video className={"who-vid"} muted loop playsInline preload="auto" poster="/site-assets/90bfe0febcd379b5.webp" width="1280" height="720" aria-label="Línea de fabricación de las gominolas de Gumpro">
                  <source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/fabrica.mp4?v=20261210vid" type="video/mp4" src="/site-assets/df38fe5b6fc40b0d.mp4" />
                </video>
              </figure>
              <ul className={"certs"}>
                <li className={"cert rv in"}>
                  <img src="/site-assets/1e6a24b3d882d155.png" width="96" height="96" loading="lazy" alt="" />
                  <h3>GMP</h3>
                  <p>Buenas prácticas de fabricación.</p>
                </li>
                <li className={"cert rv in"} style={{ "--i": "1" } as CSSProperties}>
                  <img src="/site-assets/cf1f8a69ca434b1a.png" width="96" height="96" loading="lazy" alt="" />
                  <h3>HACCP</h3>
                  <p>Control de puntos críticos.</p>
                </li>
                <li className={"cert rv in"} style={{ "--i": "2" } as CSSProperties}>
                  <img src="/site-assets/1f440bb84471d757.png" width="96" height="96" loading="lazy" alt="" />
                  <h3>ISO 22000</h3>
                  <p>Seguridad alimentaria.</p>
                </li>
                <li className={"cert rv in"} style={{ "--i": "3" } as CSSProperties}>
                  <img src="/site-assets/427648a1d62e0b59.png" width="96" height="96" loading="lazy" alt="" />
                  <h3>Halal</h3>
                  <p>Fórmulas conformes.</p>
                </li>
              </ul>
            </div>
          </section>
          <ImportedSectionLoQueTePreguntasantes />
          <ImportedSectionDelBlogDeGumpro />
          <section className={"cta rv in"} aria-labelledby="h-cierre"><img className={"bear c1"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c2"} src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c3"} src="/site-assets/de5e28e022fa3b39.webp" width="340" height="400" loading="lazy" alt="" /><h2 id="h-cierre">Cuidarse no debería saber a medicina.</h2><p>Dos ositos al día, con sabor a frutos del bosque.</p><a className={"btn white"} href="#producto">Probar Colágeno · 26,90 €</a><p className={"fine"}>30 días para probarlo. Si no te convence, te devolvemos el dinero.</p></section>
          <div className={"sbar"} id="stickyBar" aria-hidden="true">
            <img src="/site-assets/006581eaba76990a.webp" width="800" height="1000" loading="lazy" alt="" />
            <p className={"sbar-t"}>
              <b>Colágeno</b>
              <span className={"pdp-sticky-bar-variant"}>2 frascos · Ahorras 13,45 €</span>
            </p>
            <p className={"sbar-p pdp-sticky-bar-price"}>{purchase.total}</p>
            <button className={"btn buy pdp-sticky-bar-cta"} type="button" id="stickyBarCta" tabIndex={-1} onClick={() => purchase.setHandoff(true)}>Añadir al carrito</button>
          </div>
          <dialog ref={gallery.dialogRef} className={"lb"} id="lb" aria-label="Imagen ampliada" onCancel={gallery.close} onClick={(event) => { if (event.target === event.currentTarget) gallery.close(); }}><div className={"lb-stage"} id="lb-stage">{gallery.media && (gallery.media.video ? <video src={gallery.media.src} controls autoPlay playsInline /> : <img src={gallery.media.src} alt={gallery.media.title} />)}</div><p className={"lb-cap"}><span id="lb-t">{gallery.media?.title}</span><span id="lb-n">{(gallery.lightboxIndex ?? 0) + 1} / {gallery.total}</span></p><button type="button" className={"lb-x"} id="lb-x" aria-label="Cerrar" onClick={gallery.close}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" /></svg></button><button type="button" className={"gal-nav lb-prev"} id="lb-prev" onClick={() => gallery.open((gallery.lightboxIndex ?? 0) - 1)} aria-label="Imagen anterior"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg></button><button type="button" className={"gal-nav lb-next"} id="lb-next" onClick={() => gallery.open((gallery.lightboxIndex ?? 0) + 1)} aria-label="Imagen siguiente"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg></button></dialog>
        </div>
      </main>
      <div id="footer">
        <ImportedFooter />
        <div className={`notify-modal-backdrop${notify.notifyProduct ? " active" : ""}`} id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden={!notify.notifyProduct} onClick={(event) => { if (event.target === event.currentTarget) notify.closeNotify(); }}>
          <div className={"notify-modal"}>
            <button type="button" className={"notify-modal-close"} id="notifyClose" aria-label="Cerrar" onClick={notify.closeNotify}>×</button>
            <div className={"notify-modal-content"} id="notifyModalContent">
              <h3 className={"notify-modal-title"} id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className={"notify-modal-product"} id="notifyProductName">{notify.notifyProduct}</p>
              <p className={"notify-modal-desc"}>Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className={"notify-modal-form"} id="notifyForm" method="post" onSubmit={(event) => { event.preventDefault(); if (event.currentTarget.reportValidity()) purchase.setHandoff(true); }}><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input ref={notify.notifyEmailRef} type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className={"notify-modal-gdpr"}>{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button type="submit" className={"notify-modal-submit"}>Avísame por email</button><p className={"notify-modal-msg"} id="notifyMsg" role="status" aria-live="polite" /></form>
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
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" aria-label="Cookies de analítica" checked={shell.analyticsCookies} onChange={(event) => shell.setAnalyticsCookies(event.target.checked)} />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
              <div className={"gumpro-cmp__category"}>
                <div className={"gumpro-cmp__category-head"}>
                  <div>
                    <h3 className={"gumpro-cmp__category-name"}>Marketing y publicidad</h3>
                    <p className={"gumpro-cmp__category-desc"}>Permiten medir campañas publicitarias y mostrarte anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className={"gumpro-cmp__toggle"}>{"\n              "}<input type="checkbox" aria-label="Cookies de marketing" checked={shell.marketingCookies} onChange={(event) => shell.setMarketingCookies(event.target.checked)} />{"\n              "}<span className={"gumpro-cmp__toggle-track"} />{"\n            "}</label>
                </div>
              </div>
            </div>
            <footer className={"gumpro-cmp__modal-footer"}><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--ghost"} onClick={() => shell.saveCookieChoice("none")}>Rechazar todo</button><button type="button" className={"gumpro-cmp__btn gumpro-cmp__btn--primary"} onClick={() => shell.saveCookieChoice("custom")}>Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <a aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" className={"gp-wa is-oculto"} href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%20sobre%20Col%C3%A1geno%3A%20" id="gp-wa" rel="noopener" style={{ "--gp-wa-sube": "0px" } as CSSProperties} target="_blank">{"\n    "}<span className={"gp-wa__btn"}><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className={"gp-wa__label"} aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div id="navOverlay" className={"navbar-overlay"} aria-hidden="true" />
      <ul className={"ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete"} id="ui-id-1" tabIndex={0} style={{ display: "none" }} />
      {purchase.handoff && <div role="dialog" aria-modal="true" aria-label="Continuar en Gumpro" className="gumpro-service-dialog"><div><button type="button" aria-label="Cerrar" onClick={() => purchase.setHandoff(false)}>×</button><h2>Continúa en la tienda Gumpro</h2><p>Los pedidos y los avisos de stock se gestionan en la tienda original. Aquí no se ha enviado ningún pedido ni email.</p><a className="btn buy" href="https://gumpro.es/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1" target="_blank" rel="noopener noreferrer">Continuar en Gumpro</a></div></div>}

    </ImportedPageContext.Provider>
  );
}

function ImportedNav() {
  const { shell, notify, gallery, purchase } = useImportedPage();
  return (
    <nav className={"navbar"} id="navbar" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":633}}"}>
      <a className={"navbar-logo"} href="/">
        <img src="/site-assets/99b6f324971da01f-256eb0f5112da5c4e6a434e67a1b4142.png" alt="GUMPRO NUTRITION SL" width="140" height="30" decoding="async" />
      </a>
      <div className={`navbar-menu${shell.navOpen ? " open" : ""}`} id="navLinks">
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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="1108">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)" onClick={shell.openCart}>{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={`navbar-toggle${shell.navOpen ? " active" : ""}`} id="navToggle" aria-label="Menú" aria-expanded={shell.navOpen} aria-controls="navLinks" onClick={shell.toggleNav}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedSectionColGenoEnGominolas() {
  const { shell, notify, gallery, purchase } = useImportedPage();
  return (
    <section className={"pdp"} id="producto" aria-labelledby="h-prod">
      <div className={"gal zoom"} id="gal">
        <div className={"gal-main"}><ul ref={gallery.trackRef} onScroll={gallery.onScroll} className={"gal-track"} id="gal-track" tabIndex={-1} aria-label="Imágenes de Colágeno de Gumpro"><li className={"gal-s gal-hero"} id="g0" data-t="El frasco, de frente"><picture><source srcSet="/site-assets/0403c1581ce8ea6b.avif" type="image/avif" /><img className={"hz"} src="/site-assets/006581eaba76990a.webp" width="800" height="1000" fetchPriority="high" alt="Frasco de cristal de Colágeno de Gumpro 2000 mg, visto de frente" /></picture><span className={"tag"}>En casa en 24 h</span><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: El frasco, de frente"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s vid"} id="g1" data-t="El frasco en 3D"><video muted loop playsInline preload="auto" poster="/site-assets/4cd282b0df63bb89.webp" width="640" height="640" aria-label="Vídeo en 3D: el frasco de Colágeno de Gumpro gira en el aire y enseña la etiqueta, los ositos y la tapa"><source src="/site-assets/fa6e5f34276108b5.mp4" type="video/mp4" /></video><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: El frasco en 3D"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g2" data-t="El colágeno que sí te tomas"><picture><source srcSet="/site-assets/743adc8a6c98a251.avif" type="image/avif" /><img src="/site-assets/8d27ee71642498fa.webp" width="1100" height="1100" loading="lazy" alt="Una mano coge un osito sobre el frasco abierto. Texto: El colágeno que sí te tomas. Sin preparación, 9 activos, 2000 mg de péptidos de colágeno" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: El colágeno que sí te tomas"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g3" data-t="La fórmula, ingrediente a ingrediente"><picture><source srcSet="/site-assets/4d143af2e2622ee0.avif" type="image/avif" /><img src="/site-assets/f17610caa74f9230.webp" width="1100" height="1100" loading="lazy" alt="Osito rojo rodeado de sus nueve activos. Texto: La fórmula, ingrediente a ingrediente: péptidos de colágeno hidrolizado, ácido hialurónico, coenzima Q10, vitamina A, magnesio, biotina, zinc, vitamina D3 y vitamina C" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: La fórmula, ingrediente a ingrediente"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g4" data-t="La toma: 2 ositos al día"><picture><source srcSet="/site-assets/37e385244e5deb17.avif" type="image/avif" /><img src="/site-assets/5d9f5d8bed30d5f3.webp" width="1100" height="1100" loading="lazy" alt="Una mano sostiene un osito sobre el frasco. Texto: 2000 mg de colágeno en gummies. Sin preparación, 2 ositos al día, suministro para 1 mes" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: La toma: 2 ositos al día"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g5" data-t="Cabello, uñas y piel"><picture><source srcSet="/site-assets/22ca540a629ecf93.avif" type="image/avif" /><img src="/site-assets/f65cc8aa8f01eaf3.webp" width="1100" height="1100" loading="lazy" alt="Osito partido en dos mitades, una roja y otra transparente, junto a las palabras cabello, uñas y piel" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: Cabello, uñas y piel"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g6" data-t="60 ositos, un mes"><picture><source srcSet="/site-assets/73d8eef84d800b80.avif" type="image/avif" /><img src="/site-assets/2e036f5f37f5b5ca.webp" width="1100" height="1100" loading="lazy" alt="Frasco volcado con ositos saliendo. Texto: 60 gummies, 30 dosis. Suministro para 1 mes, sin plásticos, envase de vidrio reciclable y reutilizable" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: 60 ositos, un mes"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g7" data-t="El osito, de cerca"><picture><source srcSet="/site-assets/0f875e3cbc6f7be2.avif" type="image/avif" /><img src="/site-assets/00504c37d072f1c3.webp" width="1100" height="1100" loading="lazy" alt="Un osito rojo brillante visto de cerca. Texto: La suplementación también puede apetecer" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: El osito, de cerca"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s"} id="g8" data-t="La etiqueta, por detrás"><picture><source srcSet="/site-assets/302811eba3af8c82.avif" type="image/avif" /><img src="/site-assets/454947821ff0031f.webp" width="1280" height="1600" loading="lazy" alt="Frasco de Colágeno de Gumpro visto por detrás, con la tabla nutricional por 2 gominolas: péptidos de colágeno hidrolizado 2.000 mg, magnesio 120 mg (32 % VRN), ácido hialurónico 100 mg, vitamina C 80 mg (100 %), coenzima Q10 30 mg, zinc 25 mg (250 %), vitamina A 300 µg (38 %), vitamina D3 100 µg (2.000 %) y biotina 30 µg (60 %)" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar: La etiqueta, por detrás"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li></ul><button type="button" className={"gal-nav gal-prev"} aria-label="Imagen anterior" disabled={gallery.index === 0} onClick={() => gallery.select(gallery.index - 1)}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg></button><button type="button" className={"gal-nav gal-next"} aria-label="Imagen siguiente" disabled={gallery.index === gallery.total - 1} onClick={() => gallery.select(gallery.index + 1)}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg></button><p className={"gal-count"} aria-hidden="true"><span id="gal-i">{gallery.index + 1}</span> / 9</p></div>
        <ul className={"gal-thumbs"} id="gal-thumbs">
          <li>
            <button type="button" className={`gal-t${gallery.index === 0 ? " on" : ""}`} data-i="0" onClick={() => gallery.select(0)} aria-label="Ver imagen 1: El frasco, de frente" aria-current={gallery.index === 0}>
              <img src="/site-assets/006581eaba76990a.webp" width="800" height="1000" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 1 ? " on" : ""}`} data-i="1" onClick={() => gallery.select(1)} aria-label="Ver imagen 2: El frasco en 3D">
              <img src="/site-assets/4cd282b0df63bb89.webp" width="640" height="640" loading="lazy" alt="" />
              <b>3D</b>
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 2 ? " on" : ""}`} data-i="2" onClick={() => gallery.select(2)} aria-label="Ver imagen 3: El colágeno que sí te tomas">
              <img src="/site-assets/8d27ee71642498fa.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 3 ? " on" : ""}`} data-i="3" onClick={() => gallery.select(3)} aria-label="Ver imagen 4: La fórmula, ingrediente a ingrediente">
              <img src="/site-assets/f17610caa74f9230.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 4 ? " on" : ""}`} data-i="4" onClick={() => gallery.select(4)} aria-label="Ver imagen 5: La toma: 2 ositos al día">
              <img src="/site-assets/5d9f5d8bed30d5f3.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 5 ? " on" : ""}`} data-i="5" onClick={() => gallery.select(5)} aria-label="Ver imagen 6: Cabello, uñas y piel">
              <img src="/site-assets/f65cc8aa8f01eaf3.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 6 ? " on" : ""}`} data-i="6" onClick={() => gallery.select(6)} aria-label="Ver imagen 7: 60 ositos, un mes">
              <img src="/site-assets/2e036f5f37f5b5ca.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 7 ? " on" : ""}`} data-i="7" onClick={() => gallery.select(7)} aria-label="Ver imagen 8: El osito, de cerca">
              <img src="/site-assets/00504c37d072f1c3.webp" width="1100" height="1100" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 8 ? " on" : ""}`} data-i="8" onClick={() => gallery.select(8)} aria-label="Ver imagen 9: La etiqueta, por detrás">
              <img src="/site-assets/454947821ff0031f.webp" width="1280" height="1600" loading="lazy" alt="" />
            </button>
          </li>
        </ul>
      </div>
      <div className={"buy-col"} style={{ "--bh": "1173px" } as CSSProperties} data-site-import-responsive="101">
        <nav className={"crumb"} aria-label="Estás en">
          <a href="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <a href="/#formulas">Fórmulas</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Colágeno</span>
        </nav>
        <p className={"eyebrow"}>Colágeno · Piel, pelo y uñas</p>
        <h1 id="h-prod">Colágeno en gominolas <span className={"grad"}>que sí te tomas.</span></h1>
        <a className={"rating"} href="#opiniones"><span className={"stars part"} aria-hidden="true">★★★★★</span><b>4,7/5</b> en Amazon · 31 valoraciones</a>
        <p className={"lead"}>¿Tienes un bote de colágeno en polvo a medias? Es normal, cada toma pedía seis pasos. Aquí son dos ositos con 2.000 mg de colágeno, zinc, biotina y vitamina C.</p>
        <form method="post" id="add-to-cart-or-refresh" className={"add-to-cart-or-refresh buybox"} onSubmit={(event) => { event.preventDefault(); purchase.setHandoff(true); }}><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="1" id="product_page_product_id" /><input type="hidden" name="id_customization" defaultValue="0" id="product_customization_id" className={"js-product-customization-id"} /><div className={"input-group bootstrap-touchspin"}><span className={"input-group-addon bootstrap-touchspin-prefix"} style={{ display: "none" }} /><input type="hidden" name="qty" id="quantity_wanted" value={purchase.mode === "subscribe" ? 1 : purchase.quantity} className={"form-control"} style={{ display: "block" }} /><span className={"input-group-addon bootstrap-touchspin-postfix"} style={{ display: "none" }} /><span className={"input-group-btn-vertical"}><button className={"btn btn-touchspin js-touchspin bootstrap-touchspin-up"} type="button"><i className={"material-icons touchspin-up"} /></button><button className={"btn btn-touchspin js-touchspin bootstrap-touchspin-down"} type="button"><i className={"material-icons touchspin-down"} /></button></span></div><div className={"pdp-native-variants"} style={{ display: "none" }} aria-hidden="true"><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="1" defaultChecked /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="2" /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="3" /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="4" /></div><div className={"gp-buy pdp-purchase-cards"}><p className={"gp-promo"}><b>Special Christmas</b><span>2.º frasco al 50 % y 3×2</span><span className={"gp-promo-t"}>Termina en <b>1 día 23 h</b></span></p><fieldset className={"opts"}><legend>Cómo lo quieres</legend><label className={`opt pdp-card pdp-card--single${purchase.mode === "single" ? " is-selected" : ""}`}>{"\n          "}<input type="radio" name="purchase_type" value="single" className={"pdp-card-input"} checked={purchase.mode === "single"} onChange={() => purchase.setMode("single")} />{"\n          "}<span className={"opt-in"}><b className={"pdp-card-title"}>Compra única</b><small>1, 2 o 3 frascos. Cuantos más, más barato.</small></span>{"\n                      "}<span className={"opt-p pdp-card-price"}><b>26,90 €</b>/frasco<small className={"opt-from"}>Pack: desde 17,93 €/frasco</small><span className={"pdp-card-price-value"} hidden>26,90 €</span></span>{"\n                  "}</label><label className={`opt pdp-card pdp-card--subscribe${purchase.mode === "subscribe" ? " is-selected" : ""}`}>{"\n          "}<input type="radio" name="purchase_type" value="subscribe" className={"pdp-card-input"} checked={purchase.mode === "subscribe"} onChange={() => purchase.setMode("subscribe")} />{"\n          "}<span className={"opt-in"}><b className={"pdp-card-title"}>Suscripción <em className={"pdp-discount-badge"}>−10 %</em></b><small>Te llega solo. La cancelas cuando quieras.</small></span>{"\n                      "}<span className={"opt-p pdp-card-price"}><span className={"pdp-card-price-row"}><strong>24,05 €</strong></span>/frasco</span>{"\n                  "}</label></fieldset><fieldset id="volume-packs-ui" className={"packs pdp-volume-packs"} hidden={purchase.mode !== "single"} aria-hidden={purchase.mode !== "single"}><legend>Cuántos frascos</legend><label className={`pack pdp-volume-pack${purchase.quantity === 1 ? " is-active" : ""}`} data-qty="1">{"\n          "}<input type="radio" name="volume_pack" value="1" className={"pdp-volume-pack-input"} checked={purchase.quantity === 1} onChange={() => purchase.setQuantity(1)} />{"\n          "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>1 frasco</b><small>Un mes, para probarlo</small></span>{"\n          "}<span className={"pack-p"}><b className={"pdp-volume-pack-final"}>26,90 €</b></span>{"\n        "}</label><label className={`pack pdp-volume-pack${purchase.quantity === 2 ? " is-active" : ""}`}>{"\n          "}<input type="radio" name="volume_pack" value="2" className={"pdp-volume-pack-input"} checked={purchase.quantity === 2} onChange={() => purchase.setQuantity(2)} />{"\n          "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>2 frascos</b>{" "}<em className={"pack-off"}>2.º al 50 %</em><small>Dos meses<span className={"pack-dot"} aria-hidden="true"> · </span><span className={"pdp-volume-pack-save"}>Ahorras 13,45 €</span></small></span>{"\n          "}<span className={"pack-p"}><s className={"pdp-volume-pack-crossed"}>53,80 €</s><b className={"pdp-volume-pack-final"}>40,35 €</b><small>20,18 €/frasco</small></span>{"\n        "}</label><label className={`pack pdp-volume-pack pdp-volume-pack--featured${purchase.quantity === 3 ? " is-active" : ""}`}>{"\n            "}<span className={"pack-tab"}>Mejor precio</span>{"\n            "}<input type="radio" name="volume_pack" value="3" className={"pdp-volume-pack-input"} checked={purchase.quantity === 3} onChange={() => purchase.setQuantity(3)} />{"\n            "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>3 frascos</b>{" "}<em className={"pack-off"}>3×2</em><small>Tres meses<span className={"pack-dot"} aria-hidden="true"> · </span><span className={"pdp-volume-pack-save"}>Ahorras 26,90 €</span></small></span>{"\n            "}<span className={"pack-p"}><s className={"pdp-volume-pack-crossed"}>80,70 €</s><b className={"pdp-volume-pack-final"}>53,80 €</b><small>17,93 €/frasco</small></span>{"\n          "}</label></fieldset><fieldset className={"freq"} id="pdpFrequencySelector" hidden={purchase.mode !== "subscribe"}><legend>Cada cuánto te llega</legend><div className={"freq-row"}><label><input type="radio" name="gp_freq" value="2" checked={purchase.frequency === "2"} onChange={() => purchase.setFrequency("2")} /><span>Cada mes</span></label><label><input type="radio" name="gp_freq" value="3" checked={purchase.frequency === "3"} onChange={() => purchase.setFrequency("3")} /><span>Cada 2 meses</span></label><label><input type="radio" name="gp_freq" value="4" checked={purchase.frequency === "4"} onChange={() => purchase.setFrequency("4")} /><span>Cada 3 meses</span></label></div><p className={"freq-note"}>Ahorras 2,85 € en cada frasco. Sin permanencia: la pausas o la cancelas desde tu cuenta, sin llamadas.</p></fieldset></div><div className={"product-prices js-product-prices"}><div className={"product-price h5 "}><div className={"current-price"}><span className={"current-price-value"} {...({ content: "26.9" } as any)}>{purchase.total}</span></div></div><div className={"tax-shipping-delivery-label"}>
                  Impuestos incluidos
                
          
                            </div></div><button className={"btn buy big add-to-cart pdp-cta"} type="submit">Añadir al carrito</button><p className={"ship"}><b>Llega mañana</b> si pides antes de las 14:00. Días laborables, península.</p>      <ul className={"trust"}><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></svg><span><b>Envío gratis</b> en 24 h</span></li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></svg><span><b>30 días</b> para probarlo</span></li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span><b>Pago seguro</b></span></li></ul></form>
        <ul className={"facts3"}>
          <li><b>60</b>ositos · un mes</li>
          <li><b>2</b>al día</li>
          <li><b>9</b>activos</li>
          <li className={"fl"}><b>Frutos</b>del bosque</li>
        </ul>
        <p className={"fine age"}>Complemento alimenticio para adultos. Mantener fuera del alcance de los niños.</p>
      </div>
    </section>
  );
}

function ImportedSectionNueveActivosenUnaF() {
  return (
    <section className={"sec story"} id="formula" aria-labelledby="h-formula">
      <div className={"story-in"}>
        <p className={"eyebrow"}>Lo que hay dentro</p>
        <h2 id="h-formula">Nueve activos<br /><span className={"soft"}>en una fórmula.</span></h2>
        <div className={"story-grid"}>
          <div className={"fb-col"}>
            <div className={"fillbear"} id="f-bear" aria-hidden="true"><img className={"fb-ghost"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"fb-line"} src="/site-assets/0470be691572e9db.webp" width="680" height="800" loading="lazy" alt="" /><div className={"fb-liquid"} style={{ transform: "translateY(calc(0% - 26px))" }}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div><div className={"fb-band"}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className={"fb-bub b1"} /><i className={"fb-bub b2"} /><i className={"fb-bub b3"} /></div></div>
            <p className={"fb-dose"}>
              <b id="f-num">2.000 mg</b>
              <span>de colágeno en 2 ositos</span>
            </p>
          </div>
          <div className={"story-copy"}>
            <p className={"avail"}>Sin letra pequeña</p>
            <h3>Lo que pone la etiqueta es lo que hay.</h3>
            <ul className={"claims"}>
              <li><b>Zinc.</b> Contribuye al mantenimiento del cabello, de las uñas y de la piel en condiciones normales.</li>
              <li><b>Biotina.</b> Contribuye al mantenimiento del cabello y de la piel en condiciones normales.</li>
              <li><b>Vitamina C.</b> Contribuye a la formación normal de colágeno para el funcionamiento normal de la piel.</li>
            </ul>
            <p className={"claims-in"}>Suena a texto legal porque lo es. Es lo que la UE permite decir de cada activo, y preferimos eso a prometerte milagros.</p>
            <ul className={"facts"}>
              <li><b>60</b>ositos por frasco</li>
              <li><b>2</b>al día</li>
              <li><b>30</b>días por frasco</li>
            </ul>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">Activo</th>
                <th scope="col">Por 2 ositos</th>
                <th scope="col">% VRN</th>
              </tr>
            </thead>
            <tbody>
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
        <p className={"fine"}>VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE (Reglamento 1924/2006).</p>
      </div>
    </section>
  );
}

function ImportedSectionCadaActivoConSu() {
  return (
    <section className={"sec acts-sec"} id="ingredientes" aria-labelledby="h-ing">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Uno a uno</p>
          <h2 id="h-ing">Cada activo,<br /><span className={"grad"}>con su cantidad.</span></h2>
        </div>
        <p>No hay «mezclas patentadas». Aquí tienes cada activo con su cantidad por toma diaria de 2 ositos y para qué está.</p>
      </div>
      <ul className={"actv"}>
        <li className={"actv-c rv big in"} style={{ "--i": "0" } as CSSProperties}>
          <p className={"actv-d"}><b>2.000</b> mg</p>
          <h3>Péptidos de colágeno hidrolizado</h3>
          <p>El protagonista: colágeno bovino hidrolizado, tipo I y III. Muchas gominolas de colágeno se quedan en 200 o 500 mg; aquí van 2.000 en cada toma.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "1" } as CSSProperties}>
          <p className={"actv-d"}><b>100</b> mg</p>
          <h3>Ácido hialurónico</h3>
          <p>Presente de forma natural en la piel y en el tejido conectivo. Aquí acompaña al colágeno.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "2" } as CSSProperties}>
          <p className={"actv-d"}><b>30</b> mg</p>
          <h3>Coenzima Q10</h3>
          <p>Una molécula que el propio cuerpo fabrica. Está en casi todas sus células: de ahí su otro nombre, ubiquinona.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "0" } as CSSProperties}>
          <p className={"actv-d"}><b>80</b> mg<small>100 % VRN</small></p>
          <h3>Vitamina C</h3>
          <p>Contribuye a la formación normal de colágeno para el funcionamiento normal de la piel.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "1" } as CSSProperties}>
          <p className={"actv-d"}><b>25</b> mg<small>250 % VRN</small></p>
          <h3>Zinc</h3>
          <p>Contribuye al mantenimiento del cabello, de las uñas y de la piel en condiciones normales.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "2" } as CSSProperties}>
          <p className={"actv-d"}><b>30</b> µg<small>60 % VRN</small></p>
          <h3>Biotina</h3>
          <p>Contribuye al mantenimiento del cabello y de la piel en condiciones normales.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "0" } as CSSProperties}>
          <p className={"actv-d"}><b>120</b> mg<small>32 % VRN</small></p>
          <h3>Magnesio</h3>
          <p>Ayuda a disminuir el cansancio y la fatiga.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "1" } as CSSProperties}>
          <p className={"actv-d"}><b>300</b> µg<small>38 % VRN</small></p>
          <h3>Vitamina A</h3>
          <p>Contribuye al mantenimiento de la piel en condiciones normales.</p>
        </li>
        <li className={"actv-c rv in"} style={{ "--i": "2" } as CSSProperties}>
          <p className={"actv-d"}><b>100</b> µg<small>2.000 % VRN</small></p>
          <h3>Vitamina D3</h3>
          <p>Contribuye al mantenimiento de los huesos en condiciones normales.</p>
        </li>
      </ul>
    </section>
  );
}

function ImportedSectionDosOsitosalDA() {
  return (
    <section className={"sec dark take"} id="tomarlo" aria-labelledby="h-take">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Cómo se toma</p>
          <h2 id="h-take">Dos ositos<br /><span className={"grad"}>al día.</span></h2>
        </div>
        <p>Con o sin comida, a la hora que quieras. Solo un consejo: que sea siempre a la misma, así no se te olvida.</p>
      </div>
      <div className={"take-grid"}>
        <svg className={"\x73r-svg"} width="0" height="0" aria-hidden="true" {...({ focusable: "false" } as any)}>
          <symbol id="gp2-osito" viewBox="0 0 24 28">
            <circle cx="6.4" cy="4.3" r="3.1" />
            <circle cx="17.6" cy="4.3" r="3.1" />
            <circle cx="12" cy="9.2" r="6.6" />
            <ellipse cx="12" cy="19.6" rx="7.5" ry="7.6" />
            <circle cx="4.5" cy="15.6" r="2.7" />
            <circle cx="19.5" cy="15.6" r="2.7" />
            <circle cx="7.4" cy="25.2" r="2.8" />
            <circle cx="16.6" cy="25.2" r="2.8" />
          </symbol>
        </svg>
        <ol className={"steps3"}>
          <li className={"rv st-pic in"}>
            <div className={"st-vis"}>
              <picture>
                <source type="image/avif" srcSet="/site-assets/4ce70cf1115e1e0f.avif 640w, /site-assets/8a9dd0f2e1d0092b.avif 1100w" sizes="(max-width:720px) 82vw, 31vw" />
                <img src="/site-assets/8dcebcc9573f2211.webp" srcSet="/site-assets/8dcebcc9573f2211.webp 640w, /site-assets/6dd7f5375c788545.webp 1100w" sizes="(max-width:720px) 82vw, 31vw" width="640" height="854" loading="lazy" decoding="async" alt="Mujer con un café en la cocina y el frasco de Colágeno en la mesa" style={{ objectPosition: "50% 56%" } as CSSProperties} />
              </picture>
            </div>
            <b>1</b>
            <h3>Déjalo a la vista</h3>
            <p>Junto a la cafetera o al cepillo de dientes, donde lo veas cada mañana.</p>
          </li>
          <li className={"rv st-bears in"} style={{ "--i": "1" } as CSSProperties}>
            <div className={"st-vis"} aria-hidden="true" style={{ "--glow": "rgba(255,77,109,.30)" } as CSSProperties}>
              <img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" decoding="async" alt="" />
              <img src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" decoding="async" alt="" />
            </div>
            <b>2</b>
            <h3>Mastica dos ositos</h3>
            <p>Saben a frutos del bosque y no necesitas agua.</p>
          </li>
          <li className={"rv st-cal in"} style={{ "--i": "2" } as CSSProperties}>
            <div className={"st-vis"} aria-hidden="true">
              <span className={"cal"} style={{ "--n": "30" } as CSSProperties}>
                <svg style={{ "--d": "0" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "1" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "2" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "3" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "4" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "5" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "6" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "7" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "8" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "9" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "10" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "11" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "12" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "13" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "14" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "15" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "16" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "17" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "18" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "19" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "20" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "21" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "22" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "23" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "24" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "25" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "26" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "27" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "28" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
                <svg style={{ "--d": "29" } as CSSProperties}>
                  <use {...({ href: "#gp2-osito" } as any)} />
                </svg>
              </span>
              <span className={"cal-k"}><b>30</b> días con un frasco</span>
            </div>
            <b>3</b>
            <h3>Hasta mañana</h3>
            <p>No hay nada que medir ni que fregar. Un frasco dura un mes.</p>
          </li>
        </ol>
      </div>
      <div className={"warn rv in"}>
        <h3>Antes de tomarlo</h3>
        <p>No superar la dosis diaria expresamente recomendada (2 gominolas). Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada ni de un estilo de vida saludable. Mantener fuera del alcance de los niños más pequeños. No apto para menores de 18 años. No recomendado durante el embarazo ni la lactancia. Un consumo excesivo puede producir efectos laxantes.</p>
      </div>
    </section>
  );
}

function ImportedSectionGominolasVsPastillas() {
  return (
    <section className={"sec science"} id="ciencia" aria-labelledby="h-ciencia">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Lo que dice la ciencia</p>
          <h2 id="h-ciencia">Gominolas vs.<br /><span className={"grad"}>pastillas.</span></h2>
        </div>
        <p>¿Una gominola se absorbe igual? Es lo primero que piensa cualquiera: si sabe bien, algo le faltará. En 2019 lo midieron en sangre. La misma dosis de vitamina D3, una vez en gominola y otra en comprimido, a 31 adultos.</p>
      </div>
      <div className={"sci rv in"}>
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
            <div className={"plot-box"}><svg className={"plot-grid"} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="0" y2="0" /><line x1="0" x2="100" y1="20" y2="20" /><line x1="0" x2="100" y1="40" y2="40" /><line x1="0" x2="100" y1="60" y2="60" /><line x1="0" x2="100" y1="80" y2="80" /><line x1="0" x2="100" y1="100" y2="100" /></svg><svg className={"plot-data"} viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label="Gráfica de líneas. Con la gominola la vitamina D3 en sangre sube hasta 43,5 ng/mL a las 10 horas; con el comprimido, hasta 19,8.">{"\n            "}<defs><linearGradient id="gpArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9279F" stopOpacity=".16" /><stop offset="1" stopColor="#D9279F" stopOpacity="0" /></linearGradient></defs>{"\n            "}<polygon className={"area"} points="0,100.00 6.25,67.20 12.5,26.60 20.833,13.00 50,40.20 100,69.20 100,100 0,100" />{"\n            "}<polyline className={"ln-t"} points="0,100.00 6.25,87.80 12.5,67.40 20.833,60.40 50,71.20 100,84.40" />{"\n            "}<polyline className={"ln-g"} points="0,100.00 6.25,67.20 12.5,26.60 20.833,13.00 50,40.20 100,69.20" />{"\n          "}</svg><i className={"dot t"} style={{ left: "6.25%", bottom: "12.2%" }} /><i className={"dot t"} style={{ left: "12.5%", bottom: "32.6%" }} /><i className={"dot t on"} style={{ left: "20.833%", bottom: "39.6%" }} /><i className={"dot t"} style={{ left: "50%", bottom: "28.8%" }} /><i className={"dot t"} style={{ left: "100%", bottom: "15.6%" }} /><i className={"dot g"} style={{ left: "6.25%", bottom: "32.8%" }} /><i className={"dot g"} style={{ left: "12.5%", bottom: "73.4%" }} /><i className={"dot g on"} style={{ left: "20.833%", bottom: "87%" }} /><i className={"dot g"} style={{ left: "50%", bottom: "59.8%" }} /><i className={"dot g"} style={{ left: "100%", bottom: "30.8%" }} /><span className={"lab"} style={{ left: "20.833%", bottom: "calc(87% + 12px)" }}>43,5</span><span className={"lab"} style={{ left: "20.833%", bottom: "calc(39.6% + 12px)" }}>19,8</span><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "0%", width: "9.375%" }} data-g="16,4" data-t="6,1" aria-label="A las 3 horas: gominola 16,4 ng/mL, comprimido 6,1 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "9.375%", width: "7.292%" }} data-g="36,7" data-t="16,3" aria-label="A las 6 horas: gominola 36,7 ng/mL, comprimido 16,3 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "16.667%", width: "18.75%" }} data-g="43,5" data-t="19,8" aria-label="A las 10 horas: gominola 43,5 ng/mL, comprimido 19,8 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "35.417%", width: "39.583%" }} data-g="29,9" data-t="14,4" aria-label="A las 24 horas: gominola 29,9 ng/mL, comprimido 14,4 ng/mL" /><button className={"hit"} type="button" tabIndex={-1} aria-hidden="true" style={{ left: "75%", width: "25%" }} data-g="15,4" data-t="7,8" aria-label="A las 48 horas: gominola 15,4 ng/mL, comprimido 7,8 ng/mL" /><i className={"cross"} style={{ left: "20.833%" }} /></div>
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
        <div className={"sci-side"}>
          <p className={"sci-big"}>
            <b>2,1×</b>
            <span>La vitamina D3 que llegó a la sangre en 48 horas con la gominola, frente al comprimido.</span>
          </p>
          <dl className={"sci-dl"}>
            <div>
              <dt>Punto más alto</dt>
              <dd><b>47,3</b> frente a 23,4 ng/mL</dd>
            </div>
            <div>
              <dt>Total en 48 horas</dt>
              <dd><b>1.474</b> frente a 774 ng·h/mL</dd>
            </div>
            <div>
              <dt>Quién lo midió</dt>
              <dd>Medical University of South Carolina</dd>
            </div>
          </dl>
          <p className={"sci-quote"}>Masticar no es hacer trampa.</p>
        </div>
        <p className={"fine sci-src"}>Wagner CL y otros. «Bioequivalence Studies of Vitamin D Gummies and Tablets in Healthy Adults». <i>Nutrients</i> 2019; 11(5): 1023. Ensayo cruzado con 31 adultos y una dosis única de 20.000 UI de vitamina D3. El estudio comparó gominolas y comprimidos de vitamina D3 de otras marcas: mide el formato, no es un ensayo de Gumpro.</p>
      </div>
    </section>
  );
}

function ImportedSectionUnPasoenLugarDe() {
  return (
    <section className={"sec compare-wrap"} id="comparativa" aria-labelledby="h-comp">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Gominola, polvo o cápsulas</p>
          <h2 id="h-comp">Un paso<br /><span className={"grad"}>en lugar de seis.</span></h2>
        </div>
        <p>Aquí no comparamos marcas, sino lo que te pide cada formato cada mañana. Al final, el mejor es el que te tomas todos los días.</p>
      </div>
      <div className={"cmp rv in"} role="table" aria-label="Lo que te pide cada formato cada mañana">
        <div className={"cmp-row cmp-hd"} role="row">
          <span className={"cmp-l"} role="columnheader">Cada mañana</span>
          <div className={"best"} role="columnheader">
            <img className={"cmp-bear"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" />
            <span className={"cmp-name"}>Gominola Gumpro</span>
            <b className={"cmp-n"}>1 paso</b>
            <span className={"cmp-steps"}>Masticar.</span>
          </div>
          <div role="columnheader">
            <span className={"cmp-name"}>Polvo</span>
            <b className={"cmp-n"}>6 pasos</b>
            <span className={"cmp-steps"}>Vaso, agua, cacito, remover, beber y fregar.</span>
          </div>
          <div role="columnheader">
            <span className={"cmp-name"}>Cápsulas</span>
            <b className={"cmp-n"}>3 pasos</b>
            <span className={"cmp-steps"}>Vaso, agua y tragar.</span>
          </div>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">Tiempo</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>2 segundos</span>
          <span className={"ko"} role="cell"><span className={"sr"}>Peor: </span>2-3 minutos</span>
          <span className={"mid"} role="cell"><span className={"sr"}>Regular: </span>30 segundos</span>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">Sabor</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>Frutos del bosque</span>
          <span className={"mid"} role="cell"><span className={"sr"}>Regular: </span>Depende de la marca</span>
          <span className={"mid"} role="cell"><span className={"sr"}>Regular: </span>Ninguno</span>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">Tragar</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>Se mastica</span>
          <span className={"ok"} role="cell"><span className={"sr"}>Bien: </span>Se bebe</span>
          <span className={"ko"} role="cell"><span className={"sr"}>Peor: </span>Cápsulas enteras</span>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">Dosis</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>Ya medida: 2 ositos</span>
          <span className={"ko"} role="cell"><span className={"sr"}>Peor: </span>La mides tú</span>
          <span className={"ok"} role="cell"><span className={"sr"}>Bien: </span>Ya medida</span>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">Después</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>Nada que fregar</span>
          <span className={"ko"} role="cell"><span className={"sr"}>Peor: </span>Fregar vaso y cuchara</span>
          <span className={"mid"} role="cell"><span className={"sr"}>Regular: </span>Enjuagar el vaso</span>
        </div>
        <div className={"cmp-row"} role="row">
          <span className={"cmp-l"} role="rowheader">De viaje</span>
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>El frasco y ya</span>
          <span className={"ko"} role="cell"><span className={"sr"}>Peor: </span>Bote, vaso y agua</span>
          <span className={"mid"} role="cell"><span className={"sr"}>Regular: </span>Necesitas agua</span>
        </div>
      </div>
      <p className={"cmp-cta rv in"}>
        <a className={"btn buy"} href="#producto">Probar Colágeno · 26,90 €</a>
        <span>Envío gratis en 24 h · 30 días para probarlo</span>
      </p>
    </section>
  );
}

function ImportedSectionLoQueCuentanquienesLo() {
  return (
    <section className={"sec reviews"} id="opiniones" aria-labelledby="h-opiniones">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Opiniones</p>
          <h2 id="h-opiniones">Lo que cuentan<br /><span className={"grad"}>quienes lo toman.</span></h2>
        </div>
        <ul className={"srcs"}>
          <li>
            <span className={"srcs-n"}>Amazon.es</span>
            <b>4,7<small>/5</small></b>
            <span className={"stars part"} aria-hidden="true">★★★★★</span>
            <span className={"srcs-t"}>31 valoraciones de Colágeno</span>
          </li>
          <li>
            <a className={"srcs-n"} href="https://es.trustpilot.com/review/gumpro.es" rel="noopener">Trustpilot<span aria-hidden="true"> ↗</span><span className={"sr"}> (se abre el perfil de Gumpro)</span></a>
            <b>4<small> de 4</small></b>
            <span className={"stars"} aria-hidden="true">★★★★★</span>
            <span className={"srcs-t"}>opiniones con 5 estrellas</span>
          </li>
        </ul>
      </div>
      <div className={"chips rv-chips"} role="group" aria-label="Filtrar opiniones por tema"><button type="button" className={"on"} data-t="all" aria-pressed="true">Todas</button><button type="button" data-t="sabor" aria-pressed="false">El sabor</button><button type="button" data-t="polvo" aria-pressed="false">Adiós al polvo y a las cápsulas</button><button type="button" data-t="constancia" aria-pressed="false">La constancia</button><button type="button" data-t="envio" aria-pressed="false">El envío</button></div>
      <div className={"wall rv in"}>
        <figure className={"rvw big"} data-t="constancia">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«Al ser tipo “chuche” te acuerdas casi siempre de tomarla.»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">V</span>
            <b>Veronica</b>
            <time dateTime="2026-10-24">24 oct 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="polvo">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«Olvídate de sacar la batidora, agitar recipientes o montar un laboratorio en la cocina por las mañanas: <b>abres el frasco, te tomas tus dos gominolas y continúas con tu vida diaria.</b>»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">C</span>
            <b>Cliente Amazon</b>
            <time dateTime="2026-11-04">4 nov 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw ink"} data-t="sabor">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <a className={"src"} href="https://es.trustpilot.com/review/gumpro.es" rel="noopener">Trustpilot<span aria-hidden="true"> ↗</span></a>
          </div>
          <blockquote>«Me encanta el producto!! Me ha llegado hoy y ya me lo he tomado, <b>es como comerse una gominola pero con beneficios</b>!!»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">M</span>
            <b>Marta R.</b>
            <time dateTime="2026-08-31">31 ago 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="constancia">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«<b>Han entrado en la rutina sin que me cueste nada</b>, que ya es mucho decir. La mayoría se quedan en 500 mg de colágeno y esta lleva 2.000 mg.»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">E</span>
            <b>El Gato Experto</b>
            <time dateTime="2026-10-11">11 oct 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="sabor polvo">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <a className={"src"} href="https://es.trustpilot.com/review/gumpro.es" rel="noopener">Trustpilot<span aria-hidden="true"> ↗</span></a>
          </div>
          <blockquote>«Me ha gustado mucho el producto. El packaging está genial, y es un plus que el envase sea de cristal. Además, <b>el sabor es muy bueno, mucho más cómodo y agradable que tomar cápsulas.</b>»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">E</span>
            <b>Emi P.</b>
            <time dateTime="2026-09-02">2 sep 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="polvo">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«A mí me costaba bastante hacerme suplementación de colágeno en polvo y tener que medir, remover bien… <b>Este formato es tan fácil como estar comiéndote una chuchería.</b>»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">A</span>
            <b>Amazon Customer</b>
            <time dateTime="2026-11-04">4 nov 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="envio">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <a className={"src"} href="https://es.trustpilot.com/review/gumpro.es" rel="noopener">Trustpilot<span aria-hidden="true"> ↗</span></a>
          </div>
          <blockquote>«<b>Pedido recibido en 24h.</b> Producto increíble»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">L</span>
            <b>Laura G.</b>
            <time dateTime="2026-08-31">31 ago 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="sabor constancia">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«Donde no hay duda es en el sabor: <b>están muy buenas, se toman con gusto</b> y resulta muy fácil mantener la rutina diaria, algo que no siempre pasa con otros formatos como los polvos o las pastillas.»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">J</span>
            <b>Jose G.</b>
            <time dateTime="2026-11-03">3 nov 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="envio">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <a className={"src"} href="https://es.trustpilot.com/review/gumpro.es" rel="noopener">Trustpilot<span aria-hidden="true"> ↗</span></a>
          </div>
          <blockquote>«Todo muy bien. El producto genial y muy chula la presentación, <b>entrega en menos de 48 horas.</b>»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">M</span>
            <b>M. Dolores</b>
            <time dateTime="2026-09-01">1 sep 2026</time>
          </figcaption>
        </figure>
        <figure className={"rvw"} data-t="polvo">
          <div className={"rvw-top"}>
            <span className={"stars"} role="img" aria-label="5 de 5 estrellas">★★★★★</span>
            <span className={"src"}>Amazon</span>
          </div>
          <blockquote>«En lugar de tener que preparar colágeno en polvo o tragar cápsulas, <b>simplemente tomas las dos gominolas diarias y listo.</b>»</blockquote>
          <figcaption>
            <span className={"ava"} aria-hidden="true">J</span>
            <b>Joqueval</b>
            <time dateTime="2026-11-01">1 nov 2026</time>
          </figcaption>
        </figure>
      </div>
      <p className={"fine"}>Opiniones de Colágeno, la primera fórmula a la venta, copiadas tal cual de Amazon.es y de Trustpilot. La mayoría de las de Amazon son del programa Vine, que entrega el producto a cambio de una opinión honesta.</p>
    </section>
  );
}

function ImportedSectionGumproenLaVidaReal() {
  return (
    <section className={"sec creators"} aria-labelledby="h-real">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Sin guion</p>
          <h2 id="h-real">Gumpro<br /><span className={"grad"}>en la vida real.</span></h2>
        </div>
        <p>Así llega y así se toma. Vídeos de gente que lo ha probado y fotos que los compradores han subido a Amazon con su opinión.</p>
      </div>
      <div className={"creator-grid"}><button type="button" className={"creator rv in"} aria-label="Ver el vídeo de Alex abriendo la caja"><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/4d2a20b3442a2301.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-1-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/8dcee75cfd2090f4.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Alex · Así llega</span></button><button type="button" className={"creator rv in"} style={{ "--i": "1" } as CSSProperties} aria-label="Ver el vídeo de Vane sobre el sabor"><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/624e06954bf1b176.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-2-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/b8c5241be2470619.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Vane · El sabor</span></button><button type="button" className={"creator rv in"} style={{ "--i": "2" } as CSSProperties} aria-label="Ver el vídeo de Vane: dos al día"><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/2bcfa8f5c5094fe6.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-3-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/50c2ac3cbdc567ff.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Vane · Dos al día</span></button></div>
      <div className={"ugc"}>
        <div className={"ugc-top rv in"}>
          <p className={"ugc-k"}>Fotos de compradores en Amazon</p>
          <a className={"ugc-a"} href="https://www.amazon.es/dp/B0HGM7FV6K#customerReviews" rel="noopener">Ver sus opiniones<span className={"sr"}> en Amazon.es</span><span aria-hidden="true"> ↗</span></a>
        </div>
        <ul className={"ugc-grid rv in"} aria-label="Fotos de compradores de Colágeno">
          <li style={{ "--d": "0" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-01-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/7a433976235a236f.webp" srcSet="/site-assets/7a433976235a236f.webp 640w, /site-assets/6dd6f5ff060af4aa.webp 1254w" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 66vw" width="640" height="640" loading="lazy" decoding="async" alt="Una mano saca un osito del frasco de Colágeno, en la mesa" style={{ "--op": "50% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "1" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-02-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/2c28e5e7386d16cf.webp" srcSet="/site-assets/2c28e5e7386d16cf.webp 480w, /site-assets/3d35801deb2610e0.webp 960w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="480" height="640" loading="lazy" decoding="async" alt="La caja negra de Gumpro, todavía cerrada" style={{ "--op": "50% 58%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "2" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-03-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/bf50a7345e869f63.webp" srcSet="/site-assets/bf50a7345e869f63.webp 436w, /site-assets/6d742e30f31d5bf4.webp 900w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="436" height="640" loading="lazy" decoding="async" alt="La caja abierta, con el frasco de Colágeno y la tarjeta de Gumpro" style={{ "--op": "50% 78%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "3" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-04-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/73e28c5f0bcb0818.webp" srcSet="/site-assets/73e28c5f0bcb0818.webp 640w, /site-assets/1320274ea3ac061c.webp 766w" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 25vw, 33vw" width="640" height="450" loading="lazy" decoding="async" alt="El frasco abierto, lleno de ositos, junto a su tapa" style={{ "--op": "42% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "4" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-05-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/eb1a54485436e374.webp" srcSet="/site-assets/eb1a54485436e374.webp 582w, /site-assets/13a482757c778fb9.webp 1058w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="582" height="640" loading="lazy" decoding="async" alt="Un osito de Colágeno entre dos dedos" style={{ "--op": "50% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "5" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-06-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/8d804fa9ae1dfb79.webp" srcSet="/site-assets/8d804fa9ae1dfb79.webp 640w, /site-assets/4f8822bd9712f9b0.webp 1440w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="640" height="480" loading="lazy" decoding="async" alt="Un osito en la punta del dedo, al lado del frasco" style={{ "--op": "66% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "6" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-07-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/8417018d34fcf375.webp" srcSet="/site-assets/8417018d34fcf375.webp 480w, /site-assets/4fcd35e581b5cfb7.webp 1080w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="480" height="640" loading="lazy" decoding="async" alt="El frasco de Colágeno en la mano, con la caja detrás" style={{ "--op": "45% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "7" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-08-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/314d9897eea4d48c.webp" srcSet="/site-assets/314d9897eea4d48c.webp 522w, /site-assets/f9474e1e15e9f6db.webp 1176w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="522" height="640" loading="lazy" decoding="async" alt="El frasco de Colágeno en la mano" style={{ "--op": "50% 45%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "8" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-09-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/a595620ec5b9d867.webp" srcSet="/site-assets/a595620ec5b9d867.webp 480w, /site-assets/3f1d934e66bcf955.webp 1080w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="480" height="640" loading="lazy" decoding="async" alt="El frasco abierto, visto desde arriba" style={{ "--op": "50% 50%" } as CSSProperties} />
              <span className={"ugc-more"} aria-hidden="true">+3</span>
            </button>
          </li>
          <li style={{ "--d": "9" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-10-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/bbbc73dc6554d813.webp" srcSet="/site-assets/bbbc73dc6554d813.webp 480w, /site-assets/1fe45da38f5d3f37.webp 1080w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="480" height="640" loading="lazy" decoding="async" alt="Un osito en la mano, con el frasco abierto al lado" style={{ "--op": "36% 55%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "10" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-11-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/8e76dd96107b3f05.webp" srcSet="/site-assets/8e76dd96107b3f05.webp 480w, /site-assets/e274fcb21e9f495a.webp 1080w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="480" height="640" loading="lazy" decoding="async" alt="El frasco de Colágeno en la mano, sobre una manta rosa" style={{ "--op": "50% 50%" } as CSSProperties} />
            </button>
          </li>
          <li style={{ "--d": "11" } as CSSProperties}>
            <button type="button" className={"ugc-b"} data-l="https://gumpro.es/themes/gumpro-2027/assets/img/ugc/amz-12-l.webp?v=20261210ugc">
              <span className={"sr"}>Ampliar la foto: </span>
              <img src="/site-assets/87106f7efe9433c1.webp" srcSet="/site-assets/87106f7efe9433c1.webp 604w, /site-assets/9b8faaf58a8f28e9.webp 900w" sizes="(min-width: 1024px) 17vw, (min-width: 640px) 25vw, 33vw" width="604" height="640" loading="lazy" decoding="async" alt="La tapa del frasco, con el oso de Gumpro" style={{ "--op": "50% 50%" } as CSSProperties} />
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}

function ImportedSectionLoQueTePreguntasantes() {
  return (
    <section className={"sec faq"} id="dudas" aria-labelledby="h-dudas">
      <div className={"faq-grid"}>
        <div className={"faq-side"}>
          <p className={"eyebrow"}>Sin rodeos</p>
          <h2 id="h-dudas">Lo que te preguntas<br /><span className={"grad"}>antes de comprar.</span></h2>
          <p className={"faq-lead"}>Catorce dudas y catorce respuestas cortas. Si la tuya no está, <a href="mailto:hola@gumpro.es">escríbenos</a>.</p>
          <div className={"faq-card"}>
            <img className={"hz"} src="/site-assets/006581eaba76990a.webp" width="800" height="1000" loading="lazy" alt="Frasco de Colágeno de Gumpro" />
            <div>
              <b>30 días para probarlo</b>
              <span>Si no te convence, te devolvemos el dinero. También con el frasco abierto.</span>
              <a className={"btn buy sm"} href="#producto">Probar Colágeno · 26,90 €</a>
            </div>
          </div>
        </div>
        <div className={"faq-list"}>
          <h3 className={"faq-g"}>Tomarlo</h3>
          <details open {...({ name: "faq" } as any)}>
            <summary>Ya probé el colágeno en polvo y lo dejé. ¿Por qué esto iba a ser distinto?</summary>
            <p>Porque el polvo pedía seis pasos cada mañana y aquí abres el frasco y masticas dos ositos. Y si en 30 días no te convence, te devolvemos el dinero, también con el frasco abierto.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuántos tengo que tomar?</summary>
            <p>Dos ositos al día, sin agua y a la hora que quieras. Un frasco trae 60, así que dura un mes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuándo voy a notar algo?</summary>
            <p>No damos plazos, porque depende de cada persona. Lo que importa es tomarlo cada día, y por eso lo hicimos fácil de tomar. El zinc contribuye al mantenimiento del cabello, de las uñas y de la piel en condiciones normales, y la vitamina C, a la formación normal de colágeno para el funcionamiento normal de la piel.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Lo pueden tomar los hombres?</summary>
            <p>Sí. Está pensado para cualquier adulto que quiera cuidarse por dentro.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Puedo tomarlo embarazada o dando el pecho?</summary>
            <p>No está recomendado durante el embarazo ni la lactancia. Lo dice la etiqueta y te lo decimos nosotros.</p>
          </details>
          <h3 className={"faq-g"}>La fórmula</h3>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Por qué 2.000 mg y no menos?</summary>
            <p>Porque es lo que queríamos tomar nosotros. Muchas gominolas llevan 200 o 500 mg de colágeno. Las nuestras, 2.000 mg por toma. Tienes la tabla nutricional entre las imágenes de arriba para compararla.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿No será una chuche con buen marketing?</summary>
            <p>Es lo que pensaríamos nosotros. Por eso empezamos por la fórmula y después conseguimos que supiera bien. Y cada lote pasa por un laboratorio externo independiente antes de salir.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Lleva azúcar?</summary>
            <p>Está endulzado con edulcorantes (maltitol y sucralosa), como indica la etiqueta. Un consumo excesivo puede producir efectos laxantes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Tiene gluten o lactosa?</summary>
            <p>No. Sin gluten y sin lactosa.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Es apto para veganos?</summary>
            <p>No. El colágeno es de origen bovino, así que no es apto para veganos ni vegetarianos.</p>
          </details>
          <h3 className={"faq-g"}>Pedido y garantía</h3>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuánto me sale al día?</summary>
            <p>Un frasco dura un mes: 0,90 € al día. Con la suscripción, 0,80 €. Con el pack de tres frascos, 0,60 €.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuándo llega?</summary>
            <p>Si pides antes de las 14:00, mañana (días laborables, península). El envío es gratis y sin mínimo.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Y si no me convence?</summary>
            <p>Tienes 30 días. Lo recogemos, también el frasco abierto, y te devolvemos el dinero cuando lo recibimos. Un frasco abierto por cliente; la recogida cuesta 3,90 €, que se descuentan del reembolso.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cómo funciona la suscripción?</summary>
            <p>Recibes tu frasco cada 1, 2 o 3 meses con un 10 % de descuento. Puedes pausarla o cancelarla cuando quieras desde tu cuenta, sin llamar a nadie.</p>
          </details>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionDelBlogDeGumpro() {
  return (
    <section className={"gbf-section"} aria-label="Del blog de Gumpro">
      <div className={"gbf-inner"}>
        <div className={"gbf-head"}>
          <div>
            <span className={"gbf-eyebrow"}>Sigue leyendo</span>
            <h2 className={"gbf-title"}>Del blog de Gumpro</h2>
          </div>
          <a className={"gbf-all"} href="/blog" rel="noopener" target="_blank">
              Ver todo el blog
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n        "}</a>
        </div>
        <div className={"gbf-track"} role="list"><a className={"gbf-card"} href="/blog/colageno-con-magnesio" rel="noopener" role="listitem" target="_blank">{"\n          "}<div className={"gbf-card-media"}><img src="/site-assets/3e50a9855dab0f69.jpg" alt="Colágeno con magnesio: combinación inteligente, marketing redundante o algo intermedio" loading="lazy" /></div>{"\n          "}<div className={"gbf-card-body"}><span className={"gbf-card-cat"}>Colágeno</span>            <h3 className={"gbf-card-title"}>Colágeno con magnesio: combinación inteligente, marketing redundante o algo intermedio</h3><span className={"gbf-card-link"}>
                  Leer artículo
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n            "}</span></div>{"\n        "}</a><a className={"gbf-card"} href="/blog/efectos-secundarios-del-colageno" rel="noopener" role="listitem" target="_blank">{"\n          "}<div className={"gbf-card-media"}><img src="/site-assets/871fa9025cdaa06f.jpg" alt="Efectos secundarios del colágeno: lo que dice la ciencia (sin alarmismo y sin marketing)" loading="lazy" /></div>{"\n          "}<div className={"gbf-card-body"}><span className={"gbf-card-cat"}>Colágeno</span>            <h3 className={"gbf-card-title"}>Efectos secundarios del colágeno: lo que dice la ciencia (sin alarmismo y sin marketing)</h3><span className={"gbf-card-link"}>
                  Leer artículo
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n            "}</span></div>{"\n        "}</a><a className={"gbf-card"} href="/blog/colageno-hidrolizado-marino-vegano" rel="noopener" role="listitem" target="_blank">{"\n          "}<div className={"gbf-card-media"}><img src="/site-assets/f0cd6b14ac1daa84.jpg" alt="Colágeno hidrolizado vs marino vs vegano: cuál elegir según la evidencia" loading="lazy" /></div>{"\n          "}<div className={"gbf-card-body"}><span className={"gbf-card-cat"}>Colágeno</span>            <h3 className={"gbf-card-title"}>Colágeno hidrolizado vs marino vs vegano: cuál elegir según la evidencia</h3><span className={"gbf-card-link"}>
                  Leer artículo
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n            "}</span></div>{"\n        "}</a><a className={"gbf-card"} href="/blog/cuanto-colageno-tomar-al-dia-mujer" rel="noopener" role="listitem" target="_blank">{"\n          "}<div className={"gbf-card-media"}><img src="/site-assets/e376fa1bce7810a8.jpg" alt="Cuánto colágeno tomar al día (mujer): la dosis que sí funciona según la ciencia" loading="lazy" /></div>{"\n          "}<div className={"gbf-card-body"}><span className={"gbf-card-cat"}>Colágeno</span>            <h3 className={"gbf-card-title"}>Cuánto colágeno tomar al día (mujer): la dosis que sí funciona según la ciencia</h3><span className={"gbf-card-link"}>
                  Leer artículo
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n            "}</span></div>{"\n        "}</a></div>
      </div>
    </section>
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
              <a href="#">Colágeno</a>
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
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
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
