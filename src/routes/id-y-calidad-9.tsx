import type { CSSProperties } from "react";
import { useEffect } from "react";
import { useSyncExternalStore } from "react";
import { Fragment } from "react";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/id-y-calidad-9.css?raw";

export const Route = createFileRoute("/id-y-calidad-9")({
  head: () => ({ meta: [{ title: "I+D y Calidad | Compromiso con la Excelencia | Gumpro" }] }),
  staticData: { importedDocument: { html: { "className": "js", "lang": "es-ES" }, body: { "className": "cms-id-9", "id": "cms" } } },
  component: Index,
});

function Index() {
  const [activeSlide0, setActiveSlide0] = useState(0);
  const importedViewportWidth = useSyncExternalStore(subscribeMobile, () => window.innerWidth, () => 1440);
  const isMobile = importedViewportWidth <= 767;
  useImportedLayout();
  const carouselContent0 = (<>
{activeSlide0 === 0 && <Fragment key={0}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="true" data-site-import-carousel-tab="0-0" tabIndex={0}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-4" className="">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t0">
  <div className="fb-col">
    <div className="fillbear" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/0470be691572e9db.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(0% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(0% + 26px))" }}><img id="f-img" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(0% + 26px))" }}><img id="f-img2" src="/site-assets/858284d1cfe99e84.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">2.000 mg</b>
      <span id="f-unit">de colágeno en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Frutos del bosque · En casa en 24 h</p>
    <h3 id="f-name">Colágeno</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento del cabello, de las uñas y de la piel en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="price">26,90 €</span>
      <a className="btn white sm" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1">Ver Colágeno</a>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Péptidos de colágeno hidrolizado</th>
        <td>2.000 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Magnesio</th>
        <td>120 mg</td>
        <td>32 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Ácido hialurónico</th>
        <td>100 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>80 mg</td>
        <td>100 %</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Coenzima Q10</th>
        <td>30 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>25 mg</td>
        <td>250 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Vitamina A</th>
        <td>300 µg</td>
        <td>38 %</td>
      </tr>
      <tr style={{ "--i": "7" } as CSSProperties}>
        <th scope="row">Vitamina D3</th>
        <td>100 µg</td>
        <td>2.000 %</td>
      </tr>
      <tr style={{ "--i": "8" } as CSSProperties}>
        <th scope="row">Biotina</th>
        <td>30 µg</td>
        <td>60 %</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 1 && <Fragment key={1}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.58% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.58% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.58% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 2 && <Fragment key={2}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(59.07% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-59.07% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-59.07% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 3 && <Fragment key={3}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.52% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.52% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.52% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 4 && <Fragment key={4}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.75% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.75% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.75% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 5 && <Fragment key={5}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.13% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.13% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.13% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 6 && <Fragment key={6}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.36% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.36% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.36% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 7 && <Fragment key={7}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.6% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.6% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.6% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 8 && <Fragment key={8}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.73% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.73% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.73% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 9 && <Fragment key={9}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(59.02% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-59.02% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-59.02% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
{activeSlide0 === 10 && <Fragment key={10}>
<p className="eyebrow">La diferencia está en la etiqueta</p>
<h2 id="h-gama">Cinco fórmulas<br /><span className="soft">sin letra pequeña.</span></h2>
<div className="tabs" role="tablist" aria-label="Fórmulas"><button onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(0); }} role="tab" id="t0" aria-controls="panel" aria-selected="false" className="" data-site-import-carousel-tab="0-0" tabIndex={-1}>Piel, pelo y uñas</button><button role="tab" id="t1" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-1">Cansancio y fatiga</button><button role="tab" id="t2" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-2">Corazón y cerebro</button><button role="tab" id="t3" aria-controls="panel" aria-selected="false" tabIndex={-1} data-site-import-carousel-tab="0-3">Rendimiento</button><button className="on" onClick={event => { event.preventDefault(); event.stopPropagation(); setActiveSlide0(1); }} role="tab" id="t4" aria-controls="panel" aria-selected="true" tabIndex={0} data-site-import-carousel-tab="0-4">Visión</button></div>
<div className="story-grid swap" id="panel" role="tabpanel" aria-labelledby="t4">
  <div className="fb-col">
    <div className="fillbear wave" id="f-bear" aria-hidden="true"><img className="fb-ghost" id="f-ghost" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /><img className="fb-line" id="f-line" src="/site-assets/2571179134e816bd.webp" width="680" height="800" loading="lazy" alt="" /><div className="fb-liquid" style={{ transform: "translateY(calc(58.44% - 26px))" }}><div className="fb-in" style={{ transform: "translateY(calc(-58.44% + 26px))" }}><img id="f-img" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div><div className="fb-band"><div className="fb-in" style={{ transform: "translateY(calc(-58.44% + 26px))" }}><img id="f-img2" src="/site-assets/44fcc0744c0fdbc8.webp" width="340" height="400" loading="lazy" alt="" /></div></div><i className="fb-bub b1" /><i className="fb-bub b2" /><i className="fb-bub b3" /></div></div>
    <p className="fb-dose">
      <b id="f-num">4 mg</b>
      <span id="f-unit">de luteína en 2 ositos</span>
    </p>
  </div>
  <div className="story-copy">
    <p className="avail" id="f-av">Lima-limón · Próximamente</p>
    <h3 id="f-name">G-Vision</h3>
    <p className="claim" id="f-claim">El zinc contribuye al mantenimiento de la visión en condiciones normales.</p>
    <ul className="facts" id="f-facts">
      <li><b>60</b>ositos por frasco</li>
      <li><b>2</b>al día</li>
      <li><b>30</b>días por frasco</li>
    </ul>
    <p className="story-buy" id="f-cta">
      <span className="soon-t">Próximamente</span>
      <button className="btn white sm js-notify-trigger" type="button">Avísame</button>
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
      <tr style={{ "--i": "0" } as CSSProperties}>
        <th scope="row">Vitamina C</th>
        <td>500 mg</td>
        <td>625 %</td>
      </tr>
      <tr style={{ "--i": "1" } as CSSProperties}>
        <th scope="row">Vitamina E</th>
        <td>268 mg</td>
        <td>2.233 %</td>
      </tr>
      <tr style={{ "--i": "2" } as CSSProperties}>
        <th scope="row">Zinc</th>
        <td>80 mg</td>
        <td>800 %</td>
      </tr>
      <tr style={{ "--i": "3" } as CSSProperties}>
        <th scope="row">Luteína</th>
        <td>10 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "4" } as CSSProperties}>
        <th scope="row">Zeaxantina</th>
        <td>2 mg</td>
        <td>—</td>
      </tr>
      <tr style={{ "--i": "5" } as CSSProperties}>
        <th scope="row">Cobre</th>
        <td>2 mg</td>
        <td>200 %</td>
      </tr>
      <tr style={{ "--i": "6" } as CSSProperties}>
        <th scope="row">Omega 3</th>
        <td>150 mg</td>
        <td>—</td>
      </tr>
    </tbody>
  </table>
