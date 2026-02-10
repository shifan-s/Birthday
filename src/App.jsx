import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';

const App = () => {
  const [isOpen, setIsOpen] = useState(false);
  const audioRef = useRef(null);

  // Set volume to 60%
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.6;
    }
  }, []);

  const handleSurprise = () => {
    setIsOpen(true);
    
    // Play music from public folder
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Click to play music"));
    }

    // Trigger Confetti Burst
    const end = Date.now() + 6 * 1000;
    const colors = ['#ff69b4', '#7dd3fc', '#fcd34d', '#ffffff'];

    (function frame() {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.8 },
        colors: colors
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.8 },
        colors: colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-slate-950 overflow-hidden font-sans selection:bg-pink-500/30">
      
      {/* Audio Element linked to your file in /public */}
      <audio ref={audioRef} src="/andriig-happy-birthday-471211.mp3" loop />

      {/* Modern Background Blur Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-fuchsia-600/20 blur-[150px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/20 blur-[150px] rounded-full"></div>

      {!isOpen ? (
        /* --- STEP 1: GIFT BOX --- */
        <div className="text-center z-10 animate-in fade-in zoom-in duration-700">
          <div 
            onClick={handleSurprise}
            className="text-[12rem] cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce select-none drop-shadow-[0_0_35px_rgba(255,255,255,0.2)]"
          >
            🎁
          </div>
          <p className="text-white/40 tracking-[0.6em] uppercase text-sm mb-8 animate-pulse">Tap the gift</p>
          <button
            onClick={handleSurprise}
            className="group relative cursor-pointer bg-white text-black font-black py-4 px-14 rounded-2xl text-xl overflow-hidden shadow-2xl transition-all"
          >
            <span className="relative z-10 group-hover:text-white transition-colors">OPEN SURPRISE</span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>
        </div>
      ) : (
        /* --- STEP 2: BIRTHDAY CARD --- */
        <div className="relative z-10 w-full max-w-xl px-4 flex flex-col items-center">
          
          {/* Animated Floating Elements */}
          <div className="fixed inset-0 pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <div 
                key={i}
                className="absolute bottom-[-100px] animate-[floatUp_9s_linear_infinite]"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 7}s`,
                  fontSize: `${Math.random() * (3 - 1) + 1}rem`
                }}
              >
                {['🎈', '✨', '🎂', '💖', '🎊','❤️‍🔥','🙈'][i % 7]}
              </div>
            ))}
          </div>

          {/* Birthday Card Body */}
          <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[50px] shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-center animate-[pop_0.6s_ease-out] border-b-white/5">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8 ring-4 ring-pink-500/20 ring-offset-4 ring-offset-transparent animate-pulse">
              <span className="text-6xl">🍰</span>
            </div>
            
            <h1 className="text-7xl font-black text-white mb-4 tracking-tighter">
              HAPPY <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-indigo-300 to-yellow-200 uppercase">
                Birthday!
              </span><br></br>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-indigo-300 to-yellow-200 uppercase">
                Anuhh..
              </span>
            </h1>
            
            <div className="h-[1px] w-32 bg-gradient-to-r from-transparent via-white/40 to-transparent mx-auto my-8"></div>
            
            <p className="text-white/80 text-xl font-light italic leading-relaxed mb-10 max-w-sm mx-auto">
              "To the world, you may be one person, but to me, you are the world. Happy Birthday to the person who holds my heart."
            </p>

            <button 
              onClick={() => {
                setIsOpen(false);
                if(audioRef.current) audioRef.current.pause();
              }}
              className="text-white/20 hover:text-pink-400 text-[11px] font-bold tracking-[0.4em] uppercase transition-all cursor-pointer"
            >
              × RE-WRAP GIFT ×
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-125vh) rotate(30deg); opacity: 0; }
        }
        @keyframes pop {
          0% { transform: scale(0.6); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default App;