/*
 * Lights Off: settings kept in the browser (localStorage). Nothing is sent anywhere.
 * Works without storage too, for example in private windows or in Node.
 */
(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  const PREFIX = 'lights-off:';

  function store() {
    try {
      return root.localStorage || null;
    } catch (e) {
      return null;
    }
  }

  function get(key, fallback) {
    const storage = store();
    if (!storage) return fallback;
    try {
      const raw = storage.getItem(PREFIX + key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function set(key, value) {
    const storage = store();
    if (!storage) return false;
    try {
      storage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function remove(key) {
    const storage = store();
    if (!storage) return false;
    try {
      storage.removeItem(PREFIX + key);
      return true;
    } catch (e) {
      return false;
    }
  }

  SL.storage = { get, set, remove };

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.storage;
})(typeof window !== 'undefined' ? window : globalThis);
