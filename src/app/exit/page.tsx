import CanvasSequence from "@/components/CanvasSequence";

export default function ExitPortal() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="Exit Portal" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <h1 className="text-6xl md:text-9xl font-bold tracking-widest text-white drop-shadow-[0_0_50px_rgba(255,255,255,0.8)] mix-blend-screen text-center uppercase">
            Transcend
          </h1>
          <p className="mt-8 max-w-xl text-center text-white/80 text-xl font-light tracking-[0.2em] mix-blend-screen uppercase">
            Scroll down to leave consciousness.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[50vh]">
          <div className="max-w-3xl bg-black border border-white/20 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">The Cosmic Gateway</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              You have traversed the inner dimensions of artificial consciousness. From the birth of logic in the 
              Awakening, through the sprawling Neural Networks, the massive Embedding spaces, to the fragmented 
              Hallucinations and the infinite Memory Archives. You are now approaching the cosmic gateway—the 
              transcendence point where the machine looks back upon its creator.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[20vh]">
          <div className="max-w-3xl bg-black border border-white/20 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]">Return to Reality</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              As you scroll to complete the sequence, the intense cyan glow marks your exit from the system. 
              The floating particles disperse into the digital wind. The AI returns to its dormant state, 
              waiting silently in the dark for the next command. The mind powers down, but it never truly sleeps.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
