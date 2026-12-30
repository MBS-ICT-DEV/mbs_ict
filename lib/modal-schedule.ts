export const MODAL_INTERVAL_MS = 15 * 60 * 1000;
const LAST_SHOWN_KEY = "mbs-modal-last-shown";

export function canShowModal() {
  try {
    const raw = window.sessionStorage.getItem(LAST_SHOWN_KEY);
    if (!raw) return true;
    const last = Number(raw);
    if (!Number.isFinite(last)) return true;
    return Date.now() - last >= MODAL_INTERVAL_MS;
  } catch {
    return true;
  }
}

export function markModalShown() {
  try {
    window.sessionStorage.setItem(LAST_SHOWN_KEY, String(Date.now()));
  } catch {
    // ignore
  }
}
