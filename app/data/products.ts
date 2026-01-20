export interface Product {
    id: string;
    name: string;
    tagline: string;
    category: 'Optical' | 'Pharmacology' | 'Therapy' | 'Monitoring';
    description: string;
    features: string[];
    specs: { label: string; value: string }[];
    image: string;
    href: string;
    color: string;
    isNew?: boolean;
}

export const products: Product[] = [
    {
        id: 'activcontrol',
        name: 'ActivControl Lenses',
        tagline: 'Defocus Soft Contact Lenses',
        category: 'Optical',
        description: 'The world\'s leading dual-focus soft contact lens system. Engineered with proprietary optical defocus zones to effectively inhibit eyeball elongation.',
        features: [
            'Patented Dual-Focus Active Control',
            'Clinically Validated 3-Year Study',
            'High Oxygen Permeability',
            'NMPA & FDA Dual-Certified'
        ],
        specs: [
            { label: 'Type', value: 'Daily Disposable Soft' },
            { label: 'Material', value: 'Silicone Hydrogel' },
            { label: 'Efficacy', value: '62% Slowdown' },
            { label: 'Design', value: 'Concentric Defocus' }
        ],
        image: '/images/klariv/product_s001.png',
        href: '/products/activcontrol',
        color: '#0066CC',
        isNew: true
    },
    {
        id: 'atropine',
        name: 'Klariv Atropine',
        tagline: '0.01% Sustained-Release Gel',
        category: 'Pharmacology',
        description: 'Precision gel formulation designed to slow myopia with minimal side effects through Hainan FTP access.',
        features: [
            '0.01% Low Concentration',
            'Sustained Release Polymer',
            'Minimal Side Effects',
            'Hainan Special Access'
        ],
        specs: [
            { label: 'Concentration', value: '0.01% Atropine Sulfate' },
            { label: 'Form', value: 'Ophthalmic Gel' },
            { label: 'Access', value: 'Hainan Boao Zone' },
            { label: 'Volume', value: '5ml / Tube' }
        ],
        image: '/images/klariv/product_m001.png',
        href: '/products/atropine',
        color: '#FF7F00',
        isNew: true
    },
    {
        id: 'redlight',
        name: 'Red Light Instrument',
        tagline: '650nm Ciliary Training',
        category: 'Therapy',
        description: 'Combined laser therapy and ciliary muscle conditioning for integrated vision health management.',
        features: [
            '650nm Low-Level Laser',
            'Ciliary Muscle Conditioning',
            'AI training protocols',
            'Compact Home Design'
        ],
        specs: [
            { label: 'Wavelength', value: '650nm ± 10nm' },
            { label: 'Power', value: 'Class 3R Laser Product' },
            { label: 'Session', value: '3 Minutes / Eye' },
            { label: 'Safety', value: 'Auto-Stop Sensor' }
        ],
        image: '/images/klariv/hero_redlight.png',
        href: '/products/redlight',
        color: '#0066CC'
    },
    {
        id: 'acupoint',
        name: 'Smart Acupoint',
        tagline: 'Intelligent Vision Stimulation',
        category: 'Therapy',
        description: 'Wearable device utilizing EMS technology to stimulate key acupoints around the eyes to relieve fatigue.',
        features: [
            'EMS Micro-current',
            'Targeted Acupoint Map',
            'Portable Headset Design',
            'Adjustable Intensity'
        ],
        specs: [
            { label: 'Technology', value: 'TENS / EMS' },
            { label: 'Points', value: 'Jingming / Cuanzhu' },
            { label: 'Battery', value: 'Rechargeable Li-ion' },
            { label: 'Usage', value: '15 Mins / Day' }
        ],
        image: '/images/klariv/product_acupoint.png',
        href: '/products/acupoint',
        color: '#2D3748'
    },
    {
        id: 'massage',
        name: '3D Massage',
        tagline: 'Multi-Frequency Bio-Relief',
        category: 'Therapy',
        description: 'Advanced 3D eye massager with heat compression and vibration to improve ocular blood circulation.',
        features: [
            '42°C Constant Heat',
            'Multi-Frequency Vibro',
            'Air Pressure Massage',
            'Bluetooth Music'
        ],
        specs: [
            { label: 'Temp', value: '42°C ± 3°C' },
            { label: 'Modes', value: '5 Massage Modes' },
            { label: 'Material', value: 'Skin-Friendly Protein Leather' },
            { label: 'Design', value: '180° Foldable' }
        ],
        image: '/images/klariv/product_massage.png',
        href: '/products/massage',
        color: '#FF7F00'
    }
];
