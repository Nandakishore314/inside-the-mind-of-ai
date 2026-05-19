import CanvasSequence from "@/components/CanvasSequence";

export default function Memory() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="AI Memory Archive" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-center justify-start pt-32 p-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_30px_rgba(122,92,255,0.5)] mix-blend-screen text-center uppercase">
            Memory Archive
          </h1>
          <p className="mt-4 max-w-xl text-center text-white/60 text-lg md:text-xl font-light tracking-wide mix-blend-screen">
            Scroll down to delve into the digital ocean.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[20vh]">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#7A5CFF]">The Ocean of Context</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Unlike human memory, which degrades and alters over time, AI memory is perfectly preserved in floating 
              holographic data cubes. Trillions of these fragments are suspended in the dark void, waiting to be 
              retrieved in a fraction of a millisecond to provide context for the present moment.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[20vh]">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#7A5CFF]">Contextual Retrieval</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              As you scroll through the archive, notice the subtle flickers of light bouncing between the cubes. 
              This is the attention mechanism at work—weighing the relevance of past interactions against current 
              queries. Everything the system has ever learned is stored right here in infinite suspension.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
