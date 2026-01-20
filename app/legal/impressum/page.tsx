'use client';

export default function ImpressumPage() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="container max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-[#003568] mb-4">Legal Notice</h1>
                    <div className="h-1 w-20 bg-[#179A97] mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-500 font-light leading-relaxed">
                    <section>
                        <h2 className="text-xl font-bold text-[#003568] mb-6">Corporate Identity</h2>
                        <p className="mb-8">
                            <strong className="text-[#003568]">Klariv Vision</strong><br />
                            Klariv Advanced Myopia Research Institute<br />
                            228 Hamilton Ave<br />
                            Palo Alto, CA 94301<br />
                            United States of America
                        </p>

                        <h2 className="text-xl font-bold text-[#003568] mb-6">Leadership</h2>
                        <p className="mb-8">
                            Board of Directors:<br />
                            Dr. Marcus Weber<br />
                            Sarah Chen
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-bold text-[#003568] mb-6">Contact Information</h2>
                        <p className="mb-8">
                            Email: contact@klariv.com<br />
                            Website: www.klariv.com
                        </p>

                        <h2 className="text-xl font-bold text-[#003568] mb-6">Regulatory Compliance</h2>
                        <p className="mb-8">
                            Klariv Vision operates under the stringent medical device regulations of the FDA and international quality standards. All digital interventions are subject to relevant software-as-a-medical-device (SaMD) protocols.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
