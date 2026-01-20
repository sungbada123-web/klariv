'use client';

import Link from 'next/link';
import { Shield, FileText, Lock, Globe } from 'lucide-react';

export default function LegalHub() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="container max-w-4xl">
        <h1 className="text-4xl font-bold text-[#003568] mb-12 text-center">Legal Information</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <Link href="#" className="group p-8 border border-gray-100 rounded-[16px] hover:shadow-lg transition-all bg-gray-50">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full mb-6 group-hover:bg-[#003568] group-hover:text-white transition-colors shadow-sm">
              <Globe className="w-6 h-6 text-[#003568] group-hover:text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#003568] mb-2">Impressum</h2>
            <p className="text-gray-500 font-light text-sm">
              Corporate information, registration details, and responsible entities per German Telemedia Act.
            </p>
          </Link>

          <Link href="#" className="group p-8 border border-gray-100 rounded-[16px] hover:shadow-lg transition-all bg-gray-50">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full mb-6 group-hover:bg-[#003568] group-hover:text-white transition-colors shadow-sm">
              <FileText className="w-6 h-6 text-[#003568] group-hover:text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#003568] mb-2">Terms of Service</h2>
            <p className="text-gray-500 font-light text-sm">
              General terms and conditions for using our website and digital services.
            </p>
          </Link>

          <Link href="#" className="group p-8 border border-gray-100 rounded-[16px] hover:shadow-lg transition-all bg-gray-50">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full mb-6 group-hover:bg-[#003568] group-hover:text-white transition-colors shadow-sm">
              <Shield className="w-6 h-6 text-[#003568] group-hover:text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#003568] mb-2">Privacy Policy</h2>
            <p className="text-gray-500 font-light text-sm">
              How we collect, store, and protect your personal data (GDPR compliant).
            </p>
          </Link>

          <Link href="#" className="group p-8 border border-gray-100 rounded-[16px] hover:shadow-lg transition-all bg-gray-50">
            <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full mb-6 group-hover:bg-[#003568] group-hover:text-white transition-colors shadow-sm">
              <Lock className="w-6 h-6 text-[#003568] group-hover:text-white" />
            </div>
            <h2 className="text-xl font-bold text-[#003568] mb-2">Cookie Settings</h2>
            <p className="text-gray-500 font-light text-sm">
              Manage your preferences for tracking and analytical cookies.
            </p>
          </Link>

        </div>
      </div>
    </div>
  );
}
