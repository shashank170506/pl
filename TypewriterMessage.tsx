
import React, { useState, useEffect } from 'react';

interface TypewriterMessageProps {
  text: string;
  onComplete?: () => void;
}

export const TypewriterMessage: React.FC<TypewriterMessageProps> = ({ text, onComplete }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[index]);
        setIndex(prev => prev + 1);
      }, 70);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [index, text, onComplete]);

  return (
    <h2 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-md typewriter-cursor">
      {displayedText}
    </h2>
  );
};
