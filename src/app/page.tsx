import dynamic from 'next/dynamic';

const Environment3D = dynamic(() => import('@/components/Environment3D'), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="relative w-full h-[300vh] bg-[#050505]">
      <Environment3D />
      
      <div className="relative z-20 w-full h-full pointer-events-none">
        <div className="w-full h-screen flex flex-col items-center justify-center p-12 pointer-events-none">
          <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white/90 drop-shadow-[0_0_30px_rgba(0,214,255,0.4)] text-center">
            MIND OF AN AI
          </h1>
          <p className="mt-6 max-w-xl text-center text-white/60 text-lg md:text-xl font-light tracking-wide">
            Scroll down to navigate through artificial consciousness.
          </p>
          <div className="mt-12 text-white/40 text-xs tracking-[0.2em] uppercase">
            Initiate System Navigation
          </div>
        </div>
        
        <div className="w-full h-screen flex flex-col items-center justify-center p-12 pointer-events-none">
          <div className="max-w-3xl bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-12 rounded-2xl pointer-events-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-glow-primary">The Architecture</h2>
            <p className="text-white/80 text-lg leading-relaxed font-light">
              This space represents the central hub of an artificial mind. Around you float the core components of cognition—memories, predictions, and embeddings. Interact with these portals to dive deeper into the neural pathways.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
