import type { PriceListData } from '../data/salonConfig';
import { SALON_CONFIG } from '../data/salonConfig';

export interface PriceListResult {
  data: PriceListData;
  source: 'remote-api' | 'local-json';
}

function isValidPriceList(payload: unknown): payload is PriceListData {
  if (!payload || typeof payload !== 'object') return false;
  const candidate = payload as Partial<PriceListData>;
  return Array.isArray(candidate.categories) && candidate.categories.length > 0;
}

/**
 * Dynamically fetches the salon service catalog.
 * If VITE_PRICE_LIST_API_URL is configured (for a future backend service),
 * it queries that endpoint first and falls back to the static GitHub-hosted
 * /data/services.json catalog if the backend is unavailable.
 */
export async function fetchPriceList(
  signal?: AbortSignal,
  options?: { forceError?: boolean }
): Promise<PriceListResult> {
  if (options?.forceError) {
    throw new Error('Simulated price list network error.');
  }

  const remoteUrl = SALON_CONFIG.priceListApiUrl.trim();
  if (remoteUrl) {
    try {
      const remoteRes = await fetch(remoteUrl, {
        signal,
        headers: { Accept: 'application/json' },
      });
      if (remoteRes.ok) {
        const remoteJson: unknown = await remoteRes.json();
        if (isValidPriceList(remoteJson)) {
          return { data: remoteJson, source: 'remote-api' };
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      // Graceful fallback to local dynamic JSON catalog when external service is offline
    }
  }

  const localRes = await fetch('/data/services.json', {
    signal,
    headers: { Accept: 'application/json' },
  });

  if (!localRes.ok) {
    throw new Error(`Unable to load the service menu (status ${localRes.status}).`);
  }

  const localJson: unknown = await localRes.json();
  if (!isValidPriceList(localJson)) {
    throw new Error('The service menu response was malformed.');
  }

  return { data: localJson, source: 'local-json' };
}
