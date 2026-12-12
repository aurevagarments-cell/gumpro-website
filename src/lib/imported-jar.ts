import { useEffect, useRef, useState } from "react";
import { jarFrames } from "./jar-frames";

export function jarFrameAt(progress: number, count = 60) {
  return Math.round(Math.max(0, Math.min(1, progress / 0.82)) * (count - 1));
}

export function useImportedJar() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);
  const [frame, setFrame] = useState(0);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!section || !canvas || !context || media.matches) return;
    setEnabled(true);
    const images: Array<HTMLImageElement | undefined> = [];
    let wanted = 0, last = -1, raf = 0, disposed = false, loaded = false;
    const paint = () => {
      if (disposed) return;
      let nearest = -1;
      for (let distance = 0; distance < jarFrames.length; distance++) {
        for (const i of [wanted - distance, wanted + distance]) {
          const image = images[i];
          if (image?.complete && image.naturalWidth > 0) { nearest = i; break; }
        }
        if (nearest >= 0) break;
      }
      const image = images[nearest];
      if (!image || nearest === last) return;
      last = nearest;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      setReady(true);
      setFrame(nearest);
    };
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.max(0, Math.min(1, -rect.top / span)) : 1;
      wanted = jarFrameAt(p, jarFrames.length);
      setProgress(p);
      paint();
    };
    const requestUpdate = () => { if (!raf) raf = requestAnimationFrame(update); };
    const observer = new IntersectionObserver((entries) => {
      if (loaded || !entries.some((entry) => entry.isIntersecting)) return;
      loaded = true;
      const order = [...new Set([0, 59, ...[8, 4, 2, 1].flatMap((step) => jarFrames.map((_, i) => i).filter((i) => i % step === 0))])];
      order.forEach((i) => {
        const src = jarFrames[i];
        if (!src) return;
        const image = new Image();
        image.decoding = "async";
        image.onload = paint;
        images[i] = image;
        image.src = src;
      });
      observer.disconnect();
    }, { rootMargin: "120% 0px" });
    observer.observe(section);
    document.addEventListener("scroll", requestUpdate, { passive: true, capture: true });
    window.addEventListener("resize", requestUpdate);
    requestUpdate();
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("scroll", requestUpdate, true);
      window.removeEventListener("resize", requestUpdate);
      images.forEach((image) => { if (image) image.onload = null; });
    };
  }, []);

  return { sectionRef, canvasRef, progress, frame, ready, enabled };
}
