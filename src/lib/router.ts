// Minimal client-side navigation helper (no hash URLs).
// Pushes a clean path and notifies the app to re-render.
export const NAVIGATE_EVENT = 'app:navigate';

export function navigate(path: string) {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
  }
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}
