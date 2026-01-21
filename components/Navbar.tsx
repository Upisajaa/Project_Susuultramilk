"use client";
import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { SlMenu, SlClose } from "react-icons/sl";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const menuVariants: Variants = {
        closed: { opacity: 0, y: "-100%" },
        open: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }
    };

    const itemVariants: Variants = {
        closed: { y: 20, opacity: 0 },
        open: (i: number) => ({ y: 0, opacity: 1, transition: { delay: 0.3 + i * 0.1, duration: 0.5 } })
    };

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-cream-50">
                <div className="text-2xl font-bold tracking-tight uppercase">Ultramilk</div>
                <button
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-2 hover:opacity-70 transition-opacity group"
                >
                    <span className="hidden md:block text-sm tracking-widest uppercase">Menu</span>
                    <SlMenu className="text-xl group-hover:scale-110 transition-transform" />
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed inset-0 bg-dark-900 z-50 flex flex-col items-center justify-center text-cream-50"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-6 right-6 p-2 hover:rotate-90 transition-transform duration-500"
                        >
                            <SlClose className="text-3xl" />
                        </button>

                        <ul className="flex flex-col items-center gap-6 md:gap-8">
                            {["Products", "Our Story", "Sustainability", "Recipes", "Contact"].map((item, i) => (
                                <motion.li key={item} custom={i} variants={itemVariants}>
                                    <a href="#" className="text-5xl md:text-7xl font-bold hover:text-gold-500 transition-colors">
                                        {item}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5, transition: { delay: 0.8 } }}
                            className="absolute bottom-10 text-sm tracking-widest uppercase"
                        >
                            © 2026 Ultramilk. All Rights Reserved.
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
