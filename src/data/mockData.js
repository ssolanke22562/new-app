export const CLINIC_INFO = {
  name: "Dr. Patil's Centre of Advance Dentistry",
  tagline: "Your Smile, Our Priority",
  doctorName: "Dr. Ganesh Janjal",
  qualifications: "B.D.S., M.D.S. (Oral & Maxillofacial Surgery)",
  experienceYears: 12,
  patientsTreated: "5,000+",
  successRate: "99%",
  googleRating: 4.9,
  totalReviews: 540,
  phone: "+91 98765 43210",
  emergencyPhone: "+91 98765 00000",
  whatsapp: "+919876543210",
  email: "contact@advancedentistry.in",
  coordinates: {
    latitude: 19.8665247,
    longitude: 75.3409493
  },
  address: "Plot No. 14, Near Kranti Chowk, Opposite City Mall, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra 431001",
  bio: "Dr. Ganesh Janjal is a renowned Dental Surgeon & Implantologist at Dr. Patil's Centre of Advance Dentistry with over 12 years of specialized clinical expertise in advanced root canal therapy, painless dental implantations, and cosmetic smile transformations. Honored with national dental excellence awards, Dr. Janjal is committed to clinical precision, ultra-hygienic sterilization, and patient-first compassionate care.",
  certifications: [
    "Certified Implantologist (ICOI, USA)",
    "Fellow in Microscopic Endodontics",
    "Member of Indian Dental Association (IDA)",
    "Certified Digital Smile Design Specialist"
  ],
  workingHours: [
    { day: "Monday - Saturday", time: "09:00 AM - 08:30 PM", isToday: true },
    { day: "Sunday", time: "10:00 AM - 02:00 PM (Emergency Only)", isToday: false }
  ]
};

