"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/db";

/**
 * Hook que força um re-render sempre que o "banco" simulado é atualizado.
 * Útil para listas que precisam refletir mudanças vindas de outras páginas
 * sem precisar refetchar manualmente.
 */
export function useDbVersion() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    return db.subscribe(() => setVersion((v) => v + 1));
  }, []);
  return version;
}
