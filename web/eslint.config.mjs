import nextCoreWebVitals from 'eslint-config-next/core-web-vitals';

const config = [
  { ignores: ['.next/**', 'node_modules/**', 'out/**', 'public/**', 'next-env.d.ts'] },
  ...nextCoreWebVitals,
  {
    // eslint-config-next 16 brings the React Compiler rules of
    // eslint-plugin-react-hooks 7. The compiler is not enabled here and the
    // existing components predate these rules, so they report as warnings
    // until those components are refactored. Every rule enforced before the
    // Next 16 upgrade keeps its severity.
    rules: {
      'react-hooks/immutability': 'warn',
      'react-hooks/purity': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/set-state-in-effect': 'warn',
    },
  },
];

export default config;
