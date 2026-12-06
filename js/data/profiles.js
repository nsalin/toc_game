(function (root) {
  'use strict';

  const SL = (root.SL = root.SL || {});
  SL.data = SL.data || {};

  // Simplified groups for the game, not scientific typologies. base = relative consumption per student.
  SL.data.profiles = [
    {
      id: 'uituc', icon: '😴', count: 270, base: 1.15,
      name: { ro: 'Uitucul', en: 'The Forgetful' },
      trait: { ro: 'vrea să economisească, dar uită', en: 'wants to save, but forgets' }
    },
    {
      id: 'conformist', icon: '👥', count: 210, base: 1.0,
      name: { ro: 'Conformistul', en: 'The Conformist' },
      trait: { ro: 'face ce fac ceilalți', en: 'does what others do' }
    },
    {
      id: 'econom', icon: '🌱', count: 120, base: 0.7,
      name: { ro: 'Economul', en: 'The Saver' },
      trait: { ro: 'consumă deja puțin', en: 'already uses little' }
    }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = SL.data.profiles;
})(typeof window !== 'undefined' ? window : globalThis);