</div>
<p className="fine">VRN: valor de referencia de nutrientes. «—»: sin VRN establecido. Declaraciones de propiedades saludables autorizadas en la UE.</p>
</Fragment>}
</>);
  return (
    <>
      <style>{capturedCSS}</style>
      <header className={importedViewportWidth <= 767 ? "header is-open" : "header"} id="header">
        <ImportedNav />
      </header>
      <div className="side-cart-overlay" id="sideCartOverlay" aria-hidden="true" />
      <aside className="side-cart" id="sideCart" role="dialog" aria-modal="true" aria-label="Carrito de compra">
        <div className="side-cart-inner" id="sideCartInner">
          <div className="side-cart-header">
            <p className="side-cart-title">
              Mi carrito
                    </p>
            <button className="side-cart-close" id="sideCartClose" type="button" aria-label="Cerrar carrito">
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
            <a className="side-cart-continue-btn" href="/">Seguir comprando</a>
          </div>
        </div>
      </aside>
      <main className="wrapper" id="wrapper">
        <a className="gp-promo-band gp-promo-band--cd" href="/cabello-piel-y-unas/collagen-vitaminas-para-cabello-piel-y-unas-1-1#/frecuencia_de_envio-compra_unica">{"\n        "}<span className="gp-promo-band__name">Special Christmas</span>{"\n        "}<span className="gp-promo-band__txt text-ellipsis"><span className="gp-promo-band__prod">Colágeno: </span>2.º frasco al 50 % y 3×2</span>{"\n        "}<span className="gp-promo-band__cd"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.2 2" /></svg><i>termina en </i><b>1 día 23 h</b></span>{"        "}<span className="gp-promo-band__cta"><span>Ver oferta</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></span>{"\n      "}</a>
        <div className="gp-promo-band-space" aria-hidden="true" />
        <nav className="gumpro-breadcrumb" aria-label="Ruta de navegación">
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
              <span>I+D y calidad farmacéutica de nuestras gominolas</span>
            </li>
          </ol>
        </nav>
        <div className={"\x63olumns-container"}>
          <div className="center-column page page--full-width" id="center-column">
            <div className="gp2 gp2-cms [text-rendering:optimizelegibility]">
              <nav className="c-chap [scrollbar-width:none]" aria-label="Nuestro mundo">
                <span className="c-chap__t">Nuestro mundo</span>
                <ol>
                  <li>
                    <a href="/nuestra-historia-7"><b>01</b>Nuestra historia</a>
                  </li>
                  <li>
                    <a href="/por-que-gominolas-8"><b>02</b>Por qué gominolas</a>
                  </li>
                  <li>
                    <a aria-current="page" href="#"><b>03</b>I+D y calidad</a>
                  </li>
                </ol>
              </nav>
              <section className="sec c-hero" aria-labelledby="h-idc">
                <div className="c-hero__txt">
                  <p className="eyebrow rv in">I+D y calidad</p>
                  <h1 className="rv in" style={{ "--i": "1" } as CSSProperties} id="h-idc">Obsesionados con lo que hay dentro. <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Porque es lo único que importa.</span></h1>
                  <p className="c-lead rv in" style={{ "--i": "2" } as CSSProperties}>Cualquiera puede hacer una gominola bonita. Lo difícil es hacer una gominola que funcione. Nosotros hemos elegido lo difícil.</p>
                  <ul className="c-badges rv in" style={{ "--i": "3" } as CSSProperties}>
                    <li>Fabricado en instalaciones GMP</li>
                    <li>Control lote a lote</li>
                    <li>Frasco de cristal</li>
                  </ul>
                </div>
                <figure className="c-fig c-fig--hero rv in isolate" style={{ "--i": "1" } as CSSProperties}>
                  <picture className="c-ph">
                    <source type="image/avif" srcSet="/site-assets/26f5dbb5113b0e8b.avif 640w, /site-assets/6351a91e46a7b493.avif 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <source type="image/webp" srcSet="/site-assets/cddbb6bfb940c707.webp 640w, /site-assets/edaa056352850e3e.webp 1100w" sizes="(min-width: 960px) 42vw, 100vw" />
                    <img src="/site-assets/edaa056352850e3e.webp" width="1100" height="1466" alt="Una científica con bata y gorro examina un vaso de precipitados a contraluz" fetchPriority="high" decoding="async" />
                  </picture>
                  <figcaption>
                    <span className="c-q [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Hemos elegido lo difícil.</span>
                  </figcaption>
                </figure>
              </section>
              <ImportedSectionLaFRmulaPrimero />
              <ImportedSectionMateriasPrimasConOrigen />
              <ImportedSectionLoQueNoSe />
              <ImportedSectionLaCalidadNoSe />
              <section className="cta c-cta rv in content-center" aria-labelledby="h-cta9">
                <p className="eyebrow">Transparencia total</p>
                <h2 id="h-cta9">Lo que ves es lo que hay.</h2>
                <p>Creemos que tienes derecho a saber exactamente qué estás tomando. Revisa las etiquetas completas de nuestra gama.</p>
                <div className="c-cta__b"><a className="btn white" href="#gama">Ver composición completa</a><a className="btn c-line-w" href="/3-productos">Ver los productos</a></div>
              </section>
              <div id="formulas">
                <section className="sec story" style={{ "--fbg": "var(--marino)", "--soft": "var(--texto-hielo)" } as CSSProperties} id="gama" aria-labelledby="h-gama">
                  <div className="story-in" data-site-import-carousel-root="0">{carouselContent0}</div>
                </section>
              </div>
              <ImportedNav2 />
            </div>
          </div>
        </div>
      </main>
      <div id="footer">
        <ImportedFooter />
        <div className="notify-modal-backdrop pointer-events-none [overscroll-behavior:contain]" id="notifyBackdrop" role="dialog" aria-modal="true" aria-labelledby="notifyModalTitle" hidden>
          <div className="notify-modal">
            <button className="notify-modal-close" type="button" id="notifyClose" aria-label="Cerrar">×</button>
            <div className="notify-modal-content" id="notifyModalContent">
              <h3 className="notify-modal-title" id="notifyModalTitle">Te avisamos en cuanto vuelva.</h3>
              <p className="notify-modal-product" id="notifyProductName" />
              <p className="notify-modal-desc">Déjanos tu email y te escribimos una sola vez, el día que vuelva a haber stock. No te suscribe a nada.</p>
              <form className="notify-modal-form" id="notifyForm" method="post" noValidate><input type="hidden" name="id_product" id="notifyIdProduct" defaultValue="" /><input type="hidden" name="id_product_attribute" id="notifyIdProductAttribute" defaultValue="0" /><input type="email" name="customer_email" id="notifyEmail" placeholder="Tu email" autoComplete="email" aria-label="Tu dirección de email" required /><label className="notify-modal-gdpr select-none">{"\n            "}<input type="checkbox" id="notifyGdpr" required />{"\n            "}<span>He leído y acepto la <a href="/politica-privacidad-3" rel="noopener" target="_blank">Política de Privacidad</a>.</span>{"\n          "}</label><button className="notify-modal-submit" type="submit">Avísame por email</button><p className="notify-modal-msg" id="notifyMsg" role="status" aria-live="polite" /></form>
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
      <div className="gumpro-cmp" id="gumpro-cmp" data-state="banner" aria-hidden="false" role="dialog" aria-labelledby="gumpro-cmp-title">
        <div className="gumpro-cmp__banner" role="region" aria-label="Aviso de cookies">
          <div className="gumpro-cmp__inner">
            <div className="gumpro-cmp__text">
              <h2 className="gumpro-cmp__title" id="gumpro-cmp-title">Cuidamos tu privacidad</h2>
              <p className="gumpro-cmp__desc">
                Usamos cookies propias y de terceros para mejorar tu experiencia, analizar tráfico y mostrar publicidad relevante. Puedes aceptar todas, rechazarlas o personalizar tu elección. Más info en nuestra <a className="gumpro-cmp__link" href="/politica-cookies-4">Política de cookies</a> y <a className="gumpro-cmp__link" href="/politica-privacidad-3">Política de privacidad</a>.
              </p>
            </div>
            <div className="gumpro-cmp__actions"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost whitespace-nowrap" type="button">Preferencias</button><button className="gumpro-cmp__btn gumpro-cmp__btn--secondary whitespace-nowrap" type="button">Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary whitespace-nowrap" type="button">Aceptar todo</button></div>
          </div>
        </div>
        <div className="gumpro-cmp__modal" role="dialog" aria-labelledby="gumpro-cmp-modal-title" aria-modal="true">
          <div className="gumpro-cmp__modal-backdrop" aria-hidden="true" />
          <div className="gumpro-cmp__modal-dialog">
            <header className="gumpro-cmp__modal-header">
              <h2 className="gumpro-cmp__modal-title" id="gumpro-cmp-modal-title">Preferencias de cookies</h2>
              <button className="gumpro-cmp__modal-close" type="button" aria-label="Cerrar">×</button>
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
                  <label className="gumpro-cmp__toggle">{"\n              "}<input type="checkbox" />{"\n              "}<span className="gumpro-cmp__toggle-track" />{"\n            "}</label>
                </div>
              </div>
              <div className="gumpro-cmp__category">
                <div className="gumpro-cmp__category-head">
                  <div>
                    <h3 className="gumpro-cmp__category-name">Marketing y publicidad</h3>
                    <p className="gumpro-cmp__category-desc">Permiten medir campañas publicitarias y mostrarte anuncios relevantes en otras webs (Google, Meta, TikTok).</p>
                  </div>
                  <label className="gumpro-cmp__toggle">{"\n              "}<input type="checkbox" />{"\n              "}<span className="gumpro-cmp__toggle-track" />{"\n            "}</label>
                </div>
              </div>
            </div>
            <footer className="gumpro-cmp__modal-footer"><button className="gumpro-cmp__btn gumpro-cmp__btn--ghost whitespace-nowrap" type="button">Rechazar todo</button><button className="gumpro-cmp__btn gumpro-cmp__btn--primary whitespace-nowrap" type="button">Guardar preferencias</button></footer>
          </div>
        </div>
      </div>
      <a className="gp-wa is-oculto pointer-events-none" style={{ "--gp-wa-sube": "0px" } as CSSProperties} aria-label="Escríbenos por WhatsApp (se abre en otra pestaña)" href="https://wa.me/34623212312?text=Hola.%20Tengo%20una%20duda%3A%20" id="gp-wa" rel="noopener" target="_blank">{"\n    "}<span className="gp-wa__btn"><svg viewBox="0 0 24 24" aria-hidden="true" {...({ focusable: "false" } as any)}><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg></span>{"\n    "}<span className="gp-wa__label [@media(hover:hover)_and_(min-width:900px)]:pointer-events-none" aria-hidden="true"><b>¿Dudas? Escríbenos</b><span>por WhatsApp · L–V, 9–18 h</span></span>{"\n  "}</a>
      <div />
      <div className="navbar-overlay [@media(max-width:991px)]:pointer-events-none!" id="navOverlay" aria-hidden="true" />
      <ul className="ui-autocomplete ui-front ui-menu ui-widget ui-widget-content ui-corner-all searchbar-autocomplete" style={{ display: "none" }} id="ui-id-1" tabIndex={0} />

    </>
  );
}

