'use client';

import { motion } from 'framer-motion';
import { Users, Globe, Building2, Handshake, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function PartnersPage() {
    return (
        <div className="min-h-screen bg-white">
            <section className="pt-32 pb-24 bg-gray-50 text-[#003568] border-b border-gray-100">
                <div className="container text-center max-w-3xl">
                    <div className="w-16 h-16 bg-white text-[#179A97] mx-auto mb-8 flex items-center justify-center rounded-full shadow-sm">
                        <Users className="w-8 h-8" />
                    </div>
                    <h1 className="text-4xl lg:text-7xl font-bold mb-8">Global <span className="text-[#179A97]">Partnership</span></h1>
                    <p className="text-xl text-gray-500 font-light leading-relaxed">Join the Klariv Vision ecosystem to deliver advanced myopia control solutions to clinics and families worldwide.</p>
                </div>
            </section>

            <section className="py-24">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="p-12 border border-gray-100 hover:border-[#179A97] hover:shadow-xl transition-all rounded-sm group bg-white">
                            <Building2 className="w-12 h-12 text-[#003568] mb-8 group-hover:scale-110 transition-all opacity-20" />
                            <h2 className="text-3xl font-bold text-[#003568] mb-6">Clinical <span className="text-[#179A97]">Partners</span></h2>
                            <p className="text-gray-500 font-light leading-relaxed mb-10">
                                For ophthalmology clinics and optometry practices looking to integrate our
                                ActivControl lenses and Atropine therapy into their patient care protocols.
                            </p>
                            <Link href="/contact" className="text-sm font-bold uppercase tracking-widest text-[#003568] flex items-center gap-2 hover:gap-4 transition-all">Become a Partner <ArrowRight className="w-4 h-4" /></Link>
                        </div>
                        <div className="p-12 border border-gray-100 hover:border-[#179A97] hover:shadow-xl transition-all rounded-sm group bg-white">
                            <Globe className="w-12 h-12 text-[#179A97] mb-8 group-hover:scale-110 transition-all opacity-20" />
                            <h2 className="text-3xl font-bold text-[#003568] mb-6">Distributor <span className="text-[#179A97]">Network</span></h2>
                            <p className="text-gray-500 font-light leading-relaxed mb-10">
                                For global medical device distributors looking to bring German-engineered
                                vision control technologies to regional markets.
                            </p>
                            <Link href="/contact" className="text-sm font-bold uppercase tracking-widest text-[#179A97] flex items-center gap-2 hover:gap-4 transition-all">Join Distribution <ArrowRight className="w-4 h-4" /></Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
