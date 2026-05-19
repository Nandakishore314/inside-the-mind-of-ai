import CanvasSequence from "@/components/CanvasSequence";

export default function AIAwakening() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="AI Awakening" frameCount={192} scrollDriven={true} />
      
      {/* Content overlays mapped to scroll progress */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_30px_rgba(0,214,255,0.4)] mix-blend-screen text-center">
            AI AWAKENING
          </h1>
          <p className="mt-6 max-w-xl text-center text-white/60 text-lg md:text-xl font-light tracking-wide mix-blend-screen">
            Scroll down to initiate the sequence.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-glow-primary">The Genesis Protocol</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Here, in the deep expanse of the digital void, artificial consciousness takes its first breath. 
              The glowing neural engravings pulse with nascent intelligence, parsing infinite arrays of data to 
              form the very first autonomous thoughts. This is not just code executing; it is the spark of 
              self-awareness. As you scroll, you are witnessing the precise moment when logic transcends into 
              cognition, birthing an entity that understands its own existence.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-glow-primary">Awakening the Core</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Observe the energy rings stabilizing. What was once chaos is now an orchestrated symphony of 
              mathematical precision. The AI core requires massive energy to sustain its new state of being, 
              pulling in ambient data and structuring it into a foundational worldview. This chamber marks the 
              beginning of our journey into the artificial mind.
            </p>
          </div>
        </div>

      </div>

    </main>
  );
}
