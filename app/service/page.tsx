'use client';

import { motion } from 'framer-motion';
import { Download, HelpCircle, ShieldCheck, Wrench, Users, PhoneCall, FileText, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function ServicePage() {
    return (
        <div className="min-h-screen bg-white pt-20">

            {/* 1. HERO */}
            <section className="bg-[#F8FAFC] py-24 text-center">
                <div className="container">
                    <h1 className="text-4xl lg:text-5xl font-bold text-[#003568] mb-6">Service & Support</h1>
                    <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
                        We are here to ensure your Klariv experience is seamless. Find manuals, warranty information, and expert support below.
                    </p>
                </div>
            </section>

            {/* 2. SUPPORT HUB GRID */}
            <section className="py-20">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {/* Warranty */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-[#E1F5FE] text-[#0066CC] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#0066CC] group-hover:text-white transition-colors">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Warranty & Repair</h3>
                            <p className="text-gray-500 text-sm mb-6">Register your device, check warranty status, or request a repair service.</p>
                            <Link href="/contact" className="text-[#179A97] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                Check Status <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Downloads */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-[#E0F2F1] text-[#179A97] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#179A97] group-hover:text-white transition-colors">
                                <Download className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Downloads</h3>
                            <p className="text-gray-500 text-sm mb-6">User manuals, clinical protocols, and software updates for all devices.</p>
                            <Link href="/contact" className="text-[#179A97] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                Go to Library <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* FAQ */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-[#FFF3E0] text-[#FF9800] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#FF9800] group-hover:text-white transition-colors">
                                <HelpCircle className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">FAQ</h3>
                            <p className="text-gray-500 text-sm mb-6">Common questions about myopia control, device usage, and safety.</p>
                            <Link href="/contact" className="text-[#179A97] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                View FAQs <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Maintenance */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-[#F3E5F5] text-[#9C27B0] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#9C27B0] group-hover:text-white transition-colors">
                                <Wrench className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Maintenance</h3>
                            <p className="text-gray-500 text-sm mb-6">Guides on cleaning, charging, and maintaining your Klariv devices.</p>
                            <Link href="/contact" className="text-[#179A97] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                Read Guides <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Partners */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1">
                            <div className="w-12 h-12 bg-[#FFEBEE] text-[#E91E63] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#E91E63] group-hover:text-white transition-colors">
                                <Users className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Professional Partner</h3>
                            <p className="text-gray-500 text-sm mb-6">Login for clinics and distributors. Access wholesale ordering and training.</p>
                            <Link href="/contact" className="text-[#179A97] font-bold text-sm uppercase tracking-wider flex items-center gap-2">
                                Partner Login <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                        {/* Contact */}
                        <div className="group p-8 border border-gray-100 rounded-[4px] hover:shadow-xl transition-all hover:-translate-y-1 bg-[#F0F7FF] border-[#179A97]/20">
                            <div className="w-12 h-12 bg-[#179A97] text-white rounded-full flex items-center justify-center mb-6 shadow-sm">
                                <PhoneCall className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-[#003568] mb-3">Still need help?</h3>
                            <p className="text-gray-500 text-sm mb-6 leading-relaxed">Our dedicated support team is available Monday to Friday, 9:00 - 18:00.</p>
                            <Link href="/contact" className="px-6 py-2 bg-[#179A97] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#003568] transition-all rounded-[2px] w-fit">
                                Contact Us <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>

                    </div>
                </div>
            </section>

        </div>
    );
}
