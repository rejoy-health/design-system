import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-a11y', '@storybook/addon-mcp'],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  viteFinal: async (viteConfig) => {
    viteConfig.define = {
      ...viteConfig.define,
      'process.env.TAMAGUI_TARGET': JSON.stringify('web'),
      'process.env': {},
    }
    return viteConfig
  },
}

export default config
