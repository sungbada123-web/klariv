'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-[#003568] pt-24 pb-12 border-t border-gray-200">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">

          {/* Brand */}
          <div>
            <div className="text-2xl font-bold tracking-tighter mb-8">
              KLARIV<span className="text-[#179A97]">VISION</span>
            </div>
            <p className="text-gray-500 font-light leading-relaxed mb-8 text-sm">
              Pioneering evidence-based myopia control solutions. From advanced defocus optics to pharmacological interventions, we are dedicated to protecting the vision of the next generation.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 bg-[#003568]/5 flex items-center justify-center rounded-full hover:bg-[#179A97] hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></Link>
              <Link href="#" className="w-10 h-10 bg-[#003568]/5 flex items-center justify-center rounded-full hover:bg-[#179A97] hover:text-white transition-colors"><Twitter className="w-4 h-4" /></Link>
              <Link href="#" className="w-10 h-10 bg-[#003568]/5 flex items-center justify-center rounded-full hover:bg-[#179A97] hover:text-white transition-colors"><Instagram className="w-4 h-4" /></Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-8">Products</h4>
            <ul className="space-y-4 text-gray-500 font-light text-sm">
              <li><Link href="/products/activcontrol" className="hover:text-[#179A97] transition-colors">ActivControl Lenses</Link></li>
              <li><Link href="/products/atropine" className="hover:text-[#179A97] transition-colors">Klariv Atropine</Link></li>
              <li><Link href="/products/redlight" className="hover:text-[#179A97] transition-colors">Red Light Instrument</Link></li>
              <li><Link href="/products/acupoint" className="hover:text-[#179A97] transition-colors">Smart Acupoint</Link></li>
              <li><Link href="/products/massage" className="hover:text-[#179A97] transition-colors">3D Massage Mask</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-lg mb-8">Company</h4>
            <ul className="space-y-4 text-gray-500 font-light text-sm">
              <li><Link href="/about" className="hover:text-[#179A97] transition-colors">About Us</Link></li>
              <li><Link href="/science" className="hover:text-[#179A97] transition-colors">Science & Tech</Link></li>
              <li><Link href="/solutions" className="hover:text-[#179A97] transition-colors">Solutions</Link></li>
              <li><Link href="/contact" className="hover:text-[#179A97] transition-colors">Contact</Link></li>
              <li><Link href="/service" className="hover:text-[#179A97] transition-colors">Service & Support</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-8">Contact</h4>
            <div className="space-y-6 text-gray-500 font-light text-sm">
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

        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400 font-light tracking-wider uppercase">
          <div>© {new Date().getFullYear()} Klariv Vision. All rights reserved.</div>
          <div className="flex gap-8 mt-4 md:mt-0">
            <Link href="/legal/terms" className="hover:text-[#003568] transition-colors">Terms</Link>
            <Link href="/legal/datenschutz" className="hover:text-[#003568] transition-colors">Privacy</Link>
            <Link href="/legal/impressum" className="hover:text-[#003568] transition-colors">Impressum</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
