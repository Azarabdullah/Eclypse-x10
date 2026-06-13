import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductHeadphoneScroll from "@/components/ProductHeadphoneScroll";
import ProductTextOverlays from "@/components/ProductTextOverlays";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen text-white selection:bg-cyan-500/30">
      <Navbar />
      
      {/* Scroll Engine Section */}
      <section className="relative w-full h-[900vh]">
        <ProductHeadphoneScroll />
        <ProductTextOverlays />
      </section>

      {/* Cinematic Performance Spec Block / Final CTA Screen */}
      <section className="relative w-full min-h-screen flex flex-col items-center justify-center bg-[#020202] py-32 px-6">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-black to-black pointer-events-none" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            ENGINEERED SILENCE
          </h2>
          <p className="text-xl md:text-2xl text-white/60 mb-12 font-light max-w-2xl mx-auto">
            Experience the absolute control of acoustic energy. The ECLYPSE X10 redefines what it means to listen.
          </p>
          <button className="px-10 py-4 rounded-full bg-white text-black font-bold text-lg tracking-wider transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,194,255,0.6)]">
            Experience Now
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
