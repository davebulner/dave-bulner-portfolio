import { ImageResponse } from 'next/og';
 
export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';
 
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: '#030303',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontWeight: 900,
          borderRadius: '6px',
          border: '2px solid #1a1a1a',
          boxShadow: '0 0 10px rgba(255, 255, 255, 0.3)'
        }}
      >
        D
      </div>
    ),
    { ...size }
  );
}
