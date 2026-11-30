import React from 'react';

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  type: 'heart' | 'petal' | 'rose';
}

const PARTICLES: Particle[] = [
  { id: 1, left: '7%', size: 15, duration: '22s', delay: '0s', type: 'rose' },
  { id: 2, left: '19%', size: 11, duration: '27s', delay: '4s', type: 'heart' },
  { id: 3, left: '33%', size: 14, duration: '24s', delay: '9s', type: 'petal' },
  { id: 4, left: '48%', size: 16, duration: '29s', delay: '2s', type: 'rose' },
  { id: 5, left: '63%', size: 12, duration: '25s', delay: '7s', type: 'petal' },
  { id: 6, left: '76%', size: 11, duration: '21s', delay: '12s', type: 'heart' },
  { id: 7, left: '89%', size: 15, duration: '26s', delay: '5s', type: 'rose' },
];

export const FloatingParticles: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
    >
      {PARTICLES.map((p) => (
        <div
          key={p.id}
          className="floating-particle absolute -bottom-10 text-[#C87A88]"
          style={{
            left: p.left,
            animation: `floatSlow ${p.duration} linear ${p.delay} infinite`,
          }}
        >
          {p.type === 'heart' ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="opacity-55"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : p.type === 'rose' ? (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-60 text-[#B45368]"
            >
              <path
                d="M12 13c-3.2 0-5.5-2.2-5.5-5.2 0-1.9 1-3.3 2.5-4.1.9-.5 2-.7 3-.7s2.1.2 3 .7c1.5.8 2.5 2.2 2.5 4.1C17.5 10.8 15.2 13 12 13Z"
                fill="currentColor"
                fillOpacity="0.22"
              />
              <path d="M9.5 7.5c.8-1.1 2.2-1.5 3.3-.8 1 .6 1.2 2 .3 2.8-.9.8-2.4.7-3.1-.3" />
              <path d="M12 13v8" />
              <path d="M12 17c-1.8 0-3-1-3.5-2.2" />
            </svg>
          ) : (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="currentColor"
              className="opacity-45"
            >
              <path d="M12 2C9 7 5 10.5 5 15a7 7 0 0 0 14 0c0-4.5-4-8-7-13z" />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
};
