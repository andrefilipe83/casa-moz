import { Meilisearch } from "meilisearch";

export const meili = new Meilisearch({
  host: process.env.MEILISEARCH_HOST || "http://localhost:7700",
  apiKey: process.env.MEILISEARCH_API_KEY,
});

export const PROPERTIES_INDEX = "properties";

export async function configureSearchIndex() {
  const index = meili.index(PROPERTIES_INDEX);

  await index.updateSearchableAttributes([
    "title",
    "description",
    "address",
    "cityName",
    "neighborhoodName",
    "agencyName",
  ]);

  await index.updateFilterableAttributes([
    "status",
    "type",
    "citySlug",
    "neighborhoodSlug",
    "bedrooms",
    "bathrooms",
    "price",
    "currency",
    "features",
    "isFeatured",
    "isPublished",
    "tier",
  ]);

  await index.updateSortableAttributes(["price", "createdAt", "viewCount"]);

  await index.updateTypoTolerance({
    enabled: true,
    minWordSizeForTypos: {
      oneTypo: 4,
      twoTypos: 8,
    },
  });

  await index.updatePagination({
    maxTotalHits: 10000,
  });

  await index.updateDistinctAttribute("id");
}
