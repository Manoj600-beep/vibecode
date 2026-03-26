import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-transparent text-[#39ff14] font-sans selection:bg-[#dfff00] selection:text-[#0a140a] overflow-hidden relative">
      {/* CRT & Cyclone Effects */}
      <div className="scanline-effect"></div>
      <div className="scanline-bar"></div>
      <div className="vortex-bg"></div>
      
      <div className="relative z-10 container mx-auto px-4 py-8 min-h-screen flex flex-col items-center justify-between">
        
        {/* Header */}
        <header className="w-full text-center mb-8 border-b-4 border-[#dfff00] pb-4 flex flex-col items-center">
          <img 
            src="https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80" 
            alt="Real Snake" 
            className="h-24 md:h-32 object-cover border-4 border-[#39ff14] rounded-lg shadow-[0_0_15px_#39ff14]"
            referrerPolicy="no-referrer"
          />
          <p className="mt-4 text-[#dfff00] font-mono tracking-widest text-2xl uppercase animate-pulse">
            &gt; STATUS: ONLINE // PROTOCOL_ACTIVE
          </p>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 w-full flex flex-col lg:flex-row items-start justify-center gap-12 lg:gap-24">
          
          {/* Game Section */}
          <div className="flex-1 flex justify-center w-full max-w-2xl border-2 border-[#39ff14] p-2 relative bg-[#112211]/60 backdrop-blur-sm rounded-lg">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#dfff00] -translate-x-2 -translate-y-2"></div>
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#dfff00] translate-x-2 translate-y-2"></div>
            
            <SnakeGame onScoreChange={setScore} />
          </div>

          {/* Sidebar / Player Section */}
          <div className="w-full lg:w-96 flex flex-col gap-8 items-center lg:items-start">
            
            {/* Score Display */}
            <div className="w-full bg-[#0a140a]/60 backdrop-blur-sm border-4 border-[#dfff00] p-6 text-center relative overflow-hidden rounded-lg">
              <div className="absolute inset-0 bg-[#dfff00]/10 animate-pulse"></div>
              <h3 className="text-[#39ff14] font-mono text-2xl uppercase tracking-widest mb-2">&gt; DATA_HARVESTED</h3>
              <div className="text-7xl font-black text-white glitch-text" data-text={score.toString().padStart(4, '0')}>
                {score.toString().padStart(4, '0')}
              </div>
            </div>

            {/* Music Player */}
            <MusicPlayer />
            
          </div>

        </main>

        {/* Footer */}
        <footer className="w-full text-center mt-12 text-[#39ff14]/70 font-mono text-xl border-t-2 border-[#39ff14]/30 pt-4">
          <p>&gt; END_OF_LINE_ // TERMINAL_01</p>
        </footer>
      </div>
    </div>
  );
}
