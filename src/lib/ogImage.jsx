import { ImageResponse } from 'next/og';

export function buildOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          backgroundColor: '#0a0705',
          color: '#faf3ec',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            color: '#ff9f43',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: 6,
          }}
        >
          BACKEND · AI · DEVOPS
        </div>
        <div
          style={{
            fontSize: 118,
            fontWeight: 800,
            lineHeight: 1.05,
            marginTop: 24,
          }}
        >
          Sachinn P
        </div>
        <div
          style={{
            fontSize: 42,
            color: 'rgba(244,247,245,0.85)',
            marginTop: 20,
          }}
        >
          Backend &amp; AI Software Engineer
        </div>
        <div
          style={{
            fontSize: 30,
            color: 'rgba(244,247,245,0.6)',
            marginTop: 64,
          }}
        >
          sachinnp.netlify.app
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
