'use client';

import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white pt-20">

      {/* 1. HERO - Map Visual */}
      <section className="relative h-[400px] bg-gray-50 overflow-hidden">
        <Image
          src="/images/klariv/contact_global_map_1768919684686.png"
          alt="Global Connectivity"
          fill
          className="object-cover opacity-10 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent"></div>
        <div className="container relative z-10 h-full flex flex-col justify-end pb-16">
          <h1 className="text-6xl font-bold text-[#003568] mb-4">Contact Us</h1>
          <p className="text-xl text-gray-500 font-light max-w-2xl">
            Our global team is ready to assist you. Reach out for clinical inquiries, partnership opportunities, or patient support.
          </p>
        </div>
      </section>

      {/* 2. CONTACT GRID */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

            {/* Contact Info */}
            <div className="space-y-16">
              <div>
                <h3 className="text-2xl font-bold text-[#003568] mb-8 flex items-center gap-3">
                  <GlobeIcon className="w-6 h-6 text-[#179A97]" /> Harvard/Stanford Research HQ
                </h3>
                <div className="pl-9 space-y-4 text-gray-500">
                  <div className="font-bold text-[#003568]">Klariv Advanced Research Institute</div>
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-[#179A97] shrink-0" />
                    <span>228 Hamilton Ave<br />Palo Alto, CA 94301, USA</span>
                  </div>
                  <div className="flex gap-4">
                    <Mail className="w-5 h-5 text-[#179A97] shrink-0" />
                    <span>contact@klariv.com</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-16">
                <h3 className="text-2xl font-bold text-[#003568] mb-8 flex items-center gap-3">
                  <GlobeIcon className="w-6 h-6 text-[#179A97]" /> APAC Strategic Hub
                </h3>
                <div className="pl-9 space-y-4 text-gray-500">
                  <div className="font-bold text-[#003568]">Klariv (Hainan) Technology Co., Ltd.</div>
                  <div className="flex gap-4">
                    <MapPin className="w-5 h-5 text-[#179A97] shrink-0" />
                    <span>Boao Lecheng International Medical Zone<br />Qionghai, Hainan, China</span>
                  </div>
                  <div className="flex gap-4">
                    <Clock className="w-5 h-5 text-[#179A97] shrink-0" />
                    <span>Mon-Fri: 9:00 - 18:00 (CST)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="bg-[#F8FAFC] p-10 rounded-[4px] border border-gray-100">
              <h3 className="text-2xl font-bold text-[#003568] mb-8">Send a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 gap-6">
                  <input type="text" placeholder="Full Name" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-[#179A97] outline-none transition-colors" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-[#179A97] outline-none transition-colors" />
                  <select className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-[#179A97] outline-none transition-colors text-gray-500">
                    <option>I am a...</option>
                    <option>Patient / Parent</option>
                    <option>Eye Care Professional</option>
                    <option>Distributor</option>
                  </select>
                  <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-3 bg-white border border-gray-200 focus:border-[#179A97] outline-none transition-colors"></textarea>
                </div>
                <button className="w-full py-4 bg-[#179A97] text-white font-bold uppercase tracking-widest hover:bg-[#003568] transition-all shadow-md">
                  Submit Inquiry
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
  )
}
