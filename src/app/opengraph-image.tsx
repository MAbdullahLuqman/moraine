import { ImageResponse } from 'next/og'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 90,
        background: '#0d2620',
        color: 'white',
        fontFamily: 'Arial',
      }}
    >
      <div style={{ fontSize: 34, color: '#a3d7bd', marginBottom: 35 }}>
        moraine systems
      </div>
      <div
        style={{
          fontSize: 80,
          fontWeight: 700,
          lineHeight: 1.04,
          letterSpacing: -3,
        }}
      >
        Move your AI conversations without starting over.
      </div>
    </div>,
    size,
  )
}
