'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, FileText, Shield } from 'lucide-react';

export default function ActivControlPage() {
    return (
        <div className="min-h-screen bg-white pt-20">

            {/* 1. HERO PRODUCT SECTION */}
            <section className="relative bg-[#F0F9FF] py-20 lg:py-32 overflow-hidden">
                <div className="container relative z-10">
                    <Link href="/products" className="inline-flex items-center text-sm font-bold text-gray-400 hover:text-[#003568] mb-8 transition-colors">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Products
                    </Link>

                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        {/* Text */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2"
                        >
                            <div className="text-[#179A97] font-bold tracking-widest uppercase mb-4">Optical Innovation</div>
                            <h1 className="text-5xl lg:text-7xl font-light text-[#003568] mb-6">
                                ActivControl™ <br />
                                <span className="font-bold">Lenses</span>
                            </h1>
                            <p className="text-xl text-gray-500 font-light mb-8 max-w-lg leading-relaxed">
                                Dual-focus soft contact lenses FDA-cleared for slowing the progression of myopia in children aged 8-12.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 bg-[#179A97] text-white font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#003568] transition-all shadow-md">
                                    Find a prescriber
                                </button>
                                <button className="px-8 py-4 border border-[#179A97] text-[#179A97] font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#179A97] hover:text-white transition-all shadow-sm">
                                    Download Brochure
                                </button>
                            </div>
                        </motion.div>

                        {/* Image */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="lg:w-1/2 relative h-[500px] w-full"
                        >
                            <Image
                                src="/images/klariv/hero_activcontrol.png"
                                alt="ActivControl Lens Box"
                                fill
                                className="object-contain drop-shadow-2xl"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. FEATURES GRID */}
            <section className="py-24">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: <Shield className="w-8 h-8" />, title: 'FDA Cleared', desc: 'Authorized for myopia indications.' },
                            { icon: <CheckCircle2 className="w-8 h-8" />, title: '62% Efficacy', desc: 'Slows axial elongation significantly.' },
                            { icon: <FileText className="w-8 h-8" />, title: 'Easy Handling', desc: 'Daily disposable convenience.' },
                            { icon: <CheckCircle2 className="w-8 h-8" />, title: 'High Oxygen', desc: 'Silicone hydrogel material.' },
                        ].map((item, i) => (
                            <div key={i} className="p-8 border border-gray-100 hover:border-[#179A97] transition-colors group">
                                <div className="text-[#003568] group-hover:text-[#179A97] mb-6 transition-colors">{item.icon}</div>
                                <h3 className="text-xl font-bold text-[#003568] mb-3">{item.title}</h3>
                                <p className="text-gray-400 font-light text-sm">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 3. CLINICAL DATA - Refactored to Bright Style */}
            <section className="py-24 bg-[#F0F9FF] border-t border-blue-50">
                <div className="container">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-bold text-[#003568] mb-8">Clinical Evidence</h2>
                            <p className="text-gray-500 text-lg font-light leading-relaxed mb-8">
                                The ActivControl technology relies on a dual-focus optical design. Two treatment zones create myopic defocus in the peripheral retina, while two correction zones provide clear vision.
                            </p>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-gray-100 pb-2 text-[#003568]">
                                    <span className="font-light">Study Duration</span>
                                    <span className="font-bold">3 Years</span>
                                </div>
                                <div className="flex justify-between border-b border-gray-100 pb-2 text-[#003568]">
                                    <span className="font-light">Sample Size</span>
                                    <span className="font-bold">144 Subjects</span>
                                </div>
                                <div className="flex justify-between border-b border-gray-100 pb-2 text-[#003568]">
                                    <span className="font-light">Axial Elongation</span>
                                    <span className="font-bold">-0.32mm vs Control</span>
                                </div>
                            </div>
                        </div>
                        <div className="lg:w-1/2 relative h-[400px] w-full bg-white rounded-lg border border-gray-200 flex items-center justify-center shadow-sm">
                            <span className="text-gray-300 font-bold uppercase tracking-widest">Clinical Graph Placeholder</span>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}
