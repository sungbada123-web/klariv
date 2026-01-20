'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, Eye, Heart, Sun, Zap, Move, ArrowRight } from 'lucide-react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuConfig: Record<string, {
    intro: { title: string; desc: React.ReactNode; cta: string; ctaLink: string };
    columns: { title: string; items: { name: string; desc?: string; href: string; icon?: React.ReactNode }[] }[];
  }> = {
    'Products': {
      intro: {
        title: 'Product Center',
        desc: <>Precision Myopia Control technology.<br /><br />From defocus optics to pharmacological inhibition and AI training, we provide a holistic solution for juvenile vision health.</>,
        cta: 'View All Products',
        ctaLink: '/products'
      },
      columns: [
        {
          title: 'Optical & Pharma',
          items: [
            { name: 'ActivControl Lenses', desc: 'Defocus Soft Contact Lenses', href: '/products/activcontrol', icon: <Eye className="w-4 h-4" /> },
            { name: 'Klariv Atropine', desc: '0.01% Sustained-Release Gel', href: '/products/atropine', icon: <Heart className="w-4 h-4" /> },
          ]
        },
        {
          title: 'Therapy Devices',
          items: [
            { name: 'Red Light Instrument', desc: '650nm Light Therapy', href: '/products/redlight', icon: <Sun className="w-4 h-4" /> },
            { name: 'Smart Acupoint', desc: 'EMS Vision Stimulation', href: '/products/acupoint', icon: <Zap className="w-4 h-4" /> },
            { name: '3D Massage Mask', desc: 'Air Pressure Relief', href: '/products/massage', icon: <Move className="w-4 h-4" /> },
          ]
        }
      ]
    },
    'Solutions': {
      intro: {
        title: 'Integrated Pathways',
        desc: 'Tailored intervention strategies for every stage of myopia.',
        cta: 'View Solutions',
        ctaLink: '/solutions'
      },
      columns: [
        {
          title: 'By Environment',
          items: [
            { name: 'Home Care', desc: 'Daily therapeutic routines.', href: '/solutions' },
            { name: 'Clinical Intervention', desc: 'Professional medical treatments.', href: '/solutions' },
          ]
        },
        {
          title: 'Support',
          items: [
            { name: 'Service Center', href: '/service' },
            { name: 'Downloads', href: '/service' },
          ]
        }
      ]
    }
  };

  const navLinks = [
    { name: 'Products', href: '/products', hasMega: true },
    { name: 'Solutions', href: '/solutions', hasMega: true },
    { name: 'Science', href: '/science', hasMega: false },
    { name: 'About', href: '/about', hasMega: false },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm h-20' : 'bg-transparent h-24'}`}>
      <div className="container h-full flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="relative z-50 flex items-center gap-2">
          <div className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-[#003568]' : 'text-[#003568]'}`}>
            KLARIV<span className="text-[#179A97]">VISION</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative group"
              onMouseEnter={() => link.hasMega && setActiveMega(link.name)}
              onMouseLeave={() => setActiveMega(null)}
            >
              <Link
                href={link.href}
                className={`text-sm font-bold uppercase tracking-widest hover:text-[#179A97] transition-colors py-8 ${scrolled ? 'text-slate-700' : 'text-slate-700'}`}
              >
                {link.name}
              </Link>

              {/* Mega Menu */}
              {link.hasMega && activeMega === link.name && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[80vw] max-w-6xl pt-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-sm shadow-2xl border-t-2 border-[#179A97] p-10 grid grid-cols-12 gap-12"
                  >
                    <div className="col-span-3 border-r border-gray-100 pr-8">
                      <h3 className="text-2xl font-bold text-[#003568] mb-4">{menuConfig[link.name]?.intro.title}</h3>
                      <div className="text-gray-500 text-sm leading-relaxed mb-8">{menuConfig[link.name]?.intro.desc}</div>
                      <Link href={menuConfig[link.name]?.intro.ctaLink || '#'} className="text-[#179A97] font-bold uppercase text-xs tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                        {menuConfig[link.name]?.intro.cta} <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                    <div className="col-span-9 grid grid-cols-2 gap-12">
                      {menuConfig[link.name]?.columns.map((col, idx) => (
                        <div key={idx}>
                          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">{col.title}</h4>
                          <div className="space-y-6">
                            {col.items.map((item, i) => (
                              <Link key={i} href={item.href} className="flex items-start gap-4 group/item">
                                {item.icon && <div className="mt-1 text-gray-300 group-hover/item:text-[#179A97] transition-colors">{item.icon}</div>}
                                <div>
                                  <div className="font-bold text-[#003568] group-hover/item:text-[#179A97] transition-colors">{item.name}</div>
                                  {item.desc && <div className="text-xs text-gray-400 font-light mt-1">{item.desc}</div>}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <Link href="/contact" className="px-6 py-3 bg-[#179A97] text-white font-bold uppercase text-xs tracking-widest hover:bg-[#003568] transition-all rounded-[2px] shadow-sm">
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden relative z-50 text-[#003568]"
        >
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 bg-white z-40 flex flex-col pt-32 px-10"
            >
              <div className="flex flex-col gap-8">
                {navLinks.map(link => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="text-2xl font-bold text-[#003568]"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link href="/contact" onClick={() => setIsOpen(false)} className="text-xl font-medium text-[#179A97]">Contact Us</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </nav>
  );
}
