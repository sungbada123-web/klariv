'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Globe, Heart, CheckCircle2 } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white pt-20">

      {/* 1. HERO - US-Based Innovation */}
      <section className="relative py-32 overflow-hidden">
        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E1F5FE] text-[#0066CC] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px]">
              <Globe className="w-3 h-3" />
              US-Based Innovation. Global Impact.
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold font-sans text-[#003568] mb-12 tracking-tight">
              Klariv Advanced <br />
              <span className="text-[#179A97] italic">Research Institute.</span>
            </h1>
            <p className="text-2xl text-[#5A6A85] font-light leading-relaxed max-w-2xl">
              Born in Palo Alto, our institute is led by a team of scientists from <span className="font-semibold text-[#003568]">Stanford and MIT</span>, dedicated to reversing the myopia epidemic through cutting-edge optical and pharmacological breakthroughs.
            </p>
          </motion.div>
        </div>

        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-[#F0F7FF] to-transparent -z-10"></div>
      </section>

      {/* 2. STATS & IMPACT */}
      <section className="py-24 bg-gray-50 text-[#003568]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-gray-200 pt-16">
            <div>
              <div className="text-6xl font-bold text-[#179A97] mb-2 font-mono">2024</div>
              <div className="text-sm font-bold uppercase tracking-widest text-[#003568]/50">Founded</div>
              <p className="mt-4 text-[#003568]/70 font-light">Combining decades of ophthalmic research into a unified brand.</p>
            </div>
            <div>
              <div className="text-6xl font-bold text-[#179A97] mb-2 font-mono">62%</div>
              <div className="text-sm font-bold uppercase tracking-widest text-[#003568]/50">Efficacy</div>
              <p className="mt-4 text-[#003568]/70 font-light">Average reduction in myopia progression in our multi-center clinical trials.</p>
            </div>
            <div>
              <div className="text-6xl font-bold text-[#179A97] mb-2 font-mono">HAINAN</div>
              <div className="text-sm font-bold uppercase tracking-widest text-[#003568]/50">Global Hub</div>
              <p className="mt-4 text-[#003568]/70 font-light">Leveraging the Boao Lecheng International Medical Tourism Pilot Zone for early access.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDERS / LEADERSHIP (Using Team Images) */}
      <section className="py-32">
        <div className="container">
          <div className="text-center mb-24">
            <h2 className="text-4xl font-bold text-[#003568] mb-6">Ivy League Heritage</h2>
            <p className="text-xl text-gray-500 font-light max-w-2xl mx-auto">
              Our multidisciplinary team combines clinical excellence with silicon-valley speed, featuring expertise from the world's most prestigious vision research centers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Dr. Marcus Weber', role: 'Head of Clinical Research', alumni: 'Stanford University', img: '/images/klariv/team_scientist_lead_1768916481234.png', desc: 'Expert in non-invasive myopic defocus. Leading our longitudinal clinical studies.' },
              { name: 'Sarah Chen, MBA', role: 'Global CEO', alumni: 'MIT Sloan', img: '/images/klariv/team_ceo_lead_1768916450694.png', desc: 'Driving the mission to bridge world-class optical tech with pediatric healthcare.' },
              { name: 'Dr. James Li', role: 'Chief Technologist', alumni: 'UC Berkeley', img: '/images/klariv/team_rd_lead_1768916504390.png', desc: 'Specialist in semiconductor-based red light therapy and AI-driven monitoring.' }
            ].map((member, i) => (
              <div key={i} className="group p-8 border border-gray-100 rounded-[2px] hover:shadow-xl transition-all">
                <div className="relative h-[400px] mb-8 bg-gray-50 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 rounded-[2px]">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="text-2xl font-bold text-[#003568]">{member.name}</h3>
                <div className="flex flex-col gap-1 mb-6">
                  <div className="text-[#179A97] font-bold text-xs uppercase tracking-widest">{member.role}</div>
                  <div className="text-gray-400 text-[10px] uppercase tracking-tighter font-medium">{member.alumni}</div>
                </div>
                <p className="text-gray-500 font-light text-sm leading-relaxed">{member.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPANSION TO CHINA */}
      <section className="py-32 bg-[#F0F9FF] border-y border-blue-50">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <div className="text-[#179A97] font-bold tracking-widest uppercase mb-4 text-sm">Future is Now</div>
              <h2 className="text-4xl lg:text-5xl font-bold text-[#003568] mb-8 leading-tight">
                Bringing US Innovation <br />
                <span className="text-[#179A97]">to the Children of China.</span>
              </h2>
              <p className="text-lg text-gray-500 font-light mb-8 leading-relaxed">
                Recognizing China as the epicenter of the myopia crisis, Klariv is fast-tracking the deployment of our advanced medical suite to Tier-1 cities and the Boao Lecheng International Medical Zone.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                  'Pilot trials in collaboration with top Chinese Ophthalmic Centers.',
                  'Localization of AI monitoring for parent-teacher coordination.',
                  'Strategic partnership for safe pharmacological distribution.'
                ].map((item, i) => (
                  <li key={i} className="flex gap-3 text-gray-600 font-light">
                    <CheckCircle2 className="w-5 h-5 text-[#179A97] shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 relative h-[500px] w-full bg-white rounded-lg shadow-2xl border border-gray-100 overflow-hidden">
              <Image
                src="/images/klariv/solutions_clinic_hero_1768919639278.png"
                alt="China Expansion Vision"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. MISSION */}
      <section className="py-32 bg-[#F9FAFB]">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-16 h-16 text-[#FF4444] mx-auto mb-10" />
            <h2 className="text-5xl font-light text-[#003568] mb-12 leading-tight">
              "To ensure that every child has the opportunity to see the world clearly, free from the limitations of high myopia."
            </h2>
            <Link href="/contact" className="inline-flex items-center gap-2 px-10 py-5 bg-[#179A97] text-white font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#003568] transition-all shadow-lg">
              Join Our Mission <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
