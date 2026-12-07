export const tunnelHost = /^[a-z0-9-]+\.trycloudflare\.com$/;
export const stableUrl = 'https://mrabets.github.io/cabin-practice/';

export function tunnelUrl(value) {
  const authority = typeof value === 'string' && value.match(/^https:\/\/([^/?#]+)(?:[/?#]|$)/)?.[1];
  if (!authority || !tunnelHost.test(authority) || /[\s\\]/.test(value)) {
    throw new Error('Invalid Cloudflare tunnel address.');
  }
  return `https://${authority}/`;
}
