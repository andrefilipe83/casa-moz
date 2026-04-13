"use client";

import { useState, useCallback } from "react";

export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  const toggleFavorite = useCallback(async (propertyId: string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(propertyId)) {
        next.delete(propertyId);
      } else {
        next.add(propertyId);
      }
      return next;
    });

    // TODO: Sync with server
  }, []);

  const isFavorite = useCallback(
    (propertyId: string) => favoriteIds.has(propertyId),
    [favoriteIds]
  );

  return { favoriteIds, toggleFavorite, isFavorite };
}
