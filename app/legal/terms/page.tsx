'use client';

import Image from 'next/image';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-white pb-20">
            <div className="relative w-full h-[300px] mb-20 bg-gray-50 border-b border-gray-100 flex items-center justify-center">
                <div className="container relative z-10 text-center">
                    <h1 className="text-6xl font-bold text-[#003568] tracking-tight mb-4">Terms of Service</h1>
                    <div className="h-1 w-20 bg-[#179A97] mx-auto"></div>
                </div>
                {/* Subtle pattern background instead of dark image */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#003568 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            </div>

            <div className="container max-w-4xl pt-10">
                <div className="prose prose-lg max-w-none prose-headings:text-[#003568] prose-p:text-gray-500 prose-strong:text-[#179A97]">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#179A97] mb-8">Last Updated: January 20, 2026</p>
                    <p className="text-xl font-light leading-relaxed mb-12">Welcome to Klariv Vision. By accessing our website and using our digital platforms, you agree to these Terms of Service. These terms govern your interaction with our myopia management information and services.</p>

                    <h2 className="text-2xl font-bold mt-16 mb-6">1. Acceptance of Terms</h2>
                    <p>By using this website, you confirm that you have read, understood, and accept these terms in full. If you do not agree with any part of these terms, you must not use our website.</p>

                    <h2 className="text-2xl font-bold mt-12 mb-6">2. Medical Disclaimer</h2>
                    <p><strong>IMPORTANT:</strong> The content provided on this website is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your ophthalmologist, optometrist, or other qualified health provider with any questions regarding a medical condition.</p>

                    <h2 className="text-2xl font-bold mt-12 mb-6">3. Use of Information</h2>
                    <p>Klariv Vision provides evidence-based information on juvenile myopia control. While we strive for absolute clinical accuracy, vision care strategies must be personalized by a certified practitioner.</p>
                </div>
            </div>
        </div>
    );
}
