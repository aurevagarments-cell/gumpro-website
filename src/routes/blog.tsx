import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/blog.css?raw";

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title: "Blog Gumpro · Guías honestas de colágeno y suplementos" }] }),
  staticData: { importedDocument: { html: { "lang": "es", "style": { "--scrollbar-offset": "15px" } as import("react").CSSProperties }, body: { "className": "home page gumpro-home-page footer-on-bottom hide-focus-outline \x63ontent-title-style-hide \x63ontent-style-boxed gumpro-cmp-open" } } },
  component: Index,
});

function Index() {
  return (
    <>
      <style>{capturedCSS}</style>
      <div className="site wp-site-blocks overflow-clip" id="wrapper">
        <a className={"screen-reader-text -m-px overflow-hidden wrap-normal! [&:focus]:[box-shadow:rgba(0,0,0,0.6)_0px_0px_2px_2px] [&:focus]:left-[5px] [&:focus]:no-underline [&:focus]:top-[5px] [&:focus]:z-100000"} href="#main">Saltar al Contenido</a>
        <ImportedHeader />
        <main className="wrap kt-clear min-w-0" id="inner-wrap" role="main">
          <div className={"\x63ontent-area"} id="primary">
            <div className={"\x63ontent-container site-container"}>
              <div className="min-w-0" id="main">
                <div className="relative">
                  <ImportedArticleSuplementosSinComplicaciN />
                </div>
              </div>
            </div>
          </div>
        </main>
        <footer className="site-footer" id="colophon" role="contentinfo">
          <div className="site-footer-wrap">
            <div>
              <div className="site-footer-row-container-inner">
                <div className="site-container">
                  <div className="site-bottom-footer-inner-wrap site-footer-row site-footer-row-columns-1 site-footer-row-tablet-column-layout-default site-footer-row-mobile-column-layout-row ft-ro-dir-row gap-x-[30px] justify-center pb-[30px] pt-[30px]">
                    <div className="site-footer-section footer-section-inner-items-1 flex-1 min-w-0 text-center [max-height:inherit]">
                      <div className="footer-widget-area flex-1 min-w-0">
                        <div>
                          <div className="footer-html inner-link-style-normal my-[1em] mx-0">
                            <div>
                              <p>© 2026 Gumpro Blog - WordPress Theme by <a href="https://www.kadencewp.com/" rel="nofollow noopener">Kadence WP</a></p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
      <div className="gumpro-cmp" id="gumpro-cmp" data-state="banner" aria-hidden="false" role="dialog" aria-labelledby="gumpro-cmp-title">
        <div className="gumpro-cmp__banner bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white bottom-0 [box-shadow:rgba(31,26,34,0.12)_0px_-8px_32px] left-0 fixed right-0 z-99990 [animation:0.35s_cubic-bezier(0.2,0.8,0.2,1)_0s_1_normal_none_running_gpCmpSlideUp]" role="region" aria-label="Aviso de cookies">
          <div className="gumpro-cmp__inner items-center flex-wrap my-0 mx-auto max-w-[1280px]">
            <div className="gumpro-cmp__text">
              <h2 className="gumpro-cmp__title" id="gumpro-cmp-title">Cuidamos tu privacidad</h2>
              <p className="gumpro-cmp__desc">Usamos cookies propias y de terceros para mejorar tu experiencia, analizar tráfico y mostrar publicidad relevante. Puedes aceptar, rechazar o personalizar. Más info en <a className="gumpro-cmp__link underline" href="/politica-cookies-4">Política de cookies</a> y <a className="gumpro-cmp__link underline" href="/aviso-legal-2">Aviso legal</a>.</p>
            </div>
            <div className="gumpro-cmp__actions items-center flex-wrap gap-[10px] [@media(max-width:480px)]:flex-col-reverse [@media(max-width:768px)]:justify-between [@media(max-width:768px)]:w-full"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost items-center justify-center whitespace-nowrap [@media(max-width:480px)]:w-full [@media(max-width:768px)]:flex-none" type="button">Preferencias</button><button className="gumpro-cmp__btn gumpro-cmp__btn--secondary items-center justify-center whitespace-nowrap [@media(max-width:480px)]:w-full [@media(max-width:768px)]:flex-auto" type="button">Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary items-center justify-center whitespace-nowrap [@media(max-width:480px)]:w-full [@media(max-width:768px)]:flex-auto" type="button">Aceptar todo</button></div>
          </div>
        </div>
        <div className="gumpro-cmp__modal inset-0 fixed z-99991" role="dialog" aria-labelledby="gumpro-cmp-modal-title" aria-modal="true">
          <div className="bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[color-mix(in srgb, var(--noche) 54.902%, transparent)] inset-0 absolute [animation:0.25s_ease_0s_1_normal_none_running_gpCmpFade] [backdrop-filter:blur(2px)]" aria-hidden="true" />
          <div className="gumpro-cmp__modal-dialog bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-white [box-shadow:rgba(20,14,22,0.35)_0px_24px_64px] flex-col max-w-[600px] overflow-hidden relative w-[calc(100%_-_32px)] [animation:0.3s_cubic-bezier(0.2,0.8,0.2,1)_0s_1_normal_none_running_gpCmpSlideUp]">
            <header className="gumpro-cmp__modal-header items-center justify-between pt-[22px] pr-[26px] pb-[18px] pl-[26px]">
              <h2 className="gumpro-cmp__modal-title" id="gumpro-cmp-modal-title">Preferencias de cookies</h2>
              <button className="gumpro-cmp__modal-close" type="button" aria-label="Cerrar">×</button>
            </header>
            <div className="overflow-y-auto py-[20px] px-[26px]">
              <p className="gumpro-cmp__modal-intro">Elige qué tipos de cookies activar. Tu decisión queda guardada 12 meses y puedes cambiarla cuando quieras.</p>
              <div className="gumpro-cmp__category py-[16px] px-0">
                <div className="gumpro-cmp__category-head items-start gap-[18px] justify-between">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Esenciales</h3>
                    <p className="gumpro-cmp__category-desc max-w-[420px]">Necesarias para el funcionamiento (sesión, seguridad). No se pueden desactivar.</p>
                  </div>
                  <span className="gumpro-cmp__badge gumpro-cmp__badge--locked items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[color-mix(in srgb, var(--naranja-base) 18.0392%, transparent)] py-[5px] px-[11px]">Siempre activas</span>
                </div>
              </div>
              <div className="gumpro-cmp__category py-[16px] px-0">
                <div className="gumpro-cmp__category-head items-start gap-[18px] justify-between">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Analítica</h3>
                    <p className="gumpro-cmp__category-desc max-w-[420px]">Nos ayudan a entender cómo usas el blog (páginas vistas, tiempo en sitio). Solo datos agregados.</p>
                  </div>
                  <label className="gumpro-cmp__toggle cursor-pointer flex-none relative w-[42px]">{"\n                  "}<input type="checkbox" />{"\n                  "}<span className="gumpro-cmp__toggle-track" />{"\n                "}</label>
                </div>
              </div>
              <div className="gumpro-cmp__category py-[16px] px-0">
                <div className="gumpro-cmp__category-head items-start gap-[18px] justify-between">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Marketing y publicidad</h3>
                    <p className="gumpro-cmp__category-desc max-w-[420px]">Miden campañas y muestran anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className="gumpro-cmp__toggle cursor-pointer flex-none relative w-[42px]">{"\n                  "}<input type="checkbox" />{"\n                  "}<span className="gumpro-cmp__toggle-track" />{"\n                "}</label>
                </div>
              </div>
            </div>
            <footer className="gumpro-cmp__modal-footer items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[var(--hielo-claro)] gap-[12px] justify-between pt-[18px] pr-[26px] pb-[22px] pl-[26px]"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost items-center justify-center whitespace-nowrap [@media(max-width:480px)]:w-full [@media(max-width:768px)]:flex-none" type="button">Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary items-center justify-center whitespace-nowrap [@media(max-width:480px)]:w-full [@media(max-width:768px)]:flex-auto" type="button">Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <div className="popup-drawer popup-drawer-layout-sidepanel top-0 right-[99999rem] bottom-0 left-[-99999rem] fixed z-99999 [transition:opacity_0.25s_ease-in,left_0.25s,right_0.25s]" id="mobile-drawer">
        <div className="drawer-overlay bg-[color-mix(in srgb, var(--noche) 40%, transparent)] inset-0 fixed transition-opacity duration-200 ease-in-out" />
        <div className="drawer-inner bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[var(--noche)] bottom-0 [box-shadow:rgba(0,0,0,0.1)_0px_0px_2rem_0px] flex-col max-w-[90%] overflow-auto fixed right-0 top-0 w-full [transition:transform_0.3s_cubic-bezier(0.77,0.2,0.05,1),opacity_0.25s_cubic-bezier(0.77,0.2,0.05,1)]">
          <div className="drawer-header justify-end min-h-[calc(1.2em_+_24px)] py-0 px-[1.5em]">
            <button className="drawer-toggle relative w-[1em]" aria-label="Cerrar Menú" aria-expanded="false">{"\n\t\t\t\t\t"}<span className="toggle-close-bar bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current left-1/2 ml-[-0.375em] mt-[-0.04em] absolute top-1/2 w-[0.75em] [transition:transform_0.3s_cubic-bezier(0.77,0.2,0.05,1)_0.2s,opacity_0.3s_cubic-bezier(0.77,0.2,0.05,1)]" />{"\n\t\t\t\t\t"}<span className="toggle-close-bar bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-current left-1/2 ml-[-0.375em] mt-[-0.04em] absolute top-1/2 w-[0.75em] [transition:transform_0.3s_cubic-bezier(0.77,0.2,0.05,1)_0.2s,opacity_0.3s_cubic-bezier(0.77,0.2,0.05,1)]" />{"\n\t\t\t\t"}</button>
          </div>
          <div className={"drawer-content \x63ontent-align-left \x63ontent-valign-top pt-0 pr-[1.5em] pb-[1.5em] pl-[1.5em]"}>
            <div className="site-header-item site-header-item-mobile-navigation items-center mb-0 mr-0 [max-height:inherit]">
              <nav className="mobile-navigation w-full" id="mobile-site-navigation" role="navigation" aria-label="Primary Mobile">
                <div className="mobile-menu-container drawer-menu-container">
                  <ul className="menu list-none" id="primary-menu">
                    <li className="menu-item">
                      <a aria-current="page" href="#">Blog Gumpro · Inicio</a>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ImportedHeader() {
  return (
    <header className="site-header relative z-11" id="masthead" role="banner" itemType="https://schema.org/WPHeader" itemScope>
      <div id="main-header">
        <div>
          <div>
            <div className="site-header-upper-inner-wrap">
              <div className="site-main-header-wrap site-header-row-container">
                <div className="site-header-row-container-inner">
                  <div className="site-container">
                    <div className="site-header-row grid-cols-[auto_auto] min-h-[80px]">
                      <div className="site-header-section [max-height:inherit]">
                        <div className="site-header-item items-center mr-0 [max-height:inherit]">
                          <div className="site-branding p-0 [max-height:inherit]">
                            <a className="brand items-center flex-row gap-[1em] no-underline [max-height:inherit]" href="#" rel="home">
                              <div className="site-title-wrap">
                                <p className="site-title">Gumpro Blog</p>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="site-header-section justify-end [max-height:inherit]">
                        <div className="site-header-item items-center mr-0 [max-height:inherit]">
                          <nav className="main-navigation header-navigation nav--toggle-sub" id="site-navigation" role="navigation" aria-label="Primario">
                            <div className="primary-menu-container header-menu-container">
                              <ul className="menu items-center flex-wrap justify-center list-none" id="primary-menu">
                                <li className="menu-item">
                                  <a aria-current="page" href="#">Blog Gumpro · Inicio</a>
                                </li>
                              </ul>
                            </div>
                          </nav>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div id="mobile-header">
        <div>
          <div>
            <div className="site-header-upper-inner-wrap">
              <div className="site-main-header-wrap">
                <div className="site-header-row-container-inner">
                  <div className="site-container">
                    <div className="site-header-row grid-cols-[auto_auto] min-h-[80px]">
                      <div className="site-header-section [max-height:inherit]">
                        <div className="site-header-item items-center mr-0 [max-height:inherit]">
                          <div className="site-branding p-0 [max-height:inherit]">
                            <a className="brand items-center flex-row gap-[1em] no-underline [max-height:inherit]" href="#" rel="home">
                              <div className="site-title-wrap">
                                <div className="site-title vs-md-false">Gumpro Blog</div>
                              </div>
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="site-header-section justify-end [max-height:inherit]">
                        <div className="site-header-item items-center mr-0 [max-height:inherit]">
                          <div className="mobile-toggle-open-container">
                            <button className="menu-toggle-open drawer-toggle menu-toggle-style-default items-center" id="mobile-toggle" aria-label="Abrir menú" aria-expanded="false">
                              <span className="menu-toggle-icon">
                                <span className="kadence-svg-iconset self-center">
                                  <svg className="kadence-svg-icon w-[1em]" aria-hidden="true" fill="currentColor" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" {...({ version: "1.1" } as any)}>
                                    <title>Alternar Menú</title>
                                    <path d="M3 13h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1zM3 7h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1zM3 19h18c0.552 0 1-0.448 1-1s-0.448-1-1-1h-18c-0.552 0-1 0.448-1 1s0.448 1 1 1z" />
                                  </svg>
                                </span>
                              </span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedArticleSuplementosSinComplicaciN() {
  return (
    <article className={"entry \x63ontent-bg [box-shadow:rgba(0,0,0,0.05)_0px_15px_15px_-10px] [@media_screen_and_(max-width:719px)]:-ml-4 [@media_screen_and_(max-width:719px)]:-mr-4 [@media_screen_and_(max-width:719px)]:w-auto"} id="post-77">
      <div className="entry-content-wrap">
        <div className="entry-content single-content [word-break:break-word]">
          <div className="gp-home-wrap">
            <svg style={{ position: "absolute" }} width="0" height="0" aria-hidden="true">
              <defs>
                <symbol id="gp-wordmark" viewBox="0 0 1209 259">
                  <g transform="matrix(1,0,0,1,-28.44,-22.47)">
                    <path d="M1225.23,74.25C1229.38,70.76 1234.56,64.31 1234.56,52.09C1234.56,34.78 1220.8,22.47 1205.06,22.47C1191.92,22.47 1184.26,32.32 1182.09,35.57C1171.25,31.07 1159.17,28.58 1146.16,28.58C1133.15,28.58 1121.07,31.07 1110.23,35.57C1108.06,32.31 1100.41,22.47 1087.26,22.47C1071.51,22.47 1057.76,34.78 1057.76,52.09C1057.76,64.31 1062.94,70.76 1067.09,74.25C1059.36,88.14 1055.06,104.36 1055.06,121.68C1055.06,174.22 1090.59,212.7 1141.96,214.69L1141.96,210.53C1141.96,208.47 1142.19,207.49 1139.84,205.31C1137.49,203.13 1128.55,196.6 1128.55,191.84C1128.55,187.08 1135.09,185.48 1146.15,185.48C1157.22,185.48 1163.75,187.09 1163.75,191.84C1163.75,196.6 1154.81,203.13 1152.46,205.31C1150.11,207.49 1150.34,208.46 1150.34,210.53L1150.34,214.68C1201.71,212.73 1237.24,174.97 1237.24,121.68C1237.25,104.36 1232.96,88.14 1225.23,74.25ZM1146.16,178.55C1114.4,178.55 1097.98,153.18 1097.98,121.87C1097.98,90.56 1113.03,65.19 1146.16,65.19C1179.29,65.19 1194.34,90.56 1194.34,121.87C1194.34,153.18 1177.92,178.55 1146.16,178.55Z" fill="var(--noche)" />
                    <path d="M166.06,56.14C153.84,37.59 135.43,28.18 109.35,28.18C85.09,28.18 65.32,36.85 50.6,53.95C35.9,71.03 28.44,92.41 28.44,117.5C28.44,142.6 35.9,165.98 50.6,183.05C65.32,200.15 85.08,208.82 109.35,208.82C133.89,208.82 151.38,199.68 163.13,182.45C163.13,212.95 158.59,247.8 117.59,247.8C92.61,247.8 81.95,233.68 77.43,222.64L38.75,229C42.95,252.54 61.55,280.82 118.26,280.82C174.97,280.82 204.75,243.24 204.75,198.24L204.75,32.25L166.05,32.25L166.05,56.14L166.06,56.14ZM151.33,159.53C142.89,170.02 131.66,175.34 117.93,175.34C104.41,175.34 93.29,170.02 84.85,159.53C76.4,149.03 72.11,135.55 72.11,119.47C72.11,103.16 76.39,89.62 84.84,79.23C93.28,68.86 104.41,63.6 117.92,63.6C131.64,63.6 142.88,68.86 151.32,79.23C159.77,89.63 164.05,103.16 164.05,119.47C164.06,135.54 159.78,149.02 151.33,159.53Z" fill="var(--noche)" />
                    <path d="M828.81,29.08C802.72,29.08 784.32,38.48 772.1,57.04L772.1,33.15L733.4,33.15L733.4,278.83L775.03,278.83L775.03,187.35C786.79,204.59 804.27,213.72 828.81,213.72C853.08,213.72 872.85,205.05 887.56,187.95C902.26,170.88 910.72,143.5 910.72,118.4C910.72,93.31 903.26,71.93 888.56,54.85C873.84,37.75 853.07,29.08 828.81,29.08ZM854.61,161.93C846.04,172.65 834.72,178.09 820.98,178.09C807.03,178.09 795.61,172.65 787.03,161.93C778.44,151.19 774.08,137.42 774.08,120.99C774.08,104.33 778.44,90.49 787.03,79.87C795.61,69.27 807.03,63.89 820.98,63.89C834.72,63.89 846.03,69.27 854.61,79.87C863.2,90.49 867.56,104.32 867.56,120.99C867.56,137.43 863.2,151.2 854.61,161.93Z" fill="var(--noche)" />
                    <path d="M356.99,134.11C356.99,148.15 353.29,159.04 345.99,166.48C338.7,173.91 328.52,177.68 315.73,177.68C292.42,177.68 281.09,164.76 281.09,138.18L281.09,32.25L238.64,32.25L238.64,143.6C238.64,164.65 244.48,181.7 256,194.27C267.53,206.86 284.24,213.25 305.64,213.25C319.36,213.25 331.09,210.66 340.53,205.56C349.28,200.82 356.67,191.88 360.93,184.88L361.93,209.18L399.45,209.18L399.45,32.25L357,32.25L357,134.11L356.99,134.11Z" fill="var(--noche)" />
                    <path d="M635.66,28.18C611.36,28.18 593.6,37.41 578.91,55.61C568.14,37.41 548.58,28.18 524.72,28.18C511.77,28.18 500.78,32.83 492.05,38.05C483.93,42.91 478.67,49.03 474.41,56.26L473.41,32.26L435.66,32.26L435.66,209.2L478.41,209.2L478.41,106.31C478.41,93.17 481.91,81.98 488.81,74.42C495.7,66.88 503.48,63.65 515.09,63.65C533.4,63.65 546.65,77.04 546.65,103.25L546.65,209.18L588.7,209.18L588.7,107.67C588.7,93.85 592.2,82.96 599.1,75.29C605.99,67.64 611.88,63.66 623.71,63.66C645.11,63.66 657.27,77.05 657.27,103.26L657.27,209.19L699.32,209.19L699.32,98.18C699.32,77.37 693.77,60.32 682.82,47.51C671.85,34.68 655.99,28.18 635.66,28.18Z" fill="var(--noche)" />
                    <path d="M977.95,65.34L977.95,32.25L938.66,32.25L938.66,209.19L982,209.19L982,118.16C982,78.17 1016.33,68.48 1029.25,70.62L1029.25,29.96C992.71,29.96 977.95,65.34 977.95,65.34Z" fill="var(--noche)" />
                  </g>
                </symbol>
                <symbol id="gp-icon-clock" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <polyline points="12 7 12 12 15.5 14" />
                </symbol>
              </defs>
            </svg>
            <header className={"gp-topbar items-center bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-[color-mix(in srgb, var(--blanco) 92.1569%, transparent)] justify-between [&]:sticky top-0 z-50 [backdrop-filter:saturate(180%)_blur(8px)] [@media(max-width:880px)]:min-h-[56px]"}>
              <a className="gp-topbar-logo items-center py-[2px] px-0 no-underline" aria-label="Gumpro Blog inicio" href="#">
                <svg viewBox="0 0 1209 259">
                  <use {...({ href: "#gp-wordmark" } as any)} />
                </svg>
              </a>
              <nav className="gp-topbar-nav gap-[1.4rem]" aria-label="Categorías del blog"><a href="/blog/category/colageno">Colágeno</a><a href="/blog/category/vitaminas">Vitaminas</a><a href="/blog/category/rutinas-de-belleza">Rutinas</a><a href="/blog/category/ingredientes">Ingredientes</a><a className="gp-topbar-tienda" href="/">Tienda →</a></nav>
              <a className="gp-topbar-tienda-mobile [@media(max-width:880px)]:py-[0.35rem] [@media(max-width:880px)]:px-[0.85rem] [@media(max-width:880px)]:no-underline" href="/">Tienda</a>
            </header>
            <section className="gp-home-hero-editorial my-0 mx-auto max-w-[760px] text-center">
              <span className="gp-hero-eyebrow items-center gap-[0.6rem] mb-[1.15rem]">Blog Gumpro · Suplementos en serio</span>
              <h1>Suplementos sin complicación<span className="gp-dot">.</span></h1>
              <div className="gp-rule bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-gold) w-[64px]" />
              <p className="gp-home-hero-editorial-lead max-w-[580px]">Lo que dice la ciencia sobre colágeno, biotina y rutinas reales. Sin marketing inflado, sin promesas de influencer, sin pastillas de caballo. Para mujeres que ya están cansadas del cementerio de suplementos en su armario.</p>
              <form className="gp-home-newsletter-editorial bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) [box-shadow:var(--gp-shadow-soft)] gap-[0.4rem] max-w-[440px] [@media(max-width:540px)]:flex-col" method="post"><input type="email" name="email" placeholder="Tu email" aria-label="Correo electrónico" required /><button type="submit">Suscríbete</button></form>
              <div className="gp-home-newsletter-note mt-[0.7rem] text-center">1 email semanal · cero spam · te das de baja cuando quieras</div>
            </section>
            <main className="gp-home-main min-w-0">
              <section className="gp-section-editorial" aria-labelledby="featured-h2">
                <span className="gp-section-eyebrow mb-2">Esta semana</span>
                <h2 className="gp-section-h2 max-w-[720px]" id="featured-h2">El formato decide más que la marca</h2>
                <article className="gp-featured-editorial items-stretch">
                  <a className="gp-featured-editorial-img overflow-hidden" aria-label="Leer guía esencial colágeno en gominolas" href="/blog/colageno-en-gominolas">
                    <img decoding="async" src="/site-assets/269b50d13ba511d0.jpg" alt="Bote de colágeno en gominolas Gumpro sobre encimera con luz natural" loading="eager" fetchPriority="high" title="Blog Gumpro · Inicio 1" />
                  </a>
                  <div className="gp-featured-editorial-meta flex-col justify-center py-2 px-0">
                    <span className="gp-section-eyebrow mb-2">Colágeno · Guía esencial</span>
                    <h3>
                      <a href="/blog/colageno-en-gominolas">Colágeno en gominolas: por qué el formato decide si funciona</a>
                    </h3>
                    <p>La mayoría del colágeno acaba caducado en un armario. No por la marca. Por el formato. Aquí está la dosis que sí funciona, los errores que repetimos todas y cómo elegir el tuyo sin caer en las trampas habituales.</p>
                    <div className="gp-meta-line items-center gap-[0.45rem] mb-5"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>8 min lectura</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>
                    <div className="gp-featured-read-block items-center flex-wrap gap-[0.9rem] mt-[1.4rem]">
                      <a className="gp-read-arrow items-center pb-[0.2rem] no-underline" href="/blog/colageno-en-gominolas">Leer artículo →</a>
                    </div>
                    <div className="gp-featured-related mt-6 pt-5">
                      <span className="gp-featured-related-label mb-[0.65rem]">También sobre colágeno</span>
                      <ul className="gp-featured-related-list flex-col gap-[0.55rem] list-none">
                        <li>
                          <a href="/blog/colageno-capsulas-vs-gominolas">Cápsulas vs gominolas: cuál funciona mejor</a>
                        </li>
                        <li>
                          <a href="/blog/cuando-se-notan-los-efectos-del-colageno">Cuándo notarás los efectos: timeline real</a>
                        </li>
                        <li>
                          <a href="/blog/como-elegir-suplemento-de-colageno">Cómo elegir un colágeno sin marketing inflado</a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </article>
              </section>
              <section className="gp-section-editorial" aria-labelledby="cat-h2">
                <span className="gp-section-eyebrow mb-2">Explora por tema</span>
                <h2 className="gp-section-h2 max-w-[720px]" id="cat-h2">Cuatro caminos, una sola idea: contar solo lo que sí funciona.</h2>
                <nav className="gp-categories-editorial gap-0" aria-label="Categorías"><a className="gp-category-editorial text-center no-underline" href="/blog/category/colageno">{"\n        "}<span className="gp-category-editorial-num mb-[0.4rem]">01</span>{"\n        "}<span className="gp-category-editorial-name mb-[0.3rem]">Colágeno</span>{"\n        "}<span className="gp-category-editorial-count">13 artículos</span>{"\n      "}</a><a className="gp-category-editorial text-center no-underline" href="/blog/category/vitaminas">{"\n        "}<span className="gp-category-editorial-num mb-[0.4rem]">02</span>{"\n        "}<span className="gp-category-editorial-name mb-[0.3rem]">Vitaminas</span>{"\n        "}<span className="gp-category-editorial-count">17 artículos</span>{"\n      "}</a><a className="gp-category-editorial text-center no-underline" href="/blog/category/rutinas-de-belleza">{"\n        "}<span className="gp-category-editorial-num mb-[0.4rem]">03</span>{"\n        "}<span className="gp-category-editorial-name mb-[0.3rem]">Rutinas</span>{"\n        "}<span className="gp-category-editorial-count">14 artículos</span>{"\n      "}</a><a className="gp-category-editorial text-center no-underline" href="/blog/category/ingredientes">{"\n        "}<span className="gp-category-editorial-num mb-[0.4rem]">04</span>{"\n        "}<span className="gp-category-editorial-name mb-[0.3rem]">Ingredientes</span>{"\n        "}<span className="gp-category-editorial-count">18 artículos</span>{"\n      "}</a></nav>
              </section>
              <section className="gp-section-editorial" aria-labelledby="reads-h2">
                <span className="gp-section-eyebrow mb-2">Lecturas recientes</span>
                <h2 className="gp-section-h2 max-w-[720px]" id="reads-h2">Guías honestas, sin pastillas de caballo.</h2>
                <div className="gp-post-grid-editorial"><a className="gp-post-card-editorial no-underline" href="/blog/colageno-capsulas-vs-gominolas">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/70bf61b5a7ab7722.jpg" alt="Cápsulas y gominolas de colágeno comparadas sobre mármol" loading="lazy" title="Blog Gumpro · Inicio 2" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Colágeno</span>{"\n        "}<h3>Cápsulas vs gominolas: cuál funciona mejor de verdad</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">La absorción es prácticamente igual. Lo que decide los resultados es la constancia diaria, no el formato.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>6 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a><a className="gp-post-card-editorial no-underline" href="/blog/cuando-se-notan-los-efectos-del-colageno">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/f2cdf23a121c4453.jpg" alt="Calendario timeline efectos del colágeno por semanas" loading="lazy" title="Blog Gumpro · Inicio 3" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Colágeno</span>{"\n        "}<h3>Cuándo se notan los efectos del colágeno: timeline real</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">Piel a las 4 semanas. Cabello y uñas a las 8-12. Qué factores aceleran o frenan los resultados.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>7 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a><a className="gp-post-card-editorial no-underline" href="/blog/biotina-para-el-pelo">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/a5be32a1bdd51386.jpg" alt="Biotina para el pelo: gominolas Gumpro y peine de madera" loading="lazy" title="Blog Gumpro · Inicio 4" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Vitaminas</span>{"\n        "}<h3>Biotina para el pelo: lo que sí funciona (y lo que no)</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">Cuándo funciona, cuándo no, y por qué los megasuplementos de 10.000 mcg son completamente innecesarios.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>7 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a><a className="gp-post-card-editorial no-underline" href="/blog/como-elegir-suplemento-de-colageno">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/477f5ffde9b21ebc.jpg" alt="Checklist sobre cómo elegir un suplemento de colágeno" loading="lazy" title="Blog Gumpro · Inicio 5" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Colágeno</span>{"\n        "}<h3>Cómo elegir un suplemento de colágeno: checklist honesta</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">10 criterios reales que separan un colágeno eficaz del marketing inflado. Sin códigos de descuento de influencers.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>8 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a><a className="gp-post-card-editorial no-underline" href="/blog/colageno-y-menopausia">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/6d9b0f7907ee5e8f.jpg" alt="Mujer de 50 años en cocina luminosa tomando colágeno" loading="lazy" title="Blog Gumpro · Inicio 6" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Colágeno</span>{"\n        "}<h3>Colágeno y menopausia: lo que dice la ciencia</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">Pérdida del 30 % de colágeno en los primeros 5 años. Dosis y rutina realista para mujeres +45 sin chiringuito.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>8 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a><a className="gp-post-card-editorial no-underline" href="/blog/rutina-suplementos-mananas-poco-tiempo">{"\n        "}<div className="gp-post-card-editorial-img aspect-[3/2] bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) mb-[0.9rem] overflow-hidden"><img decoding="async" src="/site-assets/e667a15f43857bb9.jpg" alt="Mañana caótica en cocina con bote de gominolas Gumpro" loading="lazy" title="Blog Gumpro · Inicio 7" /></div>{"\n        "}<span className="gp-post-card-editorial-cat mb-[0.35rem]">Rutinas</span>{"\n        "}<h3>Rutina de suplementos por la mañana cuando no tienes tiempo</h3>{"\n        "}<p className="gp-post-card-editorial-excerpt">3 piezas máximo. En 2 segundos, sin agua, sin shaker. Lo que sí cumples a las 7 AM aunque vayas con prisa.</p>{"\n        "}<div className="gp-meta-line items-center gap-[0.45rem]"><svg className="gp-icon-clock shrink-0 relative -top-px w-[13px] [stroke-width:1.8]" aria-hidden="true"><use {...({ href: "#gp-icon-clock" } as any)} /></svg><span>6 min</span><span className="gp-meta-sep my-0 mx-[0.05rem]">·</span><span>Junio 2026</span></div>{"\n      "}</a></div>
              </section>
              <blockquote className="gp-home-pullquote max-w-[720px] text-center">
        La constancia es el ingrediente activo más infravalorado de la suplementación.
        <cite>— Filosofía editorial Gumpro</cite></blockquote>
              <section className="gp-home-footer-cta-editorial relative text-center" aria-labelledby="cta-h2">
                <h2 id="cta-h2">Cero ruido. Solo lo que funciona.</h2>
                <p>Un email a la semana con guías reales sobre suplementos y la rutina mínima viable para tu pelo, piel y energía. Sin promesas vacías.</p>
                <form className="gp-home-newsletter-editorial bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg-warm) [box-shadow:var(--gp-shadow-soft)] gap-[0.4rem] max-w-[440px] [@media(max-width:540px)]:flex-col" style={{ margin: "0px auto" }} method="post"><input type="email" name="email" placeholder="Tu email" aria-label="Correo electrónico" required /><button type="submit">Quiero recibirlo</button></form>
              </section>
            </main>
            <footer className="gp-footer bg-none [background-position:0%_0%] [background-size:auto_auto] [background-repeat:repeat] [background-origin:padding-box] [background-clip:border-box] [background-attachment:scroll] bg-(--gp-bg) mt-12 py-8 px-6">
              <div className="gp-footer-inner items-center flex-wrap justify-between my-0 mx-auto max-w-[1140px] [@media(max-width:540px)]:flex-col [@media(max-width:540px)]:text-center">
                <a className="gp-footer-logo" aria-label="Gumpro inicio" href="#">
                  <svg viewBox="0 0 1209 259">
                    <use {...({ href: "#gp-wordmark" } as any)} />
                  </svg>
                </a>
                <div className="gp-footer-copy">© 2026 Gumpro · Blog editorial</div>
                <nav className="gp-footer-links gap-5" aria-label="Enlaces legales y tienda"><a href="/">Tienda Gumpro</a><a href="/aviso-legal-2">Aviso legal</a><a href="/politica-cookies-4">Cookies</a></nav>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </article>
  );
}