function ImportedNav() {
  return (
    <nav className="navbar" id="navbar" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"scrolled\"],\"removed\":[],\"threshold\":633}}"}>
      <a className="navbar-logo" href="/">
        <img src="/site-assets/99b6f324971da01f-256eb0f5112da5c4e6a434e67a1b4142.png" alt="GUMPRO NUTRITION SL" width="140" height="30" decoding="async" />
      </a>
      <div className="navbar-menu" id="navLinks">
        <ul className="navbar-links" id="navLinksUl">
          <li className="link">
            <a href="/">
                Inicio                      </a>
          </li>
          <li className="category has-dropdown">
            <a aria-expanded="false" aria-haspopup="true" href="/3-productos">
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
              <li className="cms-page current">
                <a href="#">
                I+D y calidad farmacéutica de nuestras gominolas                      </a>
              </li>
            </ul>
          </li>
        </ul>
        <div className="search-widgets" id="search_widget">
          <form method="get"><input type="hidden" name="controller" defaultValue="search" /><i className="material-icons" aria-hidden="true">search</i><span className="ui-helper-hidden-accessible" role="status" aria-live="polite" /><input className="ui-autocomplete-input" type="text" name="s" defaultValue="" placeholder="Búsqueda en catálogo" aria-label="Buscar" autoComplete="off" /><i className="material-icons clear" aria-hidden="true" data-site-import-responsive="513">clear</i></form>
        </div>
      </div>
      <div className="navbar-actions"><a className="navbar-account" aria-label="Iniciar sesión" href="/iniciar-sesion?back=https://gumpro.es/id-y-calidad-9" rel="nofollow" title="Iniciar sesión">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n"}</a><button className="navbar-cart" id="cartToggle" type="button" aria-label="Abrir carrito (0 productos)">{"\n  "}<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">{"\n    "}<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n    "}<line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />{"\n    "}<path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />{"\n  "}</svg>{"\n  "}</button></div>
      <button className="navbar-toggle" id="navToggle" aria-label="Menú">
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

function ImportedSectionLaFRmulaPrimero() {
  return (
    <section className="sec c-soft" aria-labelledby="h-pilar1">
      <div className="c-in">
        <div className="c-split">
          <div className="c-split__txt">
            <p className="eyebrow rv in">Pilar 01</p>
            <h2 className="rv in" id="h-pilar1">La fórmula primero, <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">siempre.</span></h2>
            <p className="rv in">En Gumpro tomamos decisiones en este orden: primero la fórmula, luego el sabor, luego el envase. Nunca al revés.</p>
            <ol className="c-order rv in [@media(max-width:759px)]:[grid-template-columns:repeat(3,minmax(0px,1fr))]" aria-label="Orden en que decidimos">
              <li><b>1</b>Fórmula</li>
              <li><b>2</b>Sabor</li>
              <li><b>3</b>Envase</li>
            </ol>
            <p className="rv in">Esto significa que cada ingrediente que aparece en nuestros productos ha pasado por un proceso de selección donde la pregunta clave no es <em>¿quedará bien en la etiqueta?</em> sino <strong>¿qué dice la evidencia sobre su absorción, dosis eficaz y compatibilidad con el resto de activos?</strong></p>
            <blockquote className="c-pull rv in [quotes:none]">No seguimos tendencias. <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Investigamos qué funciona.</span></blockquote>
          </div>
          <figure className="c-fig rv in isolate">
            <picture className="c-ph">
              <source type="image/avif" srcSet="/site-assets/7a6c905ba5485f33.avif 640w, /site-assets/74649d0e53da7ec1.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
              <source type="image/webp" srcSet="/site-assets/8a19d1c9bb9f4b66.webp 640w, /site-assets/0035a16391736670.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
              <img src="/site-assets/0035a16391736670.webp" width="1100" height="1466" alt="Manos con guantes pesan un polvo blanco en una balanza de precisión junto a un cuaderno de laboratorio" loading="lazy" decoding="async" />
            </picture>
            <figcaption>
              <span className="c-q [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Primero, la fórmula.</span>
            </figcaption>
          </figure>
        </div>
        <article className="c-vit rv in" aria-labelledby="h-vitc">
          <figure className="c-fig isolate">
            <picture className="c-ph">
              <source type="image/avif" srcSet="/site-assets/9ea2dfb0cbaa82e3.avif 640w, /site-assets/8d349242b438340d.avif 1100w" sizes="(min-width: 960px) 34vw, 100vw" />
              <source type="image/webp" srcSet="/site-assets/4def15d456742d15.webp 640w, /site-assets/97d86aa893a70c6f.webp 1100w" sizes="(min-width: 960px) 34vw, 100vw" />
              <img src="/site-assets/97d86aa893a70c6f.webp" width="1100" height="1466" alt="Unas manos eligen frambuesas y naranjas en una mesa de piedra junto a un frasco de Colágeno de Gumpro" loading="lazy" decoding="async" />
            </picture>
          </figure>
          <div className="c-vit__txt content-center">
            <p className="eyebrow">Un ejemplo de compatibilidad</p>
            <h3 id="h-vitc">Por qué Nuestro Colágeno lleva vitamina C</h3>
            <figure className="c-flow">
              <svg viewBox="0 0 320 98" role="img" aria-label="Esquema: la vitamina C contribuye a la formación normal de colágeno">
                <defs>
                  <linearGradient id="cVitG" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--naranja-base)" />
                    <stop offset=".52" stopColor="var(--naranja-base)" />
                    <stop offset="1" stopColor="var(--azul-1)" />
                  </linearGradient>
                </defs>
                <circle cx="56" cy="56" r="38" fill="var(--blanco)" stroke="url(#cVitG)" strokeWidth="2" />
                <circle cx="56" cy="56" r="29" fill="none" stroke="var(--noche)" strokeWidth="1" strokeDasharray="2 4" />
                <text x="56" y="52" textAnchor="middle" fontFamily="Inter Gumpro, Inter, Arial, sans-serif" fontSize="11" fontWeight="700" fill="var(--noche)" letterSpacing="1.2">VITAMINA</text>
                <text x="56" y="74" textAnchor="middle" fontFamily="Inter Gumpro, Inter, Arial, sans-serif" fontSize="24" fontWeight="700" fill="var(--noche)">C</text>
                <path className="c-arr" d="M104 56h46" fill="none" stroke="var(--noche)" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 6" />
                <path d="M146 49l8 7-8 7" fill="none" stroke="var(--noche)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="5">
                  <path className="c-helix [stroke-dasharray:240]" d="M176.0 56.0 L178.0 60.5 L180.0 64.6 L182.0 67.9 L184.0 70.1 L186.0 71.0 L188.0 70.5 L190.0 68.6 L192.0 65.5 L194.0 61.6 L196.0 57.1 L198.0 52.6 L200.0 48.3 L202.0 44.8 L204.0 42.3 L206.0 41.1 L208.0 41.3 L210.0 42.8 L212.0 45.6 L214.0 49.3 L216.0 53.7 L218.0 58.3 L220.0 62.7 L222.0 66.4 L224.0 69.2 L226.0 70.7 L228.0 70.9 L230.0 69.7 L232.0 67.2 L234.0 63.7 L236.0 59.4 L238.0 54.9 L240.0 50.4 L242.0 46.5 L244.0 43.4 L246.0 41.5 L248.0 41.0 L250.0 41.9 L252.0 44.1 L254.0 47.4 L256.0 51.5 L258.0 56.0 L260.0 60.5 L262.0 64.6 L264.0 67.9 L266.0 70.1 L268.0 71.0 L270.0 70.5 L272.0 68.6 L274.0 65.5 L276.0 61.6 L278.0 57.1 L280.0 52.6 L282.0 48.3 L284.0 44.8 L286.0 42.3 L288.0 41.1 L290.0 41.3 L292.0 42.8 L294.0 45.6 L296.0 49.3 L298.0 53.7 L300.0 58.3" stroke="var(--noche)" />
                  <path className="c-helix [stroke-dasharray:240]" d="M176.0 69.0 L178.0 66.1 L180.0 62.3 L182.0 57.9 L184.0 53.3 L186.0 49.0 L188.0 45.3 L190.0 42.6 L192.0 41.2 L194.0 41.1 L196.0 42.5 L198.0 45.1 L200.0 48.7 L202.0 53.0 L204.0 57.5 L206.0 62.0 L208.0 65.8 L210.0 68.8 L212.0 70.6 L214.0 71.0 L216.0 70.0 L218.0 67.7 L220.0 64.3 L222.0 60.2 L224.0 55.6 L226.0 51.1 L228.0 47.1 L230.0 43.8 L232.0 41.8 L234.0 41.0 L236.0 41.6 L238.0 43.6 L240.0 46.8 L242.0 50.7 L244.0 55.2 L246.0 59.8 L248.0 64.0 L250.0 67.4 L252.0 69.8 L254.0 70.9 L256.0 70.6 L258.0 69.0 L260.0 66.1 L262.0 62.3 L264.0 57.9 L266.0 53.3 L268.0 49.0 L270.0 45.3 L272.0 42.6 L274.0 41.2 L276.0 41.1 L278.0 42.5 L280.0 45.1 L282.0 48.7 L284.0 53.0 L286.0 57.5 L288.0 62.0 L290.0 65.8 L292.0 68.8 L294.0 70.6 L296.0 71.0 L298.0 70.0 L300.0 67.7" stroke="var(--noche)" />
                  <path className="c-helix [stroke-dasharray:240]" d="M176.0 43.0 L178.0 41.4 L180.0 41.1 L182.0 42.2 L184.0 44.6 L186.0 48.0 L188.0 52.2 L190.0 56.8 L192.0 61.3 L194.0 65.2 L196.0 68.4 L198.0 70.4 L200.0 71.0 L202.0 70.2 L204.0 68.2 L206.0 64.9 L208.0 60.9 L210.0 56.4 L212.0 51.8 L214.0 47.7 L216.0 44.3 L218.0 42.0 L220.0 41.0 L222.0 41.4 L224.0 43.2 L226.0 46.2 L228.0 50.0 L230.0 54.5 L232.0 59.0 L234.0 63.3 L236.0 66.9 L238.0 69.5 L240.0 70.9 L242.0 70.8 L244.0 69.4 L246.0 66.7 L248.0 63.0 L250.0 58.7 L252.0 54.1 L254.0 49.7 L256.0 45.9 L258.0 43.0 L260.0 41.4 L262.0 41.1 L264.0 42.2 L266.0 44.6 L268.0 48.0 L270.0 52.2 L272.0 56.8 L274.0 61.3 L276.0 65.2 L278.0 68.4 L280.0 70.4 L282.0 71.0 L284.0 70.2 L286.0 68.2 L288.0 64.9 L290.0 60.9 L292.0 56.4 L294.0 51.8 L296.0 47.7 L298.0 44.3 L300.0 42.0" stroke="var(--noche)" />
                </g>
              </svg>
              <div className="c-flow__l" aria-hidden="true">
                <span>80 mg por toma</span>
                <span>Formación normal de colágeno</span>
              </div>
              <figcaption>La <b>vitamina C</b> contribuye a la formación normal de colágeno para el funcionamiento normal de la piel, de los huesos y de los cartílagos.</figcaption>
            </figure>
            <p className="fine">Nuestro Colágeno lleva 80 mg de vitamina C por toma de 2 ositos, el 100 % del valor de referencia de nutrientes.</p>
          </div>
        </article>
      </div>
    </section>
  );
}

