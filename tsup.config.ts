import { defineConfig } from 'tsup'

const sharedExternal = [
  'react',
  'react-dom',
  'react-native',
  'react-native-svg',
  'lucide-react',
  'lucide-react-native',
  'tamagui',
  /^@tamagui\//,
]

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      'tokens/index': 'src/tokens/index.ts',
      'web/index': 'src/web/index.ts',
      'native/index': 'src/native/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: true,
    clean: true,
    sourcemap: true,
    external: sharedExternal,
  },
  {
    entry: {
      'index.native': 'src/index.ts',
    },
    format: ['esm', 'cjs'],
    dts: false,
    clean: false,
    sourcemap: true,
    external: sharedExternal,
    esbuildOptions(options) {
      options.resolveExtensions = [
        '.native.tsx',
        '.native.ts',
        '.tsx',
        '.ts',
        '.jsx',
        '.js',
        '.json',
      ]
    },
  },
])
