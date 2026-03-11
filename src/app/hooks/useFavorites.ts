"use client";

import { useEffect, useState } from "react";
import { FAVORITES_KEY, getLocal, setLocal } from "@/lib/localstorage";

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    setFavorites(getLocal(FAVORITES_KEY));
  }, []);

  function toggleFavorite(symbol: string) {
    let updated;

    if (favorites.includes(symbol)) {
      updated = favorites.filter((s) => s !== symbol);
    } else {
      updated = [...favorites, symbol];
    }

    setFavorites(updated);
    setLocal(FAVORITES_KEY, updated);
  }

  function isFavorite(symbol: string) {
    return favorites.includes(symbol);
  }

  return {
    favorites,
    toggleFavorite,
    isFavorite,
  };
}