function ImportedSectionMateriasPrimasConOrigen() {
  return (
    <section className="sec" aria-labelledby="h-pilar2">
      <div className="c-in c-split c-split--rev">
        <figure className="c-fig rv in isolate">
          <picture className="c-ph">
            <source type="image/avif" srcSet="/site-assets/8ac9d9e0d46303b7.avif 640w, /site-assets/acbd2bf2fcf77c0e.avif 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
            <source type="image/webp" srcSet="/site-assets/8c269dba2f9f9f03.webp 640w, /site-assets/68b7186884c6a6e2.webp 1100w" sizes="(min-width: 960px) 44vw, 100vw" />
            <img src="/site-assets/68b7186884c6a6e2.webp" width="1100" height="1466" alt="Una técnica de calidad revisa a contraluz una bolsa de muestra de materia prima en el almacén" loading="lazy" decoding="async" />
          </picture>
          <figcaption>
            <span className="c-q [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Origen verificado.</span>
          </figcaption>
        </figure>
        <div className="c-split__txt">
          <p className="eyebrow rv in">Pilar 02</p>
          <h2 className="rv in" id="h-pilar2">Materias primas con <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">origen verificado.</span></h2>
          <p className="rv in">Trabajamos exclusivamente con proveedores europeos certificados que garantizan la pureza, el origen y la trazabilidad de cada materia prima. Sin atajos. Sin materia prima barata camuflada con un nombre bonito.</p>
          <p className="rv in">Cuando elegimos la forma de colágeno que usamos, elegimos la que tiene mayor absorción demostrada, no la más económica. Cuando elegimos el magnesio, elegimos la forma más biodisponible, no la que tiene el precio más bajo en el catálogo.</p>
          <p className="rv in">El principio activo que ves en la etiqueta es el que está dentro. En la concentración que dice. Sin rellenos innecesarios. Sin engaños de etiquetado. <strong>Lo que ves es lo que hay.</strong></p>
        </div>
      </div>
      <div className="c-in">
        <ol className="c-chain" aria-label="Del proveedor a tu frasco">
          <li className="rv in" style={{ "--i": "0" } as CSSProperties}>
            <span className="c-chain__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
              </svg>
            </span>
            <b>Origen</b>
            <span>Proveedores europeos certificados</span>
          </li>
          <li className="rv in" style={{ "--i": "1" } as CSSProperties}>
            <span className="c-chain__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M3 21V10l5 3V10l5 3V6l8 4v11z" />
                <path d="M8 17h2M13 17h2" />
              </svg>
            </span>
            <b>Fabricación</b>
            <span>Instalaciones con certificación GMP</span>
          </li>
          <li className="rv in" style={{ "--i": "2" } as CSSProperties}>
            <span className="c-chain__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
                <path d="M7.5 15h9" />
              </svg>
            </span>
            <b>Control</b>
            <span>Análisis de cada lote</span>
          </li>
          <li className="rv in" style={{ "--i": "3" } as CSSProperties}>
            <span className="c-chain__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 3h8v3H8z" />
                <path d="M7 6h10a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z" />
                <path d="M6 11h12M6 16h12" />
              </svg>
            </span>
            <b>Tu frasco</b>
            <span>Lo que ves es lo que hay</span>
          </li>
        </ol>
      </div>
    </section>
  );
}

