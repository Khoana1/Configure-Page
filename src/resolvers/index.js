import Resolver from '@forge/resolver';
import { kvs } from '@forge/kvs';

/**
 * Single KVS document for this app's admin UI. Forge isolates keys per app installation.
 * The value is JSON-serializable (required by kvs.set).
 */
const STORAGE_KEY = 'admin-api-config';

const resolver = new Resolver();

/**
 * Returns saved settings for the main admin page. The API key is never sent in full;
 * only a short preview so admins can confirm something is configured.
 */
resolver.define('getApiConfig', async (req) => {
  const stored = await kvs.get(STORAGE_KEY);
  if (!stored || typeof stored !== 'object') {
    return {
      configured: false,
      savedAt: null,
      apiKeyPreview: null,
    };
  }

  const apiKey = typeof stored.apiKey === 'string' ? stored.apiKey : '';
  let apiKeyPreview = null;
  if (apiKey.length > 0) {
    const tail = apiKey.length <= 4 ? apiKey : apiKey.slice(-4);
    apiKeyPreview = `****${tail}`;
  }

  return {
    configured: apiKey.length > 0,
    savedAt: typeof stored.savedAt === 'string' ? stored.savedAt : null,
    apiKeyPreview,
  };
});

/**
 * Persists API key and a server-side timestamp from the configure (Manage apps) screen.
 */
resolver.define('saveApiConfig', async (req) => {
  const raw = req.payload?.apiKey;
  const apiKey = typeof raw === 'string' ? raw.trim() : '';

  await kvs.set(STORAGE_KEY, {
    apiKey,
    savedAt: new Date().toISOString(),
  });

  return { ok: true };
});

export const handler = resolver.getDefinitions();
