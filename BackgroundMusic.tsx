
import React, { useEffect, useRef, useState } from 'react';

export const BackgroundMusic: React.FC = () => {
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
      audioRef.current.play().catch(e => console.log("Audio play failed, user interaction needed first."));
    }
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !audioRef.current.muted;
      setIsMuted(audioRef.current.muted);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* 
          Using a standard royalty-free celebratory URL. 
          In a real production app, you might bundle a small file.
      */}
      <audio 
        ref={audioRef} 
        loop 
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
      />
      <button 
        onClick={toggleMute}
        className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 transition-all"
        title={isMuted ? "Unmute Music" : "Mute Music"}
      >
        {isMuted ? (
          <span className="text-2xl">🔈</span>
        ) : (
          <span className="text-2xl animate-pulse">🔊</span>
        )}
      </button>
    </div>
  );
};