function ImportedSectionLoQueNoSe() {
  return (
    <section className="sec dark" aria-labelledby="h-cumplimos">
      <div className="c-in">
        <div className="c-head rv in">
          <p className="eyebrow">Lo que cumplimos</p>
          <h2 id="h-cumplimos">Lo que no <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">se negocia.</span></h2>
        </div>
        <ul className="c-claims">
          <li className="rv in" style={{ "--i": "0" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" />
                <circle cx="12" cy="10.5" r="2.3" />
              </svg>
            </span>
            <h3>Desarrollado en España</h3>
            <p>Cumplimos con el estándar GMP (Buenas Prácticas de Manufactura), el más exigente a nivel europeo.</p>
          </li>
          <li className="rv in" style={{ "--i": "1" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="4" y="3" width="16" height="18" rx="2" />
                <path d="M8 8h8M8 12h8M8 16h5" />
              </svg>
            </span>
            <h3>Etiquetado transparente</h3>
            <p>El principio activo que ves en la etiqueta es exactamente el que está dentro, en la concentración que marca.</p>
          </li>
          <li className="rv in" style={{ "--i": "2" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.5l2.8 2.8L16.5 9" />
              </svg>
            </span>
            <h3>Biodisponibilidad verificada</h3>
            <p>Elegimos las formas de activos que tu cuerpo realmente puede absorber y aprovechar al máximo.</p>
          </li>
          <li className="rv in" style={{ "--i": "3" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
                <path d="M7.5 15h9" />
              </svg>
            </span>
            <h3>Control lote a lote</h3>
            <p>Análisis microbiológicos y pruebas de concentración exhaustivas para garantizar una calidad constante.</p>
          </li>
          <li className="rv in" style={{ "--i": "4" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </span>
            <h3>Sin alérgenos ocultos</h3>
            <p>Fórmulas limpias, sin rellenos que hinchen el volumen, sin azúcares añadidos innecesarios ni colorantes artificiales.</p>
          </li>
          <li className="rv in" style={{ "--i": "5" } as CSSProperties}>
            <span className="c-claims__i" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M8 3h8v3H8z" />
                <path d="M7 6h10a1 1 0 0 1 1 1v12a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V7a1 1 0 0 1 1-1z" />
                <path d="M6 11h12" />
              </svg>
            </span>
            <h3>Libre de microplásticos</h3>
            <p>Único suplemento envasado en frasco de cristal para proteger tanto la fórmula como el medio ambiente.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}

function ImportedSectionLaCalidadNoSe() {
  return (
    <section className="sec" aria-labelledby="h-compromiso">
      <div className="c-in">
        <div className="c-head rv in">
          <p className="eyebrow">Nuestro compromiso</p>
          <h2 id="h-compromiso">La calidad no se dice. <span className="grad [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Se demuestra.</span></h2>
        </div>
        <div className="c-commit">
          <figure className="c-fig rv in isolate">
            <picture className="c-ph">
              <source type="image/avif" srcSet="/site-assets/3054bf18b004ab11.avif 640w, /site-assets/ae79a5054f6cc8de.avif 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
              <source type="image/webp" srcSet="/site-assets/96e2f29c8c613dba.webp 640w, /site-assets/ca50a0987125bc99.webp 1100w" sizes="(min-width: 960px) 36vw, 100vw" />
              <img src="/site-assets/ca50a0987125bc99.webp" width="1100" height="1466" alt="Un analista de calidad examina un osito con pinzas bajo una lupa junto a una bandeja de ositos" loading="lazy" decoding="async" />
            </picture>
            <figcaption>
              <span className="c-q [-webkit-box-decoration-break:clone] [box-decoration-break:clone]">Lote a lote.</span>
            </figcaption>
          </figure>
          <ol className="c-rows">
            <li className="rv in">
              <span className="c-rows__n">01</span>
              <h3>Controles de calidad periódicos</h3>
              <p>Nuestros productos se someten a estrictos controles de calidad para garantizar la máxima calidad en cada lote.</p>
              <p>Fabricamos en instalaciones con certificación GMP. Nuestros laboratorios son socios elegidos por su rigor, no por su precio.</p>
            </li>
            <li className="rv in">
              <span className="c-rows__n">02</span>
              <h3>Formulación sin trampa</h3>
              <p>Sin azúcares añadidos innecesarios. Sin colorantes artificiales. Sin alérgenos ocultos. Sin rellenos que hinchen el volumen pero no aporten nada a tu cuerpo.</p>
              <p>Nuestras fórmulas están diseñadas para que la gominola sea el vehículo más eficiente posible. El sabor es consecuencia de la calidad. No al revés.</p>
            </li>
            <li className="rv in">
              <span className="c-rows__n">03</span>
              <h3>Mejora continua y ciencia</h3>
              <p>Nuestro proceso de I+D no termina cuando lanzamos un producto. Escuchamos lo que nos dice cada cliente, revisamos la evidencia científica cuando aparecen nuevos estudios y mejoramos las fórmulas cuando encontramos una versión mejor.</p>
              <p>
                <strong>Porque la ciencia no para. Y nosotros tampoco.</strong>
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

function ImportedNav2() {
  return (
    <nav className="sec c-next" aria-labelledby="h-next">
      <div className="c-in">
        <p className="eyebrow" id="h-next">Sigue leyendo</p>
        <ul className="c-next__l">
          <li className="rv in" style={{ "--i": "0" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":7776}}"}>
            <a className="c-next__c" href="/nuestra-historia-7">{"\n            "}<picture className="c-ph">{"\n  "}<source type="image/avif" srcSet="/site-assets/6cfd39ef4380c397.avif 640w, /site-assets/23fbfb5ca4bf22d5.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/52548081455ce8cf.webp 640w, /site-assets/f3dec99aeaba9aa1.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/f3dec99aeaba9aa1.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className="c-next__k">01 · Nuestra historia</span>{"\n            "}<b className="c-next__h">Algunas marcas nacen de una idea. Esta nació de escuchar.</b>{"\n            "}<span className="c-next__go" aria-hidden="true">Leer</span>{"\n          "}</a>
          </li>
          <li className="rv in" style={{ "--i": "1" } as CSSProperties} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"in\"],\"removed\":[],\"threshold\":7776}}"}>
            <a className="c-next__c" href="/por-que-gominolas-8">{"\n            "}<picture className="c-ph">{"\n  "}<source type="image/avif" srcSet="/site-assets/4ce70cf1115e1e0f.avif 640w, /site-assets/8a9dd0f2e1d0092b.avif 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<source type="image/webp" srcSet="/site-assets/8dcebcc9573f2211.webp 640w, /site-assets/6dd7f5375c788545.webp 1100w" sizes="(min-width: 960px) 180px, 104px" />{"\n  "}<img src="/site-assets/6dd7f5375c788545.webp" width="1100" height="1466" alt="" loading="lazy" decoding="async" />{"\n"}</picture>{"\n            "}<span className="c-next__k">02 · Por qué gominolas</span>{"\n            "}<b className="c-next__h">El suplemento que no tomas no te sirve de nada.</b>{"\n            "}<span className="c-next__go" aria-hidden="true">Leer</span>{"\n          "}</a>
          </li>
        </ul>
      </div>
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
              <a href="/3-productos">Ver todos</a>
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
              <a href="#">Nuestra fórmula</a>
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
      <div className="footer-social"><a aria-label="Instagram" href="https://instagram.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" /></svg>{"\n    "}</a><a aria-label="TikTok" href="https://tiktok.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg>{"\n    "}</a><a aria-label="Pinterest" href="https://pinterest.com/gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.237 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.182-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.425 1.808-2.425.853 0 1.265.64 1.265 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.177-4.068-2.845 0-4.515 2.135-4.515 4.34 0 .859.331 1.781.745 2.282a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.222-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.527-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" /></svg>{"\n    "}</a><a aria-label="YouTube" href="https://youtube.com/@gumpro" rel="noopener noreferrer" target="_blank">{"\n      "}<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.4 19.6C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75,15.02 15.5,12 9.75,8.98" fill="var(--noche)" /></svg>{"\n    "}</a></div>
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
