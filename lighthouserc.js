const WARN = 'warn';

module.exports = {
  ci: {
    collect: {
      url: [
        '/',
        '/404.html',
        '/people/',
        '/tools/',
        '/portfolio/',
        '/blog/',
        '/contact/',
      ].map((path) => `http://localhost:3001${path}`),
      // Audit the server output, not the static folder: the security headers
      // (CSP) are added by the Nitro server and are invisible to a static file
      // server. See shadow81627/daim#1264.
      startServerCommand: 'PORT=3001 node .output/server/index.mjs',
    },
    assert: {
      preset: 'lighthouse:recommended',
      assertions: {
        'unused-javascript': WARN,
        'unused-css-rules': WARN,
        'non-composited-animations': WARN,
        'errors-in-console': WARN,
        canonical: WARN,
        'valid-source-maps': WARN,
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};
