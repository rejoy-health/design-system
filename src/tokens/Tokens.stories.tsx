import type { Meta, StoryObj } from '@storybook/react-vite'
import { colorTokens, radiusTokens, spaceTokens } from './index'
import { lightTheme } from '../themes'

const meta: Meta = {
  title: 'Foundations/Tokens',
}

export default meta

export const PaletteAndScale: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 960 }}>
      <section>
        <h2 style={{ fontFamily: 'Literata, Georgia, serif', color: '#1F4D4A', marginBottom: 12 }}>
          Brand Palette (`colorTokens`)
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
            gap: 12,
          }}
        >
          {Object.entries(colorTokens).map(([name, value]) => (
            <div
              key={name}
              style={{
                background: '#FFFFFF',
                border: '1px solid rgba(174, 207, 193, 0.6)',
                borderRadius: 12,
                padding: 10,
              }}
            >
              <div
                style={{
                  height: 44,
                  borderRadius: 8,
                  background: value,
                  border: '1px solid rgba(15, 23, 32, 0.08)',
                  marginBottom: 8,
                }}
              />
              <div style={{ fontSize: 12, fontWeight: 600, color: '#0F1720' }}>{name}</div>
              <div style={{ fontSize: 11, color: '#73697E', fontFamily: 'monospace' }}>{value}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 style={{ fontFamily: 'Literata, Georgia, serif', color: '#1F4D4A', marginBottom: 12 }}>
          Semantic Theme Keys (`lightTheme`)
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {Object.entries(lightTheme).map(([name, value]) => (
            <div
              key={name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#FFFFFF',
                border: '1px solid rgba(174, 207, 193, 0.6)',
                borderRadius: 9999,
                padding: '6px 12px',
                fontSize: 12,
              }}
            >
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 9999,
                  background: value,
                  border: '1px solid rgba(15, 23, 32, 0.15)',
                }}
              />
              <code>{name}</code>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontFamily: 'Literata, Georgia, serif', color: '#1F4D4A', marginBottom: 12 }}>
            Spacing (`spaceTokens`)
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Object.entries(spaceTokens).map(([name, px]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12 }}>
                <code style={{ width: 28 }}>${name}</code>
                <div style={{ width: px, height: 12, background: '#1F4D4A', borderRadius: 3 }} />
                <span style={{ color: '#73697E' }}>{px}px</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontFamily: 'Literata, Georgia, serif', color: '#1F4D4A', marginBottom: 12 }}>
            Radii (`radiusTokens`)
          </h2>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {Object.entries(radiusTokens).map(([name, px]) => (
              <div key={name} style={{ textAlign: 'center', fontSize: 12 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: px,
                    background: '#FFFFFF',
                    border: '1.5px solid #1F4D4A',
                    marginBottom: 6,
                  }}
                />
                <code>${name}</code>
                <div style={{ color: '#73697E', fontSize: 11 }}>{px}px</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  ),
}
