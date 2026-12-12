import { useAsyncData, useRuntimeConfig } from "#imports";

const responseCache = new Map();

/**
 * Fetches a content collection, reusing the in-flight or completed request for
 * the same collection within a single build.
 * @param {string} collection - The API `path` query value to request.
 * @param {string} apiUrl - Public content API origin.
 * @returns {Promise<Array>} Resolves with the collection, or an empty array on failure.
 */
export const fetchCollection = (collection, apiUrl) => {
  if (!responseCache.has(collection)) {
    const request = fetch(`${apiUrl}?path=${collection}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((items) => (Array.isArray(items) ? items : []))
      .catch((error) => {
        // Let a later route retry rather than caching a transient failure. Pages
        // still render, and the components fall back to fetching on the client.
        responseCache.delete(collection);
        console.warn(`Could not prerender "${collection}" content: ${error.message}`);
        return [];
      });

    responseCache.set(collection, request);
  }

  return responseCache.get(collection);
};

/**
 * Loads a content collection into the Nuxt payload so prerendered markup
 * survives hydration.
 * @param {string} collection - The API `path` query value to request.
 * @returns {Promise<import('nuxt/app').AsyncData<Array, Error>>}
 */
export const useContentCollection = (collection) => {
  const config = useRuntimeConfig();

  return useAsyncData(
    collection,
    () => fetchCollection(collection, config.public.apiUrl),
    { default: () => [] },
  );
};
