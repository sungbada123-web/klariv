'use client';

import { motion } from 'framer-motion';
import { products } from '../../data/products';
import {
    Zap, Thermometer, Music, Move,
    ArrowRight
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function MassagePage() {
    const product = products.find(p => p.id === 'massage');

    if (!product) return null;

    return (
        <div className="min-h-screen bg-white">
            {/* 1. HERO - Relaxing Theme */}
            <section className="relative h-[90vh] min-h-[700px] bg-[#FFF5EB] overflow-hidden flex items-center pt-20">
                <div className="container relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="order-2 lg:order-1"
                        >
                            <Image
                                src="/images/klariv/product_massage.png"
                                alt="Klariv 3D Massage Eye Mask"
                                width={700}
                                height={500}
                                className="object-contain drop-shadow-2xl z-10 hover:scale-105 transition-transform duration-700"
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="order-1 lg:order-2"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FF7F00]/10 text-[#FF7F00] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px]">
                                <Move className="w-3 h-3" />
                                3D Air Pressure Massage
                            </div>
                            <h1 className="text-6xl lg:text-7xl font-bold text-[#003568] leading-[1.1] mb-8">
                                Klariv <span className="text-[#FF7F00]">3D Mask</span>
                            </h1>
                            <h2 className="text-2xl text-[#179A97] font-light mb-8">
                                Multi-Frequency Bio-Relief System
                            </h2>
                            <p className="text-lg text-gray-500 font-light leading-relaxed mb-10 max-w-xl">
                                An immersive relaxation experience. Combines intelligent air pressure kneading, multi-frequency vibration, and graphene heating to soothe dry eyes and migraines.
                            </p>

                            <Link
                                href="/contact"
                                className="px-10 py-5 bg-[#FF7F00] text-white text-sm font-bold uppercase tracking-widest hover:bg-[#003568] transition-all rounded-[2px] inline-flex items-center gap-3 shadow-lg shadow-orange-100"
                            >
                                Order Now
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 2. FEATURES */}
            <section className="py-32 bg-white">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Feature 1 */}
                        <div className="group text-center">
                            <div className="w-20 h-20 bg-[#FFF5EB] mx-auto mb-8 flex items-center justify-center text-[#FF7F00] rounded-full group-hover:scale-110 shadow-sm transition-transform">
                                <Thermometer className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#003568] mb-4">42°C Constant Heat</h3>
                            <p className="text-gray-500 font-light leading-relaxed text-sm">
                                Rapid heating technology maintains a perfect 42°C therapeutic temperature to promote ocular blood circulation.
                            </p>
                        </div>
                        {/* Feature 2 */}
                        <div className="group text-center">
                            <div className="w-20 h-20 bg-[#FFF5EB] mx-auto mb-8 flex items-center justify-center text-[#FF7F00] rounded-full group-hover:scale-110 shadow-sm transition-transform">
                                <Move className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#003568] mb-4">Air Pressure</h3>
                            <p className="text-gray-500 font-light leading-relaxed text-sm">
                                Double-layer 16D airbags simulate human kneading techniques, covering key acupoints around the eyes and temples.
                            </p>
                        </div>
                        {/* Feature 3 */}
                        <div className="group text-center">
                            <div className="w-20 h-20 bg-[#FFF5EB] mx-auto mb-8 flex items-center justify-center text-[#FF7F00] rounded-full group-hover:scale-110 shadow-sm transition-transform">
                                <Music className="w-10 h-10" />
                            </div>
                            <h3 className="text-2xl font-bold text-[#003568] mb-4">Bluetooth Audio</h3>
                            <p className="text-gray-500 font-light leading-relaxed text-sm">
                                Connect your phone to play meditation guides or white noise for a complete sensory relaxation session.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. SPECS - Refactored to Bright Style */}
            <section id="specs" className="py-24 bg-gray-50 border-t border-gray-100">
                <div className="container max-w-5xl">
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="w-full md:w-1/3">
                            <h2 className="text-4xl font-bold text-[#003568] mb-6">Ergonomic <br /><span className="text-[#FF7F00]">Design</span></h2>
                            <p className="text-gray-500 font-light mb-8 leading-relaxed">
                                Foldable, portable, and skin-friendly. Designed for use at home, in the office, or during travel.
                            </p>
                            <div className="h-1 w-16 bg-orange-400 opacity-20"></div>
                        </div>
                        <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 bg-white p-12 rounded-sm border border-gray-100 shadow-sm">
                            {product.specs.map((spec, i) => (
                                <div key={i} className="border-b border-gray-50 pb-4">
                                    <div className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-1">{spec.label}</div>
                                    <div className="text-xl font-bold text-[#003568]">{spec.value}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
