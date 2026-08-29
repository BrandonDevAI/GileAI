import React from 'react';

const FloatingHearts: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large pink heart - top left */}
      <div className="absolute top-20 left-10 md:left-20 w-16 h-16 md:w-20 md:h-20 opacity-60 animate-float">
        <svg viewBox="0 0 24 24" className="w-full h-full text-pink-medium" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      {/* Small pink heart - top right */}
      <div className="absolute top-32 right-8 md:right-24 w-10 h-10 md:w-14 md:h-14 opacity-50 animate-float-delayed">
        <svg viewBox="0 0 24 24" className="w-full h-full text-primary" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>

      {/* Purple circle - left side */}
      <div className="absolute bottom-40 left-12 md:left-24 w-6 h-6 md:w-8 md:h-8 rounded-full bg-purple-accent opacity-40 animate-pulse-soft" />

      {/* Message bubble - right side */}
      <div className="absolute top-1/2 right-6 md:right-16 w-8 h-8 md:w-10 md:h-10 opacity-30 animate-float">
        <svg viewBox="0 0 24 24" className="w-full h-full text-muted-foreground" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      </div>

      {/* Small heart outline - middle right */}
      <div className="absolute top-60 right-1/4 w-6 h-6 opacity-25 animate-float-delayed">
        <svg viewBox="0 0 24 24" className="w-full h-full text-pink-medium" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
        </svg>
      </div>
    </div>
  );
};

export default FloatingHearts;
