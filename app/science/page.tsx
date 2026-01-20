'use client';

import { motion } from 'framer-motion';
import { Microscope, Activity, FileText, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function SciencePage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* 1. HERO */}
      <section className="py-32 bg-[#F8FAFC]">
        <div className="container text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-[#0066CC] text-xs font-bold uppercase tracking-widest mb-8 border border-gray-100 rounded-[2px]">
            <Microscope className="w-3 h-3" />
            Research & Development
          </div>
          <h1 className="text-6xl font-bold text-[#003568] mb-8">The Science of <br /><span className="text-[#179A97]">Myopia Control</span></h1>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            Understanding the mechanisms behind axial elongation and how our dual-action interventions halt progression.
          </p>
        </div>
      </section>

      {/* 2. MECHANISM */}
      <section className="py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl font-bold text-[#003568] mb-6">Peripheral Hyperopic Defocus</h2>
              <p className="text-gray-500 mb-6 leading-relaxed">
                Conventional corrective lenses project images behind the retina in the periphery, which stimulates the eye to grow longer (myopia progression).
              </p>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Klariv ActivControl lenses use concentric rings to create <strong>Myopic Defocus</strong>—projecting peripheral light in front of the retina. This creates a stop signal for axial growth while maintaining clear central vision.
              </p>
              <div className="p-6 bg-[#F0F7FF] rounded-[8px] border-l-4 border-[#0066CC]">
                <h4 className="font-bold text-[#003568] mb-2">Clinical Efficacy</h4>
                <p className="text-sm text-[#0066CC]">Two-year multi-center RCTs showed a 62% reduction in myopia progression compared to single-vision lenses.</p>
              </div>
            </div>
            <div className="order-1 lg:order-2 h-[400px] bg-white rounded-[24px] overflow-hidden flex items-center justify-center border border-gray-100 relative">
              <Image
                src="/images/klariv/science_defocus_diagram_1768919595616.png"
                alt="Myopic Defocus Diagram"
                fill
                className="object-contain p-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. PUBLICATIONS */}
      <section className="py-24 bg-gray-50 border-t border-gray-100">
        <div className="container">
          <h2 className="text-4xl font-bold mb-16 text-center text-[#003568]">Selected Publications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Efficacy of Defocus Incorporated Soft Contact Lenses', journal: 'Ophthalmology & Visual Science', year: '2023', author: 'Klariv Research Group' },
              { title: 'Combined Therapy: Orthokeratology vs. Low-Dose Atropine', journal: 'Journal of Myopia Control', year: '2022', author: 'Weber et al.' },
              { title: '650nm Red Light Therapy: A Safety Profile', journal: 'Photomedicine Review', year: '2023', author: 'Li et al.' },
              { title: 'Accommodative Micro-fluctuations in Juvenile Myopia', journal: 'Vision Research', year: '2021', author: 'Chen & Associates' }
            ].map((pub, i) => (
              <div key={i} className="bg-white p-8 rounded-[8px] border border-gray-100 hover:border-[#179A97] hover:shadow-xl transition-all cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <FileText className="w-6 h-6 text-[#179A97]" />
                  <span className="text-sm font-bold text-gray-300">{pub.year}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-[#003568] group-hover:text-[#179A97] transition-colors">{pub.title}</h3>
                <p className="text-sm text-gray-400 italic font-light">{pub.journal} - {pub.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
