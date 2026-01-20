'use client';

export default function DatenschutzPage() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="container max-w-5xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-[#003568] mb-4">Privacy Policy</h1>
                    <div className="h-1 w-20 bg-[#179A97] mx-auto"></div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-500 font-light">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#179A97] mb-12">Effective Date: January 2026</p>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-[#003568] mb-6 border-b border-gray-100 pb-2">1. Overview</h2>
                        <p className="leading-relaxed mb-6">
                            Klariv Vision ("we," "us," or "our") is committed to protecting your privacy. This policy explains how we collect, use, and safeguard your personal information when you visit our website and interact with our vision care solutions.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-[#003568] mb-6 border-b border-gray-100 pb-2">2. Data Controller</h2>
                        <p className="leading-relaxed mb-6">
                            The entity responsible for data processing is:<br /><br />
                            <strong className="text-[#003568]">Klariv Vision</strong><br />
                            228 Hamilton Ave<br />
                            Palo Alto, CA 94301, United States<br /><br />
                            Email: privacy@klariv.com
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-[#003568] mb-6 border-b border-gray-100 pb-2">3. Health Data and Compliance</h2>
                        <p className="leading-relaxed mb-6">
                            As a provider of advanced medical optical technology, we adhere to HIPAA standards where applicable and international healthcare data regulations. No sensitive biometric or clinical data is shared with third parties without explicit, documented consent.
                        </p>
                    </section>

                    <section className="mb-12">
                        <h2 className="text-2xl font-bold text-[#003568] mb-6 border-b border-gray-100 pb-2">4. Your Rights</h2>
                        <p className="leading-relaxed mb-6">
                            You have the right to access, correct, or delete your personal data. Users in certain jurisdictions (e.g., California, EU) may have additional rights regarding data portability and the restriction of processing.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
