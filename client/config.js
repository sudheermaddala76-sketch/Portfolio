// VITE_API_URL may be empty when using Vite's local /api proxy.
window.API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
