const nextCoreWebVitals = require('eslint-config-next/core-web-vitals');

module.exports = [
  ...nextCoreWebVitals,
  { ignores: ['.next/**', 'next-env.d.ts'] },
  {
    rules: {
      '@next/next/no-html-link-for-pages': 'off',
      // New in eslint-config-next 16; existing components still need reworking.
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
];
