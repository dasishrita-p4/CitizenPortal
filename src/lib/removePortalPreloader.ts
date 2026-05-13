/** Legacy template uses #preloader as a full-screen overlay until main.js runs; SPA must clear it even if a script in the chain fails (e.g. CDN blocked). */
export function removePortalPreloader() {
  document.getElementById("preloader")?.remove();
}
