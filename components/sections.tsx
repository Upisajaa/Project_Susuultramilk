"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { FaLeaf, FaInstagram, FaTwitter, FaFacebook } from "react-icons/fa";

// --- About Section ---
const Word = ({ word, i, total, progress }: { word: string, i: number, total: number, progress: any }) => {
    const start = i / total;
    const end = start + (1 / total);
    const opacity = useTransform(progress, [start, end], [0.1, 1]);
    return <motion.span style={{ opacity }}>{word} </motion.span>;
};

export function SectionAbout() {
    const container = useRef(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start 0.9", "end 0.5"]
    });

    const text = "From our pristine pastures to your table, we deliver the purest, creamy milk nature has to offer. No additives, just honest dairy.";
    const words = text.split(" ");

    return (
        <section ref={container} className="min-h-screen flex items-center justify-center px-6 py-24 bg-cream-100">
            <div className="max-w-4xl text-center">
                <h3 className="text-gold-600 tracking-widest uppercase text-sm mb-8">Our Philosophy</h3>
                <p className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight flex flex-wrap justify-center gap-x-2 sm:gap-x-3 md:gap-x-4">
                    {words.map((word, i) => (
                        <Word key={i} word={word} i={i} total={words.length} progress={scrollYProgress} />
                    ))}
                </p>
            </div>
        </section>
    );
}

// --- Bento Section ---
export function SectionBento() {
    return (
        <section className="min-h-screen bg-cream-50 px-6 py-24 flex flex-col items-center justify-center">
            <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 auto-rows-min md:h-[80vh]">
                <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} viewport={{ once: true }} className="bg-cream-200 rounded-3xl p-8 col-span-1 md:col-span-2 row-span-1 relative overflow-hidden group min-h-[300px]">
                    <div className="absolute inset-0 bg-gold-400/10 group-hover:bg-gold-400/20 transition-colors duration-500" />
                    <h3 className="text-3xl font-bold relative z-10">Grass Fed Cows</h3>
                    <p className="mt-2 text-dark-900/60 relative z-10 max-w-sm">Our cows roam freely on lush, pesticide-free pastures.</p>
                    <div className="absolute right-[-20%] bottom-[-20%] w-64 h-64 bg-gold-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                </motion.div>

                <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} viewport={{ once: true }} className="bg-dark-900 text-cream-50 rounded-3xl p-8 flex flex-col justify-end relative overflow-hidden min-h-[300px]">
                    <h3 className="text-3xl font-bold z-10">Cold Chain</h3>
                    <p className="text-cream-50/60 z-10">Freshness preserved from farm to fridge.</p>
                </motion.div>

                <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} viewport={{ once: true }} className="bg-gold-500 text-white rounded-3xl p-8 flex items-center justify-center relative overflow-hidden group min-h-[300px]">
                    <div className="text-center z-10">
                        <FaLeaf className="text-6xl mx-auto mb-4 group-hover:rotate-12 transition-transform" />
                        <h3 className="text-2xl font-bold">100% Organic</h3>
                    </div>
                </motion.div>

                <motion.div initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} viewport={{ once: true }} className="bg-cream-200 rounded-3xl p-8 col-span-1 md:col-span-2 relative overflow-hidden group min-h-[300px]">
                    <h3 className="text-3xl font-bold relative z-10">Traceability</h3>
                    <p className="mt-2 text-dark-900/60 relative z-10">Scan the QR code on every carton to see its journey.</p>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-dark-900/10 rounded-full group-hover:scale-[10] transition-transform duration-1000" />
                </motion.div>
            </div>
        </section>
    );
}

// --- Stats Section ---
function Counter({ value, label }: { value: number, label: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    return (
        <div ref={ref} className="text-center">
            <div className="text-5xl sm:text-6xl md:text-8xl font-bold text-gold-600 mb-2">
                {isInView ? <CountUp to={value} /> : 0}
            </div>
            <div className="text-xs sm:text-sm tracking-widest uppercase">{label}</div>
        </div>
    );
}

function CountUp({ to }: { to: number }) {
    // Simple mock
    return <motion.span animate={{ opacity: 1 }} initial={{ opacity: 0 }}>{to}</motion.span>;
}

export function SectionStats() {
    return (
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 px-6">
                <Counter value={24} label="Hours Fresh" />
                <Counter value={100} label="% Natural" />
                <Counter value={50} label="Years Farming" />
                <Counter value={8} label="Vitamins" />
            </div>
        </section>
    );
}

// --- Testimonials ---
export function SectionTestimonials() {
    return (
        <section className="py-24 sm:py-32 bg-dark-900 text-cream-50 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 to-transparent opacity-50" />
            <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                <h3 className="text-gold-500 tracking-widest uppercase mb-12">What People Say</h3>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1 }}
                    className="text-2xl sm:text-4xl md:text-6xl font-serif italic leading-tight"
                >
                    &quot;The creamiest milk I&apos;ve ever tasted. It&apos;s like drinking velvet.&quot;
                </motion.div>
                <div className="mt-8 font-bold text-lg">— Michelin Chef John Doe</div>
            </div>
        </section>
    );
}

// --- CTA Section ---
export function SectionCTA() {
    return (
        <section className="h-[60vh] sm:h-[80vh] flex items-center justify-center bg-gold-500 relative overflow-hidden">
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute inset-0 bg-gold-400 opacity-50 rounded-[40%] scale-150 translate-y-[60%]"
            />

            <div className="relative z-10 text-center text-white p-6">
                <h2 className="text-5xl sm:text-6xl md:text-9xl font-bold mb-6">Taste It.</h2>
                <button className="bg-white text-gold-600 px-8 py-4 sm:px-10 sm:py-5 rounded-full text-lg sm:text-xl font-bold hover:scale-105 transition-transform shadow-xl">
                    Find a Store
                </button>
            </div>
        </section>
    );
}

// --- Footer ---
export function Footer() {
    return (
        <footer className="bg-dark-900 text-cream-50/50 py-12 px-6">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end gap-8">
                <div>
                    <div className="text-2xl text-cream-50 font-bold uppercase mb-4">Ultramilk</div>
                    <div className="flex gap-4 text-xl">
                        <FaInstagram className="hover:text-gold-500 cursor-pointer" />
                        <FaTwitter className="hover:text-gold-500 cursor-pointer" />
                        <FaFacebook className="hover:text-gold-500 cursor-pointer" />
                    </div>
                </div>
                <div className="text-right text-sm">
                    <p>&copy; 2026 Ultramilk Inc.</p>
                    <div className="flex gap-4 mt-2">
                        <a href="#" className="hover:text-cream-50">Privacy</a>
                        <a href="#" className="hover:text-cream-50">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
