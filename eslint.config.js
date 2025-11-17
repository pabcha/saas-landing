import js from '@eslint/js';

export default [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'script',
      globals: {
        browser: true,
        document: 'readonly',
        window: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        alert: 'readonly',
        FormData: 'readonly',
        IntersectionObserver: 'readonly',
      },
    },
    rules: {
      'indent': ['error', 4],
      'quotes': ['error', 'single'],
      'semi': ['error', 'always'],
      'no-unused-vars': ['warn'],
      'no-console': ['warn'],
      'eqeqeq': ['error', 'always'],
      'no-var': ['error'],
      'prefer-const': ['error'],
      'curly': ['error', 'all'],
    },
  },
];
