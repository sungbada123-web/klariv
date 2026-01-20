'use client';

import { motion } from 'framer-motion';
import { products } from '../../data/products';
import { Heart, Activity, ShieldCheck, ArrowRight, Droplets } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AtropinePage() {
    const product = products.find(p => p.id === 'atropine');

    if (!product) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* 1. HERO - Pharma / Warm Theme */}
            <section className="relative h-[90vh] min-h-[700px] bg-[#FFF8F0] overflow-hidden flex items-center pt-20">
                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-[#FF7F00] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px] shadow-sm">
                                <Droplets className="w-3 h-3" />
                                Pharmacological Intervention
                            </div>
                            <h1 className="text-6xl lg:text-7xl font-bold font-sans text-[#003568] leading-[1.1] mb-8">
                                Klariv <span className="font-light text-[#FF7F00]">Atropine</span>
                            </h1>
                            <h2 className="text-2xl text-[#179A97] font-light mb-8">
                                0.01% Sustained-Release Ophthalmic Gel
                            </h2>
                            <p className="text-lg text-[#5A6A85] font-medium leading-relaxed mb-10 max-w-xl">
                                Precision pharmacological intervention designed to slow myopia progression with minimal side effects. Proprietary gel formulation ensures 24-hour consistent drug delivery.
                            </p>

                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/contact"
                                    className="px-8 py-4 bg-[#FF7F00] text-white text-sm font-bold uppercase tracking-wider hover:bg-[#E67300] transition-all rounded-[2px] inline-flex items-center gap-2 shadow-lg"
                                >
                                    Order Sample
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="relative h-[600px] flex items-center justify-center lg:justify-end"
                        >
                            <Image
                                src="/images/klariv/product_atropine_box.png"
                                alt="Klariv Atropine Packaging"
                                width={550}
                                height={550}
                                className="object-contain drop-shadow-2xl z-10 hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. FEATURES */}
            <section className="py-32 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                        <div className="group">
                            <div className="w-20 h-20 bg-[#FFF0E0] rounded-full mx-auto mb-6 flex items-center justify-center text-[#FF7F00] group-hover:bg-[#FF7F00] group-hover:text-white transition-colors">
                                <ShieldCheck className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">No Stinging</h3>
                            <p className="text-gray-500">pH-balanced neutral formulation for maximum comfort in children.</p>
                        </div>
                        <div className="group">
                            <div className="w-20 h-20 bg-[#FFF0E0] rounded-full mx-auto mb-6 flex items-center justify-center text-[#FF7F00] group-hover:bg-[#FF7F00] group-hover:text-white transition-colors">
                                <Activity className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Low Side Effects</h3>
                            <p className="text-gray-500">0.01% concentration minimizes pupil dilation and loss of accommodation.</p>
                        </div>
                        <div className="group">
                            <div className="w-20 h-20 bg-[#FFF0E0] rounded-full mx-auto mb-6 flex items-center justify-center text-[#FF7F00] group-hover:bg-[#FF7F00] group-hover:text-white transition-colors">
                                <Heart className="w-10 h-10" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Hainan Policy</h3>
                            <p className="text-gray-500">Available via Boao Lecheng special import policy for immediate access.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SPECS */}
            <section id="specs" className="py-20 bg-[#FDF8F3]">
                <div className="container max-w-4xl">
                    <h2 className="text-3xl font-bold text-[#003568] mb-12 text-center">Formulation Details</h2>
                    <div className="bg-white p-10 rounded-[16px] shadow-sm grid grid-cols-1 md:grid-cols-2 gap-12">
                        {product.specs.map((spec, i) => (
                            <div key={i} className="border-b border-orange-100 pb-4">
                                <div className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-2">{spec.label}</div>
                                <div className="text-lg font-bold text-[#003568]">{spec.value}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
