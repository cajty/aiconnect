// Layering of the SDK packages and the demo, the JavaScript equivalent of an import-linter contract,
// plus runtime import cycles. `npm run check:arch` runs dependency-cruiser over packages and apps.

const config = {
  forbidden: [
    {
      name: 'no-circular',
      comment: 'A runtime import cycle makes modules load in an order other than the one they are read in.',
      severity: 'error',
      from: { path: '^packages/[^/]+/src/' },
      to: { circular: true },
    },
    {
      name: 'packages-import-no-app',
      comment: 'A published package never imports an app.',
      severity: 'error',
      from: { path: '^packages/' },
      to: { path: '^(@tensorpass/demo($|/)|apps/)' },
    },
    {
      name: 'design-imports-no-package',
      comment: 'The design tokens and marks are the base: they import no other package of the repository.',
      severity: 'error',
      from: { path: '^packages/design/' },
      to: {
        path: '^(@tensorpass/aiconnect($|/)|@tensorpass/aiconnect-(react|elements)($|/)|packages/(core|react|elements)/)',
      },
    },
    {
      name: 'core-imports-no-package',
      comment: 'The headless SDK is the base of the packages: it imports no other package of the repository.',
      severity: 'error',
      from: { path: '^packages/core/' },
      to: {
        path: '^(@tensorpass/aiconnect-(react|elements|design)($|/)|packages/(react|elements|design)/)',
      },
    },
    {
      name: 'react-imports-no-elements',
      comment: 'The React package is built into the elements: it never imports them.',
      severity: 'error',
      from: { path: '^packages/react/' },
      to: { path: '^(@tensorpass/aiconnect-elements($|/)|packages/elements/)' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    exclude: { path: '(node_modules|/dist/|/coverage/|/test-results/)' },
    tsPreCompilationDeps: false,
  },
};

export default config;