export const SERVICES = [
  {
    id: "general-dentistry",
    title: "General Dentistry & Checkups",
    shortDesc: "Routine oral checkups, digital X-rays, scaling & deep tooth cleaning.",
    iconName: "Stethoscope",
    category: "General",
    priceRange: "₹500 - ₹1,500",
    duration: "30 - 45 mins",
    details: "Comprehensive preventive dentistry including ultrasonic plaque removal, cavity screening, fluoridation, and personalized oral hygiene counseling.",
    benefits: ["Prevents gum disease", "Early cavity detection", "Painless ultrasonic scaling"],
    faqs: [
      { q: "How often should I get a scaling done?", a: "We recommend a professional dental checkup and cleaning every 6 months." }
    ]
  },
  {
    id: "root-canal",
    title: "Single-Seating Root Canal",
    shortDesc: "Painless computerized endodontic therapy under local anesthesia.",
    iconName: "Activity",
    category: "Endodontics",
    priceRange: "₹3,500 - ₹6,000",
    duration: "45 - 60 mins",
    details: "Preserve your natural tooth with painless rotary endodontic treatment. Advanced apex locators and digital imaging guarantee zero discomfort.",
    benefits: ["Save natural tooth structure", "100% painless single visit", "High success rate"],
    faqs: [
      {
        q: "Is Root Canal treatment painful?",
        a: "Not at Dr. Patil's Centre of Advance Dentistry! We use modern localized anesthesia and computerized endodontics."
      }
    ]
  },
  {
    id: "braces-orthodontics",
    title: "Braces & Invisible Aligners",
    shortDesc: "Clear Invisalign aligners & ceramic braces for flawless alignment.",
    iconName: "Smile",
    category: "Orthodontics",
    priceRange: "₹25,000 - ₹85,000",
    duration: "6 - 18 months",
    details: "Transform crooked teeth and overbites using 3D digital intraoral scan planning, ceramic aesthetic braces, or 100% invisible clear aligners.",
    benefits: ["Discrete clear aligners", "Digital 3D preview of smile", "Easy monthly EMI plans"],
    faqs: [
      { q: "Can adults get clear aligners?", a: "Yes! Clear aligners work fantastically well for adults of any age." }
    ]
  },
  {
    id: "dental-implants",
    title: "Painless Dental Implants",
    shortDesc: "Permanent, natural-looking titanium tooth replacements.",
    iconName: "ShieldCheck",
    category: "Surgical",
    priceRange: "₹18,000 - ₹35,000",
    duration: "45 mins per implant",
    details: "Restore missing teeth permanently with German & Swiss titanium implants. Feels, functions, and looks exactly like natural teeth.",
    benefits: ["Lifetime durability", "Preserves jawbone density", "Chew effortlessly"],
    faqs: [
      { q: "How long do implants last?", a: "Dental implants can last a lifetime with proper oral hygiene care." }
    ]
  },
  {
    id: "teeth-whitening",
    title: "Cosmetic Teeth Whitening",
    shortDesc: "In-office laser whitening bringing teeth 4-8 shades brighter.",
    iconName: "Sparkles",
    category: "Cosmetic",
    priceRange: "₹4,500 - ₹9,000",
    duration: "45 mins",
    details: "Remove years of coffee, tea, and stain buildup in less than an hour with cold-light laser whitening technology.",
    benefits: ["Immediate visible results", "Enamel-safe light technology", "Long-lasting shade enhancement"],
    faqs: [
      { q: "Will whitening damage my enamel?", a: "No, our clinical grade LED cold-light procedure is 100% enamel safe." }
    ]
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric & Child Dentistry",
    shortDesc: "Child-friendly dental care, pit & fissure sealants, cavity protection.",
    iconName: "Heart",
    category: "Pediatric",
    priceRange: "₹600 - ₹2,500",
    duration: "30 mins",
    details: "Stress-free, gentle dental experience designed specially for young children. Space maintainers, fluoride therapy, and tooth protection.",
    benefits: ["Fear-free environment", "Preventive fissure sealants", "Habit breaking appliances"],
    faqs: [
      { q: "When should a child visit the dentist for the first time?", a: "By their first birthday or when their first tooth appears." }
    ]
  },
  {
    id: "oral-surgery",
    title: "Wisdom Tooth Removal & Surgery",
    shortDesc: "Gentle impact wisdom tooth extraction by specialist surgeons.",
    iconName: "Scissors",
    category: "Surgical",
    priceRange: "₹3,000 - ₹7,000",
    duration: "30 - 45 mins",
    details: "Surgical extraction of impacted, painful, or misaligned wisdom molars under micro-surgical precision.",
    benefits: ["Minimal post-op swelling", "Quick healing protocol", "Expert Maxillofacial surgeon"],
    faqs: [
      { q: "Is wisdom tooth removal necessary?", a: "Only if it is impacted, causing pain, overcrowding, or recurrent infections." }
    ]
  },
  {
    id: "dentures-bridges",
    title: "Crowns, Bridges & Dentures",
    shortDesc: "Zirconia ceramic crowns & flexible lightweight full dentures.",
    iconName: "Crown",
    category: "Prosthodontics",
    priceRange: "₹4,000 - ₹20,000",
    duration: "2 visits",
    details: "15-year warranty CAD/CAM Zirconia caps and natural aesthetic metal-free crowns crafted with German precision.",
    benefits: ["Metal-free aesthetics", "15-year warranty on Zirconia", "Custom color matched"],
    faqs: [
      { q: "Do dental crowns look natural?", a: "Yes! Zirconia crowns mimic natural translucent tooth enamel perfectly." }
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: "t1",
    name: "Snehal Kulkarni",
    age: 29,
    treatment: "Invisalign Clear Aligners",
    rating: 5,
    date: "July 2026",
    comment: "Dr. Ganesh Janjal completely transformed my confidence! I had crooked teeth but was reluctant to get metal braces. Clear aligners were smooth, invisible, and finished in 9 months!",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    verified: true
  },
  {
    id: "t2",
    name: "Rajeshwar Rao",
    age: 54,
    treatment: "Full Mouth Dental Implants",
    rating: 5,
    date: "June 2026",
    comment: "I lost 3 back molars and could not chew food properly. Dr. Janjal performed painless implant surgery. The entire process was smooth with zero pain post-procedure. Highly recommend Centre For Advance Dentistry!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    verified: true
  },
  {
    id: "t3",
    name: "Pooja Varma",
    age: 32,
    treatment: "Laser Teeth Whitening & Root Canal",
    rating: 5,
    date: "May 2026",
    comment: "I was extremely anxious about root canal treatment due to past bad experiences. Dr. Janjal is so gentle and skilled — single seating root canal took 40 mins and was 100% pain free!",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200",
    verified: true
  }
];

export const BEFORE_AFTER_CASES = [
  {
    id: "ba1",
    title: "Smile Makeover with Zirconia Veneers",
    category: "Cosmetic Dentistry",
    description: "Correction of discolored, fractured front teeth using 6 high-translucency Zirconia veneers.",
    beforeImg: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=500",
    afterImg: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=500"
  },
  {
    id: "ba2",
    title: "Clear Aligner Teeth Realignment",
    category: "Orthodontics",
    description: "Straightening crowded lower anterior teeth and fixing overbite over 8 months.",
    beforeImg: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=500",
    afterImg: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&q=80&w=500"
  }
];

export const CLINIC_GALLERY = [
  {
    id: "g1",
    title: "Reception & Reassuring Waiting Lounge",
    desc: "A calm, sterile, air-purified lounge designed for patient comfort.",
    url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g2",
    title: "Advanced Dental Treatment Suite",
    desc: "Equipped with Belmont ergonomic chairs, intraoral cameras & micro-endodontic display.",
    url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g3",
    title: "Class B Autoclave Sterilization Hub",
    desc: "Strict 7-step sterilization protocol ensuring 100% infection prevention.",
    url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "g4",
    title: "Digital 3D Intraoral Scanner",
    desc: "Impression-free 3D digital jaw modeling for instant CAD crown fabrication.",
    url: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800"
  }
];

export const BLOG_POSTS = [
  {
    id: "b1",
    title: "5 Painless Ways to Prevent Root Canals & Tooth Decay",
    category: "Oral Care Tips",
    readTime: "4 min read",
    date: "Aug 2026",
    summary: "Discover daily brushing techniques, interdental flossing tips, and enamel-reinforcing foods recommended by Dr. Ganesh Janjal.",
    content: "Maintaining healthy natural teeth starts with effective daily hygiene. Brushing twice daily with fluoride toothpaste for 2 full minutes removes micro-plaque before it hardens into tartar..."
  },
  {
    id: "b2",
    title: "Clear Aligners vs Metal Braces: Which is Right For You?",
    category: "Orthodontics",
    readTime: "5 min read",
    date: "Jul 2026",
    summary: "A detailed comparison of treatment speed, comfort, diet freedom, and aesthetics between clear aligners and traditional braces.",
    content: "Modern orthodontics gives patients options that were unimaginable a decade ago. Clear aligners offer complete aesthetic freedom..."
  },
  {
    id: "b3",
    title: "Post-Dental Implant Recovery Guide: What to Expect",
    category: "Surgical",
    readTime: "3 min read",
    date: "Jun 2026",
    summary: "Essential care instructions for the first 48 hours following your dental implant procedure to ensure swift healing.",
    content: "Dental implant surgery has over a 98% success rate. Following proper post-op care like avoiding hot beverages in the first 24 hours ensures optimum osseo-integration..."
  }
];

export const FAQS = [
  {
    q: "Do you accept emergency dental walk-ins?",
    a: "Yes! Severe dental pain, bleeding, or fractured teeth are treated with top priority. Call our 24/7 hotline at +91 98765 00000 immediately."
  },
  {
    q: "Are treatment costs transparent and budget friendly?",
    a: "Absolutely. We provide a full written treatment estimate before starting any work. Easy 0% interest monthly EMI options are available for orthodontics & implants."
  },
  {
    q: "What safety protocols are followed for sterilization?",
    a: "We adhere strictly to WHO & IDA Class-B 7-step autoclave sterilization standards. All disposable items are opened fresh in front of the patient."
  },
  {
    q: "Where is Centre For Advance Dentistry located?",
    a: "Near Kranti Chowk, Chhatrapati Sambhajinagar (Aurangabad). Convenient parking and wheelchair access available."
  }
];
