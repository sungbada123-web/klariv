'use client';

import Link from 'next/link';
import { Download, FileText, ArrowLeft, ShieldCheck, Cpu } from 'lucide-react';

export default function DownloadsPage() {
    const resources = [
        {
            category: 'Product Resources',
            items: [
                { name: 'Klariv Product Catalog 2026', type: 'PDF', size: '4.2 MB' },
                { name: 'ActivControl Lenses User Manual', type: 'PDF', size: '2.1 MB' },
                { name: 'Red Light Instrument Safety Guide', type: 'PDF', size: '1.8 MB' }
            ]
        },
        {
            category: 'Scientific Whitepapers',
            items: [
                { name: 'The Science of Myopic Defocus', type: 'PDF', size: '3.5 MB' },
                { name: 'Low-Concentration Atropine Clinical Outcomes', type: 'PDF', size: '2.9 MB' }
            ]
        },
        {
            category: 'Software & Apps',
            items: [
                { name: 'Klariv Vision Mobile App (iOS)', type: 'App Store', size: '--' },
                { name: 'Klariv Vision Mobile App (Android)', type: 'APK', size: '45 MB' }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="container max-w-5xl">
                <Link href="/service" className="inline-flex items-center text-[#179A97] hover:underline mb-12 group">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Service
                </Link>

                <div className="mb-20">
                    <h1 className="text-5xl font-bold text-[#003568] mb-6 tracking-tight">Klariv <span className="text-[#179A97]">Resource Center.</span></h1>
                    <p className="text-xl text-gray-400 font-light leading-relaxed max-w-3xl">
                        Access official documentation, technical specifications, and scientific research. Our resources are designed to help professionals and parents make informed decisions about vision care.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {resources.map((section, idx) => (
                        <div key={idx} className="space-y-8">
                            <h2 className="text-xl font-bold text-[#003568] border-b border-gray-100 pb-4">{section.category}</h2>
                            <div className="space-y-4">
                                {section.items.map((item, i) => (
                                    <div key={i} className="group p-6 border border-gray-50 rounded-[2px] hover:bg-gray-50 transition-all cursor-pointer">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-white shadow-sm rounded">
                                                <FileText className="w-6 h-6 text-[#179A97]" />
                                            </div>
                                            <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{item.type}</span>
                                        </div>
                                        <h3 className="font-bold text-[#003568] mb-2 group-hover:text-[#179A97] transition-colors">{item.name}</h3>
                                        <div className="flex justify-between items-center text-xs text-gray-400">
                                            <span>{item.size}</span>
                                            <Download className="w-4 h-4 text-[#179A97] opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-32 p-12 bg-gray-50 rounded-[2px] flex flex-col md:flex-row items-center justify-between gap-12 border border-gray-100">
                    <div className="flex gap-6 items-start">
                        <div className="p-4 bg-white rounded shadow-sm">
                            <ShieldCheck className="w-8 h-8 text-[#179A97]" />
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-[#003568] mb-2">Authenticated Downloads</h3>
                            <p className="text-gray-500 font-light">All software and firmware updates are signed and verified for your safety.</p>
                        </div>
                    </div>
                    <button className="px-10 py-5 bg-[#003568] text-white font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#179A97] transition-all shadow-lg whitespace-nowrap">
                        Verify Product Serial
                    </button>
                </div>
            </div>
        </div>
    );
}
