import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/3-productos.css?raw";
import { useImportedNotify, useImportedShell } from "../lib/imported-shell";

export const Route = createFileRoute("/3-productos")({
  head: () => ({
    meta: [
      { title: "Suplementos en gominolas: catálogo completo | Gumpro" },
      { name: "description", content: "Explora el catálogo Gumpro y filtra las cinco fórmulas en gominola por objetivo, beneficio y composición." },
      { property: "og:title", content: "Catálogo completo de suplementos en gominolas | Gumpro" },
      { property: "og:description", content: "Cinco fórmulas en gominola con las dosis y los ingredientes escritos en grande." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "es-ES" }, body: { "className": "lang-es country-es currency-eur layout-left-column page-category tax-display-enabled category-id-3 category-productos category-id-parent-2 category-depth-level-2", "id": "category" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  const shell = useImportedShell();
  const notify = useImportedNotify();
  useImportedLayout();
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<nav className="gp2cat__migas" aria-label="Estás en">
  <ol>
    <li>
      <a href="/">Inicio</a>
    </li>
    <li>
      <span className="gp2-capital" aria-current="page">PRODUCTOS</span>
    </li>
  </ol>
</nav>
<header className="gp2cat__cab">
  <h1 className="gp2cat__titulo gp2-capital">PRODUCTOS</h1>
  <p className="gp2cat__desc">Las cinco fórmulas en gominola. Elige por objetivo o filtra por lo que buscas.</p>
</header>
<nav className="gp2cat__obj" aria-label="Elige por objetivo">
  <ul>
    <li>
      <a className="is-on" aria-current="page" href="#">Todas</a>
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
  </ul>
</nav>
<p className="gp2-sr" aria-live="polite" aria-atomic="true" id="gp2cat-anuncio" />
<div className="gp2cat__cuerpo">
  <aside className={`gp-filters${shell.filtersOpen ? " gp-drawer-open" : ""}`} id="gp2cat-filtros" aria-labelledby="gp2cat-filtros-t">
    <div className="gp-drawer-grabber" aria-hidden="true" />
    <div className="gp-drawer-head">
      <h2 id="gp2cat-filtros-t">Filtros</h2>
      <button className="gp-drawer-close" type="button" aria-label="Cerrar los filtros" onClick={shell.closeFilters}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
    <div className="gp-drawer-body">
      <div id="search_filters">
        <p className={"\x74ext-uppercase h6 hidden-sm-down"}>Filtrar por</p>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Beneficios</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Beneficios</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_81401">
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_0">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-4.500+mg+de+creatina" rel="nofollow" tabIndex={-1}>
                      4.500 mg de creatina
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_1">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Articulaciones+Fuertes" rel="nofollow" tabIndex={-1}>
                      Articulaciones Fuertes
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_2">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Bienestar+emocional" rel="nofollow" tabIndex={-1}>
                      Bienestar emocional
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_3">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_3" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Coraz%C3%B3n+protegido" rel="nofollow" tabIndex={-1}>
                      Corazón protegido
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_4">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_4" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Enzimas+digestivas" rel="nofollow" tabIndex={-1}>
                      Enzimas digestivas
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_5">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_5" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Foco+mental" rel="nofollow" tabIndex={-1}>
                      Foco mental
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_6">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_6" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-M%C3%A1cula+cuidada" rel="nofollow" tabIndex={-1}>
                      Mácula cuidada
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_7">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_7" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-M%C3%A1s+energ%C3%ADa" rel="nofollow" tabIndex={-1}>
                      Más energía
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_8">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_8" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Mejor+descanso" rel="nofollow" tabIndex={-1}>
                      Mejor descanso
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_9">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_9" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+celulitis+visible" rel="nofollow" tabIndex={-1}>
                      Menos celulitis visible
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_10">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_10" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+fatiga+visual" rel="nofollow" tabIndex={-1}>
                      Menos fatiga visual
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_11">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_11" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+inflamaci%C3%B3n" rel="nofollow" tabIndex={-1}>
                      Menos inflamación
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_12">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_12" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Mente+despejada" rel="nofollow" tabIndex={-1}>
                      Mente despejada
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_13">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_13" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Ojos+sin+sequedad" rel="nofollow" tabIndex={-1}>
                      Ojos sin sequedad
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_14">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_14" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Piel+firme+y+joven" rel="nofollow" tabIndex={-1}>
                      Piel firme y joven
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_15">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_15" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Sin+polvos+ni+shaker" rel="nofollow" tabIndex={-1}>
                      Sin polvos ni shaker
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_16">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_16" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Sue%C3%B1o+profundo+y+reparador" rel="nofollow" tabIndex={-1}>
                      Sueño profundo y reparador
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_17">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_17" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Visi%C3%B3n+protegida" rel="nofollow" tabIndex={-1}>
                      Visión protegida
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_18">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_18" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Vitaminas+B6+y+B12" rel="nofollow" tabIndex={-1}>
                      Vitaminas B6 y B12
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
          <button className="gp2cat__mas" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + -1 + 2) % 2); }} type="button" aria-expanded="false">Ver 11 más</button>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Composición</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Composición</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_38713">
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_0">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-%C3%81cido+Hialur%C3%B3nico" rel="nofollow" tabIndex={-1}>
                      Ácido Hialurónico
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_1">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-Col%C3%A1geno+hidrolizado" rel="nofollow" tabIndex={-1}>
                      Colágeno hidrolizado
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_2">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-CoQ10" rel="nofollow" tabIndex={-1}>
                      CoQ10
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Sabor</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Sabor</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_30937">
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_0">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_0" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Ar%C3%A1ndanos" rel="nofollow" tabIndex={-1}>
                      Arándanos
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_1">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_1" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Frutos+del+Bosque" rel="nofollow" tabIndex={-1}>
                      Frutos del Bosque
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_2">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_2" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Lima+%26+Lim%C3%B3n" rel="nofollow" tabIndex={-1}>
                      Lima &amp; Limón
                                              <span className="magnitude">(3)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Precio</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Precio</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"faceted-slider \x63ollapse"} id="facet_4287">
            <li>
              <p id="facet_label_4287">23,00 € - 32,00 €</p>
              <div className="ui-slider ui-slider-horizontal ui-widget ui-widget-content ui-corner-all" id="slider-range_4287" aria-disabled="false">
                <div className="ui-slider-range ui-widget-header ui-corner-all" style={{ left: "0%", width: "100%" }} />
                <a className="ui-slider-handle ui-state-default ui-corner-all" style={{ left: "0%" }} href="#" />
                <a className="ui-slider-handle ui-state-default ui-corner-all" style={{ left: "100%" }} href="#" />
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
    <div className="gp-drawer-footer">
      <button className="gp-btn-dark" type="button">Ver <span className="js-gp2-total">5</span>{" "}<span className="js-gp2-total-txt">fórmulas</span></button>
    </div>
  </aside>
  <div className="gp-grid-wrap">
    <div id="js-product-list-header" />
    <div className="gp2cat__barra" id="js-product-list-top">
      <div className="gp2cat__acciones">
        <button className="gp2cat__btn" type="button" aria-controls="gp2cat-filtros" aria-expanded={shell.filtersOpen} aria-label="Filtros" onClick={shell.openFilters}>{"\n        "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>{"\n        "}<span>Filtros</span><span className="gp2cat__n" hidden>0</span>{"\n      "}</button>
        <div className="gp2cat__orden">
          <label className="gp2cat__orden-txt" htmlFor="gp2cat-orden" id="bb-customSelect-BvPdJ-label">Ordenar</label>
          <div className="bb-custom-select-container bb-customSelect">
            <select className="js-gp-sort-select js-gp2-orden" id="gp2cat-orden" defaultValue="https://gumpro.es/3-productos?order=product.position.asc" onChange={(event) => { const target = new URL(event.target.value, window.location.origin); window.location.assign(`${target.pathname}${target.search}`); }}>
              <option value="https://gumpro.es/3-productos?order=product.position.asc" selected>Relevancia</option>
              <option value="https://gumpro.es/3-productos?order=product.sales.desc">Más vendidos</option>
            </select>
          </div>
          <svg className="gp2cat__orden-flecha" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
      <p className="gp2cat__total"><b>5</b> fórmulas</p>
    </div>
    <section className="hide" id="js-active-search-filters" aria-label="Filtros aplicados" />
    <div id="js-product-list">
      <div className="products-grid">
        <article className="gp-product-card" data-c="collagen">
          <div className="gp-badge-row">
            <div className="gp-badge-stack"><span className="gp-badge gp-badge--promo">Special Christmas</span><span className="gp-badge gp-badge--burgundy">TOP SELLER</span></div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/22a3b13aa73d25da.webp" type="image/webp" />
              <img src="/site-assets/b544caa2bbfc0bda.jpg" alt="Frasco de Colágeno de Gumpro, 60 gominolas" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Frutos del Bosque</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica">Colágeno</a><span className="gp-p-price">
                  26,90 €
              </span></div>
          <a className="gp-p-promo" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">2.º frasco al 50 % y 3×2</a>
          <div className="gp-p-cat">Cabello, piel y uñas</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Piel firme y joven</li>
            <li className="gp-benefit">Articulaciones Fuertes</li>
            <li className="gp-benefit">Menos celulitis visible</li>
          </ul>
          <form className="add-to-cart-or-refresh" method="post"><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="1" /><input type="hidden" name="id_product_attribute" defaultValue="1" /><input type="hidden" name="qty" defaultValue="1" /><button className="gp-add-cart" type="submit" aria-label="Añadir Colágeno al carrito">{"\n        "}<span>Añadir al carrito</span>{"\n        "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n      "}</button></form>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="magnesio">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2-5#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/e8015e46d2bb7609.webp" type="image/webp" />
              <img src="/site-assets/32de182aa471506f.jpg" alt="triple-magnesio" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Arándanos</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2-5#/1-frecuencia_de_envio-compra_unica">Triple Magnesio</a><span className="gp-p-price">
                  25,90 €
              </span></div>
          <div className="gp-p-cat">Descanso y relajación</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Mejor descanso</li>
            <li className="gp-benefit">Más energía</li>
            <li className="gp-benefit">Mente despejada</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Triple Magnesio esté disponible" onClick={() => notify.openNotify("Triple Magnesio")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="omega">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(index => (index + 1 + 2) % 2); }} type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/metabolismo/omega-3-gummies-corazon-cerebro-3-9#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/295db8a96ee1ca1a.webp" type="image/webp" />
              <img src="/site-assets/6c210a07ba9e8908.jpg" alt="omega-3" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/metabolismo/omega-3-gummies-corazon-cerebro-3-9#/1-frecuencia_de_envio-compra_unica">Omega 3</a><span className="gp-p-price">
                  27,90 €
              </span></div>
          <div className="gp-p-cat">Metabolismo</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Corazón protegido</li>
            <li className="gp-benefit">Menos inflamación</li>
            <li className="gp-benefit">Foco mental</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Omega 3 esté disponible" onClick={() => notify.openNotify("Omega 3")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="creatina">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/energia/creatina-gummies-fuerza-rendimiento-5-17#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/1fb56b8d2c34ec0f.webp" type="image/webp" />
              <img src="/site-assets/baeba7d570c5e052.jpg" alt="Gumpro Creatine 4500 mg: frasco de 90 gominolas de creatina monohidrato sabor lima-limón" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/energia/creatina-gummies-fuerza-rendimiento-5-17#/1-frecuencia_de_envio-compra_unica">Creatina monohidrato</a><span className="gp-p-price">
                  28,49 €
              </span></div>
          <div className="gp-p-cat">Energía</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">4.500 mg de creatina</li>
            <li className="gp-benefit">Vitaminas B6 y B12</li>
            <li className="gp-benefit">Enzimas digestivas</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Creatina monohidrato esté disponible" onClick={() => notify.openNotify("Creatina monohidrato")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="gvision">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/4e98ea2d45e96c82.webp" type="image/webp" />
              <img src="/site-assets/1a5abdeaea582f46.jpg" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica">G-Vision</a><span className="gp-p-price">
                  31,41 €
              </span></div>
          <div className="gp-p-cat">Antiedad</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Visión protegida</li>
            <li className="gp-benefit">Menos fatiga visual</li>
            <li className="gp-benefit">Mácula cuidada</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando G-Vision esté disponible" onClick={() => notify.openNotify("G-Vision")}>
      Avísame
    </button>
        </article>
      </div>
    </div>
    <div id="js-product-list-bottom" />
  </div>
</div>
<ul className="gp2cat__confianza" aria-label="Comprar en Gumpro">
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
<div className="gp2cat__seo">
  <div id="js-product-list-footer">
    <div className="category__footer">
      <div className="category__additional-description rich-text">
        <h2>Suplementos en gominolas con eficacia científica: la nueva forma de cuidarte</h2>
        <p>Las cápsulas grandes, los polvos que cuesta disolver y los jarabes con sabor a hierro son la principal razón por la que el 60% de los suplementos termina olvidado en un cajón. En Gumpro hemos rediseñado la suplementación: <strong>gominolas vitamínicas</strong> con dosis eficaces validadas por EFSA, producción farmacéutica española y un sabor que hace que tomarlas se convierta en gusto, no obligación. Catálogo completo para cada necesidad: <strong>gominolas de colágeno</strong>, <strong>gominolas de magnesio</strong>, <strong>gominolas de creatina</strong>, omega 3, multivitamínicos y fórmulas infantiles.</p>
        <h2>Categorías disponibles</h2>
        <ul>
          <li><a href="/4-cabello-piel-y-unas"><strong>Gominolas para el pelo, piel y uñas</strong></a>: colágeno, biotina, ácido hialurónico.</li>
          <li><a href="/5-antiedad"><strong>Gominolas antiedad</strong></a>: colágeno tipo I y III + coenzima Q10.</li>
          <li><a href="/6-energia"><strong>Gominolas energéticas y deportivas</strong></a>: creatina monohidrato y vitaminas B.</li>
          <li><a href="/7-metabolismo"><strong>Gominolas para la digestión y metabolismo</strong></a>: cúrcuma, omega 3 y probióticos.</li>
          <li><a href="/8-descanso-y-relajacion"><strong>Gominolas para dormir</strong></a>: triple magnesio sin melatonina.</li>
          <li><a href="/9-multivitaminas"><strong>Gominolas multivitamínicas</strong></a>: 12 vitaminas y minerales diarios.</li>
          <li><a href="/10-para-ninos"><strong>Gominolas para niños</strong></a>: defensas, crecimiento y desarrollo.</li>
        </ul>
        <h2>¿Por qué gominolas y no cápsulas?</h2>
        <p>La forma farmacéutica afecta directamente a la adherencia y, por tanto, al resultado. Una gominola se toma sin agua, libera el activo en saliva acelerando absorción, no irrita estómago y se incorpora a la rutina sin esfuerzo. Profundiza en el tema en <a href="/por-que-gominolas-8">Por qué gominolas: más eficaces que cápsulas</a>, conoce <a href="/nuestra-historia-7">nuestra historia</a> o nuestro <a href="/id-y-calidad-9">proceso de I+D y calidad</a>.</p>
        <div className="seo-cta">
          <p><strong>Suscríbete y ahorra un 10%</strong> en tu rutina mensual de bienestar.</p>
        </div>
        <p className="seo-disclaimer">
          <em>Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada y un estilo de vida saludable.</em>
        </p>
      </div>
    </div>
  </div>
</div>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<nav className="gp2cat__migas" aria-label="Estás en">
  <ol>
    <li>
      <a href="/">Inicio</a>
    </li>
    <li>
      <span className="gp2-capital" aria-current="page">PRODUCTOS</span>
    </li>
  </ol>
</nav>
<header className="gp2cat__cab">
  <h1 className="gp2cat__titulo gp2-capital">PRODUCTOS</h1>
  <p className="gp2cat__desc">Las cinco fórmulas en gominola. Elige por objetivo o filtra por lo que buscas.</p>
</header>
<nav className="gp2cat__obj" aria-label="Elige por objetivo">
  <ul>
    <li>
      <a className="is-on" aria-current="page" href="#">Todas</a>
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
  </ul>
</nav>
<p className="gp2-sr" aria-live="polite" aria-atomic="true" id="gp2cat-anuncio" />
<div className="gp2cat__cuerpo" data-site-import-carousel-root="1">
  <aside className={`gp-filters${shell.filtersOpen ? " gp-drawer-open" : ""}`} id="gp2cat-filtros" aria-labelledby="gp2cat-filtros-t">
    <div className="gp-drawer-grabber" aria-hidden="true" />
    <div className="gp-drawer-head">
      <h2 id="gp2cat-filtros-t">Filtros</h2>
      <button className="gp-drawer-close" type="button" aria-label="Cerrar los filtros" onClick={shell.closeFilters}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </div>
    <div className="gp-drawer-body">
      <div id="search_filters">
        <p className={"\x74ext-uppercase h6 hidden-sm-down"}>Filtrar por</p>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Beneficios</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Beneficios</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_81401">
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_0">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-4.500+mg+de+creatina" rel="nofollow" tabIndex={-1}>
                      4.500 mg de creatina
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_1">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Articulaciones+Fuertes" rel="nofollow" tabIndex={-1}>
                      Articulaciones Fuertes
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_2">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Bienestar+emocional" rel="nofollow" tabIndex={-1}>
                      Bienestar emocional
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_3">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_3" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Coraz%C3%B3n+protegido" rel="nofollow" tabIndex={-1}>
                      Corazón protegido
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_4">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_4" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Enzimas+digestivas" rel="nofollow" tabIndex={-1}>
                      Enzimas digestivas
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_5">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_5" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Foco+mental" rel="nofollow" tabIndex={-1}>
                      Foco mental
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_6">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_6" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-M%C3%A1cula+cuidada" rel="nofollow" tabIndex={-1}>
                      Mácula cuidada
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_81401_7">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_7" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-M%C3%A1s+energ%C3%ADa" rel="nofollow" tabIndex={-1}>
                      Más energía
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_8">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_8" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Mejor+descanso" rel="nofollow" tabIndex={-1}>
                      Mejor descanso
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_9">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_9" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+celulitis+visible" rel="nofollow" tabIndex={-1}>
                      Menos celulitis visible
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_10">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_10" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+fatiga+visual" rel="nofollow" tabIndex={-1}>
                      Menos fatiga visual
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_11">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_11" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Menos+inflamaci%C3%B3n" rel="nofollow" tabIndex={-1}>
                      Menos inflamación
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_12">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_12" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Mente+despejada" rel="nofollow" tabIndex={-1}>
                      Mente despejada
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_13">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_13" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Ojos+sin+sequedad" rel="nofollow" tabIndex={-1}>
                      Ojos sin sequedad
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_14">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_14" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Piel+firme+y+joven" rel="nofollow" tabIndex={-1}>
                      Piel firme y joven
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_15">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_15" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Sin+polvos+ni+shaker" rel="nofollow" tabIndex={-1}>
                      Sin polvos ni shaker
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_16">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_16" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Sue%C3%B1o+profundo+y+reparador" rel="nofollow" tabIndex={-1}>
                      Sueño profundo y reparador
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_17">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_17" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Visi%C3%B3n+protegida" rel="nofollow" tabIndex={-1}>
                      Visión protegida
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li hidden>
              <label className="facet-label" htmlFor="facet_input_81401_18">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_81401_18" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Beneficios-Vitaminas+B6+y+B12" rel="nofollow" tabIndex={-1}>
                      Vitaminas B6 y B12
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
          <button className="gp2cat__mas" type="button" aria-expanded="false">Ver 11 más</button>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Composición</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Composición</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_38713">
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_0">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_0" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-%C3%81cido+Hialur%C3%B3nico" rel="nofollow" tabIndex={-1}>
                      Ácido Hialurónico
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_1">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_1" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-Col%C3%A1geno+hidrolizado" rel="nofollow" tabIndex={-1}>
                      Colágeno hidrolizado
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_38713_2">{"\n                                          "}<span className="custom-checkbox">{"\n                        "}<input id="facet_input_38713_2" type="checkbox" />{"\n                                                  "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }}><i className="material-icons checkbox-checked"></i></span>{"\n                                              "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Composici%C3%B3n-CoQ10" rel="nofollow" tabIndex={-1}>
                      CoQ10
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Sabor</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Sabor</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"\x63ollapse"} id="facet_30937">
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_0">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_0" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Ar%C3%A1ndanos" rel="nofollow" tabIndex={-1}>
                      Arándanos
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_1">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_1" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Frutos+del+Bosque" rel="nofollow" tabIndex={-1}>
                      Frutos del Bosque
                                              <span className="magnitude">(1)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
            <li>
              <label className="facet-label" htmlFor="facet_input_30937_2">{"\n                                          "}<span className="custom-radio">{"\n                        "}<input id="facet_input_30937_2" type="radio" name="filter Sabor" />{"\n                        "}<span className={"\x70s-shown-by-js"} style={{ display: "inline" }} />{"\n                      "}</span>{"\n                    \n                    "}<a className="search-link" href="?q=Sabor-Lima+%26+Lim%C3%B3n" rel="nofollow" tabIndex={-1}>
                      Lima &amp; Limón
                                              <span className="magnitude">(3)</span>{"\n                                          "}</a>{"\n                  "}</label>
            </li>
          </ul>
        </section>
        <section className="facet">
          <p className="h6 facet-title hidden-sm-down">Precio</p>
          <div className="title hidden-md-up">
            <p className="h6 facet-title">Precio</p>
            <span className="collapse-icons">{"\n            "}<i className="material-icons add"></i>{"\n            "}<i className="material-icons remove"></i>{"\n          "}</span>
          </div>
          <ul className={"faceted-slider \x63ollapse"} id="facet_4287">
            <li>
              <p id="facet_label_4287">23,00 € - 32,00 €</p>
              <div className="ui-slider ui-slider-horizontal ui-widget ui-widget-content ui-corner-all" id="slider-range_4287" aria-disabled="false">
                <div className="ui-slider-range ui-widget-header ui-corner-all" style={{ left: "0%", width: "100%" }} />
                <a className="ui-slider-handle ui-state-default ui-corner-all" style={{ left: "0%" }} href="#" />
                <a className="ui-slider-handle ui-state-default ui-corner-all" style={{ left: "100%" }} href="#" />
              </div>
            </li>
          </ul>
        </section>
      </div>
    </div>
    <div className="gp-drawer-footer">
      <button className="gp-btn-dark" type="button">Ver <span className="js-gp2-total">5</span>{" "}<span className="js-gp2-total-txt">fórmulas</span></button>
    </div>
  </aside>
  <div className="gp-grid-wrap">
    <div id="js-product-list-header" />
    <div className="gp2cat__barra" id="js-product-list-top">
      <div className="gp2cat__acciones">
        <button className="gp2cat__btn" type="button" aria-controls="gp2cat-filtros" aria-expanded={shell.filtersOpen} aria-label="Filtros" onClick={shell.openFilters}>{"\n        "}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8" /><circle cx="16" cy="7" r="2" /><circle cx="10" cy="17" r="2" /></svg>{"\n        "}<span>Filtros</span><span className="gp2cat__n" hidden>0</span>{"\n      "}</button>
        <div className="gp2cat__orden">
          <label className="gp2cat__orden-txt" htmlFor="gp2cat-orden" id="bb-customSelect-BvPdJ-label">Ordenar</label>
          <div className="bb-custom-select-container bb-customSelect">
            <select className="js-gp-sort-select js-gp2-orden" id="gp2cat-orden" defaultValue="https://gumpro.es/3-productos?order=product.position.asc" onChange={(event) => { const target = new URL(event.target.value, window.location.origin); window.location.assign(`${target.pathname}${target.search}`); }}>
              <option value="https://gumpro.es/3-productos?order=product.position.asc" selected>Relevancia</option>
              <option value="https://gumpro.es/3-productos?order=product.sales.desc">Más vendidos</option>
            </select>
          </div>
          <svg className="gp2cat__orden-flecha" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </div>
      <p className="gp2cat__total"><b>5</b> fórmulas</p>
    </div>
    <section className="hide" id="js-active-search-filters" aria-label="Filtros aplicados" />
    <div id="js-product-list">
      <div className="products-grid">
        <article className="gp-product-card" data-c="collagen">
          <div className="gp-badge-row">
            <div className="gp-badge-stack"><span className="gp-badge gp-badge--promo">Special Christmas</span><span className="gp-badge gp-badge--burgundy">TOP SELLER</span></div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/22a3b13aa73d25da.webp" type="image/webp" />
              <img src="/site-assets/b544caa2bbfc0bda.jpg" alt="Frasco de Colágeno de Gumpro, 60 gominolas" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Frutos del Bosque</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/1-frecuencia_de_envio-compra_unica">Colágeno</a><span className="gp-p-price">
                  26,90 €
              </span></div>
          <a className="gp-p-promo" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">2.º frasco al 50 % y 3×2</a>
          <div className="gp-p-cat">Cabello, piel y uñas</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Piel firme y joven</li>
            <li className="gp-benefit">Articulaciones Fuertes</li>
            <li className="gp-benefit">Menos celulitis visible</li>
          </ul>
          <form className="add-to-cart-or-refresh" method="post"><input type="hidden" name="token" defaultValue="6ddfb216259bb688c3dea074b82006ec" /><input type="hidden" name="id_product" defaultValue="1" /><input type="hidden" name="id_product_attribute" defaultValue="1" /><input type="hidden" name="qty" defaultValue="1" /><button className="gp-add-cart" type="submit" aria-label="Añadir Colágeno al carrito">{"\n        "}<span>Añadir al carrito</span>{"\n        "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M5 12h14M13 6l6 6-6 6" /></svg>{"\n      "}</button></form>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="magnesio">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2-5#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/e8015e46d2bb7609.webp" type="image/webp" />
              <img src="/site-assets/32de182aa471506f.jpg" alt="triple-magnesio" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Arándanos</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/descanso-y-relajacion/triple-magnesio-gummies-descanso-energia-2-5#/1-frecuencia_de_envio-compra_unica">Triple Magnesio</a><span className="gp-p-price">
                  25,90 €
              </span></div>
          <div className="gp-p-cat">Descanso y relajación</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Mejor descanso</li>
            <li className="gp-benefit">Más energía</li>
            <li className="gp-benefit">Mente despejada</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Triple Magnesio esté disponible" onClick={() => notify.openNotify("Triple Magnesio")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="omega">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/metabolismo/omega-3-gummies-corazon-cerebro-3-9#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/295db8a96ee1ca1a.webp" type="image/webp" />
              <img src="/site-assets/6c210a07ba9e8908.jpg" alt="omega-3" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/metabolismo/omega-3-gummies-corazon-cerebro-3-9#/1-frecuencia_de_envio-compra_unica">Omega 3</a><span className="gp-p-price">
                  27,90 €
              </span></div>
          <div className="gp-p-cat">Metabolismo</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Corazón protegido</li>
            <li className="gp-benefit">Menos inflamación</li>
            <li className="gp-benefit">Foco mental</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Omega 3 esté disponible" onClick={() => notify.openNotify("Omega 3")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="creatina">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/energia/creatina-gummies-fuerza-rendimiento-5-17#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/1fb56b8d2c34ec0f.webp" type="image/webp" />
              <img src="/site-assets/baeba7d570c5e052.jpg" alt="Gumpro Creatine 4500 mg: frasco de 90 gominolas de creatina monohidrato sabor lima-limón" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/energia/creatina-gummies-fuerza-rendimiento-5-17#/1-frecuencia_de_envio-compra_unica">Creatina monohidrato</a><span className="gp-p-price">
                  28,49 €
              </span></div>
          <div className="gp-p-cat">Energía</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">4.500 mg de creatina</li>
            <li className="gp-benefit">Vitaminas B6 y B12</li>
            <li className="gp-benefit">Enzimas digestivas</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando Creatina monohidrato esté disponible" onClick={() => notify.openNotify("Creatina monohidrato")}>
      Avísame
    </button>
        </article>
        <article className="gp-product-card gp-product-card--coming-soon" data-c="gvision">
          <div className="gp-badge-row">
            <div className="gp-badge-stack">
              <span className="gp-badge gp-badge--subs">Suscripción −10%</span>
            </div>
            <button className="gp-wishlist" type="button" aria-label="Añadir a favoritos">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 21s-7-4.6-7-11a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 6.4-7 11-7 11z" />
              </svg>
            </button>
          </div>
          <a className="gp-product-media" aria-hidden="true" href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica" tabIndex={-1}>
            <picture>
              <source srcSet="/site-assets/4e98ea2d45e96c82.webp" type="image/webp" />
              <img src="/site-assets/1a5abdeaea582f46.jpg" alt="Vision en Gominolas AREDS + Luteína y Zinc | Gumpro" width="250" height="250" loading="lazy" />
            </picture>
            <div className="gp-pt-overlay">
              <span className="gp-pt gp-pt--lav">Lima &amp; Limón</span>
            </div>
          </a>
          <div className="gp-p-name"><a href="/antiedad/gvision-gominolas-areds-luteina-zinc-6-21#/1-frecuencia_de_envio-compra_unica">G-Vision</a><span className="gp-p-price">
                  31,41 €
              </span></div>
          <div className="gp-p-cat">Antiedad</div>
          <ul className="gp-benefits">
            <li className="gp-benefit">Visión protegida</li>
            <li className="gp-benefit">Menos fatiga visual</li>
            <li className="gp-benefit">Mácula cuidada</li>
          </ul>
          <button className="gp-add-cart js-notify-trigger" type="button" aria-label="Avísame cuando G-Vision esté disponible" onClick={() => notify.openNotify("G-Vision")}>
      Avísame
    </button>
        </article>
      </div>
    </div>
    <div id="js-product-list-bottom" />
  </div>
</div>
<ul className="gp2cat__confianza" aria-label="Comprar en Gumpro">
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
<div className="gp2cat__seo">
  <div id="js-product-list-footer">
    <div className="category__footer">
      <div className="category__additional-description rich-text">
        <h2>Suplementos en gominolas con eficacia científica: la nueva forma de cuidarte</h2>
        <p>Las cápsulas grandes, los polvos que cuesta disolver y los jarabes con sabor a hierro son la principal razón por la que el 60% de los suplementos termina olvidado en un cajón. En Gumpro hemos rediseñado la suplementación: <strong>gominolas vitamínicas</strong> con dosis eficaces validadas por EFSA, producción farmacéutica española y un sabor que hace que tomarlas se convierta en gusto, no obligación. Catálogo completo para cada necesidad: <strong>gominolas de colágeno</strong>, <strong>gominolas de magnesio</strong>, <strong>gominolas de creatina</strong>, omega 3, multivitamínicos y fórmulas infantiles.</p>
        <h2>Categorías disponibles</h2>
        <ul>
          <li><a href="/4-cabello-piel-y-unas"><strong>Gominolas para el pelo, piel y uñas</strong></a>: colágeno, biotina, ácido hialurónico.</li>
          <li><a href="/5-antiedad"><strong>Gominolas antiedad</strong></a>: colágeno tipo I y III + coenzima Q10.</li>
          <li><a href="/6-energia"><strong>Gominolas energéticas y deportivas</strong></a>: creatina monohidrato y vitaminas B.</li>
          <li><a href="/7-metabolismo"><strong>Gominolas para la digestión y metabolismo</strong></a>: cúrcuma, omega 3 y probióticos.</li>
          <li><a href="/8-descanso-y-relajacion"><strong>Gominolas para dormir</strong></a>: triple magnesio sin melatonina.</li>
          <li><a href="/9-multivitaminas"><strong>Gominolas multivitamínicas</strong></a>: 12 vitaminas y minerales diarios.</li>
          <li><a href="/10-para-ninos"><strong>Gominolas para niños</strong></a>: defensas, crecimiento y desarrollo.</li>
        </ul>
        <h2>¿Por qué gominolas y no cápsulas?</h2>
        <p>La forma farmacéutica afecta directamente a la adherencia y, por tanto, al resultado. Una gominola se toma sin agua, libera el activo en saliva acelerando absorción, no irrita estómago y se incorpora a la rutina sin esfuerzo. Profundiza en el tema en <a href="/por-que-gominolas-8">Por qué gominolas: más eficaces que cápsulas</a>, conoce <a href="/nuestra-historia-7">nuestra historia</a> o nuestro <a href="/id-y-calidad-9">proceso de I+D y calidad</a>.</p>
        <div className="seo-cta">
          <p><strong>Suscríbete y ahorra un 10%</strong> en tu rutina mensual de bienestar.</p>
        </div>
        <p className="seo-disclaimer">
          <em>Los complementos alimenticios no deben utilizarse como sustitutos de una dieta variada y equilibrada y un estilo de vida saludable.</em>
        </p>
      </div>
    </div>
  </div>
</div>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <header className={importedViewportWidth <= 767 ? "header is-open" : "header"} id="header">
        <ImportedNav navOpen={shell.navOpen} onNavToggle={shell.toggleNav} onCartOpen={shell.openCart} />
      </header>
      <div className={`side-cart-overlay${shell.cartOpen ? " is-open" : ""}`} id="sideCartOverlay" aria-hidden="true" onClick={shell.closeCart} />
      <aside className={`side-cart${shell.cartOpen ? " is-open" : ""}`} id="sideCart" role="dialog" aria-modal="true" aria-label="Carrito de compra" aria-hidden={!shell.cartOpen}>
        <div className="side-cart-inner" id="sideCartInner">
          <div className="side-cart-header">
            <p className="side-cart-title gap-[8px]">
              Mi carrito
                    </p>
            <button className="side-cart-close" id="sideCartClose" type="button" aria-label="Cerrar carrito" onClick={shell.closeCart}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="side-cart-empty">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <p className="side-cart-empty-title">Tu carrito está vacío</p>
            <p className="side-cart-empty-sub">Añade productos para continuar</p>
            <a className="side-cart-continue-btn" href="/" onClick={shell.closeCart}>Seguir comprando</a>
          </div>
        </div>
      </aside>
      <main className="wrapper" id="wrapper">
        <a className="gp-promo-band gp-promo-band--cd whitespace-nowrap" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className="gp-promo-band__name">Special Christmas</span>{"\n        "}<span className="gp-promo-band__txt text-ellipsis"><span className="gp-promo-band__prod">Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className="gp-promo-band__cd whitespace-nowrap"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className="gp-promo-band__cta"><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className="gp-promo-band-space" aria-hidden="true" />
        <div className={"\x63olumns-container"}>
          <div className={"center-column page \x63ol-md-8 \x63ol-lg-9"} id="center-column">
            <div className="gp-category-page gp2cat" data-site-import-carousel-root="0">{carouselContent0}</div>
          </div>
        </div>
      </main>
      <div id="footer">
        <ImportedFooter />
        <div className="notify-modal-backdrop [overscroll-behavior:contain]" id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden={!notify.notifyProduct} onClick={(event) => { if (event.target === event.currentTarget) notify.closeNotify(); }}>
          <div className="notify-modal">
            <button className="notify-modal-close" type="button" id="notifyClose" aria-label="Cerrar" onClick={notify.closeNotify}>×</button>
            <div className="notify-modal-content" id="notifyModalContent">
              <h3 className="notify-modal-title" id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className="notify-modal-product" id="notifyProductName">{notify.notifyProduct}</p>
              <p className="notify-modal-desc">Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className="notify-modal-form [gap:14px]!" id="notifyForm" method="post" noValidate><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input ref={notify.notifyEmailRef} type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className="notify-modal-gdpr select-none">{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button className="notify-modal-submit" type="submit">Avísame por email</button><p className="notify-modal-msg" id="notifyMsg" role="status" aria-live="polite" /></form>
            </div>
            <div className="notify-modal-success" id="notifyModalSuccess" hidden>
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
      <div className="gumpro-cmp" id="gumpro-cmp" data-state={shell.cookieState} aria-hidden={shell.cookieState === "hidden"} role="dialog" aria-labelledby="gumpro-cmp-title">
        <div className="gumpro-cmp__banner" role="region" aria-label="Aviso de cookies">
          <div className="gumpro-cmp__inner">
            <div className="gumpro-cmp__text">
              <h2 className="gumpro-cmp__title" id="gumpro-cmp-title">Cuidamos tu privacidad</h2>
              <p className="gumpro-cmp__desc">
                Usamos cookies propias y de terceros para mejorar tu experiencia, analizar tráfico y mostrar publicidad relevante. Puedes aceptar todas, rechazarlas o personalizar tu elección. Más info en nuestra <a className="gumpro-cmp__link" href="/politica-cookies-4">Política de cookies</a> y <a className="gumpro-cmp__link" href="/politica-privacidad-3">Política de privacidad</a>.
              </p>
            </div>
            <div className="gumpro-cmp__actions"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost whitespace-nowrap" type="button" onClick={shell.openCookiePreferences}>Preferencias</button><button className="gumpro-cmp__btn gumpro-cmp__btn--secondary whitespace-nowrap" type="button" onClick={() => shell.saveCookieChoice("none")}>Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary whitespace-nowrap" type="button" onClick={() => shell.saveCookieChoice("all")}>Aceptar todo</button></div>
          </div>
        </div>
        <div className="gumpro-cmp__modal" role="dialog" aria-labelledby="gumpro-cmp-modal-title" aria-modal="true">
          <div className="gumpro-cmp__modal-backdrop" aria-hidden="true" onClick={shell.closeCookieModal} />
          <div className="gumpro-cmp__modal-dialog">
            <header className="gumpro-cmp__modal-header">
              <h2 className="gumpro-cmp__modal-title" id="gumpro-cmp-modal-title">Preferencias de cookies</h2>
              <button className="gumpro-cmp__modal-close" type="button" aria-label="Cerrar" onClick={shell.closeCookieModal}>×</button>
            </header>
            <div className="gumpro-cmp__modal-body">
              <p className="gumpro-cmp__modal-intro">Elige qué tipos de cookies quieres activar. Tu decisión queda guardada 12 meses y puedes cambiarla cuando quieras desde el pie de página.</p>
              <div className="gumpro-cmp__category">
                <div className="gumpro-cmp__category-head">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Esenciales</h3>
                    <p className="gumpro-cmp__category-desc">Necesarias para el funcionamiento de la web (carrito, sesión, seguridad). No se pueden desactivar.</p>
                  </div>
                  <span className="gumpro-cmp__badge gumpro-cmp__badge--locked">Siempre activas</span>
                </div>
              </div>
              <div className="gumpro-cmp__category">
                <div className="gumpro-cmp__category-head">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Analítica</h3>
                    <p className="gumpro-cmp__category-desc">Nos ayudan a entender cómo se usa la web y a mejorarla (páginas vistas, navegación, errores, tiempo en sitio).</p>
                  </div>
                  <label className="gumpro-cmp__toggle">{"\n              "}<input type="checkbox" checked={shell.analyticsCookies} onChange={(event) => shell.setAnalyticsCookies(event.target.checked)} aria-label="Activar cookies de analítica" />{"\n              "}<span className="gumpro-cmp__toggle-track" />{"\n            "}</label>
                </div>
              </div>
              <div className="gumpro-cmp__category">
                <div className="gumpro-cmp__category-head">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Marketing y publicidad</h3>
                    <p className="gumpro-cmp__category-desc">Permiten medir campañas publicitarias y mostrarte anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className="gumpro-cmp__toggle">{"\n              "}<input type="checkbox" checked={shell.marketingCookies} onChange={(event) => shell.setMarketingCookies(event.target.checked)} aria-label="Activar cookies de marketing y publicidad" />{"\n              "}<span className="gumpro-cmp__toggle-track" />{"\n            "}</label>
                </div>
              </div>
            </div>
            <footer className="gumpro-cmp__modal-footer gap-[12px]"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost whitespace-nowrap" type="button" onClick={() => shell.saveCookieChoice("none")}>Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary whitespace-nowrap" type="button" onClick={() => shell.saveCookieChoice("custom")}>Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <a className="gp-wa is-oculto pointer-events-none" style={{ "--gp-wa-sube": "0px" } as CSSProperties} aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%3A%20" id="gp-wa" rel="noopener" target="_blank">{"\n    "}<span className="gp-wa__btn"><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className="gp-wa__label [@media(hover:hover)_and_(min-width:900px)]:pointer-events-none [@media(hover:hover)_and_(min-width:900px)]:whitespace-nowrap" aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div className={`navbar-overlay${shell.navOpen ? " open" : ""}`} id="navOverlay" aria-hidden="true" onClick={shell.closeNav} />
      <ul className="ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete" style={{ display: "none" }} id="ui-id-1" tabIndex={0} />

    </>
  );
}

function ImportedNav({ navOpen, onNavToggle, onCartOpen }: { navOpen: boolean; onNavToggle: () => void; onCartOpen: () => void }) {
  return (
    <nav className="navbar" id="navbar" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":633}}"}>
      <a className="navbar-logo" href="/">
        <img src="/site-assets/99b6f324971da01f-256eb0f5112da5c4e6a434e67a1b4142.png" alt="GUMPRO NUTRITION SL" width="140" height="30" decoding="async" />
      </a>
      <div className={`navbar-menu${navOpen ? " open" : ""}`} id="navLinks">
        <ul className="navbar-links" id="navLinksUl">
          <li className="link">
            <a href="/">
                Inicio                      </a>
          </li>
          <li className="category current has-dropdown">
            <a aria-expanded="false" aria-haspopup="true" href="#">
                Productos                          <svg className="navbar-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">{"\n                "}<path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />{"\n              "}</svg>{"\n                      "}</a>
            <ul className="navbar-submenu">
              <li className="category">
                <a href="/4-cabello-piel-y-unas">
                Cabello, piel y uñas                      </a>
              </li>
              <li className="category">
                <a href="/5-antiedad">
                Antiedad                      </a>
              </li>
              <li className="category">
                <a href="/6-energia">
                Energía                      </a>
              </li>
              <li className="category">
                <a href="/7-metabolismo">
                Metabolismo                      </a>
              </li>
              <li className="category">
                <a href="/8-descanso-y-relajacion">
                Descanso y relajación                      </a>
              </li>
              <li className="category">
                <a href="/9-multivitaminas">
                Multivitaminas                      </a>
              </li>
              <li className="category">
                <a href="/10-para-ninos">
                Para niños                      </a>
              </li>
            </ul>
          </li>
          <li className="has-dropdown">
            <a aria-expanded="false" aria-haspopup="true" href="#">
                Nuestro mundo                          <svg className="navbar-caret" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">{"\n                "}<path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />{"\n              "}</svg>{"\n                      "}</a>
            <ul className="navbar-submenu">
              <li className="cms-page">
                <a href="/nuestra-historia-7">
                Nuestra historia                      </a>
              </li>
              <li className="cms-page">
                <a href="/por-que-gominolas-8">
                Por qué gominolas · Más eficaces que cápsulas                      </a>
              </li>
              <li className="cms-page">
                <a href="/id-y-calidad-9">
                I+D y calidad farmacéutica de nuestras gominolas                      </a>
              </li>
            </ul>
          </li>
        </ul>
        <div className="search-widgets" id="search_widget">
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i className="material-icons" aria-hidden="true">search</i><span className="ui-helper-hidden-accessible" role="status" aria-live="polite" /><input className="ui-autocomplete-input" type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" autoComplete="off" /><i className="material-icons clear" aria-hidden="true" data-site-import-responsive="504">clear</i></form>
        </div>
      </div>
      <div className="navbar-actions"><a className="navbar-account" aria-label="Iniciar sesión" href="/iniciar-sesion?back=https://gumpro.es/3-productos" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button className="navbar-cart" id="cartToggle" type="button" aria-label="Abrir carrito (0 productos)" onClick={onCartOpen}>{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className={`navbar-toggle${navOpen ? " active" : ""}`} id="navToggle" type="button" aria-label="Menú" aria-expanded={navOpen} aria-controls="navLinks" onClick={onNavToggle}>
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedFooter() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-top">
        <div className="footer-newsletter" id="blockEmailSubscription_displayFooterBefore">
          <h3>Únete a los que ya se cuidan diferente.</h3>
          <p>Novedades, fórmulas nuevas y cero spam. Solo lo que importa.</p>
          <form className="newsletter-form" method="post"><input type="email" name="email" defaultValue="" placeholder="Tu dirección de email" required aria-label="Email para newsletter" /><button type="submit" name="submitNewsletter">Suscribirme</button><input type="hidden" name="blockHookName" defaultValue="displayFooterBefore" /><input type="hidden" name="action" defaultValue="0" /></form>
        </div>
        <div className={"\x70s-social-follow"}>
          <h4>Síguenos</h4>
          <ul />
        </div>
        <div className="footer-hashtag">
          <div className="footer-seal">
            <img src="/site-assets/41ecf2bc019c474d-ffafff6536c8992b5471e86e6bb29615.png" alt="GUMPRO NUTRITION SL" width="56" height="56" loading="lazy" />
          </div>
          <p className="footer-hashtag-text">Para ti, #gumpro</p>
        </div>
      </div>
      <div className="footer-columns">
        <div className="footer-col">
          <h4 className="footer-col-toggle [@media(max-width:600px)]:select-none">
            TIENDA
            <svg className="footer-col-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className="footer-col-list">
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
              <a href="#">Ver todos</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4 className="footer-col-toggle [@media(max-width:600px)]:select-none">
            SOBRE GUMPRO
            <svg className="footer-col-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className="footer-col-list">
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
        <div className="footer-col">
          <h4 className="footer-col-toggle [@media(max-width:600px)]:select-none">
            AYUDA
            <svg className="footer-col-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg></h4>
          <ul className="footer-col-list">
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
      <div className="footer-social"><a aria-label="Instagram" href="https://instagram.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>{"\n    "}</a><a aria-label="TikTok" href="https://tiktok.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>{"\n    "}</a><a aria-label="Pinterest" href="https://pinterest.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" /></svg>{"\n    "}</a><a aria-label="YouTube" href="https://youtube.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="#3B233D" /></svg>{"\n    "}</a></div>
      <div className="footer-legal">
        <p className="footer-legal-text">
          © 2026, GUMPRO NUTRITION SL ·
          <a href="/politica-privacidad-3">Política de privacidad</a> ·
          <a href="/aviso-legal-2">Aviso legal</a> ·
          <a href="/politica-cookies-4">Política de cookies</a> ·
          <a href="/envios-y-devoluciones-1">Envíos y devoluciones</a></p>
        <div className="footer-payments"><span>Visa</span><span>Mastercard</span><span>Bizum</span></div>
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
