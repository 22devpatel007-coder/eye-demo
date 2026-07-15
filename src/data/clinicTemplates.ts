import { ClinicConfig } from '../types';

export const clinicConfig: ClinicConfig = {
    id: 'eye',
    clinicType: 'eye',
    displayName: 'Vanguard Ophthalmology & Laser Vision',
    brandName: 'Vanguard Eye',
    logoText: 'VanguardEye',
    tagline: 'Preserving Sight, Perfecting Vision',
    colors: {
      primary: 'bg-indigo-600',
      primaryHover: 'hover:bg-indigo-700',
      primaryText: 'text-indigo-600',
      primaryLight: 'bg-indigo-50',
      accent: 'text-cyan-600',
      accentLight: 'bg-cyan-50',
    },
    hero: {
      headline: 'World-Class Vision Correction & Ophthalmic Medicine',
      subheadline: 'Led by Dr. Arthur Chen, MD, Vanguard Eye Clinic utilizes advanced digital diagnostic mapping and precision micro-surgery to preserve, restore, and optimize your sight.',
      ctaPrimary: 'Schedule Vision Consultation',
      ctaSecondary: 'WhatsApp Consultation',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop',
    },
    doctor: {
      name: 'Dr. Arthur Chen, MD, FACS',
      qualification: 'Doctor of Medicine (Johns Hopkins University School of Medicine)',
      title: 'Chief Ophthalmic Surgeon & Vision Scientist',
      experienceYears: 18,
      specialization: 'Corneal Refractive Surgery (LASIK/SMILE) & Cataract Microsurgery',
      introduction: 'Dr. Arthur Chen is an acclaimed board-certified ophthalmic surgeon with over 18 years of specialized microsurgical practice. Dr. Chen has successfully performed more than 8,000 laser vision correction procedures. He is highly specialized in advanced SMILE and LASIK corrections, as well as premium multifocal lens implant surgeries for cataracts.',
      philosophy: 'Vision is our primary connection to the world. We combine meticulous safety checks with custom wavefront diagnostics to deliver surgery of unparalleled precision, ensuring the highest visual outcomes.',
      achievements: [
        'Fellow of the American College of Surgeons (FACS)',
        'Voted amongst "Best Ophthalmologists in North America" 2024',
        'Board Member of the International Society of Refractive Surgery'
      ],
      photoUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=800&auto=format&fit=crop',
    },
    services: [
      {
        id: 'e1',
        title: 'Advanced Refractive LASIK & SMILE',
        description: 'Pain-free, blade-free laser vision correction to permanently eliminate dependence on eyeglasses and contact lenses.',
        iconName: 'Eye'
      },
      {
        id: 'e2',
        title: 'Micro-Incision Cataract Surgery',
        description: 'Replacement of cloudy lenses with state-of-the-art multifocal premium intraocular lenses (IOLs) to restore multi-distance vision.',
        iconName: 'Sparkles'
      },
      {
        id: 'e3',
        title: 'Comprehensive Glaucoma Management',
        description: 'Advanced early optic-nerve imaging, pressure tracking, and micro-pulse laser procedures to prevent optical nerve damage.',
        iconName: 'ShieldCheck'
      },
      {
        id: 'e4',
        title: 'Medical Retina Treatments',
        description: 'Detailed diagnostic angiography and targeted therapies for macular degeneration, diabetic retinopathy, and retinal tears.',
        iconName: 'Activity'
      },
      {
        id: 'e5',
        title: 'Dry Eye Therapy & Tear Optimization',
        description: 'Therapeutic thermal pulsed expression and custom medical drops to resolve severe chronic dry eye symptoms permanently.',
        iconName: 'Droplet'
      },
      {
        id: 'e6',
        title: 'Pediatric Vision & Myopia Control',
        description: 'Specialized eye tracking exams and custom medical eye drops to slow down myopia progression in school-age children.',
        iconName: 'Smile'
      }
    ],
    whyChooseUs: [
      {
        id: 'ew1',
        title: 'Ultra-Precise Wavefront Diagnostics',
        description: 'We construct a customized 3D anatomical map of your cornea to program lasers with absolute structural matching.',
        iconName: 'Cpu'
      },
      {
        id: 'ew2',
        title: 'Blade-Free Micro-Surgical Suites',
        description: 'Equipped with ZEISS VisuMax and Alcon lasers, operating in a strictly controlled micro-filtered climate suite.',
        iconName: 'FileCheck'
      },
      {
        id: 'ew3',
        title: 'Elite Surgical Success Rates',
        description: 'Over 99.4% of our laser corrective patients achieve 20/20 vision or better, supported by comprehensive post-op follow-ups.',
        iconName: 'Activity'
      },
      {
        id: 'ew4',
        title: 'Lifelong Care Commitments',
        description: 'Our vision enhancement packages include continuous post-operative care reviews for 12 months for absolute patient peace of mind.',
        iconName: 'Heart'
      }
    ],
    testimonials: [
      {
        id: 'et1',
        name: 'Robert Vance',
        review: 'I had the SMILE procedure done by Dr. Chen last month. The surgery itself took less than ten minutes and was completely painless. The next morning, I woke up with 20/15 vision. No dry eyes, no halos. Absolute magic!',
        rating: 5,
        date: 'May 14, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop',
        tag: 'SMILE Laser Vision Correction'
      },
      {
        id: 'et2',
        name: 'Eleanor Higgins',
        review: 'Dr. Chen replaced my cataract-damaged lenses with premium multifocal implants. The transformation is extraordinary. I can read fine print and drive at night without spectacles for the first time in twenty years.',
        rating: 5,
        date: 'June 10, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop',
        tag: 'Multifocal Cataract Surgery'
      },
      {
        id: 'et3',
        name: 'Daniel Kim',
        review: 'Incredibly professional medical setup. They have diagnostic machinery I have never seen elsewhere. Dr. Chen is deeply methodical and spent forty minutes explaining the safety metrics of refractive corrections with me.',
        rating: 5,
        date: 'July 1, 2026',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop',
        tag: 'Comprehensive Vision Scan'
      }
    ],
    gallery: [
      {
        id: 'eg1',
        title: 'Precision Slit-Lamp Diagnostics',
        category: 'Equipment',
        imageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'eg2',
        title: 'Refractive Corneal Mapping Center',
        category: 'Treatment Room',
        imageUrl: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'eg3',
        title: 'Vanguard Patient Waiting Wing',
        category: 'Clinic',
        imageUrl: 'https://images.unsplash.com/photo-1629909615184-74f495363b67?q=80&w=600&auto=format&fit=crop'
      },
      {
        id: 'eg4',
        title: 'Corneal Thickness Assessment',
        category: 'Staff',
        imageUrl: 'https://plus.unsplash.com/premium_photo-1677333508737-6b6d642bc6d6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8ZXllJTIwZXhhbXxlbnwwfHwwfHx8MA%3D%3D'
      }
    ],
    contact: {
      phone: '+1 (555) 890-1234',
      email: 'vision@vanguardeye.com',
      address: '600 Medical Center Drive, Suite 100, Baltimore, MD 21201',
      workingHours: {
        weekdays: 'Monday - Friday: 8:00 AM - 5:00 PM',
        saturday: 'Saturday: 9:00 AM - 1:00 PM',
        sunday: 'Sunday: Closed'
      },
      whatsappNumber: '15558901234',
      mapEmbedUrlUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.0298758804!2d-73.9822452!3d40.7613621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ1JzQxLjAiTiA3M8KwNTgnNTYuMCJX!5e0!3m2!1sen!2sus!4v1234567890'
    }
  };