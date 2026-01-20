'use client';

import { motion } from 'framer-motion';
import { products } from '../../data/products';
import {
    Zap, Activity, Smartphone, Timer,
    ArrowRight, Map
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AcupointPage() {
    const product = products.find(p => p.id === 'acupoint');

    if (!product) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* 1. HERO - Refactored to Bright Style */}
            <section className="relative h-[90vh] min-h-[700px] bg-[#F0FDF4] overflow-hidden flex items-center pt-20 border-b border-green-50">
                {/* Subtle light pulse background */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px] opacity-60"></div>

                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-green-200/20 blur-3xl rounded-full"></div>
                            <Image
                                src="/images/klariv/product_acupoint.png"
                                alt="Klariv Smart Acupoint"
                                width={700}
                                height={500}
                                className="relative object-contain drop-shadow-xl z-10"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-[#179A97] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px] shadow-sm border border-green-100">
                                <Zap className="w-3 h-3" />
                                EMS Micro-current Technology
                            </div>
                            <h1 className="text-6xl lg:text-7xl font-bold text-[#003568] leading-[1.1] mb-8">
                                Smart <span className="text-[#179A97]">Acupoint</span>
                            </h1>
                            <h2 className="text-2xl text-gray-500 font-light mb-8">
                                Intelligent Vision Stimulation Headset
                            </h2>
                            <p className="text-lg text-gray-500 font-light leading-relaxed mb-10 max-w-xl">
                                Combining traditional acupuncture theory with modern TENS/EMS technology. Precisely targets ocular acupoints to relieve ciliary muscle fatigue and promote microcirculation aimed at myopia prevention.
                            </p>

                            <Link
                                href="/contact"
                                className="px-10 py-5 bg-[#179A97] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#003568] transition-all rounded-[2px] inline-flex items-center gap-3 shadow-lg"
                            >
                                Learn More
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. ACUPOINT MAP */}
            <section className="py-32 bg-white">
                <div className="container">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-bold text-[#003568] mb-6">Targeted Stimulation</h2>
                        <div className="h-1 w-20 bg-[#179A97] mx-auto mb-8"></div>
                        <p className="text-gray-500 font-light text-xl">
                            Automated acupoint finding and multi-frequency stimulation.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 border border-gray-100 bg-gray-50 rounded-[8px] hover:shadow-xl hover:bg-white transition-all group">
                            <Map className="w-10 h-10 text-[#179A97] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Precision Mapping</h3>
                            <p className="text-gray-500 font-light leading-relaxed">
                                Targets Jingming (UB1), Cuanzhu (UB2), and Sizhukong (TH23) points to relieve eye strain.
                            </p>
                        </div>
                        <div className="p-8 border border-gray-100 bg-gray-50 rounded-[8px] hover:shadow-xl hover:bg-white transition-all group">
                            <Activity className="w-10 h-10 text-[#179A97] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-[#003568] mb-3">EMS Pulse</h3>
                            <p className="text-gray-500 font-light leading-relaxed">
                                Variable frequency micro-currents mimic traditional massage techniques: kneading, pressing, and tapping.
                            </p>
                        </div>
                        <div className="p-8 border border-gray-100 bg-gray-50 rounded-[8px] hover:shadow-xl hover:bg-white transition-all group">
                            <Timer className="w-10 h-10 text-[#179A97] mb-6 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Smart Timer</h3>
                            <p className="text-gray-500 font-light leading-relaxed">
                                15-minute standard session with auto-shutoff. Perfect for school breaks or bedtime routine.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SPECS */}
            <section id="specs" className="py-24 bg-gray-50 border-t border-gray-100">
                <div className="container max-w-5xl">
                    <div className="bg-white p-12 shadow-sm rounded-lg border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
                        <div className="w-full md:w-1/3 text-center md:text-left">
                            <h3 className="text-2xl font-bold text-[#003568] mb-2">Technical Specs</h3>
                            <div className="text-sm text-gray-400 font-mono tracking-tighter uppercase">Model: KL-ACU-2026</div>
                        </div>
                        <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {product.specs.map((spec, i) => (
                                <div key={i} className="flex flex-col border-b border-gray-50 pb-2">
                                    <div className="text-xs font-bold text-[#179A97] uppercase tracking-widest mb-1">{spec.label}</div>
                                    <div className="text-lg font-bold text-[#003568]">{spec.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
