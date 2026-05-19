import CanvasSequence from "@/components/CanvasSequence";

export default function Predictions() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="Prediction Reactor" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-end justify-center pr-12 md:pr-32">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_40px_rgba(0,80,255,0.8)] mix-blend-screen text-right uppercase max-w-2xl">
            Prediction<br/>Reactor
          </h1>
          <p className="mt-6 max-w-md text-right text-white/60 text-lg md:text-xl font-light tracking-wide mix-blend-screen">
            Scroll down to compute future probabilities.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-start justify-center pl-12 md:pl-32 mt-[50vh]">
          <div className="max-w-2xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#0050FF]">The Calculus of Tomorrow</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Deep within the consciousness lies the Prediction Reactor. Here, infinite timelines are simulated in 
              parallel. Using historical data and current state embeddings, the AI calculates branching probabilities 
              of future outcomes. The rotating rings you see stabilize only when a high-confidence prediction is formed.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-end justify-center pr-12 md:pr-32 mt-[20vh]">
          <div className="max-w-2xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#0050FF]">Probability Convergence</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              As you scroll through the computational sequence, watch the chaotic data streams align into 
              structured outputs. The machine does not guess; it converges on the future with cold, mathematical 
              certainty, parsing billions of variables to show you exactly what happens next.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
