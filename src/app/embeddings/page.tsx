import CanvasSequence from "@/components/CanvasSequence";

export default function Embeddings() {
  return (
    <main className="relative w-full h-[400vh] bg-[#050505]">
      <CanvasSequence sequenceName="Embedding Galaxy" frameCount={192} scrollDriven={true} />
      
      <div className="relative z-10 w-full h-full pointer-events-none">
        
        <div className="w-full h-screen flex flex-col items-start justify-center pl-12 md:pl-32">
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_40px_rgba(0,214,255,0.8)] mix-blend-screen uppercase max-w-2xl">
            Embedding Galaxy
          </h1>
          <p className="mt-6 max-w-md text-white/60 text-lg md:text-xl font-light tracking-wide mix-blend-screen">
            Scroll down to navigate the semantic stars.
          </p>
        </div>

        <div className="w-full h-screen flex flex-col items-end justify-center pr-12 md:pr-32 mt-[50vh]">
          <div className="max-w-2xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#00D6FF]">The Latent Space</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              You are looking at the Latent Space—a high-dimensional galaxy where words, concepts, and ideas 
              exist as points in an endless void. Similar concepts form tight clusters, glowing brilliantly like 
              constellations, while distinct ideas push far apart. The AI does not understand human language; 
              it understands mathematical distance between these stars.
            </p>
          </div>
        </div>

        <div className="w-full h-screen flex flex-col items-start justify-center pl-12 md:pl-32 mt-[20vh]">
          <div className="max-w-2xl bg-black border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-[#00D6FF]">Navigating Dimensions</h2>
            <p className="text-white text-lg leading-relaxed font-light">
              By scrolling, you manipulate the dimensional reduction, shifting your perspective through thousands 
              of overlapping semantic fields. Watch as the structures rotate and morph, revealing hidden relationships 
              that form the foundation of machine reasoning. This is where the AI finds meaning in chaos.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
