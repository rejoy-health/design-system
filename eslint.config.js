import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['dist', 'node_modules', 'storybook-static', 'coverage'],
  },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-empty-object-type': 'off',
    },
  },
  {
    // Vibe-coding guardrails: no raw colors in components or platform layers
    files: ['src/components/**/*.{ts,tsx}', 'src/web/**/*.{ts,tsx}', 'src/native/**/*.{ts,tsx}'],
    ignores: ['**/*.test.{ts,tsx}', '**/*.stories.{ts,tsx}'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'Literal[value=/^(#[0-9a-fA-F]{3,8}|rgba?\\(|hsla?\\()/]',
          message:
            'Raw color values are forbidden outside src/tokens and src/themes. Use a semantic theme token instead.',
        },
      ],
    },
  },
  {
    // Universal components must stay platform-agnostic and app-decoupled
    files: ['src/components/**/*.{ts,tsx}'],
    ignores: [
      '**/*.test.{ts,tsx}',
      '**/*.stories.{ts,tsx}',
      'src/components/Icon/Icon.tsx',
      'src/components/Icon/Icon.native.tsx',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-dom',
              message: 'Universal components cannot import react-dom. Put web-only code in src/web/.',
            },
            {
              name: 'react-native',
              message:
                'Universal components must use Tamagui primitives instead of raw react-native imports. Put native-only code in src/native/.',
            },
            {
              name: 'lucide-react',
              message: 'Use the shared <Icon /> component instead of lucide-react.',
            },
            {
              name: 'lucide-react-native',
              message: 'Use the shared <Icon /> component instead of lucide-react-native.',
            },
            {
              name: 'react-router-dom',
              message: 'Design system components must not couple to app routers.',
            },
            {
              name: 'expo-router',
              message: 'Design system components must not couple to app routers.',
            },
            {
              name: 'firebase',
              message: 'Design system components must not contain app/backend logic.',
            },
          ],
          patterns: [
            {
              group: ['**/web/*', '**/web', '**/native/*', '**/native'],
              message: 'Universal components cannot import from platform-only src/web or src/native.',
            },
          ],
        },
      ],
    },
  },
)
