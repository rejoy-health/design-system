import type { Preview } from '@storybook/react-vite'
import { DesignSystemProvider } from '../src/config'
import type { DesignSystemTheme } from '../src/themes'

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Re:Joy color theme',
      defaultValue: 'light',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: {
        patientMobile: {
          name: 'Patient App (390px)',
          styles: { width: '390px', height: '844px' },
        },
        backofficeDesktop: {
          name: 'Backoffice (1280px)',
          styles: { width: '1280px', height: '800px' },
        },
      },
    },
  },
  decorators: [
    (Story, context) => {
      const theme = (context.globals.theme as DesignSystemTheme) ?? 'light'
      return (
        <DesignSystemProvider theme={theme}>
          <div
            style={{
              padding: 24,
              backgroundColor: theme === 'dark' ? '#0F1720' : '#F6F7F8',
              minHeight: '100vh',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            <Story />
          </div>
        </DesignSystemProvider>
      )
    },
  ],
}

export default preview
