import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";
import { useImportedShell } from "../lib/imported-shell";
import { useImportedJar } from "../lib/imported-jar";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gumpro — Suplementos en gominolas con eficacia probada" },
      { name: "description", content: "Descubre las fórmulas Gumpro en gominolas: colágeno, magnesio, creatina, omega 3 y luteína, formuladas en España." },
      { property: "og:title", content: "Gumpro — Suplementos en gominolas con eficacia probada" },
      { property: "og:description", content: "Suplementos en gominolas con la dosis escrita en grande, sin agua ni cacito." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-full-width page-index tax-display-enabled", "data-site-import-responsive-incomplete": "class-range-budget", "id": "index" } } },
  component: Index,
});

function Index() {
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const shell = useImportedShell();
  const jar = useImportedJar();
  const [heroWord, setHeroWord] = useState(2);
  const [notifyProduct, setNotifyProduct] = useState<string | null>(null);
  const [creatorVideo, setCreatorVideo] = useState<{ src: string; poster: string; label: string } | null>(null);
  const creatorDialogRef = useRef<HTMLDialogElement>(null);
  const notifyEmailRef = useRef<HTMLInputElement>(null);
  useImportedLayout();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setHeroWord((word) => (word + 1) % 6), 3200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (notifyProduct) notifyEmailRef.current?.focus();
  }, [notifyProduct]);

  useEffect(() => {
    const dialog = creatorDialogRef.current;
    if (!creatorVideo || !dialog) return;
    if (!dialog.open) dialog.showModal();
    const video = dialog.querySelector("video");
    void video?.play().catch(() => {});
    return () => {
      video?.pause();
      if (dialog.open) dialog.close();
    };
  }, [creatorVideo]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setNotifyProduct(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <style>{capturedCSS}</style>
      <header className={isMobile ? "header is-open" : "header"} id="header">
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
        <a className={"gp-promo-band gp-promo-band--cd"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className={"gp-promo-band__name"}>Special Christmas</span>{"\n        "}<span className={"gp-promo-band__txt"}><span className={"gp-promo-band__prod"}>Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className={"gp-promo-band__cd"}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className={"gp-promo-band__cta"}><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className={"gp-promo-band-space"} aria-hidden="true" />
        <div className={"gp2 gp2-home"} id="contenido">
          <ImportedSectionSuplementosQueSTe activeWord={heroWord} />
          <div className={"ticker"} aria-hidden="true">
            <div className={"track"}><span>Envío gratis siempre</span><span>Sin agua ni cacito</span><span>Formulado en España</span><span>La dosis, en grande</span><span>Frasco de cristal</span><span>30 días para probarlo</span><span>Envío gratis siempre</span><span>Sin agua ni cacito</span><span>Formulado en España</span><span>La dosis, en grande</span><span>Frasco de cristal</span><span>30 días para probarlo</span></div>
          </div>
          <ImportedSectionQuNecesitasCuidar />
          <ImportedSectionEligeTuFrasco onNotify={setNotifyProduct} />
          <section className={"sec dark manifest"} id="formato" aria-labelledby="h-formato">
            <div className={"head rv in"}>
              <div>
                <p className={"eyebrow"}>Seis pasos antes del primer café</p>
                <h2 id="h-formato">¿Los has dejado otras veces?<br /><span className={"grad"}>Mira el formato.</span></h2>
              </div>
              <p>Si tienes un bote de polvos al fondo del armario o unas cápsulas a medias en un cajón, no eres la única persona. Cada toma pedía seis pasos y, al final, cuesta seguir.</p>
            </div>
            <p className={"steps rv in"}>
              <span className={"struck"}>Buscar un vaso. Echar agua. Medir el cacito. Remover. Beber. Fregar.</span>
            </p>
            <div className={"stats"}>
              <div className={"stat rv in"}>
                <b className={"grad"}>2.000 mg</b>
                <h3>Lleva nuestro Colágeno</h3>
                <p>Muchas gominolas de colágeno se quedan en 200 o 500 mg. Compara etiquetas.</p>
              </div>
              <div className={"stat rv in"} style={{ "--i": "1" } as CSSProperties}>
                <b className={"grad"}>0 vasos</b>
                <h3>Ni agua ni cacito</h3>
                <p>Dos o tres ositos al día, con o sin comida. A la hora que quieras.</p>
              </div>
              <div className={"stat rv in"} style={{ "--i": "2" } as CSSProperties}>
                <b className={"grad"}>2 segundos</b>
                <h3>Para tomarlo</h3>
                <p>Abres el frasco y masticas. No hay nada que medir ni que fregar.</p>
              </div>
              <div className={"stat rv in"} style={{ "--i": "3" } as CSSProperties}>
                <b className={"grad"}>30 días</b>
                <h3>Para probarlo</h3>
                <p>Si no te convence, te devolvemos el dinero. También con el frasco abierto.</p>
              </div>
            </div>
            <p className={"motto rv in"}>La constancia es el ingrediente activo.</p>
          </section>
          <section ref={jar.sectionRef} className={`scene dark${jar.enabled ? " pin" : ""}${jar.ready ? " live" : ""}`} data-frame={jar.frame} id="etiqueta" aria-labelledby="h-etiqueta" data-src="https://gumpro.es/themes/gumpro-2027/assets/img/pr1/f{i}.avif">
            <div className={"scene-pin"}>
              <div className={"scene-head"}>
                <p className={"eyebrow"}>Un frasco Gumpro por dentro · Colágeno</p>
                <h2 id="h-etiqueta">¿Demasiado rico para ser serio?<br /><span className={"grad"}>Mira la etiqueta.</span></h2>
              </div>
              <div className={"scene-stage"}>
                <div className={`pt p1${jar.progress >= 0.06 || !jar.enabled ? " on" : ""}`}>
                  <b>60 ositos</b>
                  <span>Un frasco, un mes. Frutos del bosque.</span>
                </div>
                <div className={`pt p2${jar.progress >= 0.3 || !jar.enabled ? " on" : ""}`}>
                  <b>Cristal y metal</b>
                  <span>Lo que tomas no se guarda en plástico.</span>
                </div>
                <div className={"scene-jar"}>
                  <div className={"glow"} />
                  <img src="/site-assets/a5175dc40cacd6c1.webp" width="800" height="800" loading="lazy" alt="Frasco de cristal de Colágeno de Gumpro lleno de ositos rojos, con su etiqueta" />
                  <canvas ref={jar.canvasRef} width="640" height="640" aria-hidden="true" />
                </div>
                <div className={`pt p3${jar.progress >= 0.52 || !jar.enabled ? " on" : ""}`}>
                  <b>2.000 mg</b>
                  <span>De colágeno por toma. Escrito en grande.</span>
                </div>
                <div className={`pt p4${jar.progress >= 0.72 || !jar.enabled ? " on" : ""}`}>
                  <b>9 activos</b>
                  <span>Cada uno con su cantidad en la etiqueta.</span>
                </div>
              </div>
              <p className={"scene-foot"}>Dale la vuelta a cualquier otro frasco y compara.</p>
            </div>
          </section>
          <ImportedSectionCincoFRmulassinLetra />
          <ImportedSectionUnPasoenLugarDe />
          <ImportedSectionGominolasVsPastillas />
          <ImportedSectionGumproenLaVidaReal onCreator={setCreatorVideo} />
          <ImportedSectionLoQueCuentanquienesLo />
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
          <section className={"cta rv in"} aria-labelledby="h-cierre"><img className={"bear c1"} src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c2"} src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className={"bear c3"} src="/site-assets/de5e28e022fa3b39.webp" width="340" height="400" loading="lazy" alt="" /><h2 id="h-cierre">Cuidarse no debería saber a medicina.</h2><p>Dos ositos al día, con sabor a fruta.</p><a className={"btn white"} href="#formulas">Elige tu fórmula</a><p className={"fine"}>30 días para probarlo. Si no te convence, te devolvemos el dinero.</p></section>
        </div>
      </main>
      {creatorVideo && (
        <dialog
          ref={creatorDialogRef}
          className="gp2-vmodal"
          aria-label="Vídeo"
          onCancel={(event) => {
            event.preventDefault();
            setCreatorVideo(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setCreatorVideo(null);
          }}
        >
          <div className="gp2-vmodal__box">
            <video className="gp2-vmodal__v" controls playsInline preload="auto" poster={creatorVideo.poster} src={creatorVideo.src} />
            <button type="button" className="gp2-vmodal__x" aria-label="Cerrar el vídeo" onClick={() => setCreatorVideo(null)}>×</button>
            <p className="gp2-vmodal__who">{creatorVideo.label}</p>
          </div>
        </dialog>
      )}
      <div id="footer">
        <ImportedFooter />
        <div className={`notify-modal-backdrop${notifyProduct ? " active" : ""}`} id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden={!notifyProduct} onClick={(event) => { if (event.target === event.currentTarget) setNotifyProduct(null); }}>
          <div className={"notify-modal"}>
            <button type="button" className={"notify-modal-close"} id="notifyClose" aria-label="Cerrar" onClick={() => setNotifyProduct(null)}>×</button>
            <div className={"notify-modal-content"} id="notifyModalContent">
              <h3 className={"notify-modal-title"} id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className={"notify-modal-product"} id="notifyProductName">{notifyProduct}</p>
              <p className={"notify-modal-desc"}>Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className={"notify-modal-form"} id="notifyForm" method="post" noValidate><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input ref={notifyEmailRef} type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className={"notify-modal-gdpr"}>{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button type="submit" className={"notify-modal-submit"}>Avísame por email</button><p className={"notify-modal-msg"} id="notifyMsg" role="status" aria-live="polite" /></form>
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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="974">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)" onClick={onCartOpen}>{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={`navbar-toggle${navOpen ? " active" : ""}`} id="navToggle" type="button" aria-label="Menú" aria-expanded={navOpen} aria-controls="navLinks" onClick={onNavToggle}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

const heroWords = ["sí te tomas.", "no dan pereza.", "no piden agua.", "se mastican.", "saben a fruta.", "te apetecen."];

function ImportedSectionSuplementosQueSTe({ activeWord }: { activeWord: number }) {
  return (
    <section className={"hero"} aria-labelledby="h-hero">
      <div className={"hero-txt"}>
        <p className={"eyebrow"}>Oh my Gum!</p>
        <h1 id="h-hero">Suplementos<span className={"q-d"}> que</span> <span className={"rot"} id="rot">{heroWords.map((word, index) => <span key={word} className={`rot-i grad${activeWord === index ? " on" : ""}`} aria-hidden={activeWord !== index}><span className={"q-m"} />{word}</span>)}</span></h1>
        <p className={"lead"}>Colágeno, magnesio, creatina, omega 3 y luteína, en gominolas con la dosis escrita en grande. Te las tomas en dos segundos y sin agua.</p>
        <div className={"btns"}><a className={"btn buy"} href="#formulas">Elige tu fórmula</a><a className={"btn line"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1">Empezar por Colágeno · 26,90 €</a></div>
        <ul className={"proof"}>
          <li><b>4,7/5</b> Colágeno en Amazon</li>
          <li><b>Envío gratis</b> en 24 h</li>
          <li><b>30 días</b> para probarlo</li>
        </ul>
      </div>
      <div className={"stage"} aria-hidden="true"><div className={"glow"} /><div className={"\x72ing"} /><img className={"bear b1"} data-d="38" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" alt="" style={{ translate: "0px" } as CSSProperties} /><img className={"bear b2"} data-d="-26" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" alt="" style={{ translate: "0px" } as CSSProperties} /><video className={"jar"} muted loop playsInline preload="auto" poster="/site-assets/e7753dbfe17adfde.webp" width="640" height="640" data-go="1"><source src="/site-assets/fbaca1082548b6c6.mp4" type="video/mp4" /></video><img className={"bear b3"} data-d="54" src="/site-assets/de5e28e022fa3b39.webp" width="340" height="400" alt="" style={{ translate: "0px" } as CSSProperties} /><img className={"bear b4"} data-d="-44" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" alt="" style={{ translate: "0px" } as CSSProperties} /><img className={"bear b5"} data-d="30" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" alt="" style={{ translate: "0px" } as CSSProperties} /></div>
    </section>
  );
}

function ImportedSectionQuNecesitasCuidar() {
  return (
    <section className={"goals"} id="objetivos" aria-labelledby="h-obj">
      <div className={"goal-head rv in"}>
        <div>
          <p className={"eyebrow"}>Empieza por lo que te importa</p>
          <h2 id="h-obj">¿Qué necesitas <span className={"grad"}>cuidar?</span></h2>
        </div>
        <div className={"goal-ctl"}>
          <button type="button" className={"g-prev"} aria-label="Ver objetivos anteriores" disabled>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 4l-6 6 6 6M6 10h11" />
            </svg>
          </button>
          <button type="button" className={"g-next"} aria-label="Ver más objetivos">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 4l6 6-6 6M14 10H3" />
            </svg>
          </button>
        </div>
      </div>
      <ul className={"goal-row"}>
        <li>
          <a className={"goal"} data-f="collagen" href="#formulas">
            <img src="/site-assets/690ff40d05896bd9.webp" width="630" height="860" loading="lazy" alt="Mujer de unos cuarenta años riendo con los ojos cerrados y el pelo suelto" />
            <span className={"goal-tag now"}>Colágeno · En casa en 24 h</span>
            <b className={"goal-t"}>Piel, pelo y uñas</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
        <li>
          <a className={"goal"} data-f="collagen" href="#formulas">
            <img src="/site-assets/9806482ae45567bd.webp" width="630" height="860" loading="lazy" alt="Mujer de pelo plateado caminando y riendo por un sendero junto al mar" />
            <span className={"goal-tag now"}>Colágeno · En casa en 24 h</span>
            <b className={"goal-t"}>Huesos y cartílagos</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
        <li>
          <a className={"goal"} data-f="magnesio" href="#formulas">
            <img src="/site-assets/b868715a76656142.webp" width="630" height="860" loading="lazy" alt="Mujer saltando sobre una duna al amanecer con los brazos abiertos" />
            <span className={"goal-tag"}>Triple Magnesio · Próximamente</span>
            <b className={"goal-t"}>Energía</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
        <li>
          <a className={"goal"} data-f="creatina" href="#formulas">
            <img src="/site-assets/6d7f4e21034d0d4c.webp" width="630" height="860" loading="lazy" alt="Velocista saliendo con fuerza en una pista de atletismo" />
            <span className={"goal-tag"}>Creatina · Próximamente</span>
            <b className={"goal-t"}>Rendimiento</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
        <li>
          <a className={"goal"} data-f="omega" href="#formulas">
            <img src="/site-assets/6a56394c0288fbd8.webp" width="630" height="860" loading="lazy" alt="Hombre con barba y los ojos cerrados, con la mano en el pecho, frente al mar" />
            <span className={"goal-tag"}>Omega 3 · Próximamente</span>
            <b className={"goal-t"}>Corazón y cerebro</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
        <li>
          <a className={"goal"} data-f="gvision" href="#formulas">
            <img src="/site-assets/83b4260ebde2ef14.webp" width="630" height="860" loading="lazy" alt="Mujer con gafas redondas riendo" />
            <span className={"goal-tag"}>G-Vision · Próximamente</span>
            <b className={"goal-t"}>Visión</b>
            <span className={"goal-go"} aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 4l6 6-6 6M14 10H3" />
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}

function ImportedSectionEligeTuFrasco({ onNotify }: { onNotify: (product: string) => void }) {
  return (
    <section className={"sec"} id="formulas" aria-labelledby="h-formulas">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Cinco fórmulas, cinco ositos</p>
          <h2 id="h-formulas">Elige <span className={"grad"}>tu frasco.</span></h2>
        </div>
        <p>Cinco fórmulas con la dosis en grande. Colágeno ya está en casa en 24 h; las otras cuatro, en camino.</p>
      </div>
      <div className={"chips rv in"} role="group" aria-label="Filtrar por necesidad"><button type="button" className={"on"} data-f="all" aria-pressed="true">Todas</button><button type="button" data-f="collagen" aria-pressed="false">Piel, pelo y uñas</button><button type="button" data-f="magnesio" aria-pressed="false">Cansancio y fatiga</button><button type="button" data-f="omega" aria-pressed="false">Corazón y cerebro</button><button type="button" data-f="creatina" aria-pressed="false">Rendimiento</button><button type="button" data-f="gvision" aria-pressed="false">Visión</button></div>
      <ul className={"cards"}>
        <li className={"card rv in"} data-c="collagen">
          <a aria-label="Ver Colágeno" className={"card-img"} href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1">
            <span className={"tag"}>En casa en 24 h</span>
            <img className={"hz"} src="/site-assets/006581eaba76990a.webp" width="800" height="1000" loading="lazy" alt="Frasco de Gumpro Colágeno" />
          </a>
          <div className={"card-txt"}>
            <p className={"kick"}>Piel, pelo y uñas · Frutos del bosque</p>
            <h3>Colágeno</h3>
            <p>2.000 mg de colágeno con vitamina C, zinc y biotina. 2 ositos al día.</p>
            <ul className={"gp-benefits"}>
              <li className={"gp-benefit"}>Piel firme y joven</li>
              <li className={"gp-benefit"}>Articulaciones Fuertes</li>
              <li className={"gp-benefit"}>Menos celulitis visible</li>
            </ul>
            <div className={"card-foot"}>
              <span className={"price"}>26,90 €</span>
              <form method="post" className={"add-to-cart-or-refresh"}><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="1" /><input type="hidden" name="id_product_attribute" defaultValue="1" /><input type="hidden" name="qty" defaultValue="1" /><button className={"btn buy sm"} type="submit" aria-label="Añadir Colágeno al carrito">Añadir al carrito</button></form>
            </div>
          </div>
        </li>
        <li className={"card rv in"} data-c="magnesio" style={{ "--i": "1" } as CSSProperties}>
          <a aria-label="Ver Triple Magnesio" className={"card-img"} href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2">
            <span className={"tag soon"}>Próximamente</span>
            <img src="/site-assets/7e540ebb97cf7b7f.webp" width="800" height="800" loading="lazy" alt="Frasco de Gumpro Triple Magnesio" />
          </a>
          <div className={"card-txt"}>
            <p className={"kick"}>Cansancio y fatiga · Arándanos</p>
            <h3>Triple Magnesio</h3>
            <p>245 mg de magnesio en tres formas, con vitamina B6. 2 ositos al día.</p>
            <ul className={"gp-benefits"}>
              <li className={"gp-benefit"}>Mejor descanso</li>
              <li className={"gp-benefit"}>Más energía</li>
              <li className={"gp-benefit"}>Mente despejada</li>
            </ul>
            <div className={"card-foot"}>
              <button type="button" className={"btn line sm js-notify-trigger"} aria-label="Avísame cuando Triple Magnesio esté disponible" onClick={() => onNotify("Triple Magnesio")}>Avísame</button>
            </div>
          </div>
        </li>
        <li className={"card rv in"} data-c="omega" style={{ "--i": "2" } as CSSProperties}>
          <a aria-label="Ver Omega 3" className={"card-img"} href="/metabolismo/omega-3-gummies-corazon-cerebro-3">
            <span className={"tag soon"}>Próximamente</span>
            <img src="/site-assets/ac8cf0016ca859f1.webp" width="800" height="800" loading="lazy" alt="Frasco de Gumpro Omega 3" />
          </a>
          <div className={"card-txt"}>
            <p className={"kick"}>Corazón y cerebro · Lima-limón</p>
            <h3>Omega 3</h3>
            <p>900 mg de omega 3: 600 de EPA y 300 de DHA. 2 ositos al día.</p>
            <ul className={"gp-benefits"}>
              <li className={"gp-benefit"}>Corazón protegido</li>
              <li className={"gp-benefit"}>Menos inflamación</li>
              <li className={"gp-benefit"}>Foco mental</li>
            </ul>
            <div className={"card-foot"}>
              <button type="button" className={"btn line sm js-notify-trigger"} aria-label="Avísame cuando Omega 3 esté disponible" onClick={() => onNotify("Omega 3")}>Avísame</button>
            </div>
          </div>
        </li>
        <li className={"card rv in"} data-c="creatina" style={{ "--i": "3" } as CSSProperties}>
          <a aria-label="Ver Creatina" className={"card-img"} href="/energia/creatina-gummies-fuerza-rendimiento-5">
            <span className={"tag soon"}>Próximamente</span>
            <img className={"hz"} src="/site-assets/9a13638da9be2559.webp" width="800" height="1000" loading="lazy" alt="Frasco de Gumpro Creatina" />
          </a>
          <div className={"card-txt"}>
            <p className={"kick"}>Rendimiento · Lima-limón</p>
            <h3>Creatina</h3>
            <p>4.500 mg de creatina monohidrato. Sin polvos ni shaker. 3 ositos al día.</p>
            <ul className={"gp-benefits"}>
              <li className={"gp-benefit"}>4.500 mg de creatina</li>
              <li className={"gp-benefit"}>Vitaminas B6 y B12</li>
              <li className={"gp-benefit"}>Enzimas digestivas</li>
            </ul>
            <div className={"card-foot"}>
              <button type="button" className={"btn line sm js-notify-trigger"} aria-label="Avísame cuando Creatina esté disponible" onClick={() => onNotify("Creatina")}>Avísame</button>
            </div>
          </div>
        </li>
        <li className={"card rv in"} data-c="gvision" style={{ "--i": "4" } as CSSProperties}>
          <a aria-label="Ver G-Vision" className={"card-img"} href="/antiedad/gvision-gominolas-areds-luteina-zinc-6">
            <span className={"tag soon"}>Próximamente</span>
            <img src="/site-assets/d05e2cbe5da35311.webp" width="800" height="800" loading="lazy" alt="Frasco de Gumpro G-Vision" />
          </a>
          <div className={"card-txt"}>
            <p className={"kick"}>Visión · Lima-limón</p>
            <h3>G-Vision</h3>
            <p>Luteína, zeaxantina y zinc. 2 ositos al día.</p>
            <ul className={"gp-benefits"}>
              <li className={"gp-benefit"}>Visión protegida</li>
              <li className={"gp-benefit"}>Menos fatiga visual</li>
              <li className={"gp-benefit"}>Mácula cuidada</li>
            </ul>
            <div className={"card-foot"}>
              <button type="button" className={"btn line sm js-notify-trigger"} aria-label="Avísame cuando G-Vision esté disponible" onClick={() => onNotify("G-Vision")}>Avísame</button>
            </div>
          </div>
        </li>
      </ul>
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
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>A fruta</span>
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
          <span className={"best ok"} role="cell"><span className={"sr"}>Bien: </span>Ya medida</span>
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
        <a className={"btn buy"} href="#formulas">Elige tu fórmula</a>
        <span>Envío gratis en 24 h · 30 días para probarlo</span>
      </p>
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
        <p className={"fine sci-src"}>Wagner CL y otros. «Bioequivalence Studies of Vitamin D Gummies and Tablets in Healthy Adults». <i>Nutrients</i> 2019; 11(5): 1023. Ensayo cruzado con 31 adultos y una dosis única de 20.000 UI de vitamina D3. El estudio comparó gominolas y comprimidos de vitamina D3 de otras marcas: mide el formato, no es un ensayo de las gominolas Gumpro.</p>
      </div>
    </section>
  );
}

function ImportedSectionGumproenLaVidaReal({ onCreator }: { onCreator: (video: { src: string; poster: string; label: string }) => void }) {
  return (
    <section className={"sec creators"} aria-labelledby="h-real">
      <div className={"head rv in"}>
        <div>
          <p className={"eyebrow"}>Sin guion</p>
          <h2 id="h-real">Gumpro<br /><span className={"grad"}>en la vida real.</span></h2>
        </div>
        <p>Así llega y así se toma. Vídeos de gente que lo ha probado y fotos que los compradores han subido a Amazon con su opinión.</p>
      </div>
      <div className={"creator-grid"}><button type="button" className={"creator rv in"} aria-label="Ver el vídeo de Alex abriendo la caja" onClick={() => onCreator({ src: "/site-assets/creador-1.mp4", poster: "/site-assets/4d2a20b3442a2301.webp", label: "Alex · Así llega" })}><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/4d2a20b3442a2301.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-1-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/8dcee75cfd2090f4.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Alex · Así llega</span></button><button type="button" className={"creator rv in"} style={{ "--i": "1" } as CSSProperties} aria-label="Ver el vídeo de Vane sobre el sabor" onClick={() => onCreator({ src: "/site-assets/creador-2.mp4", poster: "/site-assets/624e06954bf1b176.webp", label: "Vane · El sabor" })}><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/624e06954bf1b176.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-2-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/b8c5241be2470619.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Vane · El sabor</span></button><button type="button" className={"creator rv in"} style={{ "--i": "2" } as CSSProperties} aria-label="Ver el vídeo de Vane: dos al día" onClick={() => onCreator({ src: "/site-assets/creador-3.mp4", poster: "/site-assets/2bcfa8f5c5094fe6.webp", label: "Vane · Dos al día" })}><video className={"cprev"} muted loop playsInline preload="auto" poster="/site-assets/2bcfa8f5c5094fe6.webp" width="540" height="960" aria-hidden="true" tabIndex={-1}><source data-src="https://gumpro.es/themes/gumpro-2027/assets/img/v/creador-3-avance.mp4?v=20261210vid" type="video/mp4" src="/site-assets/50c2ac3cbdc567ff.mp4" /></video><span className={"play"} aria-hidden="true" /><span className={"cwho"}>Vane · Dos al día</span></button></div>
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

function ImportedSectionLoQueTePreguntasantes() {
  return (
    <section className={"sec faq"} id="dudas" aria-labelledby="h-dudas">
      <div className={"faq-grid"}>
        <div className={"faq-side"}>
          <p className={"eyebrow"}>Sin rodeos</p>
          <h2 id="h-dudas">Lo que te preguntas<br /><span className={"grad"}>antes de comprar.</span></h2>
          <p className={"faq-lead"}>Once dudas y once respuestas cortas. Si la tuya no está, <a href="/contactenos">escríbenos</a>.</p>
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
          <h3 className={"faq-g"}>La fórmula</h3>
          <details open {...({ name: "faq" } as any)}>
            <summary>¿Una gominola puede llevar lo mismo que una cápsula?</summary>
            <p>Depende de la fórmula. Muchas gominolas de colágeno se quedan en 200 o 500 mg; nuestro Colágeno lleva 2.000 mg por toma. En todos nuestros frascos la dosis va escrita en grande, así que puedes comparar etiquetas.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿No será una chuche con buen marketing?</summary>
            <p>Es lo que pensaríamos nosotros. Por eso empezamos por la fórmula y después conseguimos que supiera bien. Y cada lote pasa por un laboratorio externo independiente antes de salir.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Lleva azúcar?</summary>
            <p>Nuestro Colágeno está endulzado con edulcorantes (maltitol y sucralosa), como indica su etiqueta. Un consumo excesivo puede producir efectos laxantes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Por qué el frasco es de cristal?</summary>
            <p>Porque no tiene sentido cuidarte por dentro y guardar lo que tomas en plástico. Vidrio y tapa de metal. Se recicla, o se queda en tu cocina.</p>
          </details>
          <h3 className={"faq-g"}>Tomarlo</h3>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuántas tengo que tomar?</summary>
            <p>Dos ositos al día; tres en Creatina. No necesitas agua y puedes tomarlos a la hora que quieras. Cada frasco dura un mes.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>Me cuesta tragar cápsulas. ¿Esto es más fácil?</summary>
            <p>Sí. Se mastica como una gominola y sabe a fruta.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuándo voy a notar algo?</summary>
            <p>No damos plazos, porque depende de cada persona y de cada nutriente. Lo que importa es tomarlo cada día, y por eso los hicimos fáciles de tomar.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Puedo tomarlo embarazada o dando el pecho?</summary>
            <p>Nuestro Colágeno no está recomendado durante el embarazo ni la lactancia: lo dice su etiqueta y te lo decimos nosotros. Con cualquier suplemento, consúltalo antes con tu médico.</p>
          </details>
          <h3 className={"faq-g"}>Pedido y garantía</h3>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Cuándo llega?</summary>
            <p>Si pides antes de las 14:00, mañana (días laborables, península). El envío es gratis y sin mínimo.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Y si no me convence?</summary>
            <p>Tienes 30 días. Lo recogemos, también el frasco abierto, y te devolvemos el dinero cuando lo recibimos. Un frasco abierto por cliente; la recogida cuesta 3,90 €, que se descuentan del reembolso.</p>
          </details>
          <details {...({ name: "faq" } as any)}>
            <summary>¿Me ato a algo si me suscribo?</summary>
            <p>No. Recibes tu frasco cada 1, 2 o 3 meses con un 10 % de descuento y puedes pausar o cancelar la suscripción cuando quieras desde tu cuenta, sin llamar a nadie.</p>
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
