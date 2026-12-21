import vertexvis from '@vertexvis/eslint-config-vertexvis';

export default [
  {
    ignores: [
      '.docusaurus/',
      'build/',
      'static/examples/',
      'src/components/SwaggerUI.js',
    ],
  },
  ...vertexvis,
  {
    files: ['**/*.js'],
    languageOptions: {
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
];
