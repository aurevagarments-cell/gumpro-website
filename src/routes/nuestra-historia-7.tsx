import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/nuestra-historia-7.css?raw";

export const Route = createFileRoute("/nuestra-historia-7")({
  head: () => ({ meta: [{ title: "Nuestra Historia | Conoce el origen de Gumpro" }] }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "cms-id-7", "id": "cms" } } },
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
              <span>Nuestra historia</span>
            </li>
          </ol>
        </nav>
        <div className={"\x63olumns-container container-fullwidth"}>
          <div id="center-column" className={"center-column page page--full-width"}>
            <div className={"gp2 gp2-cms gp2-cms--7"}>
              <nav className={"c-chap"} aria-label="Nuestro mundo">
                <span className={"c-chap__t"}>Nuestro mundo</span>
                <ol>
                  <li>
                    <a aria-current="page" href="#"><b>01</b>Nuestra historia</a>
                  </li>
                  <li>
                    <a href="/por-que-gominolas-8"><b>02</b>Por qué gominolas</a>
                  </li>
                  <li>
                    <a href="/id-y-calidad-9"><b>03</b>I+D y calidad</a>
                  </li>
                </ol>
              </nav>
              <section className={"sec c-hero"} aria-labelledby="h-historia">
                <div className={"c-hero__txt"}>
                  <p className={"eyebrow rv in"}>Nuestra historia</p>
                  <h1 className={"rv in"} style={{ "--i": "1" } as CSSProperties} id="h-historia">Algunas marcas nacen de una idea. <span className={"grad"}>Esta nació de escuchar.</span></h1>
                  <p className={"c-lead rv in"} style={{ "--i": "2" } as CSSProperties}>Hay una conversación que se repite. La hemos escuchado cientos de veces, de formas distintas, pero con el mismo fondo. Esta es la historia de cómo decidimos hacer algo al respecto.</p>
                  <ul className={"c-stats rv in"} style={{ "--i": "3" } as CSSProperties}>
                    <li>
                      <span className={"sr"}>+200</span>
                      <b aria-hidden="true">+200</b>
                      <span>Pruebas de fórmula</span>
                    </li>
                    <li>
                      <span className={"sr"}>2 s</span>
                      <b aria-hidden="true">2 s</b>
                      <span>Para tomarlo</span>
                    </li>
                    <li>
                      <b>0</b>
                      <span>Excusas para dejarlo</span>
                    </li>
                  </ul>
                </div>
                <figure className={"c-fig c-fig--hero rv in"} style={{ "--i": "1" } as CSSProperties}>
                  <picture className={"c-ph"}>
                    <source type="image/avif" srcSet="/site-assets/6cfd39ef4380c397.avif 640w, /site-assets/23fbfb5ca4bf22d5.avif 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <source type="image/webp" srcSet="/site-assets/52548081455ce8cf.webp 640w, /site-assets/f3dec99aeaba9aa1.webp 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <img src="/site-assets/f3dec99aeaba9aa1.webp" width="1100" height="1466" alt="Dos amigas conversan en la mesa de la cocina con un café" fetchPriority="high" decoding="async" />
                  </picture>
                  <figcaption>
                    <span className={"c-q"}>«Sé que debería tomarlo, pero…»</span>
                  </figcaption>
                </figure>
              </section>
              <div className={"c-band"} role="presentation">
                <div className={"c-band__track"}>
                  <ul className={"c-band__l"}>
                    <li>Hechas en España</li>
                    <li className={"g"}>Activos en sus formas más biodisponibles</li>
                    <li>Sin agua, sin esfuerzo, sin excusas</li>
                    <li className={"g"}>Dos ositos. En cualquier sitio. En dos segundos.</li>
                  </ul>
                  <ul className={"c-band__l"} aria-hidden="true">
                    <li>Hechas en España</li>
                    <li className={"g"}>Activos en sus formas más biodisponibles</li>
                    <li>Sin agua, sin esfuerzo, sin excusas</li>
                    <li className={"g"}>Dos ositos. En cualquier sitio. En dos segundos.</li>
                  </ul>
                </div>
              </div>
              <section className={"sec"} aria-labelledby="h-escuchamos">
                <div className={"c-in"}>
                  <div className={"c-head rv in"}>
                    <p className={"eyebrow"}>Lo que escuchamos</p>
                    <h2 id="h-escuchamos">Una conversación que <span className={"grad"}>se repite,</span> de formas distintas, con el mismo fondo.</h2>
                  </div>
                  <div className={"c-quotes"}>
                    <figure className={"rvw c-qc rv in"} style={{ "--i": "0" } as CSSProperties}>
                      <span className={"c-qm"} aria-hidden="true">“</span>
                      <blockquote>Sé que debería tomarlo. Pero es que las pastillas me dan miedo. Un día se me quedó una atascada en la garganta y desde entonces <b>no puedo ni verlas.</b></blockquote>
                      <figcaption><span className={"ava"} aria-hidden="true">M</span><b>Marta</b> 38 años · Madrid</figcaption>
                    </figure>
                    <figure className={"rvw ink c-qc rv in"} style={{ "--i": "1" } as CSSProperties}>
                      <span className={"c-qm"} aria-hidden="true">“</span>
                      <blockquote>El polvo huele fatal. Lo mezclo, aguanto la respiración y lo bebo de un trago. Y aun así <b>a veces lo dejo</b> porque no tengo tiempo de montar el tinglado.</blockquote>
                      <figcaption><span className={"ava"} aria-hidden="true">L</span><b>Lucía</b> 31 años · Valencia</figcaption>
                    </figure>
                    <figure className={"rvw c-qc rv in"} style={{ "--i": "2" } as CSSProperties}>
                      <span className={"c-qm"} aria-hidden="true">“</span>
                      <blockquote>Llevo tres botes a medias en el armario. Sé que el colágeno funciona. <b>El problema es que yo no funciono</b> con este formato.</blockquote>
                      <figcaption><span className={"ava"} aria-hidden="true">P</span><b>Paula</b> 45 años · Sevilla</figcaption>
                    </figure>
                  </div>
                </div>
              </section>
              <section className={"sec c-soft"} aria-labelledby="h-problema">
                <div className={"c-in c-split"}>
                  <div className={"c-split__txt"}>
                    <p className={"eyebrow rv in"}>El problema real</p>
                    <h2 className={"rv in"} id="h-problema">Ese problema <span className={"grad"}>no es menor.</span> No es una queja de comodidad.</h2>
                    <p className={"rv in"}>Es la razón por la que <strong>millones de personas</strong> llevan años intentando cuidarse y no consiguiendo resultados. No porque el suplemento falle, sino porque <strong>el formato les falla a ellas.</strong></p>
                    <p className={"rv in"}>Las cápsulas que se atragantan. Los polvos que huelen a medicina. Los montajes de cinco pasos que solo funcionan en mañanas perfectas. Y las mañanas perfectas, todos lo sabemos, no existen.</p>
                  </div>
                  <figure className={"c-fig rv in"}>
                    <picture className={"c-ph"}>
                      <source type="image/avif" srcSet="/site-assets/a29792d58203f2cf.avif 640w, /site-assets/02bfc0cb19442815.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <source type="image/webp" srcSet="/site-assets/428720a8da7e7700.webp 640w, /site-assets/826489f422086e8e.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <img src="/site-assets/826489f422086e8e.webp" width="1100" height="1466" alt="Un hombre mira con desgana una cápsula grande con un vaso de agua en la mano" loading="lazy" decoding="async" />
                    </picture>
                    <figcaption>
                      <span className={"c-q"}>Las mañanas perfectas no existen.</span>
                    </figcaption>
                  </figure>
                </div>
              </section>
              <ImportedSectionEntreLaCienciaY />
              <ImportedSectionLoQueElMercado />
              <section className={"c-insight dark"} aria-labelledby="h-pregunta">
                <p className={"eyebrow rv in"} id="h-pregunta">La pregunta que nos hicimos</p>
                <p className={"c-insight__t rv in"} style={{ "--i": "1" } as CSSProperties}>¿Y si el vehículo fuera tan agradable que <span className={"grad"}>quitarlo de la rutina</span> requiriera más esfuerzo que mantenerlo?</p>
                <p className={"c-insight__m rv in"} style={{ "--i": "2" } as CSSProperties}>Inicio del proyecto Gumpro</p>
              </section>
              <ImportedSectionMesesDeProbarY />
              <section className={"sec dark c-promise"} aria-labelledby="h-promesa">
                <div className={"c-in c-promise__g"}>
                  <div className={"c-split__txt"}>
                    <p className={"eyebrow rv in"}>El resultado</p>
                    <h2 className={"rv in"} id="h-promesa">Dos ositos. Sin agua. <span className={"grad"}>En dos segundos.</span></h2>
                    <p className={"rv in"}>En cualquier sitio. En el coche, en el parque, en la oficina, en el avión. Lo abres, te los tomas, sigues con tu día. La fórmula sigue siendo seria. La excusa, ya no.</p>
                    <ul className={"c-specs rv in"}>
                      <li>
                        <span className={"sr"}>2</span>
                        <b aria-hidden="true">2</b>
                        <span>Ositos al día</span>
                      </li>
                      <li>
                        <b>0 ml</b>
                        <span>De agua</span>
                      </li>
                      <li>
                        <span className={"sr"}>2 s</span>
                        <b aria-hidden="true">2 s</b>
                        <span>Para tomarlos</span>
                      </li>
                      <li>
                        <span className={"sr"}>100 %</span>
                        <b aria-hidden="true">100 %</b>
                        <span>Donde quieras</span>
                      </li>
                    </ul>
                    <p className={"fine rv in"}>Creatina: 3 ositos al día.</p>
                  </div>
                  <figure className={"c-fig rv in"} style={{ "--i": "1" } as CSSProperties}>
                    <picture className={"c-ph"}>
                      <source type="image/avif" srcSet="/site-assets/6872f5dfff53158d.avif 640w, /site-assets/389d7656ed89aaed.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <source type="image/webp" srcSet="/site-assets/173ce4e45214611b.webp 640w, /site-assets/018d93fb9aa0553e.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
                      <img src="/site-assets/018d93fb9aa0553e.webp" width="1100" height="1466" alt="Una mujer se ríe en un banco del parque después de correr mientras se toma un osito" loading="lazy" decoding="async" />
                    </picture>
                    <figcaption aria-hidden="true">
                      <span className={"c-rot c-q"}>
                        <span className={""}>En el parque.</span>
                        <span className={"on"}>En el coche.</span>
                        <span>En la oficina.</span>
                        <span>En el avión.</span>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              </section>
              <section className={"sec"} aria-labelledby="h-quien">
                <div className={"c-in"}>
                  <div className={"c-head rv in"}>
                    <p className={"eyebrow"}>Para quién</p>
                    <h2 id="h-quien">No las creamos para quien <span className={"grad"}>ya tiene mañanas perfectas.</span></h2>
                  </div>
                  <ul className={"c-for"}>
                    <li className={"rv in"} style={{ "--i": "0" } as CSSProperties}>
                      <span>Para quien…</span>
                      <p>Lleva <b>tres botes a medias</b> en el armario y no consigue terminar ninguno.</p>
                    </li>
                    <li className={"rv in"} style={{ "--i": "1" } as CSSProperties}>
                      <span>Para quien…</span>
                      <p>Se atragantó <b>una vez</b> y no ha vuelto a intentarlo.</p>
                    </li>
                    <li className={"rv in"} style={{ "--i": "2" } as CSSProperties}>
                      <span>Para quien…</span>
                      <p>Mezcla polvos con olor raro <b>aguantando la respiración</b> porque sabe que necesita hacerlo.</p>
                    </li>
                  </ul>
                </div>
              </section>
              <section className={"c-insight c-insight--ph dark"} aria-labelledby="h-unico">
                <div className={"c-insight__bg"} aria-hidden="true">
                  <picture className={"c-ph"}>
                    <source type="image/avif" srcSet="/site-assets/243e35ac0999602d.avif 640w, /site-assets/f12c64765bc96988.avif 1100w" sizes="100vw" />
                    <source type="image/webp" srcSet="/site-assets/d4a15a7c1eab8fc5.webp 640w, /site-assets/6f1fcad21d0327cb.webp 1100w" sizes="100vw" />
                    <img src="/site-assets/6f1fcad21d0327cb.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />
                  </picture>
                </div>
                <p className={"eyebrow rv in"} id="h-unico">Lo único que importa</p>
                <p className={"c-insight__t rv in"} style={{ "--i": "1" } as CSSProperties}>La constancia es la única variable que <span className={"grad"}>genera resultados.</span></p>
                <p className={"c-insight__m c-insight__m--l rv in"} style={{ "--i": "2" } as CSSProperties}>Y la constancia solo llega cuando el formato desaparece del problema.</p>
              </section>
              <section className={"cta c-cta rv in"} aria-labelledby="h-cta7">
                <p className={"eyebrow"}>Por eso existe Gumpro</p>
                <h2 id="h-cta7">Empieza por la fórmula. Que la constancia venga sola.</h2>
                <p>Descubre los activos que lleva cada osito y por qué los hemos elegido. Misma seriedad que cualquier cápsula de referencia. Cero fricción.</p>
                <div className={"c-cta__b"}><a className={"btn white"} href="#gama">Descubre nuestra fórmula</a><a className={"btn c-line-w"} href="/3-productos">Ver todos los productos</a></div>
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
              <li className={"cms-page current"}>
                <a href="#">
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
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i aria-hidden="true" className={"material-icons search"}>search</i><span role="status" aria-live="polite" className={"ui-helper-hidden-accessible"} /><input type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" className={"ui-autocomplete-input"} autoComplete="off" /><i aria-hidden="true" className={"material-icons clear"} data-site-import-responsive="571">clear</i></form>
        </div>
      </div>
      <div className={"navbar-actions"}><a aria-label="Iniciar sesión" className={"navbar-account"} href="/iniciar-sesion?back=https://gumpro.es/nuestra-historia-7" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button id="cartToggle" className={"navbar-cart"} type="button" aria-label="Abrir carrito (0 productos)">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={"navbar-toggle"} id="navToggle" aria-label="Menú">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedSectionEntreLaCienciaY() {
  return (
    <section className={"sec"} aria-labelledby="h-origen">
      <div className={"c-in c-origin"}>
        <div className={"c-origin__side"}>
          <p className={"eyebrow rv in"}>Aquí empezó todo</p>
          <h2 className={"rv in"} id="h-origen">Entre la ciencia y la <span className={"grad"}>vida real,</span> siempre el mismo obstáculo.</h2>
          <figure className={"c-fig c-fig--land rv in"}>
            <picture className={"c-ph"}>
              <source type="image/avif" srcSet="/site-assets/9423a63abd329518.avif 640w, /site-assets/6392c6bcd009bcfb.avif 1100w" sizes="(min-width: 960px) 40vw, 100vw" />
              <source type="image/webp" srcSet="/site-assets/de1ee60246640ad0.webp 640w, /site-assets/82eeb0f961d1ab23.webp 1100w" sizes="(min-width: 960px) 40vw, 100vw" />
              <img src="/site-assets/82eeb0f961d1ab23.webp" width="1100" height="1466" alt="El equipo de Gumpro trabaja alrededor de una mesa con prototipos de ositos" loading="lazy" decoding="async" />
            </picture>
            <figcaption>
              <span className={"c-q"}>El cruce que nos faltaba.</span>
            </figcaption>
          </figure>
        </div>
        <div className={"c-origin__body"}>
          <p className={"c-lead rv in"}>Nuestro equipo lleva años trabajando en el cruce entre <strong>formulación de alto rendimiento</strong> y <strong>experiencia de usuario real</strong>. Sabíamos lo que decía la ciencia sobre biodisponibilidad, sobre dosis eficaces, sobre los activos que realmente marcan la diferencia en piel, articulaciones, descanso y energía.</p>
          <p className={"rv in"}>Pero también sabíamos, porque lo escuchábamos cada día, que ese conocimiento <strong>no llegaba</strong> a donde tenía que llegar.</p>
          <p className={"rv in"}>Porque entre la mejor fórmula del mundo y el cuerpo de la persona que la necesita, había siempre el mismo obstáculo.</p>
          <blockquote className={"c-pull rv in"}><span className={"grad"}>El formato.</span> Cápsulas del tamaño de un dedo. Polvos con olor medicinal que prometían ser neutros y mentían. Montajes de cinco pasos que solo funcionan en mañanas perfectas.</blockquote>
          <p className={"rv in"}>Y la consecuencia más dolorosa de todo es la gente que dejaba de cuidarse <strong>no porque no quisiera</strong>, sino porque el mercado le había diseñado algo que no encajaba en su vida real.</p>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLoQueElMercado() {
  return (
    <section className={"sec c-soft"} aria-labelledby="h-enemigos">
      <div className={"c-in"}>
        <div className={"c-head c-head--row rv in"}>
          <div>
            <p className={"eyebrow"}>Los tres enemigos</p>
            <h2 id="h-enemigos">Lo que el mercado <span className={"grad"}>llama «tomar suplementos»</span></h2>
          </div>
          <p>No es un problema de pereza. Es un problema de diseño. Tres barreras silenciosas que rompen la constancia antes incluso de empezar.</p>
        </div>
        <ol className={"c-en"}>
          <li className={"rv in"} style={{ "--i": "0" } as CSSProperties}>
            <div className={"c-en__ill"} aria-hidden="true">
              <svg viewBox="0 0 200 96">
                <defs>
                  <linearGradient id="cEn1" x1="0" x2="1">
                    <stop offset="0" stopColor="var(--naranja-base)" />
                    <stop offset="1" stopColor="var(--naranja-base)" />
                  </linearGradient>
                </defs>
                <g className={"c-cap"}>
                  <rect x="30" y="22" width="140" height="44" rx="22" fill="var(--blanco)" />
                  <path d="M52 22H100V66H52A22 22 0 0 1 52 22Z" fill="url(#cEn1)" />
                  <line x1="100" y1="22" x2="100" y2="66" stroke="var(--noche)" strokeWidth="2.5" />
                  <rect x="30" y="22" width="140" height="44" rx="22" fill="none" stroke="var(--noche)" strokeWidth="2.5" />
                </g>
                <path className={"c-dim"} d="M30 84H170M30 78V90M170 78V90" fill="none" stroke="var(--noche)" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </div>
            <span className={"c-en__n"}>01</span>
            <h3>Las cápsulas que se atragantan</h3>
            <p>Pastillas del tamaño de un dedo que generan arcadas. Una vez que te has atragantado, el cuerpo recuerda. Y el frasco se queda en el cajón.</p>
            <span className={"c-chip"}>Miedo físico</span>
          </li>
          <li className={"rv in"} style={{ "--i": "1" } as CSSProperties}>
            <div className={"c-en__ill"} aria-hidden="true">
              <svg viewBox="0 0 200 96">
                <path d="M80.6 54H119.4L116.8 88H83.2Z" fill="var(--noche)" />
                <path d="M76 30H124L118.6 90H81.4Z" fill="none" stroke="var(--noche)" strokeWidth="2.5" strokeLinejoin="round" />
                <g className={"c-smell"} fill="none" stroke="var(--noche)" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M88 24C84 19 92 16 88 10" />
                  <path d="M100 22C96 17 104 14 100 8" />
                  <path d="M112 24C108 19 116 16 112 10" />
                </g>
              </svg>
            </div>
            <span className={"c-en__n"}>02</span>
            <h3>El polvo que huele a medicina</h3>
            <p>Prometen sabor neutro y mienten. Lo mezclas, aguantas la respiración, lo bebes de un trago. Aun así, hay días que no te ves capaz.</p>
            <span className={"c-chip"}>Aversión sensorial</span>
          </li>
          <li className={"rv in"} style={{ "--i": "2" } as CSSProperties}>
            <div className={"c-en__ill c-en__ill--steps"} aria-hidden="true">
              <ul className={"c-steps"}>
                <li>
                  <span className={"struck"}>Vaso</span>
                </li>
                <li>
                  <span className={"struck"}>Cuchara</span>
                </li>
                <li>
                  <span className={"struck"}>Dosificador</span>
                </li>
                <li>
                  <span className={"struck"}>Batir</span>
                </li>
                <li>
                  <span className={"struck"}>Esperar</span>
                </li>
              </ul>
            </div>
            <span className={"c-en__n"}>03</span>
            <h3>El tinglado de cinco pasos</h3>
            <p>Vaso, cuchara, dosificador, batir, esperar. Funciona en mañanas perfectas. Las mañanas perfectas <strong>no existen.</strong></p>
            <span className={"c-chip"}>Fricción de tiempo</span>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionMesesDeProbarY() {
  return (
    <section className={"sec"} aria-labelledby="h-proceso">
      <div className={"c-in c-split c-split--rev"}>
        <figure className={"c-fig rv in"}>
          <picture className={"c-ph"}>
            <source type="image/avif" srcSet="/site-assets/b5a3af6a730c2b8f.avif 640w, /site-assets/e3854aca594e6432.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
            <source type="image/webp" srcSet="/site-assets/1dbbcc677da72fd9.webp 640w, /site-assets/3e55fce9cf371e86.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
            <img src="/site-assets/3e55fce9cf371e86.webp" width="1100" height="1466" alt="Mesa de laboratorio con muestras numeradas de ositos y un cuaderno con versiones tachadas" loading="lazy" decoding="async" />
          </picture>
          <figcaption>
            <span className={"c-q"}>Versión tras versión.</span>
          </figcaption>
        </figure>
        <div className={"c-split__txt"}>
          <p className={"eyebrow rv in"}>El proceso</p>
          <h2 className={"rv in"} id="h-proceso">Meses de probar. Y de <span className={"grad"}>tirar versiones</span> hasta encontrarla.</h2>
          <p className={"rv in"}>Trabajamos con laboratorios especializados en formulación funcional. Probamos formatos. Tiramos versiones. Volvimos a empezar. Hasta encontrar la que cumplía los dos requisitos que no eran negociables.</p>
          <ol className={"c-pillars"}>
            <li className={"rv in"}>
              <span className={"c-pillars__n"}>01</span>
              <div>
                <h3>Una fórmula tan seria como la mejor cápsula</h3>
                <p>Activos correctos, en sus formas más biodisponibles, en las dosis que la evidencia científica respalda. Sin atajos, sin «menos cantidad porque no cabía».</p>
                <ul className={"c-tags"}>
                  <li className={"on"}>Biodisponibilidad alta</li>
                  <li>Dosis basadas en evidencia</li>
                  <li>Sin rellenos</li>
                </ul>
              </div>
            </li>
            <li className={"rv in"} style={{ "--i": "1" } as CSSProperties}>
              <span className={"c-pillars__n"}>02</span>
              <div>
                <h3>Tomarla tan fácil que no se pueda olvidar</h3>
                <p>Que alguien con miedo a atragantarse, con una mañana de caos total, con el bolso lleno y sin un vaso de agua a mano, pudiera hacerlo igual.</p>
                <ul className={"c-tags"}>
                  <li className={"on"}>Sin agua</li>
                  <li>Sabor real</li>
                  <li>Cabe en el bolso</li>
                  <li>2 segundos</li>
                </ul>
              </div>
            </li>
          </ol>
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
          <li className={"rv in"} style={{ "--i": "0" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":10368}}"}>
            <a className={"c-next__c"} href="/por-que-gominolas-8">{"\n            "}<picture className={"c-ph"}>{"\n  "}<source type="image/avif" srcSet="/site-assets/4ce70cf1115e1e0f.avif 640w, /site-assets/8a9dd0f2e1d0092b.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/8dcebcc9573f2211.webp 640w, /site-assets/6dd7f5375c788545.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/6dd7f5375c788545.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className={"c-next__k"}>02 · Por qué gominolas</span>{"\n            "}<b className={"c-next__h"}>El suplemento que no tomas no te sirve de nada.</b>{"\n            "}<span className={"c-next__go"} aria-hidden="true">Leer</span>{"\n          "}</a>
          </li>
          <li className={"rv in"} style={{ "--i": "1" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":10368}}"}>
            <a className={"c-next__c"} href="/id-y-calidad-9">{"\n            "}<picture className={"c-ph"}>{"\n  "}<source type="image/avif" srcSet="/site-assets/26f5dbb5113b0e8b.avif 640w, /site-assets/6351a91e46a7b493.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/cddbb6bfb940c707.webp 640w, /site-assets/edaa056352850e3e.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/edaa056352850e3e.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className={"c-next__k"}>03 · I+D y calidad</span>{"\n            "}<b className={"c-next__h"}>Obsesionados con lo que hay dentro.</b>{"\n            "}<span className={"c-next__go"} aria-hidden="true">Leer</span>{"\n          "}</a>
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
              <a href="#">Nuestra historia</a>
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
