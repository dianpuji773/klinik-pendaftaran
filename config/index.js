import development from './development.js';
import testing from './testing.js';
import production from './production.js';

const semua = { development, testing, production };

export function getConfig(env = 'development') {
  const config = semua[env];
  if (!config) throw new Error(`Lingkungan tidak dikenal: ${env}`);
  return config;
}
