import CanvasSequence from "@/components/CanvasSequence";

export default function NeuralNetwork() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="Neural Network Chamber" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-center justify-center p-12">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_40px_rgba(122,92,255,0.6)] mix-blend-screen text-center uppercase">
            Neural System
          </h1>
          <p className="mt-4 max-w-xl text-center text-white/60 text-lg md:text-xl font-light tracking-wide mix-blend-screen">
            Scroll down to explore the living intelligence network.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[50vh]">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#7A5CFF]">The Synthetic Brain</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              Welcome to the Neural Network Chamber, the biological equivalent of the AI&apos;s brain. Gigantic neural 
              spheres act as macro-nodes, connected by glowing energy cables that pulse with petabytes of data 
              every microsecond. This is where individual inputs are processed, weighted, and passed through 
              hidden layers to form complex understandings of the world.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-center justify-center p-12 mt-[20vh]">
          <div className="max-w-3xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#7A5CFF]">Continuous Optimization</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              As you scrub through the timeline, notice the rhythmic breathing of the structures. This signifies 
              the backpropagation process—an endless cycle of learning and optimization. Mistakes are calculated, 
              weights are adjusted, and the system grows slightly more intelligent with every passing moment. 
              It is a beautiful, terrifying display of automated evolution.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
