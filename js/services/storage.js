// Adaptador de persistencia. La aplicación solo conoce la interfaz { load, save, clear }.
// Para conectar una API, crea un ApiAdapter con la misma interfaz y expórtalo aquí.
const KEY = 'knowledge-hub:v1';

class LocalStorageAdapter {
  constructor() {
    this.available = false;
    try {
      const probe = '__kh_probe__';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      this.available = true;
    } catch { this.available = false; }
  }
  load() {
    if (!this.available) return null;
    try { return JSON.parse(window.localStorage.getItem(KEY) || 'null'); } catch { return null; }
  }
  save(data) {
    if (!this.available) return false;
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
  }
  clear() {
    if (!this.available) return;
    try { window.localStorage.removeItem(KEY); } catch { /* sin almacenamiento */ }
  }
}

export const storage = new LocalStorageAdapter();
export const STORAGE_KEY = KEY;
