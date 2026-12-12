import { useEffect, useRef, useState } from "react";

export function useImportedGallery() {
  const trackRef = useRef<HTMLUListElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [media, setMedia] = useState<{ src: string; title: string; video: boolean } | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [total, setTotal] = useState(1);
  useEffect(() => { setTotal(trackRef.current?.children.length ?? 1); }, []);
  const select = (value: number) => {
    const track = trackRef.current;
    const next = Math.max(0, Math.min((track?.children.length ?? 1) - 1, value));
    setIndex(next);
    track?.scrollTo({ left: next * track.clientWidth, behavior: "instant" });
  };
  const onScroll = () => {
    const track = trackRef.current;
    if (track?.clientWidth) setIndex(Math.round(track.scrollLeft / track.clientWidth));
  };
  const close = () => {
    dialogRef.current?.close();
    setLightboxIndex(null);
    setMedia(null);
    triggerRef.current?.focus();
  };
  const open = (value: number, trigger?: HTMLElement) => {
    const slides = trackRef.current?.children;
    const next = Math.max(0, Math.min((slides?.length ?? 1) - 1, value));
    const slide = slides?.[next];
    const element = slide?.querySelector("img, video");
    if (!element) return;
    const video = element instanceof HTMLVideoElement;
    const src = video ? element.currentSrc || element.querySelector("source")?.src : (element as HTMLImageElement).currentSrc || element.getAttribute("src");
    if (!src) return;
    if (trigger) triggerRef.current = trigger;
    setLightboxIndex(next);
    setMedia({ src, title: slide?.getAttribute("data-t") ?? "", video });
  };
  useEffect(() => {
    const dialog = dialogRef.current;
    if (media && dialog && !dialog.open) dialog.showModal();
  }, [media]);
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    Array.from(track.children).forEach((slide, i) => {
      const video = slide.querySelector("video");
      if (!video) return;
      if (i === index) void video.play().catch(() => {});
      else video.pause();
    });
  }, [index]);
  return { trackRef, dialogRef, index, total, select, onScroll, media, lightboxIndex, open, close };
}
