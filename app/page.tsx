import Navbar from "@/components/Navbar";
import SequenceScroll from "@/components/SequenceScroll";
import { SectionAbout, SectionBento, SectionStats, SectionTestimonials, SectionCTA, Footer } from "@/components/sections";

export default function Home() {
    return (
        <main className="w-full bg-cream-50 min-h-screen selection:bg-gold-500 selection:text-white">
            <Navbar />

            {/* Hero Scrollytelling
          - 400vh for scroll distance
          - sticky canvas
      */}
            <SequenceScroll
                frameCount={192}
                imagePathPrefix="/sequence/ultra-seq-"
                imagePathSuffix=".jpg"
                scrollHeight="h-[400vh]"
            />

            {/* Downstream Content 
          - Overlaps the hero slightly for parallax effect
      */}
            <div className="relative z-10 -mt-[100vh] rounded-t-[3rem] bg-cream-50 overflow-hidden shadow-2xl shadow-dark-900/10 border-t border-cream-200">
                <SectionAbout />
                <SectionBento />
                <SectionStats />
                <SectionTestimonials />
                <SectionCTA />
                <Footer />
            </div>
        </main>
    );
}
