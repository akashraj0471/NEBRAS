import type { PhotoName } from "./photos";

export type Service = {
  slug: string;
  short: string;
  title: string;
  /** How a customer would describe the job */
  problem: string;
  photos: PhotoName[];
  line: string;
  intro: string[];
  listTitle: string;
  list: string[];
  reasons: string[];
};

export const services: Service[] = [
  {
    "slug": "air-conditioning",
    "short": "Air conditioning",
    "title": "Air Conditioning, Ventilation & Air Filtration Systems",
    "problem": "The AC isn't cooling properly",
    "photos": [
      "acCeilingUnit",
      "acFilter"
    ],
    "line": "Comfort you can feel. Air you can trust. Performance you can rely on.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide comprehensive air-conditioning, ventilation, and air filtration solutions designed to keep your property comfortable, well-ventilated, and efficiently maintained. We understand that a reliable indoor environment is essential for homes, offices, commercial spaces, warehouses, and other facilities—especially in the UAE climate.",
      "Our service covers the process from installation and inspection to maintenance, troubleshooting, cleaning, and system optimization, helping clients maintain dependable performance and reduce avoidable interruptions."
    ],
    "listTitle": "Our services include",
    "list": [
      "Air-conditioning system installation",
      "AC servicing & preventive maintenance",
      "AC troubleshooting & repair",
      "Ventilation system installation & maintenance",
      "Air filtration system installation & maintenance",
      "Air filters inspection & replacement",
      "AC duct inspection and maintenance",
      "Airflow and cooling performance checks",
      "Ventilation fan and related equipment maintenance",
      "System cleaning and performance optimization"
    ],
    "reasons": [
      "We focus on the complete system",
      "Preventive maintenance, not just emergency repairs",
      "Solutions based on your property",
      "Comfort & air quality in mind",
      "Efficiency-focused service",
      "Minimize business & lifestyle disruption",
      "Clear recommendations"
    ]
  },
  {
    "slug": "electrical",
    "short": "Electrical",
    "title": "Electrical Fitting and Fixture",
    "problem": "A socket, switch or light has stopped working",
    "photos": [
      "socket",
      "electricalTools"
    ],
    "line": "From minor faults to complete fixture care — reliable electrical maintenance you can trust.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide reliable repair and maintenance solutions for electrical fittings and fixtures in residential, commercial, and other properties. From everyday electrical accessories to lighting fixtures and faulty connections, our team focuses on identifying the cause of the problem and restoring proper functionality with care and precision.",
      "We understand that even a small electrical fault can cause inconvenience, affect productivity, or create safety concerns. Our approach is therefore focused not simply on replacing a faulty component, but on checking the condition of the fitting, identifying the underlying issue, and recommending the most appropriate solution."
    ],
    "listTitle": "Our electrical services include",
    "list": [
      "Light fittings & fixture repairs",
      "Switches & socket repairs/replacement",
      "Electrical connection issues",
      "Lighting installation & replacement",
      "Faulty or damaged fixtures",
      "Ceiling light & decorative fixture maintenance",
      "Electrical accessory replacement",
      "Minor electrical maintenance works",
      "Troubleshooting of common electrical fitting issues",
      "Routine electrical fixture inspection & maintenance"
    ],
    "reasons": [
      "We diagnose before we replace",
      "Safety comes first",
      "Solutions based on your property",
      "Quality focused workmanship",
      "Minimize disruption",
      "Transparent recommendations"
    ]
  },
  {
    "slug": "plumbing",
    "short": "Plumbing",
    "title": "Sanitary Installation and Pipe Repairing",
    "problem": "There's a leak or a blocked drain",
    "photos": [
      "pipeFitting",
      "tapRepair"
    ],
    "line": "From the smallest leak to complete sanitary installation — reliable solutions, properly delivered.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional sanitary installation and pipe repair solutions for residential, commercial, and other properties across the UAE. We understand that plumbing and sanitary systems are essential to the daily operation of any property, and even a small leak, blockage, or faulty connection can quickly become a major inconvenience.",
      "Our approach goes beyond simply repairing what is visible. We focus on identifying the actual source of the problem, assessing the condition of the connected system, and providing the most appropriate solution to restore reliable operation."
    ],
    "listTitle": "Our services include",
    "list": [
      "Sanitary fixture installation & replacement",
      "Wash basin & sink installation",
      "WC/toilet installation & repair",
      "Shower & bathroom fixture installation",
      "Water supply pipe repair",
      "Drainage pipe repair",
      "Leaking pipe repair",
      "Damaged pipe replacement",
      "Blockage & drainage-related repairs",
      "Pipe connection & fitting works",
      "Bathroom & kitchen plumbing works",
      "General sanitary maintenance"
    ],
    "reasons": [
      "We identify the cause, not just the symptom",
      "Repair where practical",
      "Proper installation matters",
      "Leak prevention & attention to detail",
      "Solutions designed around your property",
      "Minimize disruption",
      "Clear & honest recommendations"
    ]
  },
  {
    "slug": "electromechanical",
    "short": "Pumps and motors",
    "title": "Electromechanical Equipment Installation and Maintenance",
    "problem": "A pump, motor or control panel is failing",
    "photos": [
      "controlPanel",
      "multimeter"
    ],
    "line": "Reliable equipment starts with the right installation and continues with the right maintenance.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional electro-mechanical equipment installation, servicing, troubleshooting, and maintenance solutions for residential, commercial, industrial, and facility environments.",
      "Electro-mechanical systems combine electrical and mechanical components, which means that proper installation and maintenance require more than simply connecting equipment. Our approach focuses on understanding how the equipment operates as a complete system, ensuring that components are properly installed, connected, tested, and maintained for dependable performance."
    ],
    "listTitle": "Our services include",
    "list": [
      "Electromechanical equipment installation",
      "Equipment inspection & servicing",
      "Preventive & corrective maintenance",
      "Electrical & mechanical troubleshooting",
      "Motors and related equipment",
      "Pumps and associated systems",
      "Ventilation & mechanical equipment",
      "Control panels and equipment connections",
      "Equipment replacement & upgrading",
      "Fault identification and corrective works",
      "Routine maintenance & performance checks"
    ],
    "reasons": [
      "We look at the complete system",
      "Installation with long-term performance in mind",
      "Preventive maintenance approach",
      "Practical troubleshooting",
      "Solutions based on your facility",
      "Minimize downtime",
      "Clear & professional recommendations"
    ]
  },
  {
    "slug": "painting",
    "short": "Painting",
    "title": "Painting Works",
    "problem": "The walls need repainting",
    "photos": [
      "interiorFitOut",
      "wallFinishing"
    ],
    "line": "We don’t just change the colour of your space — we create a finish you’re proud to see.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional painting solutions that go beyond simply applying a fresh coat of paint. We focus on surface preparation, colour consistency, clean application, detailed finishing, and lasting results to help transform and protect your property.",
      "Whether you are refreshing a single room, renovating an entire property, preparing a commercial space, or maintaining an existing facility, our team works around your requirements to deliver a finish that is clean, uniform, professional, and suited to the character of your space."
    ],
    "listTitle": "Our painting services",
    "list": [
      "Interior & exterior painting",
      "Residential painting",
      "Office & commercial painting",
      "Villa & apartment painting",
      "Feature walls & accent finishes",
      "Ceiling painting",
      "Repainting & colour changes",
      "Surface preparation & touch-ups",
      "Crack, minor damage & surface correction",
      "Decorative painting and finishing",
      "Maintenance painting works"
    ],
    "reasons": [
      "Preparation before painting",
      "Clean & even finish",
      "Colour & finish according to your space",
      "Attention to details",
      "Protection of your property",
      "Suitable solutions for every property",
      "Maintenance & repainting support"
    ]
  },
  {
    "slug": "plastering",
    "short": "Plaster",
    "title": "Plaster Works",
    "problem": "Plaster is cracked or damaged",
    "photos": [
      "plastering"
    ],
    "line": "A flawless finish begins with a surface prepared the right way.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional plastering solutions for residential, commercial, office, and other properties. We understand that plastering is more than simply covering a wall or ceiling—it creates the foundation for a smooth, durable, and visually appealing final finish.",
      "Our team focuses on proper surface preparation, accurate application, leveling, and finishing to create surfaces that are ready for painting, wallpaper, decorative finishes, or other interior works."
    ],
    "listTitle": "Our plastering services include",
    "list": [
      "Wall & ceiling plastering",
      "Internal & external plaster works",
      "Surface leveling & smoothing",
      "Crack and damaged plaster repair",
      "Re-plastering of existing surfaces",
      "Patchwork & localized repairs",
      "Ceiling plaster repairs",
      "Surface preparation before painting",
      "Renovation & refurbishment plaster works",
      "Decorative plaster finishing"
    ],
    "reasons": [
      "Surface preparation comes first",
      "Focus on level & uniformity",
      "Attention to cracks & damaged areas",
      "Smooth, ready-to-finish surfaces",
      "Solutions for new & existing properties",
      "Minimal disruption",
      "Quality over quick fixes"
    ]
  },
  {
    "slug": "tiling",
    "short": "Tiling",
    "title": "Floor and Wall Tiling Works",
    "problem": "Tiles are cracked or need replacing",
    "photos": [
      "floorTiling",
      "stoneTiling"
    ],
    "line": "Every tile aligned. Every detail finished. Every space made better.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional floor and wall tiling solutions for residential, commercial, and other properties. We understand that tiling is not simply about placing tiles—it is about achieving the right alignment, level, spacing, finishing, and overall appearance so that the completed surface looks refined and performs well over time.",
      "From a new installation to renovation or tile replacement, our team focuses on delivering a carefully finished surface that complements the design and functionality of your property."
    ],
    "listTitle": "Our tiling services",
    "list": [
      "Floor tile installation",
      "Wall tile installation",
      "Bathroom & kitchen tiling",
      "Villa & apartment tiling",
      "Commercial & office tiling",
      "Decorative & feature wall tiling",
      "Tile replacement & repair",
      "Damaged or cracked tile replacement",
      "Grouting & joint finishing",
      "Tile surface preparation",
      "Renovation & refurbishment tiling"
    ],
    "reasons": [
      "Proper surface preparation",
      "Precision alignment",
      "Attention to edges & corners",
      "Practical recommendations",
      "Quality finishing",
      "Minimal disruption",
      "Repair & replacement solutions"
    ]
  },
  {
    "slug": "wallpaper",
    "short": "Wallpaper",
    "title": "Wallpaper Fixing Work",
    "problem": "Wallpaper is peeling or needs hanging",
    "photos": [
      "ceilingWork"
    ],
    "line": "Your design deserves a flawless finish — we make every wall count.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional wallpaper fixing and installation services for residential, commercial, office, retail, and hospitality spaces. We understand that wallpaper is not simply a decorative covering—it plays an important role in the overall appearance and character of an interior.",
      "Our team focuses on proper surface preparation, accurate measurements, precise alignment, seamless joints, and clean finishing to ensure your wallpaper looks professionally installed and complements the design of your space."
    ],
    "listTitle": "Our wallpaper services include",
    "list": [
      "New wallpaper installation",
      "Wallpaper fixing & re-fixing",
      "Wallpaper replacement",
      "Feature wall installation",
      "Decorative & designer wallpaper installation",
      "Residential & villa wallpaper works",
      "Office & commercial wallpaper works",
      "Wallpaper repair and edge fixing",
      "Removal of existing wallpaper",
      "Surface preparation before installation"
    ],
    "reasons": [
      "Proper surface preparation",
      "Precision alignment",
      "Seamless joint finishing",
      "Detail around corners & fixtures",
      "Protection of your interior",
      "Suitable approach for your space",
      "Repair & maintenance support"
    ]
  },
  {
    "slug": "carpentry-flooring",
    "short": "Carpentry",
    "title": "Carpentry & Wood Flooring",
    "problem": "A door, cabinet or wood floor needs repair",
    "photos": [
      "carpentryTools",
      "woodFlooring"
    ],
    "line": "Where precision meets craftsmanship, every detail becomes part of the design.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional carpentry and wood flooring solutions designed to combine functionality, durability, and refined finishing. From customized woodwork and repairs to the installation and maintenance of wood flooring, our team focuses on delivering results that complement the design and practical requirements of your property.",
      "We understand that woodwork is highly visible and that small details can make a significant difference. Our approach therefore focuses on accurate measurements, proper installation, precise finishing, and attention to the existing interior to achieve a result that feels naturally integrated into your space."
    ],
    "listTitle": "Our services include",
    "list": [
      "General carpentry works",
      "Custom woodwork & installations",
      "Wooden doors & frames",
      "Cabinets, shelves & storage solutions",
      "Wood partitions & decorative elements",
      "Wood flooring installation",
      "Laminate & engineered wood flooring",
      "Floor repair & damaged plank replacement",
      "Skirting & edge finishing",
      "Floor maintenance & refurbishment",
      "Carpentry repair & adjustment works",
      "Renovation & refurbishment carpentry"
    ],
    "reasons": [
      "Precision before installation",
      "Customized to your space",
      "Attention to wood flooring details",
      "Quality-focused craftsmanship",
      "Repair where possible",
      "Seamless integration with your interior",
      "Care for your property"
    ]
  },
  {
    "slug": "engraving-ornamentation",
    "short": "Engraving",
    "title": "Engraving & Ornamentation Works",
    "problem": "You want engraved or decorative detail",
    "photos": [
      "woodworkBench"
    ],
    "line": "Precision that gets noticed. Details that make a difference.",
    "intro": [
      "At Nebras Al Fajer Technical Services, we provide professional engraving and ornamentation works designed to add a distinctive, refined, and personalized finish to interiors, fixtures, architectural elements, and decorative surfaces.",
      "We understand that the smallest details can have a significant impact on the overall appearance of a property. Our approach combines precision, creativity, careful finishing, and attention to the character of each space, helping transform ordinary surfaces and features into elements that stand out.",
      "Our engraving and ornamentation services can be tailored for a variety of residential, commercial, and decorative requirements."
    ],
    "listTitle": "What we provide",
    "list": [
      "Decorative engraving and detailing",
      "Customized surface ornamentation",
      "Architectural decorative elements",
      "Feature walls and decorative panels",
      "Door and fixture detailing",
      "Decorative metalwork and finishing",
      "Personalized patterns, designs, and motifs",
      "Restoration and enhancement of existing decorative elements"
    ],
    "reasons": [
      "Customized to your vision",
      "Precision & attention to detail",
      "Designed to complement your property",
      "Quality focused finishing",
      "Restoration & enhancement",
      "Professional service from start to finish"
    ]
  }
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
