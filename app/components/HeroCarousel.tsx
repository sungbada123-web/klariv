'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const slides = [
    {
        id: 1,
        image: '/images/klariv/hero_activcontrol.png',
        tag: 'Optical Innovation',
        title: 'Myopia Control Reinvented',
        subtitle: 'ActivControl™ Technology',
        description: 'The dual-focus optical design creates myopic defocus on the peripheral retina, effectively slowing axial elongation while providing clear central vision.',
        link: '/products/activcontrol',
        overlayColor: 'from-white/90 via-white/40 to-transparent'
    },
    {
        id: 2,
        image: '/images/klariv/product_m001.png',
        tag: 'Precision Pharmacology',
        title: 'Sustained Release Protection',
        subtitle: '0.01% Atropine Gel',
        description: 'Low-dose atropine formulation designed for long-term comfort and effective myopia progression management.',
        link: '/products/atropine',
        overlayColor: 'from-white/90 via-white/40 to-transparent'
    },
    {
        id: 3,
        tag: 'Home Therapy',
        title: 'Non-Invasive Vision Care',
        subtitle: '650nm Red Light Instrument',
        description: 'Advanced red light therapy to improve microcirculation and support ciliary muscle health at home.',
        image: '/images/klariv/hero_redlight.png',
        link: '/products/redlight',
        overlayColor: 'from-white/90 via-white/40 to-transparent'
    }
];

export default function HeroCarousel() {
    const [current, setCurrent] = useState(0);

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 8000);
        return () => clearInterval(timer);
    }, []);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden group bg-white">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={current}
                    className="absolute inset-0"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    {/* Full Width Background Image */}
                    <div className="absolute inset-0 w-full h-full">
                        <Image
                            src={slides[current].image}
                            alt={slides[current].title}
                            fill
                            className="object-cover"
                            priority
                            sizes="100vw"
                        />
                        {/* Progressive overlay for mobile readability */}
                        <div className="absolute inset-0 bg-black/20 lg:bg-transparent"></div>
                        <div className={`absolute inset-0 bg-gradient-to-r ${slides[current].overlayColor} sm:from-white/90 sm:via-white/40 sm:to-transparent opacity-90`}></div>
                    </div>

                    {/* Content Container */}
                    <div className="container relative z-10 h-full flex items-center">
                        <div className="max-w-3xl pt-20 pl-4 md:pl-12 border-l-4 border-[#179A97] ml-4 md:ml-0">
                            <motion.div
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className="text-[#003568]"
                            >
                                <div className="inline-block px-4 py-1.5 border border-[#003568]/30 backdrop-blur-md text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6 md:mb-10 rounded-sm">
                                    {slides[current].tag}
                                </div>
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-light leading-[1.1] mb-6 md:mb-8 text-shadow-sm">
                                    {slides[current].title}
                                </h1>
                                <p className="text-xl md:text-2xl font-light text-[#003568]/80 mb-12 leading-relaxed max-w-xl">
                                    {slides[current].description}
                                </p>

                                <div className="flex gap-4">
                                    <Link
                                        href={slides[current].link}
                                        className="group inline-flex items-center gap-3 bg-[#179A97] text-white px-6 py-3 md:px-8 md:py-4 font-bold text-xs md:text-sm uppercase tracking-widest hover:bg-[#003568] hover:text-white transition-all rounded-[2px] shadow-lg"
                                    >
                                        Explore Details
                                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Controls */}
            <div className="absolute bottom-12 right-12 flex gap-4 z-20">
                <button
                    onClick={prevSlide}
                    className="w-14 h-14 flex items-center justify-center border border-[#179A97]/30 text-[#179A97] hover:bg-[#179A97] hover:text-white transition-all rounded-full backdrop-blur-sm shadow-sm"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={nextSlide}
                    className="w-14 h-14 flex items-center justify-center border border-[#179A97]/30 text-[#179A97] hover:bg-[#179A97] hover:text-white transition-all rounded-full backdrop-blur-sm shadow-sm"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Progress Indicators */}
            <div className="absolute bottom-12 left-12 flex gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`transition-all duration-500 rounded-full h-2 shadow-sm ${current === index ? 'w-12 bg-[#179A97]' : 'w-2 bg-[#179A97]/40 hover:bg-[#179A97]/60'
                            }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
