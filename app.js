import { tunnelUrl } from './tunnel-url.js';

const currentAddress = 'https://api.github.com/gists/6af7da7a12aad181bb7e74c85692b1ac';
const status = document.getElementById('status');
const openApp = document.getElementById('open-app');
const retry = document.getElementById('retry');

async function connect() {
  retry.hidden = true;
  openApp.hidden = true;
  status.textContent = 'Opening the practice...';
  try {
    const options = { cache: 'no-store', credentials: 'omit', signal: AbortSignal.timeout(15_000) };
    const response = await fetch(`${currentAddress}?t=${Date.now()}`, options);
    if (!response.ok) throw new Error('Address unavailable');
    const record = await response.json();
    const address = tunnelUrl(JSON.parse(record.files['current.json'].content).url);
    const health = await fetch(`${address}healthz`, { ...options, redirect: 'error' });
    if (health.status !== 200 || (await health.json()).ok !== true) throw new Error('App unavailable');
    openApp.href = address;
    openApp.hidden = false;
    location.replace(address);
  } catch {
    status.textContent = 'The practice is unavailable right now. Try again later.';
    retry.hidden = false;
  }
}

retry.addEventListener('click', connect);
connect();
