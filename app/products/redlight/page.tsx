'use client';

import { motion } from 'framer-motion';
import { products } from '../../data/products';
import {
    Zap, Activity, Eye, Timer,
    ArrowRight, Sun, Shield
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function RedLightPage() {
    const product = products.find(p => p.id === 'redlight');

    if (!product) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* 1. HERO - Refactored to Bright Red Style */}
            <section className="relative h-[90vh] min-h-[700px] bg-[#FFF5F5] overflow-hidden flex items-center pt-20 border-b border-red-50">
                {/* Gentle bright glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-white rounded-full blur-[120px] opacity-60"></div>

                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-red-100 text-[#FF4444] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px] shadow-sm">
                                <Sun className="w-3 h-3" />
                                650nm Low-Level Laser
                            </div>
                            <h1 className="text-6xl lg:text-7xl font-bold text-[#003568] leading-[1.1] mb-8">
                                Klariv <span className="text-[#FF4444]">Red Light</span>
                            </h1>
                            <h2 className="text-2xl text-gray-500 font-light mb-8">
                                Ciliary Muscle Rehabilitation Instrument
                            </h2>
                            <p className="text-lg text-gray-500 font-light leading-relaxed mb-10 max-w-xl">
                                Non-invasive photobiomodulation therapy. Utilizes 650nm monochromatic red light to improve choroidal blood perfusion and relax ciliary muscle spasms, effectively treating pseudomyopia.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/contact"
                                    className="px-10 py-5 bg-[#FF4444] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#003568] transition-all rounded-[2px] inline-flex items-center gap-3 shadow-lg shadow-red-100"
                                >
                                    Order Now
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative h-[500px] flex items-center justify-center"
                        >
                            <div className="absolute w-[400px] h-[400px] bg-red-100/30 blur-3xl rounded-full"></div>
                            <Image
                                src="/images/klariv/klariv_redlight_device.png"
                                alt="Klariv Red Light Instrument"
                                width={500}
                                height={500}
                                className="relative object-contain z-10 drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. SCIENCE & TECH */}
            <section className="py-32 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                        <div className="bg-gray-50 p-12 rounded-[24px] border border-gray-100 shadow-sm relative overflow-hidden group">
                            <div className="absolute inset-0 bg-red-500/0 group-hover:bg-red-500/5 transition-colors duration-500"></div>
                            <Image
                                src="/images/klariv/hero_redlight.png"
                                alt="Red Light Therapy"
                                width={600}
                                height={400}
                                className="relative rounded-[8px] shadow-lg"
                            />
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-[#003568] mb-8">
                                Mechanism of <span className="text-[#FF4444]">Action</span>
                            </h2>
                            <ul className="space-y-8">
                                <li className="flex gap-6">
                                    <div className="w-12 h-12 shrink-0 bg-[#FFF0F0] flex items-center justify-center text-[#FF4444] rounded-full shadow-sm">
                                        <Sun className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-[#003568] mb-2">Photobiomodulation</h3>
                                        <p className="text-gray-500 font-light leading-relaxed">Stimulates cytochrome c oxidase in mitochondria, increasing ATP production and cellular repair in retinal tissues.</p>
                                    </div>
                                </li>
                                <li className="flex gap-6">
                                    <div className="w-12 h-12 shrink-0 bg-[#FFF0F0] flex items-center justify-center text-[#FF4444] rounded-full shadow-sm">
                                        <Eye className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-[#003568] mb-2">Blood Perfusion</h3>
                                        <p className="text-gray-500 font-light leading-relaxed">Significantly improves choroidal thickness and blood flow, countering slight ischemic hypoxia associated with myopia.</p>
                                    </div>
                                </li>
                                <li className="flex gap-6">
                                    <div className="w-12 h-12 shrink-0 bg-[#FFF0F0] flex items-center justify-center text-[#FF4444] rounded-full shadow-sm">
                                        <Timer className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-[#003568] mb-2">3-Minute Sessions</h3>
                                        <p className="text-gray-500 font-light leading-relaxed">Twice daily home treatment protocol. Auto-stop sensor ensures safe and precise energy delivery.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SPECS */}
            <section id="specs" className="py-24 bg-gray-50 border-t border-gray-100">
                <div className="container max-w-5xl">
                    <h2 className="text-3xl font-bold text-[#003568] mb-16 text-center text-red-500 opacity-20 uppercase tracking-[0.2em]">Specifications</h2>
                    <div className="bg-white p-12 shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-12 rounded-[8px]">
                        {product.specs.map((spec, i) => (
                            <div key={i} className="flex flex-col border-b border-gray-50 pb-4">
                                <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">{spec.label}</div>
                                <div className="text-xl font-bold text-[#003568]">{spec.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
