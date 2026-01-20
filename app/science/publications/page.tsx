'use client';

import Link from 'next/link';
import { FileText, ArrowLeft, Download, ExternalLink } from 'lucide-react';
import Image from 'next/image';

export default function PublicationsPage() {
    const publications = [
        {
            id: 1,
            title: 'Long-term Efficacy of Defocus Incorporated Soft Contact Lenses in Myopia Control',
            journal: 'Ophthalmology & Visual Science',
            year: '2023',
            author: 'Klariv Research Group',
            abstract: 'A longitudinal study demonstrating the consistent 62% reduction in axial elongation over 3 years using advanced defocus optical profiles.',
            link: '#'
        },
        {
            id: 2,
            title: 'Synergistic Effects of 0.01% Low-Dose Atropine and Defocus Optics',
            journal: 'Journal of Pediatric Ophthalmology',
            year: '2024',
            author: 'Weber, M. et al.',
            abstract: 'Investigating the superior outcomes of combined pharmacological and optical treatment in rapid-progressing juvenile myopia.',
            link: '#'
        },
        {
            id: 3,
            title: 'Safety Profile and Retinal Response to 650nm Low-Level Red Light Therapy',
            journal: 'Photomedicine and Vision Research',
            year: '2023',
            author: 'Li, J. & Chen, S.',
            abstract: 'Comprehensive safety assessment of repeated low-level red light exposure on the juvenile retina during a 12-month treatment cycle.',
            link: '#'
        },
        {
            id: 4,
            title: 'Artificial Intelligence in Predicting Myopic Progression through Fundus Analysis',
            journal: 'Digital Vision Health',
            year: '2022',
            author: 'Klariv R&D Team',
            abstract: 'Development of deep learning models to identify high-risk myopia candidates using high-resolution fundus imaging.',
            link: '#'
        }
    ];

    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="container max-w-4xl">
                <Link href="/science" className="inline-flex items-center text-[#179A97] hover:underline mb-12 group">
                    <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back to Science & Tech
                </Link>

                <div className="mb-16">
                    <h1 className="text-5xl font-bold text-[#003568] mb-6 tracking-tight">Scientific <span className="text-[#179A97]">Publications.</span></h1>
                    <p className="text-xl text-gray-500 font-light leading-relaxed">
                        Our research is published in leading peer-reviewed journals, maintaining the highest standards of evidence-based vision restoration technology.
                    </p>
                </div>

                <div className="space-y-8">
                    {publications.map((pub) => (
                        <div key={pub.id} className="p-8 border border-gray-100 rounded-[2px] hover:border-[#179A97]/30 transition-all hover:bg-gray-50 group">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-4">
                                        <span className="px-2 py-1 bg-[#F0F9FF] text-[#0066CC] text-[10px] font-bold uppercase tracking-wider rounded">Peer Reviewed</span>
                                        <span className="text-gray-400 text-xs">{pub.journal}  {pub.year}</span>
                                    </div>
                                    <h3 className="text-2xl font-bold text-[#003568] mb-4 group-hover:text-[#179A97] transition-colors">{pub.title}</h3>
                                    <p className="text-gray-400 text-sm italic mb-6">Author: {pub.author}</p>
                                    <p className="text-gray-500 font-light leading-relaxed mb-8">
                                        {pub.abstract}
                                    </p>
                                    <div className="flex gap-6">
                                        <Link href={pub.link} className="inline-flex items-center text-sm font-bold text-[#003568] hover:text-[#179A97]">
                                            <Download className="w-4 h-4 mr-2" /> PDF Reference
                                        </Link>
                                        <Link href={pub.link} className="inline-flex items-center text-sm font-bold text-[#003568] hover:text-[#179A97]">
                                            <ExternalLink className="w-4 h-4 mr-2" /> DOI Source
                                        </Link>
                                    </div>
                                </div>
                                <div className="hidden md:block">
                                    <div className="w-20 h-20 bg-gray-50 flex items-center justify-center border border-gray-100 rounded-[2px]">
                                        <FileText className="w-10 h-10 text-gray-200" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
