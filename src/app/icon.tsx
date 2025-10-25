import { ImageResponse } from 'next/og'
import { TrendingUp } from 'lucide-react'

export const runtime = 'edge'
export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'white',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '8px',
          fontFamily: '"Space Grotesk"',
          fontWeight: 'bold',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            color: '#c026d3',
            fontSize: 20,
            lineHeight: 1,
            position: 'relative'
          }}
        >
          <span>th</span>
          <span style={{position: 'relative'}}>
             i
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ position: 'absolute', top: '-14px', left: '-3px', color: '#f472b6' }}
            >
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
              <polyline points="16 7 22 7 22 13" />
            </svg>
          </span>
          <span>nk+</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
