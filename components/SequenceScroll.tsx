"use client";

import { useRef, useEffect, useState } from "react";
import { useScroll, useMotionValueEvent, useTransform, motion } from "framer-motion";
import clsx from "clsx";

interface SequenceScrollProps {
    frameCount?: number;
    imagePathPrefix?: string;
    imagePathSuffix?: string;
    scrollHeight?: string;
}

export default function SequenceScroll({
    frameCount = 192,
    imagePathPrefix = "/sequence/ezgif-frame-",
    imagePathSuffix = ".jpg",
    scrollHeight = "h-[400vh]",
}: SequenceScrollProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const currentIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    // Story Beats Animations
    // Scene 1: Title (0% - 15%)
    const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    // Scene 2: Left Slogan (25% - 45%)
    const opacity2 = useTransform(scrollYProgress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
    const x2 = useTransform(scrollYProgress, [0.2, 0.25, 0.45], [-50, 0, -50]);

    // Scene 3: Right Slogan (55% - 75%)
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75], [50, 0, 50]);

    // Scene 4: CTA (85% - 100%)
    const opacity4 = useTransform(scrollYProgress, [0.8, 0.9, 1], [0, 1, 1]);
    const scale4 = useTransform(scrollYProgress, [0.8, 1], [0.9, 1]);

    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `${imagePathPrefix}${paddedIndex}${imagePathSuffix}`;

            img.onload = () => {
                count++;
                setLoadedCount(count);
            };
            loadedImages[i] = img;
        }

        setImages(loadedImages);
    }, [frameCount, imagePathPrefix, imagePathSuffix]);

    const drawImage = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = images[index];

        if (!canvas || !ctx || !img || !img.complete) return;

        const w = canvas.width;
        const h = canvas.height;
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;

        const scale = Math.max(w / iw, h / ih);
        const x = (w - iw * scale) / 2;
        const y = (h - ih * scale) / 2;

        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, x, y, iw * scale, ih * scale);
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        const index = Math.min(Math.max(Math.round(latest), 1), frameCount);
        requestAnimationFrame(() => drawImage(index));
    });

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
                const currentFrame = Math.min(Math.max(Math.round(currentIndex.get()), 1), frameCount);
                drawImage(currentFrame);
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();
        if (loadedCount > 0 && loadedCount < 5) drawImage(1);

        return () => window.removeEventListener("resize", handleResize);
    }, [loadedCount, images]);

    return (
        <div ref={containerRef} className={clsx("relative w-full bg-cream-50", scrollHeight)}>
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full object-cover block absolute inset-0 z-0"
                />

                {/* Loading */}
                {loadedCount < frameCount && (
                    <div className="absolute inset-0 flex items-center justify-center bg-cream-50 z-50 transition-opacity duration-700 pointer-events-none"
                        style={{ opacity: loadedCount > frameCount * 0.5 ? 0 : 1 }}>
                        <div className="text-center">
                            <p className="text-gold-600 mb-2 font-medium tracking-widest text-sm">LOADING SEQUENCE</p>
                            <div className="w-48 h-1 bg-cream-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gold-500 transition-all duration-100 ease-out"
                                    style={{ width: `${(loadedCount / frameCount) * 100}%` }}
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Text Overlays - z-index 10 */}
                <div className="absolute inset-0 z-10 flex flex-col justify-center pointer-events-none p-6">
                    {/* Beat 1: Title */}
                    <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute inset-0 flex items-center justify-center text-center">
                        <div className="max-w-[90vw]">
                            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold text-dark-900 tracking-tight leading-none mb-4">
                                Full Cream Dairy<br /><span className="text-gold-600">At Its Finest</span>
                            </h1>
                            <p className="text-sm sm:text-lg md:text-xl text-dark-900/60 uppercase tracking-widest">Premium quality • 100% natural</p>
                        </div>
                    </motion.div>

                    {/* Beat 2: Left Slogan */}
                    <motion.div style={{ opacity: opacity2, x: x2 }} className="absolute inset-0 flex items-center justify-center md:justify-start px-6 md:px-24">
                        <div className="max-w-xl text-center md:text-left">
                            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-dark-900 leading-[1.1]">
                                Fresh.<br />Nutrient-Rich.<br /><span className="text-gold-500">Ultra Smooth.</span>
                            </h2>
                        </div>
                    </motion.div>

                    {/* Beat 3: Right Slogan */}
                    <motion.div style={{ opacity: opacity3, x: x3 }} className="absolute inset-0 flex items-center justify-center md:justify-end px-6 md:px-24">
                        <div className="max-w-xl text-center md:text-right">
                            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-dark-900 leading-[1.1]">
                                Pure. Real.<br /><span className="text-gold-500">Full Cream.</span>
                            </h2>
                        </div>
                    </motion.div>

                    {/* Beat 4: CTA */}
                    <motion.div style={{ opacity: opacity4, scale: scale4 }} className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center pointer-events-auto px-4">
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-dark-900 mb-6 md:mb-8">Experience the Fullness</h2>
                            <button className="bg-gold-500 hover:bg-gold-600 text-white text-base sm:text-lg px-8 py-4 rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-gold-500/30">
                                View Products
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
