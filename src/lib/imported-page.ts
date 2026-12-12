import { createContext, useContext, useState } from "react";
import type { useImportedGallery } from "./imported-gallery";
import type { useImportedNotify, useImportedShell } from "./imported-shell";

export function useImportedPurchase(totals: string[], subscription: string, initialQuantity: number) {
  const [mode, setMode] = useState("single");
  const [quantity, setQuantity] = useState(initialQuantity);
  const [frequency, setFrequency] = useState("2");
  const [handoff, setHandoff] = useState(false);
  const total = mode === "subscribe" ? subscription : totals[quantity - 1] ?? totals[0] ?? "";
  return { mode, setMode, quantity, setQuantity, frequency, setFrequency, total, handoff, setHandoff };
}

type ImportedPage = {
  shell: ReturnType<typeof useImportedShell>;
  notify: ReturnType<typeof useImportedNotify>;
  gallery: ReturnType<typeof useImportedGallery>;
  purchase: ReturnType<typeof useImportedPurchase>;
};
export const ImportedPageContext = createContext<ImportedPage | null>(null);
export function useImportedPage() {
  const page = useContext(ImportedPageContext);
  if (!page) throw new Error("Imported page controls need their provider");
  return page;
}
