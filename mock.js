// ============================================
// DONNÉES MODIFIABLES DU PORTFOLIO
// CJE design — Architecture & Technology Design
// ============================================

export const siteConfig = {
  name: "CJE design",
  tagline: "Architecture & Technology Design",
  description: "Créateur d'atmosphères uniques",
  email: "edgs.designer@outlook.fr",
  phone: "+33 6 65 78 10 33",
  address: "Paris, France",
  social: {
    instagram: "#",
    linkedin: "#",
    pinterest: "#"
  }
};

export const heroContent = {
  title: "CJE design",
  subtitle: "Architecture & Technology Design",
  description: "L'architecture et l'objet technologique ne font qu'un.",
  scrollText: "Défiler pour explorer"
};

export const aboutContent = {
  years: "8+",
  yearsLabel: "Années d'expérience en design",
  philosophy: "L'objet prolonge l'architecture, la technologie amplifie l'expérience, les images racontent une vision claire."
};

export const projects = [
  {
    "id": 8,
    "slug": "neos-08",
    "title": "NEOS 08",
    "subtitle": "Restaurant éphémère",
    "location": "Paris, France",
    "year": "2026",
    "category": "Pop-up store à design cinétique",
    "heroImage": "/projects/neos-08/entree.jpg",
    "description": "Installé sur un rooftop, NEOS 08 est un restaurant éphémère qui met en lumière le savoir-faire d'une école culinaire. Les produits cultivés sur le toit se découvrent autour d'un bar central, sous un pavillon vitré au design cinétique.",
    "features": [
      {
        "title": "Pavillon Vitré",
        "description": "Une coupole rythmée par des arches, ouverte sur le jardin et le ciel",
        "stat": "Cinétique"
      },
      {
        "title": "Bar Central",
        "description": "Un comptoir circulaire qui place les gestes culinaires au centre de l'expérience",
        "stat": "360°"
      },
      {
        "title": "Culture sur Toit",
        "description": "Des produits cultivés sur place par l'école culinaire",
        "stat": "Rooftop"
      }
    ],
    "materials": [
      "Onyx",
      "Marbre veiné",
      "Bois",
      "Verre teinté",
      "Métal cuivré"
    ],
    "gallery": [
      "/projects/neos-08/entree.jpg",
      "/projects/neos-08/pavillon.jpg",
      "/projects/neos-08/bar.jpg"
    ],
    "colors": [
      "#C8703A",
      "#8A2E1F",
      "#E8C9A0",
      "#2F3D22"
    ],
    "services": [
      "Planification d'espace",
      "APS/PRO/DCE",
      "3D (Sketchup/Enscape)",
      "Matériaux & détails"
    ]
  },
  {
    id: 1,
    slug: "suite-serenite",
    title: "Sérénité",
    subtitle: "Suite hôtelière",
    location: "Côte d'Azur, France",
    year: "2026",
    category: "Design intérieur",
    heroImage: "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/vj3dk2qp_Enscape_2026-01-26-14-36-48.png",
    description: "Une suite hôtelière où le luxe rencontre la nature. Les boiseries chaleureuses dialoguent avec un mur de pierre brute spectaculaire, tandis que les baies vitrées ouvrent sur un balcon verdoyant baigné de lumière dorée.",
    features: [
      {
        title: "Mur Pierre Naturelle",
        description: "Formation rocheuse authentique intégrée, pièce maîtresse sculpturale",
        stat: "Unique"
      },
      {
        title: "Boiseries Chêne",
        description: "Panneaux muraux en chêne miel avec veinage naturel",
        stat: "Premium"
      },
      {
        title: "Balcon Verdoyant",
        description: "Terrasse privative avec jardin suspendu luxuriant",
        stat: "25 m²"
      }
    ],
    materials: ["Chêne massif", "Pierre naturelle", "Verre trempé", "Lin naturel"],
    gallery: [
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/36tssdv1_IMG_8653.JPG",
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/1obur1q7_IMG_8654.JPG",
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/t7mqp45k_IMG_8655.JPG"
    ],
    colors: ["#D4A574", "#8B7355", "#E85D04", "#2D3A2E"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  },
  {
    id: 2,
    slug: "maison-edouard",
    title: "Édouard",
    subtitle: "Brasserie & Boulangerie",
    location: "Bruxelles, Belgique",
    year: "2025",
    category: "Design commercial",
    heroImage: "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/3412q72w_IMG_8687.JPG",
    description: "Maison Édouard réinvente la brasserie traditionnelle belge. Les murs vert sapin dialoguent avec les banquettes en cuir cognac et les boiseries chaleureuses, créant une atmosphère à la fois classique et actuelle.",
    features: [
      {
        title: "Murs Signature",
        description: "Revêtement mural vert sapin avec lettrage doré artisanal",
        stat: "Vert Forêt"
      },
      {
        title: "Banquettes Cuir",
        description: "Cuir naturel cognac capitonné, confort premium",
        stat: "Sur mesure"
      },
      {
        title: "Parquet Chêne",
        description: "Parquet massif aspect vieilli pour une ambiance authentique",
        stat: "250 m²"
      }
    ],
    gallery: [
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/3412q72w_IMG_8687.JPG"
    ],
    colors: ["#2D4A3E", "#C4783A", "#D4A574", "#F5F0E6"],
    materials: ["Cuir cognac", "Chêne vieilli", "Laiton brossé", "Peinture mate"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  },
  {
    id: 3,
    slug: "boulangerie-lulu",
    title: "Lulu",
    subtitle: "Boulangerie & Café",
    location: "Bruxelles, Belgique",
    year: "2024",
    category: "Design commercial",
    heroImage: "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/4b63a3sw_unnamed.jpg",
    description: "Un intérieur pensé autour du plaisir de recevoir, où chaque matériau raconte une histoire d'artisanat et de soin. Le carrelage en damier dialogue avec les boiseries claires et les accents de bleu profond.",
    features: [
      {
        title: "Sol Signature",
        description: "Damier en marbre noir et blanc, motif intemporel réinterprété",
        stat: "120 m²"
      },
      {
        title: "Boiseries Sur Mesure",
        description: "Chêne clair avec finitions laiton, conçues pour mettre en valeur les produits",
        stat: "Artisanal"
      },
      {
        title: "Éclairage Atmosphérique",
        description: "Système LED intégré créant une ambiance chaleureuse et accueillante",
        stat: "3000K"
      }
    ],
    gallery: [],
    colors: ["#0D1B2A", "#f5f5f0", "#2B4A6F", "#C9A86C"],
    materials: ["Marbre Carrara", "Chêne clair", "Laiton poli", "Carrelage artisanal"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  },
  {
    id: 4,
    slug: "studio-da-tech",
    title: "Studio DA & Tech",
    subtitle: "Espace de coworking",
    location: "Paris, France",
    year: "2025",
    category: "Aménagement de bureau",
    heroImage: "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/kjnw5yx8_OFFICE%20FOUR.png",
    description: "Un espace de travail contemporain où le vert canard rencontre le bois naturel. Les panneaux acoustiques beige et le parquet chevrons créent une atmosphère propice à la concentration et à la créativité.",
    features: [
      {
        title: "Parquet Chevrons",
        description: "Chêne naturel posé en chevrons hongrois, élégance classique",
        stat: "Premium"
      },
      {
        title: "Mur Accent",
        description: "Panneaux moulurés vert canard avec éclairage LED indirect",
        stat: "Vert Canard"
      },
      {
        title: "Postes de Travail",
        description: "Bureaux en bois massif avec gestion des câbles intégrée",
        stat: "6 postes"
      }
    ],
    gallery: [
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/954twmrf_IMG_8674%5B1%5D.JPG",
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/bsvg5a32_IMG_8670%5B1%5D.JPG",
      "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/tigibupa_IMG_8671%5B1%5D.JPG"
    ],
    colors: ["#3B5249", "#E8DFD0", "#C4A67C", "#F5F0E6"],
    materials: ["Chêne chevrons", "Panneaux acoustiques", "Métal noir", "Tissu bouclé"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  },
  {
    id: 6,
    slug: "n3-horizon",
    title: "N.3 Horizon",
    subtitle: "Yacht de luxe",
    location: "Monaco",
    year: "2024",
    category: "Design nautique & Design produit",
    heroImage: "https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/2c8plsru_IMG_8673%5B1%5D.JPG",
    description: "L'intérieur de ce yacht incarne l'excellence du raffinement maritime. Les boiseries en teck, l'éclairage d'ambiance et les matériaux nobles créent un intérieur suspendu entre ciel et mer.",
    features: [
      {
        title: "Boiseries Teck",
        description: "Panneaux de teck massif avec veinage naturel, traitement marine",
        stat: "Premium"
      },
      {
        title: "Éclairage LED",
        description: "Système d'ambiance intégré avec variation chromatique",
        stat: "RGB"
      },
      {
        title: "Cave à Cigares",
        description: "Espace dédié avec contrôle d'humidité et température",
        stat: "Sur mesure"
      }
    ],
    gallery: ["https://customer-assets.emergentagent.com/job_6f92c830-0bfe-4c31-9041-4437941d9955/artifacts/qnburmb0_IMG_8672%5B1%5D.JPG"],
    colors: ["#722F37", "#F5F0E6", "#2C1810", "#D4AF37"],
    materials: ["Teck massif", "Cuir ivoire", "Laiton doré", "Verre teinté"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  },
  {
    id: 7,
    slug: "altitude-aframe",
    title: "Altitude",
    subtitle: "Structure A-Frame",
    location: "Alpes Suisses",
    year: "2025",
    category: "Design environnemental",
    heroImage: "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/4myq3y0d_Capture%20d%E2%80%99%C3%A9cran%202025-11-11%20180558.png",
    description: "Capteur de rosée minimaliste stockant l'eau puis la redistribuant par goutte-à-goutte pour renforcer la biodiversité sur les versants exposés aux incendies.",
    features: [
      {
        title: "Capteur de Rosée",
        description: "Tissu poreux captant l'humidité du brouillard nocturne",
        stat: "350 L/jour"
      },
      {
        title: "Biodiversité",
        description: "Irrigation goutte-à-goutte pour végétation sauvage et maîtrisée",
        stat: "290 L"
      },
      {
        title: "Structure Bois",
        description: "Ossature poteau poutre en matériaux simples et durables",
        stat: "100% Bois"
      }
    ],
    gallery: [
      "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/sj07vp3u_Capture%20d%E2%80%99%C3%A9cran%202025-11-11%20180558.png",
      "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/zfmy5sk3_Capture%20d%E2%80%99%C3%A9cran%202025-11-11%20180613.png",
      "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/4myq3y0d_Capture%20d%E2%80%99%C3%A9cran%202025-11-11%20180558.png",
      "https://customer-assets.emergentagent.com/job_da9f0a9f-e94f-4264-86ca-a11327eaffef/artifacts/3kvgk9a0_Capture%20d%E2%80%99%C3%A9cran%202025-11-11%20180613.png"
    ],
    colors: ["#1F3A93", "#8B9A7D", "#F5F5F0", "#3D3D3D"],
    materials: ["Épicéa local", "Polycarbonate", "Tissu poreux", "Acier corten"],
    services: ["Planification d'espace", "APS/PRO/DCE", "3D (Sketchup/Enscape)", "Matériaux & détails"]
  }
];

export const services = [
  {
    title: "Space Planning",
    description: "Conception et optimisation des espaces, visualisation et immersion (3D/AR/VR)"
  },
  {
    title: "Collaboration Asynchrone",
    description: "Simplifier les workflows entre designers, ingénieurs et clients. Mesure d'impact sur les décisions design et vente."
  },
  {
    title: "Data & IA",
    description: "Structurer et exploiter les données design et usage. IA générative pour optimisation des plans et scénarios."
  }
];
