import Link from 'next/link';
import Image from 'next/image';
import { Eye, Heart, Sun, Zap, ArrowRight } from 'lucide-react';
import HeroCarousel from './components/HeroCarousel';
import ProductMatrix from './components/ProductMatrix';

export default function Home() {
    return (
        <div className="min-h-screen bg-white">
            <HeroCarousel />
            {/* Quick Access Core Tech */}
            <section className="py-24 bg-white relative z-10 -mt-20">
                <div className="container">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {
                            [
                                {
                                    title: 'Optical Correction',
                                    icon: <Eye className="w-8 h-8" />,
                                    desc: 'FDA-cleared defocus soft lenses.',
                                    href: '/products/activcontrol',
                                    color: 'text-[#003568]'
                                },
                                {
                                    title: 'Pharmacology',
                                    icon: <Heart className="w-8 h-8" />,
                                    desc: '0.01% sustained-release Atropine.',
                                    href: '/products/atropine',
                                    color: 'text-[#179A97]'
                                },
                                {
                                    title: 'Light Therapy',
                                    icon: <Sun className="w-8 h-8" />,
                                    desc: '650nm Red Light Instrument.',
                                    href: '/products/redlight',
                                    color: 'text-[#FF4444]'
                                },
                                {
                                    title: 'Vision Training',
                                    icon: <Zap className="w-8 h-8" />,
                                    desc: 'Smart Acupoint Stimulation.',
                                    href: '/products/acupoint',
                                    color: 'text-[#4FD1C5]'
                                },
                            ].map((item, index) => (
                                <Link key={index} href={item.href} className="group bg-white p-8 shadow-xl rounded-[4px] hover:-translate-y-2 transition-transform duration-300 border-t-4 border-transparent hover:border-[#179A97]">
                                    <div className={`mb-6 ${item.color}`}>{item.icon}</div>
                                    <h3 className="text-xl font-bold text-[#003568] mb-3">{item.title}</h3>
                                    <p className="text-gray-500 font-light text-sm mb-6">{item.desc}</p>
                                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#003568] group-hover:gap-4 transition-all">
                                        Learn More <ArrowRight className="w-3 h-3" />
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                </div>
            </section>

            {/* Feature Product: ActivControl */}
            <section className="py-32 overflow-hidden">
                <div className="container">
                    <div className="flex flex-col lg:flex-row items-center gap-20">
                        <div className="w-full lg:w-1/2 relative">
                            <div className="absolute top-0 left-0 w-full h-full bg-[#E1F5FE] rounded-full blur-[100px] opacity-50 -z-10"></div>
                            <Image
                                src="/images/klariv/activcontrol_feature_macro_1768916272927.png"
                                alt="ActivControl Lenses"
                                width={600}
                                height={600}
                                className="object-cover rounded-full drop-shadow-2xl hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E1F5FE] text-[#0066CC] text-xs font-bold uppercase tracking-widest mb-8 rounded-[2px]">
                                <Eye className="w-3 h-3" />
                                Optical Innovation
                            </div>
                            <h2 className="text-5xl lg:text-6xl font-bold text-[#003568] mb-8 leading-tight">
                                ActivControl™ <br />
                                <span className="text-[#179A97] font-light">Defocus Technology.</span>
                            </h2>
                            <p className="text-xl text-gray-500 font-light mb-10 leading-relaxed">
                                The dual-focus optical design creates myopic defocus on the peripheral retina, effectively slowing axial elongation while providing clear central vision.
                            </p>
                            <div className="flex gap-6">
                                <Link href="/products/activcontrol" className="px-8 py-4 bg-[#003568] text-white font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#179A97] transition-all">
                                    Explore Lens
                                </Link>
                                <Link href="/science" className="px-8 py-4 border border-[#003568] text-[#003568] font-bold uppercase tracking-widest rounded-[2px] hover:bg-[#003568] hover:text-white transition-all">
                                    Clinical Data
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ProductMatrix />

        </div>
    );
}
