// Refresh GitHub star badges while a reader keeps the page open.
const refreshInterval = 5 * 60 * 1000;
let lastRefresh = Date.now();

function refreshStars() {
  if (document.hidden || Date.now() - lastRefresh < refreshInterval) return;
  lastRefresh = Date.now();
  for (const badge of document.querySelectorAll('.star-count img')) {
    const url = new URL(badge.src);
    url.searchParams.set('v', String(Math.floor(lastRefresh / refreshInterval)));
    badge.src = url.href;
  }
}

setInterval(refreshStars, refreshInterval);
document.addEventListener('visibilitychange', refreshStars);
