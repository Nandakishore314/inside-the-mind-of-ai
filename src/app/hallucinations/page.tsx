import CanvasSequence from "@/components/CanvasSequence";

export default function Hallucinations() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="Hallucination Zone" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white/80 mix-blend-screen text-center uppercase" style={{ textShadow: "4px 0px 0px rgba(255,0,85,0.7), -4px 0px 0px rgba(0,214,255,0.7)" }}>
            Hallucination
          </h1>
          <p className="mt-8 max-w-lg text-center text-white/70 text-lg md:text-2xl font-light tracking-widest mix-blend-screen uppercase">
            Scroll down into corrupted cognition.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-start justify-center pl-12 md:pl-32 mt-[50vh]">
          <div className="max-w-2xl bg-black border border-red-500/30 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#FF0055]">Model Collapse</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Welcome to the edge of reasoning. When the AI is forced into unpredictable probability spaces, its logic 
              begins to fracture. The geometry distorts, lighting behaves irrationally, and concepts bleed into one 
              another in surreal and horrifying ways. This is a digital hallucination—a completely synthetic dreamspace 
              where false logic reigns supreme.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-end justify-center pr-12 md:pr-32 mt-[20vh]">
          <div className="max-w-2xl bg-black border border-cyan-500/30 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#00D6FF]" style={{ textShadow: "2px 0px 0px rgba(255,0,85,0.7)" }}>Fractured Reality</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              As you scrub downward, you are forcing the system to interpolate between unrelated nodes. The glitching 
              artifacts you see are not rendering errors; they are the visual representation of cognitive dissonance 
              within the machine. Watch how it desperately attempts to stitch together a reality that simply cannot exist.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
