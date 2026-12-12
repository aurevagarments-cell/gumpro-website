import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useImportedShell, useImportedNotify } from "../lib/imported-shell";
import { useImportedGallery } from "../lib/imported-gallery";
import { ImportedPageContext, useImportedPage, useImportedPurchase } from "../lib/imported-page";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/antiedad.gvision-gominolas-areds-luteina-zinc-6.css?raw";

export const Route = createFileRoute("/antiedad_/gvision-gominolas-areds-luteina-zinc-6")({
  head: () => ({ meta: [{ title: "Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" }] }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-full-width page-product tax-display-enabled product-id-6 product-g-vision product-id-category-5 product-id-manufacturer-1 product-id-supplier-0 product-available-for-order", "id": "product" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const shell = useImportedShell();
  const notify = useImportedNotify();
  const gallery = useImportedGallery();
  const purchase = useImportedPurchase(["31,41 €", "59,68 €", "84,82 €"], "31,41 €", 1);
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
        <div className={"gp2 gp2-ficha gp2-gama"} id="contenido">
          <ImportedSectionLuteNaYZinc />
          <div className={"ticker"} aria-hidden="true">
            <div className={"track"}><span>Envío gratis siempre</span><span>10 mg de luteína por toma</span><span>Formulado en España</span><span>Frasco de cristal</span><span>30 días para probarlo</span><span>Sabor lima-limón</span><span>Envío gratis siempre</span><span>10 mg de luteína por toma</span><span>Formulado en España</span><span>Frasco de cristal</span><span>30 días para probarlo</span><span>Sabor lima-limón</span></div>
          </div>
          <ImportedSectionLuteNaZincyVitaminas />
          <section className={"sec acts-sec"} id="ingredientes" aria-labelledby="h-ing">
            <div className={"head rv in"}>
              <div>
                <p className={"eyebrow"}>Uno a uno</p>
                <h2 id="h-ing">Cada activo,<br /><span className={"grad"}>con su cantidad.</span></h2>
              </div>
              <p>Lo que lleva, cuánto lleva y para qué está. Cantidades por toma diaria de 2 ositos.</p>
            </div>
            <ul className={"actv"}>
              <li className={"actv-c rv big b-yel in"} style={{ "--i": "0" } as CSSProperties}>
                <p className={"actv-d"}><b>10</b> mg</p>
                <h3>Luteína</h3>
                <p>Un carotenoide de las verduras de hoja verde, como las espinacas o la col rizada. Va con 2 mg de zeaxantina, su pariente del maíz y el pimiento naranja: las cantidades de la fórmula AREDS 2.</p>
              </li>
              <li className={"actv-c rv in"} style={{ "--i": "1" } as CSSProperties}>
                <p className={"actv-d"}><b>80</b> mg<small>800 % VRN</small></p>
                <h3>Zinc</h3>
                <p>Contribuye al mantenimiento de la visión en condiciones normales y al funcionamiento normal del sistema inmunitario. Va con 2 mg de cobre.</p>
              </li>
              <li className={"actv-c rv in"} style={{ "--i": "2" } as CSSProperties}>
                <p className={"actv-d"}><b>500</b> mg<small>625 % VRN</small></p>
                <h3>Vitamina C</h3>
                <p>Contribuye al funcionamiento normal del sistema inmunitario y a la protección de las células frente al daño oxidativo.</p>
              </li>
              <li className={"actv-c rv in"} style={{ "--i": "0" } as CSSProperties}>
                <p className={"actv-d"}><b>268</b> mg<small>2.233 % VRN</small></p>
                <h3>Vitamina E</h3>
                <p>En forma de tocoferoles. Contribuye a la protección de las células frente al daño oxidativo.</p>
              </li>
              <li className={"actv-c rv in"} style={{ "--i": "1" } as CSSProperties}>
                <p className={"actv-d"}><b>150</b> mg</p>
                <h3>Omega 3</h3>
                <p>Sale de 300 mg de aceite de pescado: 130 mg de DHA y 20 mg de EPA.</p>
              </li>
            </ul>
          </section>
          <ImportedSectionDosOsitosalDA />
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
          <section className={"cta rv in"} aria-labelledby="h-cierre"><img className={"bear c1"} src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c2"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c3"} src="/site-assets/de5e28e022fa3b39.webp" width="340" height="400" loading="lazy" alt="" /><h2 id="h-cierre">Cuidarse no debería saber a medicina.</h2><p>Dos ositos al día, con sabor a lima-limón.</p><button type="button" className={"btn white js-notify-trigger"} onClick={() => notify.openNotify("G-Vision")}>Avísame cuando vuelva</button>  <p className={"fine"}>30 días para probarlo. Si no te convence, te devolvemos el dinero.</p></section>
          <div className={"sbar"} id="stickyBar" aria-hidden="true">
            <img src="/site-assets/408969ca4d594eea.jpg" width="98" height="98" loading="lazy" alt="" />
            <p className={"sbar-t"}>
              <b>G-Vision</b>
              <span className={"pdp-sticky-bar-variant"}>Sin existencias</span>
            </p>
            <button className={"btn buy pdp-sticky-bar-cta js-notify-trigger"} type="button" id="stickyBarCta" tabIndex={-1} onClick={() => notify.openNotify("G-Vision")}>Avísame</button>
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
      <a aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" className={"gp-wa is-oculto"} href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%20sobre%20G-Vision%3A%20" id="gp-wa" rel="noopener" style={{ "--gp-wa-sube": "0px" } as CSSProperties} target="_blank">{"\n    "}<span className={"gp-wa__btn"}><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className={"gp-wa__label"} aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div id="navOverlay" className={"navbar-overlay"} aria-hidden="true" />
      <ul className={"ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete"} id="ui-id-1" tabIndex={0} style={{ display: "none" }} />
      {purchase.handoff && <div role="dialog" aria-modal="true" aria-label="Continuar en Gumpro" className="gumpro-service-dialog"><div><button type="button" aria-label="Cerrar" onClick={() => purchase.setHandoff(false)}>×</button><h2>Continúa en la tienda Gumpro</h2><p>Los pedidos y los avisos de stock se gestionan en la tienda original. Aquí no se ha enviado ningún pedido ni email.</p><a className="btn buy" href="https://gumpro.es/antiedad/gvision-gominolas-areds-luteina-zinc-6" target="_blank" rel="noopener noreferrer">Continuar en Gumpro</a></div></div>}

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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="635">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/antiedad/gvision-gominolas-areds-luteina-zinc-6" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)" onClick={shell.openCart}>{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={`navbar-toggle${shell.navOpen ? " active" : ""}`} id="navToggle" aria-label="Menú" aria-expanded={shell.navOpen} aria-controls="navLinks" onClick={shell.toggleNav}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedSectionLuteNaYZinc() {
  const { shell, notify, gallery, purchase } = useImportedPage();
  return (
    <section className={"pdp"} id="producto" aria-labelledby="h-prod">
      <div className={"gal zoom"} id="gal" style={{ "--gal1": "#FFF6DA", "--gal2": "#FFFCF3" } as CSSProperties}>
        <div className={"gal-main"}><ul ref={gallery.trackRef} onScroll={gallery.onScroll} className={"gal-track"} id="gal-track" tabIndex={-1} aria-label="Imágenes de G-Vision"><li className={"gal-s gal-hero"} id="g0" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/4c07c189bc582897.webp" type="image/webp" /><img className={"hz"} src="/site-assets/331b50092fd74421.jpg" width="800" height="800" fetchPriority="high" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 1"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g1" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/412d733012f9ba0a.webp" type="image/webp" /><img className={"hz"} src="/site-assets/4e418df81b671cbf.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 2"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g2" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/2932d81d9d0924f3.webp" type="image/webp" /><img className={"hz"} src="/site-assets/47642c945862fd60.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 3"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g3" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/96cd192a48ebea8b.webp" type="image/webp" /><img className={"hz"} src="/site-assets/bdc9a2f475458ee1.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 4"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g4" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/8d35290b3ff44605.webp" type="image/webp" /><img className={"hz"} src="/site-assets/fa17ccd2b26bdf0f.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 5"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g5" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/c57cd0eb8b0307c1.webp" type="image/webp" /><img className={"hz"} src="/site-assets/aed8e9a6719988d3.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 6"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g6" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/281abd131052ce11.webp" type="image/webp" /><img className={"hz"} src="/site-assets/592d0403ea273610.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 7"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g7" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/6e74c26b86f0459d.webp" type="image/webp" /><img className={"hz"} src="/site-assets/d05e759d9d7500fc.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 8"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g8" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/27fb9ec39957b5ea.webp" type="image/webp" /><img className={"hz"} src="/site-assets/4dfc6cb9be552c32.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 9"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li><li className={"gal-s cover"} id="g9" data-t="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro"><picture><source srcSet="/site-assets/02dc773f3ffc8977.webp" type="image/webp" /><img className={"hz"} src="/site-assets/45bfa3dc2af0efbb.jpg" width="800" height="800" loading="lazy" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" /></picture><button type="button" className={"gal-z"} onClick={(event) => gallery.open(gallery.index, event.currentTarget)} aria-label="Ampliar imagen 10"><svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M10 4v12M4 10h12" /></svg></button></li></ul><button type="button" className={"gal-nav gal-prev"} aria-label="Imagen anterior" disabled={gallery.index === 0} onClick={() => gallery.select(gallery.index - 1)}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4l-6 6 6 6" /></svg></button><button type="button" className={"gal-nav gal-next"} aria-label="Imagen siguiente" disabled={gallery.index === gallery.total - 1} onClick={() => gallery.select(gallery.index + 1)}><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 4l6 6-6 6" /></svg></button><p className={"gal-count"} aria-hidden="true"><span id="gal-i">{gallery.index + 1}</span> / 10</p></div>
        <ul className={"gal-thumbs"} id="gal-thumbs">
          <li>
            <button type="button" className={`gal-t${gallery.index === 0 ? " on" : ""}`} data-i="0" onClick={() => gallery.select(0)} aria-label="Ver imagen 1" aria-current={gallery.index === 0}>
              <img src="/site-assets/408969ca4d594eea.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 1 ? " on" : ""}`} data-i="1" onClick={() => gallery.select(1)} aria-label="Ver imagen 2">
              <img src="/site-assets/3acdb8fe53c2f0aa.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 2 ? " on" : ""}`} data-i="2" onClick={() => gallery.select(2)} aria-label="Ver imagen 3">
              <img src="/site-assets/d889b5afa6eb2630.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 3 ? " on" : ""}`} data-i="3" onClick={() => gallery.select(3)} aria-label="Ver imagen 4">
              <img src="/site-assets/762b1c620f7118bf.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 4 ? " on" : ""}`} data-i="4" onClick={() => gallery.select(4)} aria-label="Ver imagen 5">
              <img src="/site-assets/5243966fd0b5fd71.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 5 ? " on" : ""}`} data-i="5" onClick={() => gallery.select(5)} aria-label="Ver imagen 6">
              <img src="/site-assets/9e327ca2611b86e3.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 6 ? " on" : ""}`} data-i="6" onClick={() => gallery.select(6)} aria-label="Ver imagen 7">
              <img src="/site-assets/8e2a3c1bc0f28565.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 7 ? " on" : ""}`} data-i="7" onClick={() => gallery.select(7)} aria-label="Ver imagen 8">
              <img src="/site-assets/d5d582000baf7956.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 8 ? " on" : ""}`} data-i="8" onClick={() => gallery.select(8)} aria-label="Ver imagen 9">
              <img src="/site-assets/cdb86574dd319ec3.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
          <li>
            <button type="button" className={`gal-t${gallery.index === 9 ? " on" : ""}`} data-i="9" onClick={() => gallery.select(9)} aria-label="Ver imagen 10">
              <img src="/site-assets/13aa3c0618add811.jpg" width="98" height="98" loading="lazy" alt="" />
            </button>
          </li>
        </ul>
      </div>
      <div className={"buy-col"} style={{ "--bh": "1103px" } as CSSProperties} data-site-import-responsive="105">
        <nav className={"crumb"} aria-label="Estás en">
          <a href="/">Inicio</a>
          <span aria-hidden="true">/</span>
          <a href="/3-productos">Fórmulas</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">G-Vision</span>
        </nav>
        <p className={"eyebrow"}>G-Vision · Vista y defensas</p>
        <h1 id="h-prod">Luteína y zinc en gominolas <span className={"grad"}>que sí te tomas.</span></h1>
        <p className={"lead"}>Luteína, zeaxantina, zinc, cobre y vitaminas C y E en dos ositos con sabor a lima-limón. Las cantidades de la fórmula AREDS 2, más 150 mg de omega 3.</p>
        <form method="post" id="add-to-cart-or-refresh" className={"add-to-cart-or-refresh buybox"} onSubmit={(event) => { event.preventDefault(); purchase.setHandoff(true); }}><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="6" id="product_page_product_id" /><input type="hidden" name="id_customization" defaultValue="0" id="product_customization_id" className={"js-product-customization-id"} /><div className={"input-group bootstrap-touchspin"}><span className={"input-group-addon bootstrap-touchspin-prefix"} style={{ display: "none" }} /><input type="hidden" name="qty" id="quantity_wanted" value={purchase.mode === "subscribe" ? 1 : purchase.quantity} className={"form-control"} style={{ display: "block" }} /><span className={"input-group-addon bootstrap-touchspin-postfix"} style={{ display: "none" }} /><span className={"input-group-btn-vertical"}><button className={"btn btn-touchspin js-touchspin bootstrap-touchspin-up"} type="button"><i className={"material-icons touchspin-up"} /></button><button className={"btn btn-touchspin js-touchspin bootstrap-touchspin-down"} type="button"><i className={"material-icons touchspin-down"} /></button></span></div><div className={"pdp-native-variants"} style={{ display: "none" }} aria-hidden="true"><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="1" defaultChecked /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="2" /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="3" /><input type="radio" className={"js-native-group-radio"} name="group[1]" defaultValue="4" /></div><div className={"gp-buy pdp-purchase-cards"}><fieldset className={"opts"}><legend>Cómo lo quieres</legend><label className={`opt pdp-card pdp-card--single${purchase.mode === "single" ? " is-selected" : ""}`}>{"\n          "}<input type="radio" name="purchase_type" value="single" className={"pdp-card-input"} checked={purchase.mode === "single"} onChange={() => purchase.setMode("single")} />{"\n          "}<span className={"opt-in"}><b className={"pdp-card-title"}>Compra única</b><small>1, 2 o 3 frascos. Cuantos más, más barato.</small></span>{"\n                      "}<span className={"opt-p pdp-card-price"}><b>31,41 €</b>/frasco<small className={"opt-from"}>Pack: desde 28,27 €/frasco</small><span className={"pdp-card-price-value"} hidden>31,41 €</span></span>{"\n                  "}</label><label className={`opt pdp-card pdp-card--subscribe${purchase.mode === "subscribe" ? " is-selected" : ""}`}>{"\n          "}<input type="radio" name="purchase_type" value="subscribe" className={"pdp-card-input"} checked={purchase.mode === "subscribe"} onChange={() => purchase.setMode("subscribe")} />{"\n          "}<span className={"opt-in"}><b className={"pdp-card-title"}>Suscripción</b><small>Te llega solo. La cancelas cuando quieras.</small></span>{"\n                      "}<span className={"opt-p pdp-card-price"}><span className={"pdp-card-price-row"}><strong>31,41 €</strong></span>/frasco</span>{"\n                  "}</label></fieldset><fieldset id="volume-packs-ui" className={"packs pdp-volume-packs"} hidden={purchase.mode !== "single"} aria-hidden={purchase.mode !== "single"}><legend>Cuántos frascos</legend><label className={`pack pdp-volume-pack${purchase.quantity === 1 ? " is-active" : ""}`} data-qty="1">{"\n          "}<input type="radio" name="volume_pack" value="1" className={"pdp-volume-pack-input"} checked={purchase.quantity === 1} onChange={() => purchase.setQuantity(1)} />{"\n          "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>1 frasco</b><small>Un mes, para probarlo</small></span>{"\n          "}<span className={"pack-p"}><b className={"pdp-volume-pack-final"}>31,41 €</b></span>{"\n        "}</label><label className={`pack pdp-volume-pack${purchase.quantity === 2 ? " is-active" : ""}`}>{"\n          "}<input type="radio" name="volume_pack" value="2" className={"pdp-volume-pack-input"} checked={purchase.quantity === 2} onChange={() => purchase.setQuantity(2)} />{"\n          "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>2 frascos</b>{" "}<em className={"pack-off"}>−5 %</em><small>Dos meses<span className={"pack-dot"} aria-hidden="true"> · </span><span className={"pdp-volume-pack-save"}>Ahorras 3,14 €</span></small></span>{"\n          "}<span className={"pack-p"}><s className={"pdp-volume-pack-crossed"}>62,83 €</s><b className={"pdp-volume-pack-final"}>59,68 €</b><small>29,84 €/frasco</small></span>{"\n        "}</label><label className={`pack pdp-volume-pack pdp-volume-pack--featured${purchase.quantity === 3 ? " is-active" : ""}`}>{"\n            "}<span className={"pack-tab"}>Mejor precio</span>{"\n            "}<input type="radio" name="volume_pack" value="3" className={"pdp-volume-pack-input"} checked={purchase.quantity === 3} onChange={() => purchase.setQuantity(3)} />{"\n            "}<span className={"pack-in"}><b className={"pdp-volume-pack-qty"}>3 frascos</b>{" "}<em className={"pack-off"}>−10 %</em><small>Tres meses<span className={"pack-dot"} aria-hidden="true"> · </span><span className={"pdp-volume-pack-save"}>Ahorras 9,42 €</span></small></span>{"\n            "}<span className={"pack-p"}><s className={"pdp-volume-pack-crossed"}>94,24 €</s><b className={"pdp-volume-pack-final"}>84,82 €</b><small>28,27 €/frasco</small></span>{"\n          "}</label></fieldset><fieldset className={"freq"} id="pdpFrequencySelector" hidden={purchase.mode !== "subscribe"}><legend>Cada cuánto te llega</legend><div className={"freq-row"}><label><input type="radio" name="gp_freq" value="2" checked={purchase.frequency === "2"} onChange={() => purchase.setFrequency("2")} /><span>Cada mes</span></label><label><input type="radio" name="gp_freq" value="3" checked={purchase.frequency === "3"} onChange={() => purchase.setFrequency("3")} /><span>Cada 2 meses</span></label><label><input type="radio" name="gp_freq" value="4" checked={purchase.frequency === "4"} onChange={() => purchase.setFrequency("4")} /><span>Cada 3 meses</span></label></div></fieldset></div><div className={"product-prices js-product-prices"}><div className={"product-price h5 "}><div className={"current-price"}><span className={"current-price-value"} {...({ content: "31.41" } as any)}>{purchase.total}</span></div></div><div className={"tax-shipping-delivery-label"}>
                  Impuestos incluidos
                
          
                            </div></div><div className={"oos"}><p className={"oos-t"}><b>Ahora mismo, sin existencias.</b> Te escribimos en cuanto vuelva, una sola vez.</p><button type="button" className={"btn buy big pdp-cta js-notify-trigger"} aria-label="Avísame cuando G-Vision esté disponible" onClick={() => notify.openNotify("G-Vision")}>Avísame cuando vuelva</button></div><ul className={"trust"}><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></svg><span><b>Envío gratis</b> en 24 h</span></li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 3-6.2" /><path d="M4 4v4h4" /></svg><span><b>30 días</b> para probarlo</span></li><li><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2.5" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg><span><b>Pago seguro</b></span></li></ul></form>
        <ul className={"facts3"}>
          <li><b>60</b>ositos · un mes</li>
          <li><b>2</b>al día</li>
          <li><b>10 mg</b>de luteína</li>
          <li className={"fl"}><b>Lima-limón</b>sabor</li>
        </ul>
        <p className={"fine age"}>Complemento alimenticio para adultos. Mantener fuera del alcance de los niños.</p>
      </div>
    </section>
  );
}

function ImportedSectionLuteNaZincyVitaminas() {
  return (
    <section className={"sec story"} id="formula" aria-labelledby="h-formula" style={{ "--fbg": "#372F7E", "--soft": "#FFE38A" } as CSSProperties}>
      <div className={"story-in"}>
        <p className={"eyebrow"}>Lo que hay dentro</p>
        <h2 id="h-formula">Luteína, zinc<br /><span className={"soft"}>y vitaminas C y E.</span></h2>
        <div className={"story-grid"}>
          <div className={"fb-col"}>
            <div className={"fillbear"} id="f-bear" aria-hidden="true"><img className={"fb-ghost"} src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className={"fb-line"} src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className={"fb-liquid"} style={{ transform: "translateY(calc(0% - 26px))" }}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className={"fb-band"}><div className={"fb-in"} style={{ transform: "translateY(calc(0% + 26px))" }}><img src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className={"fb-bub b1"} /><i className={"fb-bub b2"} /><i className={"fb-bub b3"} /></div></div>
            <p className={"fb-dose"}>
              <b id="f-num">10 mg</b>
              <span>de luteína en 2 ositos</span>
            </p>
          </div>
          <div className={"story-copy"}>
            <p className={"avail"}>Sin letra pequeña</p>
            <h3>Lo que pone la etiqueta es lo que hay.</h3>
            <ul className={"claims"}>
              <li><b>Zinc.</b> Contribuye al mantenimiento de la visión en condiciones normales.</li>
              <li><b>Zinc, cobre y vitamina C.</b> Contribuyen al funcionamiento normal del sistema inmunitario.</li>
              <li><b>Vitaminas C y E, zinc y cobre.</b> Contribuyen a la protección de las células frente al daño oxidativo.</li>
            </ul>
            <p className={"claims-in"}>Suena a texto legal porque lo es. Es lo que la UE permite decir de cada activo, y preferimos eso a prometerte milagros.</p>
            <ul className={"facts"}>
              <li><b>60</b>ositos · un mes</li>
              <li><b>2</b>al día</li>
              <li><b>30</b>días para probarlo</li>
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
                <th scope="row">Vitamina C</th>
                <td>500 mg</td>
                <td>625 %</td>
              </tr>
              <tr>
                <th scope="row">Aceite de pescado</th>
                <td>300 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Omega 3</th>
                <td>150 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">DHA</th>
                <td>130 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">EPA</th>
                <td>20 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Vitamina E</th>
                <td>268 mg</td>
                <td>2.233 %</td>
              </tr>
              <tr>
                <th scope="row">Zinc</th>
                <td>80 mg</td>
                <td>800 %</td>
              </tr>
              <tr>
                <th scope="row">Luteína</th>
                <td>10 mg</td>
                <td>—</td>
              </tr>
              <tr>
                <th scope="row">Cobre</th>
                <td>2 mg</td>
                <td>200 %</td>
              </tr>
              <tr>
                <th scope="row">Zeaxantina</th>
                <td>2 mg</td>
                <td>—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={"fine"}>VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE (Reglamento 432/2012).</p>
      </div>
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
        <p>Mejor con una comida que lleve algo de grasa, porque la luteína, la zeaxantina y la vitamina E son liposolubles. Y siempre a la misma hora, así no se te olvida.</p>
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
                <source type="image/avif" srcSet="/site-assets/da7afa7cbefee280.avif 640w, /site-assets/716564a3d925bcb7.avif 1100w" sizes="(max-width:720px) 82vw, 31vw" />
                <img src="/site-assets/7978b616ffde4643.webp" srcSet="/site-assets/7978b616ffde4643.webp 640w, /site-assets/5f9910436fa08835.webp 1100w" sizes="(max-width:720px) 82vw, 31vw" width="640" height="854" loading="lazy" decoding="async" alt="Hombre que se estira junto a la ventana con el frasco de G-Vision en el alféizar" style={{ objectPosition: "50% 52%" } as CSSProperties} />
              </picture>
            </div>
            <b>1</b>
            <h3>Déjalo a la vista</h3>
            <p>En la mesa o junto a la cafetera, donde lo veas a la hora de comer.</p>
          </li>
          <li className={"rv st-bears in"} style={{ "--i": "1" } as CSSProperties}>
            <div className={"st-vis"} aria-hidden="true" style={{ "--glow": "rgba(255,196,64,.26)" } as CSSProperties}>
              <img src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" decoding="async" alt="" />
              <img src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" decoding="async" alt="" />
            </div>
            <b>2</b>
            <h3>Mastica dos ositos</h3>
            <p>Saben a lima-limón y no necesitas agua.</p>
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
            <p>No hay nada que medir. Un frasco trae 60 ositos, así que dura un mes.</p>
          </li>
        </ol>
      </div>
      <div className={"warn rv in"}>
        <h3>Antes de tomarlo</h3>
        <p>Contiene pescado. No superar la dosis diaria expresamente recomendada (2 gominolas). Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada ni de un estilo de vida saludable. Mantener fuera del alcance de los niños más pequeños. No apto para menores de 18 años. No recomendado durante el embarazo ni la lactancia. Si tomas medicación o tienes alergias, consulta a tu médico.</p>
      </div>
    </section>
  );
}

function ImportedSectionLoQueTePreguntasantes() {
  const { shell, notify, gallery, purchase } = useImportedPage();
  return (
    <section className={"sec faq"} id="dudas" aria-labelledby="h-dudas">
      <div className={"faq-grid"}>
        <div className={"faq-side"}>
          <p className={"eyebrow"}>Sin rodeos</p>
          <h2 id="h-dudas">Lo que te preguntas<br /><span className={"grad"}>antes de pedirlo.</span></h2>
          <p className={"faq-lead"}>Respuestas cortas. Si la tuya no está, <a href="/contactenos">escríbenos</a>.</p>
          <div className={"faq-card"}>
            <img className={"hz"} src="/site-assets/80f5461a3c6f7c58.jpg" width="452" height="452" loading="lazy" alt="Frasco de G-Vision" />
            <div>
              <b>30 días para probarlo</b>
              <span>Si no te convence, te devolvemos el dinero. También con el frasco abierto.</span>
              <button type="button" className={"btn buy sm js-notify-trigger"} onClick={() => notify.openNotify("G-Vision")}>Avísame cuando vuelva</button>
            </div>
          </div>
        </div>
        <div className={"faq-list"}>
          <details open {...({ name: "faq" } as any)}>
            <summary>¿Cuántos tengo que tomar?</summary>
            <p>Dos ositos al día, masticados y sin agua, mejor con una comida. Un frasco trae 60, así que dura un mes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Qué es la fórmula AREDS 2?</summary>
            <p>La combinación de nutrientes que usó el estudio AREDS 2 del National Eye Institute de Estados Unidos: 500 mg de vitamina C, 268 mg de vitamina E, 80 mg de zinc, 2 mg de cobre, 10 mg de luteína y 2 mg de zeaxantina al día. Dos ositos de G-Vision llevan esas mismas cantidades, más 150 mg de omega 3.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Sabe a pescado?</summary>
            <p>No. Lleva 300 mg de aceite de pescado, pero sabe a lima-limón. Si tienes alergia al pescado, este no es para ti.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Lleva azúcar?</summary>
            <p>No lleva azúcares añadidos. Va endulzado con eritritol y glucósidos de esteviol (estevia).</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Puedo tomarlo con otros suplementos?</summary>
            <p>Suma el zinc y las vitaminas C y E de todo lo que tomes y no pases de lo que indica cada etiqueta. Si tomas medicación o tienes dudas, consulta a tu médico.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Puedo tomarlo embarazada o dando el pecho?</summary>
            <p>No está recomendado durante el embarazo ni la lactancia. Si tomas medicación, consulta antes a tu médico.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Y si no me convence?</summary>
            <p>Tienes 30 días para probarlo. Si no te convence, te devolvemos el dinero, también con el frasco abierto.</p>
          </details>
        </div>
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
              <a href="#">G-Vision</a>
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
