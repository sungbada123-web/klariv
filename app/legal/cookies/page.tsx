'use client';

export default function CookiesPage() {
    return (
        <div className="min-h-screen bg-white pt-32 pb-20">
            <div className="container max-w-4xl">
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-[#003568] mb-4">Cookie Policy</h1>
                    <div className="h-1 w-20 bg-[#179A97] mx-auto"></div>
                </div>

                <div className="prose prose-lg max-w-none prose-headings:text-[#003568] prose-p:text-gray-500">
                    <p className="text-sm font-bold uppercase tracking-widest text-[#179A97] mb-8">Effective Date: January 20, 2026</p>
                    <p className="text-xl font-light leading-relaxed mb-12">Klariv Vision uses cookies to enhance your browsing experience, analyze site traffic, and personalize content. By using our website, you consent to our use of cookies in accordance with this policy.</p>

                    <h2 className="text-2xl font-bold mt-12 mb-6 text-[#003568]">1. What are Cookies?</h2>
                    <p>Cookies are small text files that are stored on your device when you visit a website. They help the website remember your preferences and improve your user experience.</p>

                    <h2 className="text-2xl font-bold mt-12 mb-6 text-[#003568]">2. Types of Cookies We Use</h2>
                    <ul className="space-y-4">
                        <li><strong>Essential Cookies:</strong> Necessary for the website to function, such as session management and security.</li>
                        <li><strong>Analytical Cookies:</strong> Help us understand how visitors interact with our website by collecting anonymous data.</li>
                        <li><strong>Functional Cookies:</strong> Allow the website to remember choices you make (such as language) to provide enhanced features.</li>
                    </ul>

                    <h2 className="text-2xl font-bold mt-12 mb-6 text-[#003568]">3. Managing Cookies</h2>
                    <p>You can control and manage cookies through your browser settings. Please note that disabling certain cookies may affect the functionality of our website.</p>
                </div>
            </div>
        </div>
    );
}
