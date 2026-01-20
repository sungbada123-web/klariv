'use client';

import { motion } from 'framer-motion';
import { Home, Stethoscope, ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white pt-20">

      {/* 1. HERO */}
      <section className="relative py-32 bg-[#F0F7FF] overflow-hidden">
        <div className="container relative z-10 flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-xl lg:w-1/2"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-[#0066CC] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px] shadow-sm">
              <MapPin className="w-3 h-3" />
              Integrated Pathways
            </div>
            <h1 className="text-6xl font-bold text-[#003568] mb-8 leading-tight">
              Comprehensive <br />
              <span className="text-[#179A97]">Myopia Management.</span>
            </h1>
            <p className="text-xl text-[#5A6A85] font-light leading-relaxed mb-8">
              From clinical prescriptions to home-based therapy, Klariv provides end-to-end solutions for controlling juvenile myopia progression.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative h-[400px] w-full bg-white rounded-lg overflow-hidden shadow-2xl"
          >
            <Image
              src="/images/klariv/solutions_clinic_hero_1768919639278.png"
              alt="Aesthetics of a Modern Clinic"
              fill
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. PATHWAYS */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

            {/* Pathway 1: Clinical */}
            <div className="group border border-gray-100 rounded-[24px] p-12 hover:shadow-2xl transition-all duration-500 bg-white">
              <div className="w-16 h-16 bg-[#E1F5FE] text-[#0066CC] flex items-center justify-center rounded-[16px] mb-8 group-hover:bg-[#0066CC] group-hover:text-white transition-colors">
                <Stethoscope className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-[#003568] mb-6">Clinical Intervention</h2>
              <p className="text-gray-500 font-medium leading-relaxed mb-8">
                Professional-grade tools for optometrists and ophthalmologists. Our ActivControl lenses and Atropine gel require precise prescription and monitoring.
              </p>
              <ul className="space-y-4 mb-10">
                {['ActivControl Defocus Lenses', '0.01% Atropine Gel', 'Axial Length Monitoring'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#003568]">
                    <CheckCircle2 className="w-5 h-5 text-[#179A97]" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/products" className="inline-flex items-center gap-2 text-[#0066CC] font-bold uppercase tracking-wider hover:gap-4 transition-all">
                View Clinical Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pathway 2: Home Care */}
            <div className="group border border-gray-100 rounded-[24px] p-12 hover:shadow-2xl transition-all duration-500 bg-white">
              <div className="w-16 h-16 bg-[#FFF8F0] text-[#FF7F00] flex items-center justify-center rounded-[16px] mb-8 group-hover:bg-[#FF7F00] group-hover:text-white transition-colors">
                <Home className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold text-[#003568] mb-6">Home Care</h2>
              <p className="text-gray-500 font-medium leading-relaxed mb-8">
                Daily therapeutic routines to support clinical treatment. Devices designed for easy, safe use by children and parents at home.
              </p>
              <ul className="space-y-4 mb-10">
                {['Red Light Therapy', 'Smart Acupoint Stimulation', '3D Eye Massage'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-[#003568]">
                    <CheckCircle2 className="w-5 h-5 text-[#FF7F00]" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/products" className="inline-flex items-center gap-2 text-[#FF7F00] font-bold uppercase tracking-wider hover:gap-4 transition-all">
                View Home Devices <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* 3. CTA */}
      <section className="py-32 bg-gray-50 border-t border-gray-100 text-center">
        <div className="container">
          <h2 className="text-4xl font-bold mb-8 text-[#003568]">Ready to define your vision care strategy?</h2>
          <p className="text-gray-500 text-xl font-light mb-12 max-w-2xl mx-auto">
            Whether you are a clinic looking to expand your myopia management portfolio or a parent seeking the best for your child.
          </p>
          <Link href="/contact" className="px-10 py-5 bg-[#003568] text-white font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#179A97] transition-all shadow-lg">
            Get in Touch
          </Link>
        </div>
      </section>

    </div>
  );
}
