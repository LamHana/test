"use client";
import { DictProvider } from "@/lib/dict-context";
import type en from "@/dictionaries/en.json";
// Zustand store is imported per-component — no provider needed (it's global)
// import { useUIStore } from "@/store/ui-store";
import { useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { makeQueryClient } from "@/lib/query-client";
type Dictionary = typeof en;

export default function Providers({
  children,
  dict,
}: {
  children: React.ReactNode;
  dict?: Dictionary;
}) {
  const [queryClient] = useState(() => makeQueryClient());
  const content = (
    <>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </>
  );
  return dict ? <DictProvider dict={dict}>{content}</DictProvider> : content;
}
