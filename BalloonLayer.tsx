
import React from 'react';

const Balloon: React.FC<{ color: string, left: string, delay: string }> = ({ color, left, delay }) => (
  <div 
    className="absolute bottom-[-100px] animate-float opacity-70"
    style={{ 
      left, 
      animationDuration: `${10 + Math.random() * 10}s`,
      animationDelay: delay,
      transition: 'bottom 15s linear infinite'
    }}
  >
    <div className={`w-16 h-20 rounded-t-full rounded-b-[60%] ${color} relative shadow-xl`}>
      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0.5 h-16 bg-white/20"></div>
    </div>
  </div>
);

export const BalloonLayer: React.FC = () => {
  const balloons = [
    { color: 'bg-red-500', left: '10%', delay: '0s' },
    { color: 'bg-blue-500', left: '25%', delay: '2s' },
    { color: 'bg-yellow-500', left: '40%', delay: '5s' },
    { color: 'bg-green-500', left: '60%', delay: '1s' },
    { color: 'bg-pink-500', left: '75%', delay: '4s' },
    { color: 'bg-purple-500', left: '90%', delay: '7s' },
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden h-full w-full">
      {balloons.map((b, i) => (
        <Balloon key={i} {...b} />
      ))}
    </div>
  );
};
