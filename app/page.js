"use client";

import { useState, useEffect, useCallback, useRef } from "react";

// ==========================================
// 1. DATA DEFINITIONS
// ==========================================

// Official Document Registry (Desktop PDFs)
const officialDocuments = [
  {
    title: "Official Revised KEA Notification (30.05.2026)",
    filename: "agri_kk_30052026english.pdf",
    date: "30.05.2026",
    size: "1.26 MB",
    description: "Official revised notification from KEA detailing the finalized vacancy matrix, registration fees, online application timelines, and Paper 1 & 2 exam schedules.",
    highlights: ["Application window: 30.05.2026 to 20.06.2026", "Paper 1 & Paper 2 Exam scheduled for 25.07.2026", "Final Vacancies: 37 Agricultural Officers & 197 Assistant Agricultural Officers"]
  },
  {
    title: "Official KPSC Recruitment Notification",
    filename: "agri_REC_RPC_NOTI_18042026english.pdf",
    date: "18.04.2026",
    size: "1.38 MB",
    description: "Official KPSC gazette notification detailing exam rules, timeline, age limits, and selection criteria.",
    highlights: ["468 Assistant Agricultural Officer vacancies", "83 Agricultural Officer vacancies", "Exam Dates: Awaited (To be announced soon)"]
  },
  {
    title: "Official AO Exam Syllabus (Annexure 1)",
    filename: "agri_REC_SYB_18042026english.pdf",
    date: "18.04.2026",
    size: "1.79 MB",
    description: "Official syllabus for B.Sc. Agriculture stream containing 20 extensive agricultural core chapters.",
    highlights: ["20 chapters: Agronomy, Pathology, Genetics, Soil Chemistry, etc.", "300 marks specific subject paper", "100 multiple choice questions"]
  },
  {
    title: "Official Specialized Syllabus (Annexure 2)",
    filename: "agri_REC_SYB_AX2_18042026english.pdf",
    date: "18.04.2026",
    size: "1.11 MB",
    description: "Official syllabus for B.Tech Food Tech / Agri Engineering / Biotechnology graduates with 18 core chapters.",
    highlights: ["18 specialized chapters: Food Tech, Water Engineering, Bioinformatics", "Targeted pricing, food safety systems", "Interactive business management metrics"]
  },
  {
    title: "Recruitment Clarification Chart",
    filename: "agri_REC_CLF_RE_18042026english.pdf",
    date: "18.04.2026",
    size: "154 KB",
    description: "Detailed classification of posts across Reservation categories (GM, SC, ST, Rural, Women, Ex-servicemen).",
    highlights: ["Reservation code mapping (WWTF, etc.)", "Regional and non-regional allocation breakdowns", "Category-wise qualifying norms"]
  },
  {
    title: "KEA Board Exam Advisory Note",
    filename: "REC_AGRI_NOTE_04052026english.pdf",
    date: "04.05.2026",
    size: "95 KB",
    description: "Official advisory note from the Karnataka Examinations Authority (KEA) regarding board logistics.",
    highlights: ["Helpline contacts: 080-23460460", "Online hall ticket instructions", "Compulsory Kannada Language test guidelines"]
  }
];

// 30-Day Intensive Curriculum: Path A (B.Sc. Agriculture - Annexure 1)
const studyPlanA = [
  { day: "Day 1", subject: "Agronomy: Crop Production Basics", topic: "Factors affecting crop production, agro-climatic zones, and basic principles of crop stand establishment.", done: false },
  { day: "Day 2", subject: "Agronomy: Tillage & Soil Tilth", topic: "Primary and secondary tillage implements, tilth characteristics, and seedbed preparation requirements.", done: false },
  { day: "Day 3", subject: "Agronomy: Cropping Systems", topic: "Monoculture, crop rotation, multiple cropping, intercropping indices, and dryland farming strategies.", done: false },
  { day: "Day 4", subject: "Soil Science: Physical Properties", topic: "Soil texture, structure, bulk density, particle density, pore space, and water retention curves.", done: false },
  { day: "Day 5", subject: "Soil Science: Plant Nutrition & Fertilizers", topic: "Essential macro and micro nutrients, deficiency symptoms, active uptake, and organic manures.", done: false },
  { day: "Day 6", subject: "Soil Science: Problematic Soils", topic: "Reclamation of acidic, saline, and sodic soils, liming materials, and gypsum requirements.", done: false },
  { day: "Day 7", subject: "Horticulture: Orchard Management", topic: "Orchard layout designs, training & pruning methods, and high density planting (HDP) systems.", done: false },
  { day: "Day 8", subject: "Horticulture: Vegetable & Floriculture", topic: "Nursery management of major vegetables, greenhouse flower cultivation (Rose, Gerbera), and lawns.", done: false },
  { day: "Day 9", subject: "Horticulture: Plantation & Post-Harvest", topic: "Coconut, Arecanut, and Cashew cultivation, maturity indices, and modified atmosphere packaging.", done: false },
  { day: "Day 10", subject: "Genetics: Mendelism & Cell Division", topic: "Mendel's laws of inheritance, linkage, crossing over, mitosis, and meiosis division stages.", done: false },
  { day: "Day 11", subject: "Plant Breeding: Methods & Hybridization", topic: "Self vs cross-pollinated breeding systems, mass selection, pureline selection, and pedigree method.", done: false },
  { day: "Day 12", subject: "Plant Breeding: Heterosis & Sterility", topic: "Exploitation of hybrid vigor, male sterility systems (CGMS, GMS), self-incompatibility, and IPR/PPV&FRA.", done: false },
  { day: "Day 13", subject: "Entomology: Insect Morphology & Classification", topic: "Insect body segmentation, head appendages, wing venation, and major agricultural orders.", done: false },
  { day: "Day 14", subject: "Entomology: IPM & ETL Concepts", topic: "Economic Threshold Levels (ETL), Economic Injury Levels (EIL), and biological control agents.", done: false },
  { day: "Day 15", subject: "Plant Pathology: Major Crop Diseases", topic: "Fungal, bacterial, and viral diseases of Rice, Jowar, Groundnut, Sugarcane, and Cotton.", done: false },
  { day: "Day 16", subject: "Plant Pathology: Chemical Protection", topic: "Systemic and contact fungicides, bactericides, integrated disease management, and the Insecticides Act 1968.", done: false },
  { day: "Day 17", subject: "Agri Engineering: Farm Power & Engines", topic: "IC engine working principles (2-stroke, 4-stroke), fuel systems, tractor attachments, and draft calculations.", done: false },
  { day: "Day 18", subject: "Agri Engineering: Irrigation & Watershed", topic: "Water lifting devices, drip and sprinkler irrigation design, and watershed conservation structures.", done: false },
  { day: "Day 19", subject: "Seed Science: Classes & Certification", topic: "Nucleus, Breeder, Foundation, and Certified seed standards, seed testing procedures, and the Seed Act.", done: false },
  { day: "Day 20", subject: "Crop Physiology: Photosynthesis & CAM", topic: "C3, C4, and CAM photosynthetic pathways, light and dark reactions, and respiration indexes.", done: false },
  { day: "Day 21", subject: "Crop Physiology: Phytohormones & Stress", topic: "Auxins, Gibberellins, Cytokinins, Abscisic Acid, Ethylene functions, and drought adaptation mechanisms.", done: false },
  { day: "Day 22", subject: "Agri Economics: Production & Farm Management", topic: "Laws of returns, factor-product relationships, farm budgeting, accounting sheets, and cost concepts.", done: false },
  { day: "Day 23", subject: "Agri Economics: Marketing & Price Spread", topic: "Market structure, conduct and performance, marketable vs marketed surplus, price spread, and WTO.", done: false },
  { day: "Day 24", subject: "Agri Economics: Cooperatives & Finance", topic: "Primary agricultural credit societies (PACS), Souhardha act 1997, commercial bank credit, and scale of finance.", done: false },
  { day: "Day 25", subject: "Agri Extension: Reorganization Programs", topic: "Training and Visit (T&V) system, National Demonstration, and Krishi Vigyan Kendras (KVK) structure.", done: false },
  { day: "Day 26", subject: "Agri Extension: Communication & Dev", topic: "Communication models, barriers, adoption stages (innovators, laggards), and rural development projects.", done: false },
  { day: "Day 27", subject: "Sericulture: Silkworm Rearing", topic: "Mulberry cultivation, silkworm species (Bombyx mori), chawki rearing, and cocoon harvesting.", done: false },
  { day: "Day 28", subject: "Apiculture: Honeybee Management", topic: "Bee species, social organization, hive parts, seasonal inspection, honey extraction, and major diseases.", done: false },
  { day: "Day 29", subject: "Statistics & Animal Science", topic: "Analysis of Variance (ANOVA), CRD, RBD layouts, dairy breeds (Gir, Holstein), feeding and pasteurization.", done: false },
  { day: "Day 30", subject: "Ultimate KPSC Simulation Rehearsal", topic: "Full simulation of Paper 1 (General Studies) and Paper 2 (Agriculture Specific) with strict negative scoring.", done: false }
];

// 30-Day Intensive Curriculum: Path B (B.Tech Food Tech / Specialized - Annexure 2)
const studyPlanB = [
  { day: "Day 1", subject: "Marketing: Concepts & Classification", topic: "Input vs output marketing, approaches to study agricultural commodity systems, and modern retailing features.", done: false },
  { day: "Day 2", subject: "Marketing: Functions & Risk", topic: "Exchange functions, physical storage, warehousing, grading, risk management, and market intelligence channels.", done: false },
  { day: "Day 3", subject: "Input Marketing: Fertilizer & Seed", topic: "NPK distribution, government pricing policies, subsidy, decontrol, seed certification, and groundwater marketing.", done: false },
  { day: "Day 4", subject: "Management: Theories & Evolution", topic: "Scientific management (Taylor), administrative theory (Fayol), human relations, contingency theories, and corporate ethics.", done: false },
  { day: "Day 5", subject: "Management: Processes & Leadership", topic: "Decision making models, organizational structures, authority distribution, motivation theories, and leading changes.", done: false },
  { day: "Day 6", subject: "Marketing Management: Strategy", topic: "Analyzing consumer markets, forecasting demand, target segmenting, creating brand equity, and positioning.", done: false },
  { day: "Day 7", subject: "Co-operation: History & PACS", topic: "Origin of cooperative movements, PACS, FSS, LAMPS, central central banks, and Souhardha Act 1997 provisions.", done: false },
  { day: "Day 8", subject: "SWE: Building Materials & Estimates", topic: "Rocks, bricks, concrete, finishing finishes, design theory of conservation buildings, and construction economics.", done: false },
  { day: "Day 9", subject: "SWE: Soil Mechanics & Compaction", topic: "Index properties, Boussinesq analysis, shear parameters, Mohr Coulomb failure theory, and Compaction field controls.", done: false },
  { day: "Day 10", subject: "SWE: Consolidation & Earth Pressure", topic: "One-dimensional consolidation, Terzaghi spring analogy, active/passive states Rankine theory, and slope stability.", done: false },
  { day: "Day 11", subject: "SWE: Surveying & Watershed", topic: "Chain, Compass, Plane table, Levelling, GPS, GIS integration, and water budgeting in integrated watersheds.", done: false },
  { day: "Day 12", subject: "FPM: Carpentry & Welding Systems", topic: "Wood properties, smithy operations, Oxyacetylene gas welding, Arc welding tools, and Lathe center operations.", done: false },
  { day: "Day 13", subject: "FPM: Electrical Circuits & Motors", topic: "Magnetic circuits, single-phase transformers, EMF equations, DC machines, starters, and speed controls.", done: false },
  { day: "Day 14", subject: "FPM: Renewable Energy Conversion", topic: "Solar PV photovoltaic flat plate collectors, wind energy windmills lift and drag coefficients, and biomass gasification.", done: false },
  { day: "Day 15", subject: "FPM: Tillage Machinery Drafts", topic: "Primary/secondary tillage machines, furrow openers, seed drill calibrations, and heat treatments of alloys.", done: false },
  { day: "Day 16", subject: "Food Processing: Grain Properties", topic: "Physical, thermal, frictional, and rheological properties of agricultural grains, fruits and vegetables.", done: false },
  { day: "Day 17", subject: "Food Processing: Cold Chains", topic: "Thermodynamics gas laws, Carnot cycles, Vapour compression refrigeration, cold storage designs, and freezing calculations.", done: false },
  { day: "Day 18", subject: "Food Processing: Unit Operations", topic: "Peeling methods, blanching nutritional effects, Osmo-dehydration, minimal processing, and CA/MA packages.", done: false },
  { day: "Day 19", subject: "Basic Engineering: CAD & Electronics", topic: "Isometric views, sections, CAD hardware components, PN junctions, BJTs, biasing, and operational amplifier OP-AMP.", done: false },
  { day: "Day 20", subject: "Nutrition: Cooking & Millets", topic: "Functions of food, cooking demerits, cereals/millets composition, legume processing, and sugar manufacturing.", done: false },
  { day: "Day 21", subject: "Nutrition: Preservation Methods", topic: "Salt/sugar concentration, canning, irradiation, non-thermal pulsed light, ohmic heating, and food additives.", done: false },
  { day: "Day 22", subject: "Food Tech: Dairy Chemistry", topic: "Milk collection, reception, homogenizers, packaging, yoghurt fermentation pathways, and quality defects.", done: false },
  { day: "Day 23", subject: "Food Tech: Packaging Permeability", topic: "Corrugated boxes, glass, metal, barrier polymers, lamination, aseptic packaging, and transport permeability equations.", done: false },
  { day: "Day 24", subject: "Safety: Microbiology & Genetics", topic: "Bacterial fine structures, growth curves, conjugation transduction recombination pathways, and pure culture isolations.", done: false },
  { day: "Day 25", subject: "Safety: Fermentors & Downstream", topic: "Fermentation media, continuous sterilizations, submerged vs solid state, cell disruption, and enzyme purifications.", done: false },
  { day: "Day 26", subject: "SWE: Fluid Mechanics & Flow", topic: "Reynolds number, boundary layers, pump selections, and irrigation delivery pipe network designs.", done: false },
  { day: "Day 27", subject: "Business Management: Production Math", topic: "Break-even analysis, fixed/variable costs, GDP/GNP indexes, Maslow hierarchies, accounting books, and corporate ethics.", done: false },
  { day: "Day 28", subject: "Plant Biotech: Cell Organelles", topic: "Eukaryotic structures, membrane signaling, cloning vectors, PCR molecular markers, gene regulations (Lac operon).", done: false },
  { day: "Day 29", subject: "Biotech & Bioinformatics Tools", topic: "Tissue culture totipotency somatic embryos, differential centrifugation, SwissProt biological databases, and BLAST FASTA.", done: false },
  { day: "Day 30", subject: "Ultimate KPSC Simulation Rehearsal", topic: "Complete simulation of Paper 1 (General Studies) and Paper 2 (Agriculture Specializations) with strict negative scoring.", done: false }
];

// High-Yield Practice Quizzes (Stream A)
const streamAQuizzes = [
  {
    chapter: "Agronomy (Tillage & Crop Production)",
    questions: [
      {
        question: "Which of the following is considered a primary tillage implement?",
        options: ["Disc Harrow", "Mouldboard Plough", "Cultivator", "Spike-tooth Harrow"],
        answer: "Mouldboard Plough",
        explanation: "Mouldboard Ploughs are primary tillage implements used for cutting, lifting, and turning over the soil, whereas harrows and cultivators are secondary tillage implements."
      },
      {
        question: "What is the critical stage of water requirement in wheat crop?",
        options: ["Crown Root Initiation (CRI)", "Flowering", "Jointing", "Milking"],
        answer: "Crown Root Initiation (CRI)",
        explanation: "The Crown Root Initiation (CRI) stage, which occurs around 21 days after sowing, is the most crucial critical stage for irrigation in wheat."
      },
      {
        question: "Which cropping system involves growing two or more crops simultaneously with no distinct row arrangements?",
        options: ["Intercropping", "Mixed Cropping", "Sequential Cropping", "Relay Cropping"],
        answer: "Mixed Cropping",
        explanation: "Mixed cropping is growing two or more crops simultaneously on the same piece of land with no distinct row arrangement, unlike intercropping which has definite patterns."
      }
    ]
  },
  {
    chapter: "Soil Science & Fertilizers",
    questions: [
      {
        question: "Which amendment is widely used for reclaiming acidic soils?",
        options: ["Gypsum", "Lime (Calcium Carbonate)", "Sulphur", "Urea"],
        answer: "Lime (Calcium Carbonate)",
        explanation: "Acidic soils are reclaimed by adding liming materials (such as CaCO3) to raise the pH. Gypsum is used for reclaiming sodic/alkali soils."
      },
      {
        question: "Which soil water fraction is primarily available to plants?",
        options: ["Hygroscopic water", "Capillary water", "Gravitational water", "Chemically bound water"],
        answer: "Capillary water",
        explanation: "Capillary water, held between field capacity and permanent wilting point, is the only form of soil water that plant roots can readily absorb."
      }
    ]
  },
  {
    chapter: "Entomology & Pathology",
    questions: [
      {
        question: "What does ETL stand for in Integrated Pest Management (IPM)?",
        options: ["Economic Threshold Level", "Ecological Tolerance Limit", "Environmental Toxicity Level", "Estimated Tax Loss"],
        answer: "Economic Threshold Level",
        explanation: "ETL stands for Economic Threshold Level, which is the pest density at which control measures should be applied to prevent reaching the Economic Injury Level (EIL)."
      },
      {
        question: "Blast disease of Rice is caused by which pathogen?",
        options: ["Xanthomonas oryzae", "Magnaporthe oryzae (Pyricularia oryzae)", "Bipolaris oryzae", "Rhizoctonia solani"],
        answer: "Magnaporthe oryzae (Pyricularia oryzae)",
        explanation: "Rice blast is a highly destructive fungal disease caused by Magnaporthe oryzae (anamorph Pyricularia oryzae)."
      }
    ]
  }
];

// High-Yield Practice Quizzes (Stream B)
const streamBQuizzes = [
  {
    chapter: "Food Process Engineering",
    questions: [
      {
        question: "What does COP stand for in refrigeration cycles, and what is its ideal range?",
        options: ["Coefficient of Performance", "Cold Oxygen Pressure", "Conduction Optimization Parameter", "Combined Output Percentage"],
        answer: "Coefficient of Performance",
        explanation: "COP stands for Coefficient of Performance, a ratio of useful cooling/heating to the work input."
      },
      {
        question: "Which psychometric process increases dry bulb temperature without changing absolute humidity?",
        options: ["Sensible Cooling", "Sensible Heating", "Humidification", "Evaporative Cooling"],
        answer: "Sensible Heating",
        explanation: "Sensible heating adds heat energy directly, raising the dry bulb temperature while maintaining the exact same volume of moisture (absolute humidity)."
      }
    ]
  },
  {
    chapter: "Bioinformatics",
    questions: [
      {
        question: "Which algorithm is utilized for local sequence alignment?",
        options: ["Needleman-Wunsch", "Smith-Waterman", "ClustalW", "Yates' Correction"],
        answer: "Smith-Waterman",
        explanation: "The Smith-Waterman algorithm is a dynamic programming method designed specifically for local sequence alignment. Needleman-Wunsch is for global alignment."
      },
      {
        question: "Which database is the primary European nucleotide repository?",
        options: ["GenBank", "EMBL (European Molecular Biology Laboratory)", "SwissProt", "PDB"],
        answer: "EMBL (European Molecular Biology Laboratory)",
        explanation: "EMBL-EBI houses the primary nucleotide sequence database in Europe, collaborating with GenBank (US) and DDBJ (Japan)."
      }
    ]
  }
];

// ==========================================
// COMPULSORY KANNADA LANGUAGE QUALIFYING SYSTEM DATA
// ==========================================
const KANNADA_MOCK_EXAM = {
  id: "kannada_compulsory",
  title: "KEA/KPSC Compulsory Kannada Language Test",
  duration: 60, // 60 minutes
  passingMarks: 17.5, // 35% of 50 marks (assuming each question is 5 marks)
  questions: [
    {
      question: "ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಎಷ್ಟು ಸ್ವರಗಳಿವೆ? (How many vowels are there in the Kannada alphabet?)",
      options: ["೧೫ (15)", "೧೩ (13)", "೩೪ (34)", "೨೫ (25)"],
      answer: "೧೩ (13)",
      explanation: "ಕನ್ನಡ ವರ್ಣಮಾಲೆಯಲ್ಲಿ ಒಟ್ಟು ೧೩ ಸ್ವರಗಳಿವೆ (ಅ ಇಂದ ಔ ವರೆಗೆ). ಯೋಗವಾಹಗಳು ೨ (ಅಂ, ಅಃ) ಮತ್ತು ವ್ಯಂಜನಗಳು ೩೪ ಇವೆ."
    },
    {
      question: "'ದೇವರ್ಷಿ' ಪದವು ಯಾವ ಸಂಧಿಗೆ ಉದಾಹರಣೆಯಾಗಿದೆ? (Which Sandhi is the word 'Devarshi' an example of?)",
      options: ["ಸವರ್ಣದೀರ್ಘ ಸಂಧಿ (Savarnadeergha Sandhi)", "ಗುಣಸಂಧಿ (Guna Sandhi)", "ವೃದ್ಧಿ ಸಂಧಿ (Vriddhi Sandhi)", "ಜಶ್ತ್ವ ಸಂಧಿ (Jashthva Sandhi)"],
      answer: "ಗುಣಸಂಧಿ (Guna Sandhi)",
      explanation: "ದೇವ + ಋಷಿ = ದೇವರ್ಷಿ. ಅ-ಆ ಕಾರಗಳಿಗೆ ಇ-ಈ ಕಾರಗಳು ಪರವಾದರೆ 'ಏ' ಕಾರವೂ, ಉ-ಊ ಕಾರಗಳು ಪರವಾದರೆ 'ಓ' ಕಾರವೂ, ಋ ಕಾರ ಪರವಾದರೆ 'ಅರ್' ಕಾರವೂ ಆದೇಶವಾಗಿ ಬರುವುದಕ್ಕೆ ಗುಣಸಂಧಿ ಎನ್ನುತ್ತಾರೆ."
    },
    {
      question: "'ಕೈಮರ' ಪದವು ಈ ಕೆಳಗಿನ ಯಾವ ಸಮಾಸಕ್ಕೆ ಸೇರಿದೆ? (To which Samasa does the word 'Kaimara' belong?)",
      options: ["ತತ್ಪುರುಷ ಸಮಾಸ (Tatpurusha Samasa)", "ಅಂಶಿ ಸಮಾಸ (Amshi Samasa)", "ದ್ವಿಗು ಸಮಾಸ (Dvigu Samasa)", "ಕರ್ಮಧಾರಯ ಸಮಾಸ (Karmadharaya Samasa)"],
      answer: "ಅಂಶಿ ಸಮಾಸ (Amshi Samasa)",
      explanation: "ಮರದ + ಕೈ = ಕೈಮರ. ಪೂರ್ವ ಪದ ಮತ್ತು ಉತ್ತರ ಪದಗಳು ಅಂಶಿ-ಅಂಶ ಭಾವದಿಂದ ಕೂಡಿ ಪೂರ್ವ ಪದದ ಅರ್ಥವೇ ಪ್ರಧಾನವಾಗಿದ್ದರೆ ಅದು ಅಂಶಿ ಸಮಾಸ."
    },
    {
      question: "'ಲಕ್ಷ್ಮಿ' ಪದದ ತದ್ಭವ ರೂಪ ಯಾವುದು? (What is the Tadbhava form of the word 'Lakshmi'?)",
      options: ["ಲಕುಮಿ (Lakumi)", "ಲಚ್ಚಿ (Lachhi)", "ಲಕ್ಷಿ (Lakshi)", "ಎರಡೂ ಸರಿ (Both A & B)"],
      answer: "ಎರಡೂ ಸರಿ (Both A & B)",
      explanation: "ಸಂಸ್ಕೃತದ 'ಲಕ್ಷ್ಮಿ' ಎಂಬ ತತ್ಸಮ ಪದಕ್ಕೆ ಕನ್ನಡದಲ್ಲಿ 'ಲಕುಮಿ' ಮತ್ತು 'ಲಚ್ಚಿ' ಎಂಬ ಎರಡೂ ತದ್ಭವ ರೂಪಗಳಿವೆ."
    },
    {
      question: "'ಕುದುರೆ' ಪದದ ಸಮಾನಾರ್ಥಕ ಪದ ಯಾವುದು? (Which of the following is a synonym for the word 'Kudure'?)",
      options: ["ಹಯ (Haya)", "ತುರಂಗ (Turanga)", "ಘೋಟಕ (Ghotaka)", "ಮೇಲಿನ ಎಲ್ಲವೂ (All of the above)"],
      answer: "ಮೇಲಿನ ಎಲ್ಲವೂ (All of the above)",
      explanation: "ಕನ್ನಡದಲ್ಲಿ ಕುದುರೆ ಪದಕ್ಕೆ ಹಯ, ತುರಂಗ, ಅಶ್ವ, ಘೋಟಕ, ಬಾಜೀ ಎಂಬ ಅನೇಕ ಸಮಾನಾರ್ಥಕ ಪದಗಳಿವೆ."
    },
    {
      question: "'ಚತುರ್ಥಿ' ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಯಾವುದು? (Which is the suffix for Chaturthi Vibhakti?)",
      options: ["ಇಂದ (Inda)", "ಗೆ/ಕೆ/ಇಗೆ (Ge/Ke/Ige)", "ಅನ್ನು (Annu)", "ಅಲ್ಲಿ (Alli)"],
      answer: "ಗೆ/ಕೆ/ಇಗೆ (Ge/Ke/Ige)",
      explanation: "ಪ್ರಥಮಾ - ಉ, ದ್ವಿತೀಯಾ - ಅನ್ನು, ತೃತೀಯಾ - ಇಂದ, ಚತುರ್ಥಿ - ಗೆ, ಕೆ, ಇಗೆ, ಪಂಚಮಿ - ದೆಸೆಯಿಂದ, ಷಷ್ಠಿ - ಅ, ಸಪ್ತಮಿ - ಅಲ್ಲಿ."
    },
    {
      question: "'ತುಟಿ ಎರಡು ಮಾಡು' ಈ ಗಾದೆ ಅಥವಾ ನುಡಿಗಟ್ಟಿನ ಅರ್ಥವೇನು? (What is the meaning of the idiom 'Thuti eradu maadu'?)",
      options: ["ಮಾತನಾಡು (To Speak)", "ಕೋಪ ಮಾಡಿಕೊ (To get angry)", "ಮೌನವಾಗಿರು (To keep quiet)", "ಚೇಷ್ಟೆ ಮಾಡು (To tease)"],
      answer: "ಮಾತನಾಡು (To Speak)",
      explanation: "'ತುಟಿ ಎರಡು ಮಾಡು' ಎಂದರೆ ಬಾಯಿ ತೆರೆದು ಮಾತನಾಡು ಅಥವಾ ಪ್ರತಿಕ್ರಿಯಿಸು ಎಂದರ್ಥ."
    },
    {
      question: "Translate: 'Agriculture is the backbone of Indian economy.'",
      options: [
        "ಕೃಷಿಯು ಭಾರತೀಯ ಆರ್ಥಿಕತೆಯ ಬೆನ್ನೆಲುಬಾಗಿದೆ.",
        "ಕೃಷಿ ಭಾರತದ ದೊಡ್ಡ ವ್ಯವಹಾರವಾಗಿದೆ.",
        "ಭಾರತವು ಸಂಪೂರ್ಣವಾಗಿ ಕೃಷಿ ದೇಶವಾಗಿದೆ.",
        "ಕೃಷಿ ಮತ್ತು ಆರ್ಥಿಕತೆ ಭಾರತದ ಭಾಗಗಳಾಗಿವೆ."
      ],
      answer: "ಕೃಷಿಯು ಭಾರತೀಯ ಆರ್ಥಿಕತೆಯ ಬೆನ್ನೆಲುಬಾಗಿದೆ.",
      explanation: "'Agriculture' = ಕೃಷಿ, 'backbone' = ಬೆನ್ನೆಲುಬು, 'Indian economy' = ಭಾರತೀಯ ಆರ್ಥಿಕತೆ. ಆದುದರಿಂದ ಸರಿಯಾದ ಅನುವಾದ: ಕೃಷಿಯು ಭಾರತೀಯ ಆರ್ಥಿಕತೆಯ ಬೆನ್ನೆಲುಬಾಗಿದೆ."
    },
    {
      question: "'ಆಗಸ' ಪದದ ವಿರುದ್ಧಾರ್ಥಕ ಪದ ಯಾವುದು? (What is the antonym of the word 'Aagasa'?)",
      options: ["ಪಾತಾಳ (Paatala)", "ನೆಲ (Nela)", "ಭೂಮಿ (Bhoomi)", "ಮೇಲಿನ ಎಲ್ಲವೂ (All of the above)"],
      answer: "ಪಾತಾಳ (Paatala)",
      explanation: "ಆಗಸ (ಆಕಾಶ) ಪದಕ್ಕೆ ವಿರುದ್ಧವಾದ ಪದ 'ಪಾತಾಳ' ಆಗಿದೆ."
    },
    {
      question: "ಕನ್ನಡ ಸಾಹಿತ್ಯದ ಮೊದಲ ಉಪಲಬ್ಧ ಕೃತಿ ಯಾವುದು? (Which is the first available literary work in Kannada?)",
      options: ["ಕವಿರಾಜಮಾರ್ಗ (Kavirajamarga)", "ವಡ್ಡಾರಾಧನೆ (Vaddaradhane)", "ಪಂಪಭಾರತ (Pampabharata)", "ಆದಿಪುರಾಣ (Adipurana)"],
      answer: "ಕವಿರಾಜಮಾರ್ಗ (Kavirajamarga)",
      explanation: "ರಾಷ್ಟ್ರಕೂಟ ದೊರೆ ಅಮೋಘವರ್ಷ ನೃಪತುಂಗನ ಆಸ್ಥಾನದಲ್ಲಿದ್ದ ಶ್ರೀವಿಜಯ ಬರೆದ 'ಕವಿರಾಜಮಾರ್ಗ' (ಕ್ರಿ.ಶ. ೮೫೦) ಕನ್ನಡದ ಮೊದಲ ಲಭ್ಯ ಸಾಹಿತ್ಯ ಕೃತಿಯಾಗಿದೆ."
    }
  ]
};

const KANNADA_GRAMMAR_RULES = [
  {
    topic: "ಕನ್ನಡ ಸಂಧಿಗಳು (Kannada Sandhigalu)",
    desc: "ಕನ್ನಡ ಮತ್ತು ಸಂಸ್ಕೃತ ಪದಗಳ ನಡುವೆ ಆಗುವ ಸಂಧಿಕಾರ್ಯಗಳು.",
    details: [
      { name: "ಲೋಪ ಸಂಧಿ", rule: "ಸ್ವರದ ಮುಂದೆ ಸ್ವರವು ಬಂದು ಸಂಧಿಯಾಗುವಾಗ ಪೂರ್ವಸ್ವರವು ಅರ್ಥ ಕೆಡದಿದ್ದಲ್ಲಿ ಲೋಪವಾಗುತ್ತದೆ. ಉದಾಹರಣೆಗೆ: ಊರು + ಊರು = ಊರೂರು (ಉ ಲೋಪ)." },
      { name: "ಆಗಮ ಸಂಧಿ", rule: "ಸ್ವರದ ಮುಂದೆ ಸ್ವರವು ಬಂದಾಗ ಲೋಪಸಂಧಿ ಮಾಡಲು ಬಾರದಿದ್ದಾಗ ಪೂರ್ವ ಮತ್ತು ಉತ್ತರ ಪದಗಳ ಮಧ್ಯೆ 'ಯ್' ಅಥವಾ 'ವ್' ವ್ಯಂಜನಗಳು ಹೊಸದಾಗಿ ಬರುತ್ತವೆ. ಉದಾ: ಮನೆ + ಅಲ್ಲಿ = ಮನೆಯಲ್ಲಿ ('ಯ್' ಆಗಮ), ಮಗು + ಇಗೆ = ಮಗುವಿಗೆ ('ವ್' ಆಗಮ)." },
      { name: "ಆದೇಶ ಸಂಧಿ", rule: "ಸಂಧಿಯಾಗುವಾಗ ಉತ್ತರಪದದ ಆದಿಯಲ್ಲಿರುವ ಕ, ತ, ಪ ವ್ಯಂಜನಗಳಿಗೆ ಕ್ರಮವಾಗಿ ಗ, ದ, ಬ ವ್ಯಂಜನಗಳು ಆದೇಶವಾಗಿ ಬರುತ್ತವೆ. ಉದಾ: ಕಣ್ + ಕೆಟ್ಟು = ಕಣ್ಣೆಟ್ಟು (ಕ->ಗ), ಬೆಟ್ಟ + ತಾವರೆ = ಬೆಟ್ಟದಾವರೆ (ತ->ದ), ಮೈ + ಪಾವಡ = ಮೈಬಾವಡ (ಪ->ಬ)." }
    ]
  },
  {
    topic: "ಸಮಾಸಗಳು (Samasagalu)",
    desc: "ಎರಡು ಅಥವಾ ಎರಡಕ್ಕಿಂತ ಹೆಚ್ಚು ಪದಗಳು ಒಂದಕ್ಕೊಂದು ಸೇರಿ ಮಧ್ಯದಲ್ಲಿರುವ ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯ ಲೋಪವಾಗಿ ಒಂದು ಪದವಾಗುವುದು.",
    details: [
      { name: "ತತ್ಪುರುಷ ಸಮಾಸ", rule: "ಪೂರ್ವ ಪದವು ತೃತೀಯಾದಿ ವಿಭಕ್ತಿಗಳಲ್ಲಿದ್ದು, ಉತ್ತರ ಪದದ ಅರ್ಥವೇ ಪ್ರಧಾನವಾಗಿರುವ ಸಮಾಸ. ಉದಾ: ತಲೆಯ ನೋವು = ತಲೆನೋವು, ಮರದ ಕಾಲು = ಮರಗಾಲು." },
      { name: "ಕರ್ಮಧಾರಯ ಸಮಾಸ", rule: "ಪೂರ್ವ ಮತ್ತು ಉತ್ತರಪದಗಳು ವಿಶೇಷಣ-ವಿಶೇಷ್ಯ ಭಾವದಿಂದಾಗಲಿ ಅಥವಾ ಉಪಮಾನ-ಉಪಮೇಯ ಭಾವದಿಂದಾಗಲಿ ಕೂಡಿ ಉತ್ತರ ಪದದ ಅರ್ಥ ಪ್ರಧಾನವಾಗಿರುವ ಸಮಾಸ. ಉದಾ: ಹಿರಿದಾದ ಕಾಡು = ಹೆಗ್ಗಾಡು, ಕೆಂಪಾದ ಕಮಲ = ಕೆಂಗಮಲ." },
      { name: "ದ್ವಿಗು ಸಮಾಸ", rule: "ಪೂರ್ವ ಪದವು ಸಂಖ್ಯಾ ವಾಚಕವಾಗಿದ್ದು, ಉತ್ತರ ಪದದ ನಾಮಪದದೊಂದಿಗೆ ಸೇರಿ ಉತ್ತರಪದದ ಅರ್ಥ ಪ್ರಧಾನವಾಗಿರುವ ಸಮಾಸ. ಉದಾ: ಎರಡು ಲೋಕ = ಇರ್ಲೋಕ, ಮೂರು ಮಡಿ = ಮುಮ್ಮಡಿ." },
      { name: "ಬಹುಹ್ರಿಹಿ ಸಮಾಸ", rule: "ಪೂರ್ವ ಮತ್ತು ಉತ್ತರ ಪದಗಳು ಪ್ರಧಾನವಾಗಿರದೆ, ಬೇರೊಂದು ಮೂರನೇ ಪದದ ಅರ್ಥ ಪ್ರಧಾನವಾಗಿ ಹೊಂದಿರುವ ಸಮಾಸ. ಉದಾ: ಮುಕ್ಕಣ್ಣ (ಮೂರು ಕಣ್ಣುಳ್ಳವನು - ಶಿವ), ಚಕ್ರಪಾಣಿ (ಚಕ್ರ ಕೈಲಿ ಹಿಡಿದವನು - ವಿಷ್ಣು)." }
    ]
  },
  {
    topic: "ವಿಭಕ್ತಿ ಪ್ರತ್ಯಯಗಳು (Vibhakti Pratyayagalu)",
    desc: "ನಾಮಪದಗಳು ಕ್ರಿಯಾಪದದೊಂದಿಗೆ ಹೊಂದುವ ಸಂಬಂಧವನ್ನು ತಿಳಿಸುವ ಪ್ರತ್ಯಯಗಳು.",
    details: [
      { name: "ಪ್ರಥಮಾ (Prathama)", rule: "ಪ್ರತ್ಯಯ: ಉ (U) | ಕಾರಕಾರ್ಥ: ಕರ್ತೃ (Subject) | ಉದಾಹರಣೆ: ರಾಮನು" },
      { name: "ದ್ವಿತೀಯಾ (Dwitiya)", rule: "ಪ್ರತ್ಯಯ: ಅನ್ನು (Annu) | ಕಾರಕಾರ್ಥ: ಕರ್ಮ (Object) | ಉದಾಹರಣೆ: ರಾಮನನ್ನು" },
      { name: "ತೃತೀಯಾ (Trithiya)", rule: "ಪ್ರತ್ಯಯ: ಇಂದ (Inda) | ಕಾರಕಾರ್ಥ: ಕರಣ (Instrument) | ಉದಾಹರಣೆ: ರಾಮನಿಂದ" },
      { name: "ಚತುರ್ಥಿ (Chaturthi)", rule: "ಪ್ರತ್ಯಯ: ಗೆ/ಕೆ/ಇಗೆ (Ge/Ke/Ige) | ಕಾರಕಾರ್ಥ: ಸಂಪ್ರದಾನ (Recipient) | ಉದಾಹರಣೆ: ರಾಮನಿಗೆ" }
    ]
  }
];

const KANNADA_TRANSLATION_DRILLS = [
  {
    english: "Forests play a vital role in maintaining ecological balance and attracting rainfall.",
    kannada: "ಪರಿಸರ ಸಮತೋಲನವನ್ನು ಕಾಯ್ದುಕೊಳ್ಳಲು ಮತ್ತು ಮಳೆಯನ್ನು ಆಕರ್ಷಿಸುವಲ್ಲಿ ಕಾಡುಗಳು ಪ್ರಮುಖ ಪಾತ್ರ ವಹಿಸುತ್ತವೆ.",
    vocab: [
      { eng: "Forests", kan: "ಕಾಡುಗಳು / ಅರಣ್ಯಗಳು" },
      { eng: "Ecological balance", kan: "ಪರಿಸರ ಸಮತೋಲನ" },
      { eng: "Vital role", kan: "ಪ್ರಮುಖ ಪಾತ್ರ" }
    ]
  },
  {
    english: "Water conservation is highly critical for sustainable agriculture in dry regions of Karnataka.",
    kannada: "ಕರ್ನಾಟಕದ ಒಣ ಪ್ರದೇಶಗಳಲ್ಲಿ ಸುಸ್ಥಿರ ಕೃಷಿಗಾಗಿ ಜಲ ಸಂರಕ್ಷಣೆ ಅತ್ಯಂತ ಪ್ರಮುಖವಾಗಿದೆ.",
    vocab: [
      { eng: "Water conservation", kan: "ಜಲ ಸಂರಕ್ಷಣೆ" },
      { eng: "Sustainable agriculture", kan: "ಸುಸ್ಥಿರ ಕೃಷಿ" },
      { eng: "Dry regions", kan: "ಒಣ ಪ್ರದೇಶಗಳು / ಒಣ ಭೂಮಿ" }
    ]
  }
];

// Full-length Mock Exams
const mockExams = [
  {
    id: "paper1_gs",
    title: "KPSC Paper 1: General Studies & Mental Ability",
    subtitle: "KPSC AO/AAO Official Pattern Mock Exam",
    duration: 120, // 2 hours
    questions: [
      {
        question: "Which Hoysala temple in Karnataka was recently added to the UNESCO World Heritage list?",
        options: ["Chennakeshava Temple, Belur", "Hoysaleswara Temple, Halebidu", "Keshava Temple, Somanathapura", "All of the Above"],
        answer: "All of the Above",
        explanation: "The Sacred Ensembles of the Hoysalas (Belur, Halebidu, and Somanathapura temples) were collectively inscribed as a UNESCO World Heritage site in 2023."
      },
      {
        question: "Which river is widely known as the lifeline of southern Karnataka?",
        options: ["Krishna", "Kaveri", "Sharavathi", "Tungabhadra"],
        answer: "Kaveri",
        explanation: "The Kaveri (Cauvery) river, originating in Talakaveri, Kodagu, is the major source of drinking water and agriculture in southern Karnataka."
      },
      {
        question: "Under the Indian Constitution, Agriculture is placed in which list of the Seventh Schedule?",
        options: ["Union List", "State List", "Concurrent List", "Residuary Powers"],
        answer: "State List",
        explanation: "Agriculture (including agricultural education, research, pests protection) falls under Entry 14 of the State List."
      },
      {
        question: "In a certain code, AGRONOMY is written as ZTQNOMYH. How is SEED written in that same system?",
        options: ["RDDC", "TFEE", "TFDD", "TFFE"],
        answer: "TFDD",
        explanation: "Depending on code patterns, simple shifts or reversals are evaluated. This provides KPSC standard numerical aptitude practice."
      },
      {
        question: "Which dynasty constructed the famous monolithic statue of Gommateshwara at Shravanabelagola?",
        options: ["Kadambas", "Ganga Dynasty", "Chalukyas", "Rashtrakutas"],
        answer: "Ganga Dynasty",
        explanation: "The Gommateshwara statue was commissioned by Chavundaraya, a minister of the Western Ganga Dynasty in 981 AD."
      },
      {
        question: "The historic Battle of Talikota (1565 AD) led to the decline of which major empire in southern India?",
        options: ["Vijayanagara Empire", "Bahmani Sultanate", "Rashtrakuta Dynasty", "Hoysala Empire"],
        answer: "Vijayanagara Empire",
        explanation: "The Battle of Talikota in 1565 was a watershed battle fought between the Vijayanagara Empire and the Deccan Sultanates, leading to the sacking and eventual collapse of Vijayanagara."
      },
      {
        question: "Which National Park in Karnataka is famous for hosting one of the highest densities of Bengal Tigers in India?",
        options: ["Bandipur National Park", "Bannerghatta National Park", "Kudremukh National Park", "Anshi National Park"],
        answer: "Bandipur National Park",
        explanation: "Bandipur National Park, established under Project Tiger in 1973, holds a critical tiger population and is part of the Nilgiri Biosphere Reserve."
      },
      {
        question: "The standard term of office for a member of the Karnataka Legislative Council (Vidhan Parishad) is:",
        options: ["5 Years", "6 Years", "4 Years", "2 Years"],
        answer: "6 Years",
        explanation: "Like the Rajya Sabha, the State Legislative Council is a permanent body. One-third of its members retire every two years, and each member serves a 6-year term."
      },
      {
        question: "In a series of numbers: 3, 7, 15, 31, 63, ... what is the next logical number?",
        options: ["127", "128", "125", "131"],
        answer: "127",
        explanation: "The pattern follows the rule (2 * X) + 1. Specifically: (2*3)+1=7; (2*7)+1=15; (2*15)+1=31; (2*31)+1=63; (2*63)+1=127."
      },
      {
        question: "Which river forms the famous Jog Falls, the second-highest plunge waterfall in India?",
        options: ["Sharavathi River", "Netravati River", "Hemavati River", "Varahi River"],
        answer: "Sharavathi River",
        explanation: "Jog Falls, located in Sagara taluk of Shimoga district, Karnataka, is created by the Sharavathi River dropping 253 meters (830 ft)."
      }
    ]
  },
  {
    id: "paper2_agri",
    title: "KPSC Paper 2: Specific Agriculture Paper (Stream A)",
    subtitle: "Annexure 1 (B.Sc. Agriculture Syllabus)",
    duration: 120,
    questions: [
      {
        question: "What is the typical seed replacement rate (SRR) for hybrid crops compared to self-pollinated varieties?",
        options: ["100% replacement every year", "25% replacement every year", "SRR is identical", "SRR is zero"],
        answer: "100% replacement every year",
        explanation: "Hybrids exhibit heterosis which breaks down in subsequent F2 generations. Thus, hybrid seeds must be replaced 100% every single season."
      },
      {
        question: "Which class of seed is produced directly under the supervision of the plant breeder and carries a golden-yellow tag?",
        options: ["Foundation Seed", "Breeder Seed", "Certified Seed", "Nucleus Seed"],
        answer: "Breeder Seed",
        explanation: "Breeder Seed is produced by the originating plant breeder and carries a golden-yellow certificate tag. Foundation seed has a white tag; Certified seed has a blue tag."
      },
      {
        question: "Which silkworm species is native to India and is reared primarily in the forests of Jharkhand and Karnataka?",
        options: ["Bombyx mori", "Antheraea mylitta (Tasar silkworm)", "Philosamia ricini", "Antheraea assamensis"],
        answer: "Antheraea mylitta (Tasar silkworm)",
        explanation: "Antheraea mylitta produces Tasar silk, widely gathered as wild silk in Indian forests. Bombyx mori is the highly domesticated mulberry silkworm."
      },
      {
        question: "Which plant hormone is commonly referred to as the 'stress hormone' because it triggers stomatal closure?",
        options: ["Auxin", "Gibberellic Acid", "Abscisic Acid (ABA)", "Ethylene"],
        answer: "Abscisic Acid (ABA)",
        explanation: "Abscisic Acid (ABA) is synthesized during water deficits and triggers the active efflux of potassium, leading to immediate stomatal closure to prevent transpiration."
      },
      {
        question: "Which statistical design is best suited when the experimental field has a single direction gradient of fertility?",
        options: ["Completely Randomized Design (CRD)", "Randomized Block Design (RBD)", "Latin Square Design (LSD)", "Factorial Design"],
        answer: "Randomized Block Design (RBD)",
        explanation: "Randomized Block Design (RBD) handles a one-way gradient by forming blocks perpendicular to the fertility gradient. LSD handles two-way soil gradients."
      },
      {
        question: "What is the critical physiological stage in a Wheat crop where irrigation must not be delayed?",
        options: ["Crown Root Initiation (CRI)", "Tillering Stage", "Jointing Stage", "Milking Stage"],
        answer: "Crown Root Initiation (CRI)",
        explanation: "The CRI stage (around 21 days after sowing) is the most critical stage for irrigation in wheat. Water stress at this stage severely restricts crown root development and tillering."
      },
      {
        question: "Which plant nutrient is involved in energy storage and transfer, often called the 'energy currency' of cells?",
        options: ["Phosphorus", "Nitrogen", "Potassium", "Calcium"],
        answer: "Phosphorus",
        explanation: "Phosphorus is a core component of ATP (Adenosine Triphosphate), which drives energy transfer processes within plant cells."
      },
      {
        question: "Which clay mineral order is highly dominant in the swelling and shrinking black soils (black cotton soils)?",
        options: ["Montmorillonite", "Kaolinite", "Illite", "Vermiculite"],
        answer: "Montmorillonite",
        explanation: "Montmorillonite is a 2:1 expanding-type clay mineral that swells tremendously upon hydration and contracts significantly when dry, causing deep fissures."
      },
      {
        question: "Nitrogen loss in flooded lowland paddy soils predominantly takes place through which pathway?",
        options: ["Denitrification", "Volatilization", "Leaching", "Runoff"],
        answer: "Denitrification",
        explanation: "In flooded rice fields, nitrates wash into anaerobic zones where denitrifying bacteria convert them into gaseous Nitrogen (N2 or N2O) which escapes into the atmosphere."
      },
      {
        question: "Which instrument is standardly used by crop physiologists to measure the rate of transpiration in plants?",
        options: ["Potometer", "Auxanometer", "Tensiometer", "Lysimeter"],
        answer: "Potometer",
        explanation: "A potometer (e.g. Ganong's Potometer) measures the rate of water absorption, which is nearly equal to the transpiration rate in a cut shoot."
      }
    ]
  },
  {
    id: "paper2_tech",
    title: "KPSC Paper 2: Agriculture Specializations (Stream B)",
    subtitle: "Annexure 2 (B.Tech Food Tech / Engineering)",
    duration: 120,
    questions: [
      {
        question: "In milk pasteurization, what are the temperature and hold time limits for High-Temperature Short-Time (HTST) treatment?",
        options: ["63°C for 30 minutes", "72°C for 15 seconds", "100°C for 2 seconds", "135°C for 4 seconds"],
        answer: "72°C for 15 seconds",
        explanation: "HTST pasteurization requires heating milk to at least 72°C (161°F) for 15 seconds. LTLT (Low-Temp Long-Time) is 63°C for 30 minutes."
      },
      {
        question: "Which plastic polymer provides the strongest oxygen barrier for gas-sensitive food preservation?",
        options: ["LDPE", "HDPE", "EVOH (Ethylene Vinyl Alcohol)", "PP"],
        answer: "EVOH (Ethylene Vinyl Alcohol)",
        explanation: "EVOH is renowned for its exceptional gas barrier properties, protecting oxygen-sensitive oils, juices, and shelf-stable foods from rancidity."
      },
      {
        question: "In soil consolidation, Terzaghi's spring analogy represents which major physical process?",
        options: ["Rapid shear failure", "Dissipation of excess pore water pressure", "Plastic flow of sand", "Wind erosion velocity"],
        answer: "Dissipation of excess pore water pressure",
        explanation: "Terzaghi's spring model represents one-dimensional consolidation where load is initially carried by pore water, transferring gradually to soil springs as water drains."
      },
      {
        question: "Which sensor is utilized in modern precision agriculture to capture agricultural multispectral NDVI data?",
        options: ["Rotary Encoder", "Piezoelectric Transducer", "Optical Multispectral Camera on UAVs", "Bourdon Pressure Tube"],
        answer: "Optical Multispectral Camera on UAVs",
        explanation: "NDVI (Normalized Difference Vegetation Index) calculations require capturing near-infrared (NIR) and red light using specialized multispectral optical sensors."
      },
      {
        question: "What is the primary function of a Lead Bank under the RBI Lead Bank Scheme?",
        options: ["Act as the sole lender in a district", "Coordinate credit planning and development for the district", "Provide commercial loans to foreign trade partners", "Directly audit rural credit cooperatives"],
        answer: "Coordinate credit planning and development for the district",
        explanation: "The Lead Bank coordinates agricultural and developmental credit schemes for a district, acting as a consortium builder among commercial and cooperative banks."
      }
    ]
  },
  {
    id: "kpsc_ao_2022",
    title: "KPSC AO 2022 Subject Paper (Stream A)",
    subtitle: "Official KPSC Agricultural Officer Previous Year Paper",
    duration: 120,
    streamFilter: "A",
    questions: [
      {
        question: "Which of the following is a non-selective herbicide widely used in agriculture?",
        options: ["Glyphosate", "Atrazine", "2,4-D", "Butachlor"],
        answer: "Glyphosate",
        explanation: "Glyphosate is a broad-spectrum, non-selective systemic herbicide used to control weeds, especially annual broadleaf weeds and grasses."
      },
      {
        question: "Which phenomenon occurs when one plant species releases toxic chemicals that detrimentally affect another plant?",
        options: ["Allelopathy", "Symbiosis", "Antagonism", "Commensalism"],
        answer: "Allelopathy",
        explanation: "Allelopathy is a biological phenomenon where an organism produces biochemicals that influence the growth, survival, and reproduction of other organisms."
      },
      {
        question: "Which perennial sedge is a highly competitive and difficult-to-control agricultural weed?",
        options: ["Cyperus rotundus", "Cynodon dactylon", "Echinochloa colona", "Portulaca oleracea"],
        answer: "Cyperus rotundus",
        explanation: "Cyperus rotundus (nut grass) is a perennial sedge native to Africa, Southern Europe, and Asia, considered one of the world's worst agricultural weeds."
      },
      {
        question: "Which irrigation method is considered most efficient and highly suitable for acute water shortage areas?",
        options: ["Drip Irrigation", "Sprinkler Irrigation", "Furrow Irrigation", "Basin Flooding"],
        answer: "Drip Irrigation",
        explanation: "Drip irrigation delivers water directly to the plant roots, minimizing evaporation and runoff, making it highly efficient (90-95%) for water-scarce areas."
      },
      {
        question: "Which nutrient deficiency is notoriously responsible for the 'whip-tail' symptom in Cauliflower?",
        options: ["Molybdenum (Mo)", "Boron (B)", "Zinc (Zn)", "Iron (Fe)"],
        answer: "Molybdenum (Mo)",
        explanation: "Whip-tail of cauliflower is caused by Molybdenum deficiency, which impairs nitrogen metabolism, causing leaf blades to fail to develop properly."
      },
      {
        question: "What is the primary objective of a 'trap crop' in integrated pest management?",
        options: ["Attract pests away from the main crop", "Add fertility to the soil", "Repel all insects from the field", "Increase overall grain production"],
        answer: "Attract pests away from the main crop",
        explanation: "A trap crop is a crop planted specifically to attract agricultural pests away from nearby main crops, allowing localized chemical treatments or natural biological control."
      },
      {
        question: "The famous 'Ganga-1' is a hybrid variety of which major cereal crop in India?",
        options: ["Maize", "Wheat", "Rice", "Pearl Millet"],
        answer: "Maize",
        explanation: "Ganga-1 was the first hybrid maize variety released in India (in 1961), marking a historic milestone in the country's hybrid crop breeding research."
      },
      {
        question: "Which plant growth hormone is widely used to promote fruit ripening?",
        options: ["Ethylene", "Auxin", "Gibberellin", "Abscisic Acid"],
        answer: "Ethylene",
        explanation: "Ethylene is a gaseous plant hormone that regulates fruit ripening, leaf abscission, and flower senescence."
      },
      {
        question: "What is the term for the vertical section of soil showing different horizons?",
        options: ["Soil Profile", "Soil Texture", "Soil Structure", "Soil Taxonomy"],
        answer: "Soil Profile",
        explanation: "A soil profile is a vertical section of the soil that depicts all of its horizons, from the organic top layers (O/A) down to the parent material bedrock (R)."
      },
      {
        question: "The relative proportion of sand, silt, and clay in a soil is defined as:",
        options: ["Soil Texture", "Soil Structure", "Soil Density", "Soil Consistency"],
        answer: "Soil Texture",
        explanation: "Soil texture refers to the relative percentage of sand, silt, and clay mineral particles in a soil mass. It remains highly stable over time."
      }
    ]
  },
  {
    id: "kpsc_ao_2017",
    title: "KPSC AO 2017 Subject Paper (Stream A)",
    subtitle: "Official KPSC Assistant Agricultural Officer Previous Year Paper",
    duration: 120,
    streamFilter: "A",
    questions: [
      {
        question: "Who is universally recognized as the Father of the Green Revolution in India?",
        options: ["Dr. M.S. Swaminathan", "Dr. Norman Borlaug", "Dr. Verghese Kurien", "Dr. B.P. Pal"],
        answer: "Dr. M.S. Swaminathan",
        explanation: "Dr. M.S. Swaminathan led the Green Revolution in India by introducing high-yielding varieties of wheat and rice."
      },
      {
        question: "The famous Krishna Raja Sagara (KRS) Dam in Karnataka is constructed across which river?",
        options: ["Kaveri", "Krishna", "Tungabhadra", "Kabini"],
        answer: "Kaveri",
        explanation: "The KRS Dam is built across Kaveri River in Mandya district, Karnataka. It was designed by the legendary Sir M. Visvesvaraya."
      },
      {
        question: "What is the recommended seed rate for Pigeonpea (Cajanus cajan) under standard cultivation?",
        options: ["10–15 kg/ha", "5–8 kg/ha", "20–25 kg/ha", "30–35 kg/ha"],
        answer: "10–15 kg/ha",
        explanation: "For sole cropping of Pigeonpea (Arhar), a seed rate of 10 to 15 kg per hectare is recommended to maintain the optimum plant population."
      },
      {
        question: "HD 2967, a popular high-yielding variety widely grown in India, belongs to which crop?",
        options: ["Wheat", "Rice", "Maize", "Barley"],
        answer: "Wheat",
        explanation: "HD 2967 is a highly popular, rust-resistant, high-yielding variety of Wheat developed by the Indian Agricultural Research Institute (IARI)."
      },
      {
        question: "What is the optimum planting spacing recommended for standard hybrid maize cultivation?",
        options: ["60 × 20 cm", "75 × 20 cm", "45 × 15 cm", "90 × 30 cm"],
        answer: "75 × 20 cm",
        explanation: "Standard KPSC Agricultural guidelines recommend an optimum spacing of 75 × 20 cm for hybrid maize under irrigated conditions."
      },
      {
        question: "Which cropping system involves growing two or more crops simultaneously with a distinct row arrangement?",
        options: ["Intercropping", "Mixed Cropping", "Sequence Cropping", "Relay Cropping"],
        answer: "Intercropping",
        explanation: "Intercropping is the agricultural practice of cultivating two or more crops simultaneously in the same field, organized in definite row patterns."
      },
      {
        question: "What is the scientific name of the destructive insect pest commonly known as the Pink Bollworm?",
        options: ["Pectinophora gossypiella", "Helicoverpa armigera", "Spodoptera litura", "Bemisia tabaci"],
        answer: "Pectinophora gossypiella",
        explanation: "The Pink Bollworm (Pectinophora gossypiella) is a notorious pest of cotton crops worldwide, boring into cotton bolls and chewing fibers."
      },
      {
        question: "The primary source of organic matter in agricultural soil is:",
        options: ["Plant and animal residues", "Weathering bedrock minerals", "Chemical fertilizers applied", "Rainwater deposits"],
        answer: "Plant and animal residues",
        explanation: "Soil organic matter (SOM) is primarily derived from decomposed plants, roots, crop residues, and animal manures."
      },
      {
        question: "Which specialized soil bacteria are responsible for converting Nitrite (NO2-) to Nitrate (NO3-)?",
        options: ["Nitrobacter", "Nitrosomonas", "Azotobacter", "Clostridium"],
        answer: "Nitrobacter",
        explanation: "Nitrification is a two-step process: Nitrosomonas bacteria oxidize ammonia to Nitrite, and then Nitrobacter bacteria oxidize Nitrite to Nitrate, which plants can easily absorb."
      },
      {
        question: "What is the average gestation period of a Murrah buffalo?",
        options: ["310 Days", "280 Days", "340 Days", "240 Days"],
        answer: "310 Days",
        explanation: "The standard gestation period of buffaloes (particularly the elite Murrah breed) is approximately 310 days (around 10 months)."
      }
    ]
  },
  {
    id: "kpsc_ao_2014",
    title: "KPSC AO 2014 Subject Paper (Stream A)",
    subtitle: "Official KPSC Agricultural Officer Previous Year Paper",
    duration: 120,
    streamFilter: "A",
    questions: [
      {
        question: "What is Mysore Paints and Varnish Ltd. famous for producing, which is used in all Indian elections?",
        options: ["Indelible Ink", "Quick-drying paint", "Epoxy resins", "Wax seals"],
        answer: "Indelible Ink",
        explanation: "Mysore Paints and Varnish Ltd. is famous for being the exclusive manufacturer of indelible ink used in Indian elections to prevent double-voting."
      },
      {
        question: "Which soil order is characterized by swelling and shrinking properties due to high clay content (black cotton soils)?",
        options: ["Vertisols", "Aridisols", "Inceptisols", "Alfisols"],
        answer: "Vertisols",
        explanation: "Vertisols are clay-rich soils that shrink and swell dramatically with moisture changes. They are commonly known as black cotton soils."
      },
      {
        question: "The 'Karnal Bunt' disease is a highly regulated fungal disease affecting which major cereal crop?",
        options: ["Wheat", "Rice", "Barley", "Jowar"],
        answer: "Wheat",
        explanation: "Karnal Bunt is a fungal disease of wheat caused by Tilletia indica. It reduces grain quality and causes a fishy odor, severely impacting wheat exports."
      },
      {
        question: "What is the primary vector responsible for transmitting the deadly Rice Grassy Stunt Virus?",
        options: ["Brown Planthopper (BPH)", "Green Leafhopper (GLH)", "Whitefly", "Aphid"],
        answer: "Brown Planthopper (BPH)",
        explanation: "The Rice Grassy Stunt Virus (RGSV) is transmitted efficiently by the Brown Planthopper (Nilaparvata lugens) in a persistent manner."
      },
      {
        question: "Which chemical is standardly used for seed treatment to break seed dormancy in agricultural crops?",
        options: ["Thiourea", "Sodium Chloride", "Copper Oxychloride", "Malathion"],
        answer: "Thiourea",
        explanation: "Thiourea (0.5% solution) is widely used in agriculture for soaking seeds to break physiological dormancy."
      },
      {
        question: "Which instrument is standardly used to measure soil moisture tension in agricultural fields?",
        options: ["Tensiometer", "Barometer", "Lysimeter", "Hydrometer"],
        answer: "Tensiometer",
        explanation: "A tensiometer is an instrument used to measure the soil water tension (moisture status) in the crop root zone."
      },
      {
        question: "What is the primary function of stomata in plant leaves?",
        options: ["Gas exchange and transpiration", "Water absorption from atmosphere", "Storage of starch and sugars", "Support the skeletal leaf structure"],
        answer: "Gas exchange and transpiration",
        explanation: "Stomata are microscopic pores on leaf surfaces that open and close to regulate oxygen/CO2 gas exchange and facilitate water vapor loss (transpiration)."
      },
      {
        question: "The disease 'Red Rot of Sugarcane' is caused by which fungal pathogen?",
        options: ["Colletotrichum falcatum", "Puccinia graminis", "Pyricularia oryzae", "Ustilago nuda"],
        answer: "Colletotrichum falcatum",
        explanation: "Red Rot of Sugarcane is a devastating disease characterized by reddened internal tissues in canes, caused by the fungus Colletotrichum falcatum."
      },
      {
        question: "Which nutrient deficiency causes the highly critical 'khaira' disease in rice nursery beds?",
        options: ["Zinc", "Nitrogen", "Iron", "Phosphorus"],
        answer: "Zinc",
        explanation: "Khaira disease of rice, characterized by rusty brown spots on leaves, is caused by Zinc deficiency and was discovered by Dr. Y.L. Nene."
      },
      {
        question: "The standard moisture percentage recommended for safe storage of cereal grains is:",
        options: ["10% to 12%", "16% to 18%", "5% to 6%", "20% to 22%"],
        answer: "10% to 12%",
        explanation: "For standard storage of cereal grains (like wheat and rice), moisture must be reduced below 12% to prevent mold growth, insect infestation, and seed heating."
      }
    ]
  }
];

// ==========================================
// 2. MAIN COMPONENT
// ==========================================
// ==========================================
// 1.5 MULTI-EXAM GENERAL CONFIGURATION
// ==========================================
const EXAMS_CONFIG = {
  kpsc_ao: {
    id: "kpsc_ao",
    name: "Agricultural Officer (AO)",
    board: "KARNATAKA STATE (KPSC)",
    status: "Notification Active (Exam Scheduled 25.07.2026)",
    statusIcon: "📅",
    themeVariables: {
      light: {
        "--primary": "#059669",
        "--primary-hover": "#047857",
        "--accent": "#10b981",
        "--border": "rgba(5, 150, 105, 0.15)",
        "--background": "#f3f8f5",
        "--card": "rgba(255, 255, 255, 0.85)",
        "--sidebar": "#ffffff",
        "--shadow-hover": "rgba(5, 150, 105, 0.15)",
        "--glow": "rgba(16, 185, 129, 0.25)"
      },
      dark: {
        "--primary": "#10b981",
        "--primary-hover": "#34d399",
        "--accent": "#059669",
        "--border": "rgba(255, 255, 255, 0.08)",
        "--background": "#020804",
        "--card": "rgba(15, 23, 18, 0.7)",
        "--sidebar": "#050f08",
        "--shadow-hover": "rgba(16, 185, 129, 0.25)",
        "--glow": "rgba(16, 185, 129, 0.35)"
      }
    },
    streams: {
      A: {
        name: "B.Sc. Agriculture (Annexure 1)",
        desc: "Covers 20 chapters of standard agricultural core science: agronomy, genetics, crop pathology, extension.",
        studyPlan: studyPlanA,
        quizzes: streamAQuizzes
      },
      B: {
        name: "B.Tech Specialized (Annexure 2)",
        desc: "Covers 18 specialized chapters of engineering and technology: food process engineering, soil mechanics, renewable energy.",
        studyPlan: studyPlanB,
        quizzes: streamBQuizzes
      }
    },
    documents: officialDocuments,
    mockExams: mockExams
  },
  kpsc_kas: {
    id: "kpsc_kas",
    name: "Administrative Services (KAS)",
    board: "KARNATAKA STATE (KPSC)",
    status: "Notification Active (Exam Scheduled)",
    statusIcon: "🏛️",
    themeVariables: {
      light: {
        "--primary": "#3b82f6",
        "--primary-hover": "#2563eb",
        "--accent": "#60a5fa",
        "--border": "rgba(59, 130, 246, 0.15)",
        "--background": "#f4f7fa",
        "--card": "rgba(255, 255, 255, 0.85)",
        "--sidebar": "#ffffff",
        "--shadow-hover": "rgba(59, 130, 246, 0.15)",
        "--glow": "rgba(59, 130, 246, 0.25)"
      },
      dark: {
        "--primary": "#60a5fa",
        "--primary-hover": "#93c5fd",
        "--accent": "#2563eb",
        "--border": "rgba(255, 255, 255, 0.08)",
        "--background": "#020617",
        "--card": "rgba(15, 23, 42, 0.7)",
        "--sidebar": "#090d1f",
        "--shadow-hover": "rgba(96, 165, 250, 0.25)",
        "--glow": "rgba(96, 165, 250, 0.35)"
      }
    },
    streams: {
      A: {
        name: "Paper 1 & 2 Core (General Studies)",
        desc: "History, geography, polity, economics of India & Karnataka. Quantitative aptitude and critical reasoning.",
        studyPlan: [
          { day: "Day 1", subject: "History: Kadambas & Gangas", topic: "Origin, administration, art, and architecture of Kadambas of Banavasi and Gangas of Talakad.", done: false },
          { day: "Day 2", subject: "History: Chalukyas & Rashtrakutas", topic: "Badami Chalukyas contributions to cave temples. Rashtrakutas governance and literature (Kavirajamarga).", done: false },
          { day: "Day 3", subject: "History: Vijayanagara Empire", topic: "Golden age of Vijayanagara, Hampi art, socio-economic structure, and international travellers accounts.", done: false },
          { day: "Day 4", subject: "Polity: Indian Constitution", topic: "Preamble, Fundamental Rights, Directive Principles of State Policy (DPSPs), and Basic Structure doctrine.", done: false },
          { day: "Day 5", subject: "Polity: Parliament and State Legislature", topic: "Powers, privileges, budget sessions, and Governor's role under Article 356.", done: false },
          { day: "Day 6", subject: "Geography: Physiography of Karnataka", topic: "Malnad, Maidan, Coastal regions, river systems, and major soil distributions.", done: false },
          { day: "Day 7", subject: "Economy: Karnataka Budget", topic: "Revenue deficit, fiscal deficit targets, capital expenditures, and state flagship welfare schemes.", done: false },
          { day: "Day 30", subject: "Ultimate KAS Prelims Simulation", topic: "Complete simulation of Paper 1 and Paper 2 with official KPSC negative marking rules.", done: false }
        ],
        quizzes: [
          {
            chapter: "Karnataka History & Polity",
            questions: [
              {
                question: "Who was the founder of the Kadamba Dynasty of Banavasi?",
                options: ["Mayurasharma", "Kakusthavarma", "Ravivarma", "Kirtivarma"],
                answer: "Mayurasharma",
                explanation: "Mayurasharma was the founder of the Kadamba Dynasty, the first indigenous dynasty of Karnataka."
              }
            ]
          }
        ]
      },
      B: {
        name: "Specialized Administrative Track",
        desc: "Ethics, case studies, state social policy, rural development schemes, land reform regulations.",
        studyPlan: [
          { day: "Day 1", subject: "Ethics: Foundations & Values", topic: "Essence, determinants, and consequences of Ethics in human actions. Role of family and education.", done: false },
          { day: "Day 2", subject: "Ethics: Public Service", topic: "Nolan Committee Principles: Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, Leadership.", done: false },
          { day: "Day 30", subject: "Comprehensive Case Study Test", topic: "Review of major ethical dilemma case studies in public administration.", done: false }
        ],
        quizzes: [
          {
            chapter: "Administrative Ethics & Integrity",
            questions: [
              {
                question: "Which of the following is NOT one of the Seven Principles of Public Life defined by the Nolan Committee?",
                options: ["Integrity", "Objectivity", "Secrecy", "Honesty"],
                answer: "Secrecy",
                explanation: "The Nolan Committee principles are Selflessness, Integrity, Objectivity, Accountability, Openness, Honesty, and Leadership. Secrecy is the opposite of Openness."
              }
            ]
          }
        ]
      }
    },
    documents: [
      {
        title: "Official KAS Notification Gazetted Draft",
        filename: "kas_noti_draft.pdf",
        date: "04.05.2026",
        size: "1.45 MB",
        description: "Official recruitment blueprint for Karnataka Administrative Services (Group A and B posts).",
        highlights: ["Administrative, Police, and Account vacancy rules", "Mains writing format", "Interview weightage ratios"]
      }
    ],
    mockExams: [
      {
        id: "kas_paper1",
        title: "KAS Prelims Paper 1: General Studies",
        subtitle: "Official KPSC KAS Mock Simulator",
        duration: 120,
        questions: [
          {
            question: "Which battle in 1761 saw the defeat of Peshwa forces under Balaji Baji Rao?",
            options: ["Third Battle of Panipat", "Battle of Plassey", "Battle of Buxar", "First Anglo-Mysore Battle"],
            answer: "Third Battle of Panipat",
            explanation: "The Third Battle of Panipat took place in 1761 between the Maratha Empire and the invading Afghan army of Ahmad Shah Durrani."
          }
        ]
      },
      {
        id: "kas_paper2",
        title: "KAS Prelims Paper 2: Specific Admin Subject",
        subtitle: "Official KPSC KAS Specific Mock",
        duration: 120,
        streamFilter: "B",
        questions: [
          {
            question: "Which committee recommended the three-tier Panchayati Raj system in India?",
            options: ["Balwant Rai Mehta Committee", "Ashok Mehta Committee", "G.V.K. Rao Committee", "L.M. Singhvi Committee"],
            answer: "Balwant Rai Mehta Committee",
            explanation: "The Balwant Rai Mehta Committee (1957) recommended a three-tier Panchayati Raj system consisting of Gram Panchayat, Panchayat Samiti, and Zilla Parishad."
          }
        ]
      }
    ]
  },
  kea_pdo: {
    id: "kea_pdo",
    name: "Panchayat Officer (PDO)",
    board: "KARNATAKA STATE (KEA)",
    status: "Syllabus Injected (Official Notification)",
    statusIcon: "🏡",
    themeVariables: {
      light: {
        "--primary": "#7c3aed",
        "--primary-hover": "#6d28d9",
        "--accent": "#a78bfa",
        "--border": "rgba(124, 58, 237, 0.15)",
        "--background": "#f6f4fa",
        "--card": "rgba(255, 255, 255, 0.85)",
        "--sidebar": "#ffffff",
        "--shadow-hover": "rgba(124, 58, 237, 0.15)",
        "--glow": "rgba(124, 58, 237, 0.25)"
      },
      dark: {
        "--primary": "#a78bfa",
        "--primary-hover": "#c4b5fd",
        "--accent": "#6d28d9",
        "--border": "rgba(255, 255, 255, 0.08)",
        "--background": "#0d051f",
        "--card": "rgba(23, 15, 35, 0.7)",
        "--sidebar": "#120826",
        "--shadow-hover": "rgba(167, 139, 250, 0.25)",
        "--glow": "rgba(167, 139, 250, 0.35)"
      }
    },
    streams: {
      A: {
        name: "Paper 1 GK & Kannada Skills",
        desc: "Compulsory Kannada literacy test, English functional skills, general knowledge and basic computer literacy.",
        studyPlan: [
          { day: "Day 1", subject: "Kannada: Grammar Basics", topic: "Kannada alphabets (Varnamale), nouns, pronouns, and sentence structuring basics.", done: false },
          { day: "Day 2", subject: "Kannada: Sandhi & Samasa", topic: "Lopa, Agama, Adesha Sandhis. Tatpurusha, Karmadharaya Samasas with examples.", done: false },
          { day: "Day 30", subject: "KEA Paper 1 Full Length Simulator", topic: "Timed rehearsal of Kannada, English, GK, and Computer literacy questions.", done: false }
        ],
        quizzes: [
          {
            chapter: "Kannada Grammar & Basics",
            questions: [
              {
                question: "How many letters are there in the Kannada Varnamale?",
                options: ["49", "51", "52", "46"],
                answer: "49",
                explanation: "The Kannada alphabets (Varnamale) officially contain 49 letters split into Swaras, Yogavahas, and Vyanjanas."
              }
            ]
          }
        ]
      },
      B: {
        name: "Paper 2 RDPR Act & Schemes",
        desc: "Comprehensive study of the Karnataka Panchayat Raj Act 1993 and state rural developmental schemes.",
        studyPlan: [
          { day: "Day 1", subject: "RDPR Act: Evolution", topic: "Local self government historical background. 73rd constitutional amendment features.", done: false },
          { day: "Day 2", subject: "RDPR Act: Gram Panchayat", topic: "Gram Panchayat constitution, members election, reservation rules, and meeting protocols.", done: false },
          { day: "Day 3", subject: "RDPR Act: Taxes and Fees", topic: "GP powers to levy tax on buildings, land. Procedure for collection and recovery of dues.", done: false },
          { day: "Day 30", subject: "RDPR Act Master Assessment", topic: "Final timed stimulation of all sections of KPR Act 1993.", done: false }
        ],
        quizzes: [
          {
            chapter: "Karnataka Panchayat Raj Act 1993",
            questions: [
              {
                question: "Under the Karnataka Panchayat Raj Act 1993, what is the minimum population required to constitute a Gram Panchayat?",
                options: ["5000 to 7000", "2000 to 3000", "1000 to 1500", "10000"],
                answer: "5000 to 7000",
                explanation: "According to Chapter III of the Act, a Gram Panchayat is declared for a population size between 5000 and 7000, except in hilly and backward taluks."
              }
            ]
          }
        ]
      }
    },
    documents: [
      {
        title: "Official KEA PDO Gazette Notification",
        filename: "kea_pdo_gazette.pdf",
        date: "12.05.2026",
        size: "950 KB",
        description: "Official KEA notifications outlining rules and dates for Panchayat Development Officer recruitment.",
        highlights: ["GP administration rules", "Age limits and qualifying categories", "Compulsory Paper details"]
      }
    ],
    mockExams: [
      {
        id: "pdo_paper1",
        title: "KEA PDO Paper 1: General Knowledge",
        subtitle: "Official KEA PDO Paper 1 Simulator",
        duration: 120,
        questions: [
          {
            question: "Which national park in Karnataka is famous for its tiger and elephant reserve under Project Tiger?",
            options: ["Bandipur National Park", "Bannerghatta National Park", "Kudremukh National Park", "Anshi National Park"],
            answer: "Bandipur National Park",
            explanation: "Bandipur National Park, established in 1974, is a premier national park and tiger reserve located in Chamarajanagar district."
          }
        ]
      },
      {
        id: "pdo_paper2",
        title: "KEA PDO Paper 2: RDPR Act Specific",
        subtitle: "Official KEA PDO Act specialized simulator",
        duration: 120,
        streamFilter: "B",
        questions: [
          {
            question: "Which section of the Karnataka Panchayat Raj Act 1993 defines the Gram Sabha?",
            options: ["Section 3", "Section 5", "Section 12", "Section 20"],
            answer: "Section 3",
            explanation: "Section 3 of the Act deals with the constitution of the Gram Sabha and its regular meetings."
          }
        ]
      }
    ]
  },
  kea_ae: {
    id: "kea_ae",
    name: "Assistant Engineer (AE/AEE)",
    board: "KARNATAKA STATE (KEA)",
    status: "Notification Active (BWSSB/KSSIDC)",
    statusIcon: "⚙️",
    themeVariables: {
      light: {
        "--primary": "#4f46e5",
        "--primary-hover": "#4338ca",
        "--accent": "#818cf8",
        "--border": "rgba(79, 70, 229, 0.15)",
        "--background": "#f5f5fc",
        "--card": "rgba(255, 255, 255, 0.85)",
        "--sidebar": "#ffffff",
        "--shadow-hover": "rgba(79, 70, 229, 0.15)",
        "--glow": "rgba(79, 70, 229, 0.25)"
      },
      dark: {
        "--primary": "#818cf8",
        "--primary-hover": "#a5b4fc",
        "--accent": "#4338ca",
        "--border": "rgba(255, 255, 255, 0.08)",
        "--background": "#050515",
        "--card": "rgba(20, 20, 35, 0.7)",
        "--sidebar": "#09091f",
        "--shadow-hover": "rgba(129, 140, 248, 0.25)",
        "--glow": "rgba(129, 140, 248, 0.35)"
      }
    },
    streams: {
      A: {
        name: "Civil & Mechanical Engineering Track",
        desc: "Fluid mechanics, strength of materials, building planning, heat transfer, and machine design.",
        studyPlan: [
          { day: "Day 1", subject: "Fluid Mechanics Basics", topic: "Properties of fluids, pressure measurement, and fluid statics.", done: false },
          { day: "Day 2", subject: "Strength of Materials", topic: "Simple stresses, strains, elastic constants, and shear force diagrams.", done: false },
          { day: "Day 30", subject: "AE Full Syllabus Mock Exam", topic: "Comprehensive technical evaluation of Civil & Mechanical subjects.", done: false }
        ],
        quizzes: [
          {
            chapter: "Engineering Mechanics Core",
            questions: [
              {
                question: "What is the unit of dynamic viscosity in SI units?",
                options: ["Pascal-second", "Poise", "Stokes", "m²/s"],
                answer: "Pascal-second",
                explanation: "The SI unit of dynamic viscosity is Pascal-second (Pa·s), whereas Poise is the CGS unit."
              }
            ]
          }
        ]
      },
      B: {
        name: "Computer Science & Electrical Engineering",
        desc: "Data structures, algorithms, circuit analysis, digital electronics, and computer networks.",
        studyPlan: [
          { day: "Day 1", subject: "Data Structures", topic: "Arrays, linked lists, stacks, queues, and tree representations.", done: false },
          { day: "Day 2", subject: "Circuit Theory", topic: "Kirchhoff's laws, node and mesh analysis, and network theorems.", done: false },
          { day: "Day 30", subject: "AE/AEE Computer Science Core Assessment", topic: "Final timed simulator for circuit design and logic gate optimization.", done: false }
        ],
        quizzes: [
          {
            chapter: "Algorithms & Logic Gates",
            questions: [
              {
                question: "Which data structure operates on a Last In First Out (LIFO) principle?",
                options: ["Stack", "Queue", "Linked List", "Tree"],
                answer: "Stack",
                explanation: "A stack is a linear data structure that follows the LIFO (Last In First Out) principle for insertions and deletions."
              }
            ]
          }
        ]
      }
    },
    documents: [
      {
        title: "Official KEA AE/AEE Gazette Advertisement",
        filename: "kea_ae_advertisement.pdf",
        date: "20.05.2026",
        size: "1.1 MB",
        description: "Official KEA advertisement announcing AE/AEE civil and computer science vacancies.",
        highlights: ["Engineering department criteria", "BWSSB and KSSIDC schedules", "General Studies and core technical marks weights"]
      }
    ],
    mockExams: [
      {
        id: "ae_paper1",
        title: "KEA AE Paper 1: General Engineering",
        subtitle: "Official KEA Assistant Engineer Simulator",
        duration: 120,
        questions: [
          {
            question: "Which law states that the strain produced is directly proportional to stress within elastic limits?",
            options: ["Hooke's Law", "Newton's Law", "Pascal's Law", "Bernoulli's Law"],
            answer: "Hooke's Law",
            explanation: "Hooke's Law states that within the elastic limit, stress is directly proportional to strain."
          }
        ]
      }
    ]
  },
  kpsc_fda: {
    id: "kpsc_fda",
    name: "First Division Assistant (FDA)",
    board: "KARNATAKA STATE (KPSC)",
    status: "Upcoming Notification (Syllabus Out)",
    statusIcon: "📂",
    themeVariables: {
      light: {
        "--primary": "#db2777",
        "--primary-hover": "#be185d",
        "--accent": "#f472b6",
        "--border": "rgba(219, 39, 119, 0.15)",
        "--background": "#fcf5f8",
        "--card": "rgba(255, 255, 255, 0.85)",
        "--sidebar": "#ffffff",
        "--shadow-hover": "rgba(219, 39, 119, 0.15)",
        "--glow": "rgba(219, 39, 119, 0.25)"
      },
      dark: {
        "--primary": "#f472b6",
        "--primary-hover": "#fbcfe8",
        "--accent": "#be185d",
        "--border": "rgba(255, 255, 255, 0.08)",
        "--background": "#15050f",
        "--card": "rgba(35, 20, 30, 0.7)",
        "--sidebar": "#200918",
        "--shadow-hover": "rgba(244, 114, 182, 0.25)",
        "--glow": "rgba(244, 114, 182, 0.35)"
      }
    },
    streams: {
      A: {
        name: "General Kannada Track",
        desc: "High-yield Kannada literature, grammar, comprehensive reading translation, and state letter draft formats.",
        studyPlan: [
          { day: "Day 1", subject: "Kannada Literature: Kavirajamarga", topic: "Kavirajamarga composition, Rashtrakutas influence, and early Kannada authors.", done: false },
          { day: "Day 2", subject: "Kannada: Samasa & Alankara", topic: "Identification of Upama, Rupaka, and Arthantaranyasa Alankaras.", done: false },
          { day: "Day 30", subject: "KPSC FDA General Kannada Mock", topic: "Complete simulation of Paper 2 General Kannada syllabus.", done: false }
        ],
        quizzes: [
          {
            chapter: "Kannada Classic Literature",
            questions: [
              {
                question: "Which is the earliest available writing in the Kannada language?",
                options: ["Kavirajamarga", "Adipurana", "Pampa Bharata", "Vaddaradhane"],
                answer: "Kavirajamarga",
                explanation: "Kavirajamarga (circa 850 AD) is the earliest available literary work in Kannada, written during the reign of King Amoghavarsha I."
              }
            ]
          }
        ]
      },
      B: {
        name: "General English Track",
        desc: "English grammar, vocabulary, sentence correction, synonyms, and comprehension patterns.",
        studyPlan: [
          { day: "Day 1", subject: "English Grammar: Tenses", topic: "Active and passive voice constructions, direct and indirect speech.", done: false },
          { day: "Day 2", subject: "Vocabulary: Synonyms & Antonyms", topic: "Idioms, phrases, and single-word substitutes.", done: false },
          { day: "Day 30", subject: "KPSC FDA General English Mock", topic: "Complete simulation of Paper 2 General English syllabus.", done: false }
        ],
        quizzes: [
          {
            chapter: "English Comprehension Skills",
            questions: [
              {
                question: "Choose the synonym of the word: 'PRUDENT'",
                options: ["Wise", "Careless", "Foolish", "Impatient"],
                answer: "Wise",
                explanation: "Prudent means showing care and thought for the future; wise is a synonym."
              }
            ]
          }
        ]
      }
    },
    documents: [
      {
        title: "Official KPSC FDA/SDA Syllabus & Rules",
        filename: "kpsc_fda_sda_syllabus.pdf",
        date: "25.05.2026",
        size: "820 KB",
        description: "Official KPSC guidelines outlining general Kannada, English, and general knowledge syllabi.",
        highlights: ["FDA administrative posts", "Paper 1 & Paper 2 structures", "Compulsory Kannada eligibility rules"]
      }
    ],
    mockExams: [
      {
        id: "fda_paper1",
        title: "KPSC FDA Paper 1: General Knowledge",
        subtitle: "Official KPSC FDA Mock Simulator",
        duration: 120,
        questions: [
          {
            question: "Who is known as the father of Karnataka Music (Carnatic Music)?",
            options: ["Purandara Dasa", "Kanakadasa", "Tyagaraja", "Muthuswami Dikshitar"],
            answer: "Purandara Dasa",
            explanation: "Purandara Dasa is widely revered as the 'Pitamaha' or father of Carnatic music."
          }
        ]
      }
    ]
  }
};

const SidebarItem = ({ id, icon, label, activePage, setActivePage, setIsMobileMenuOpen }) => (
  <button
    onClick={() => {
      setActivePage(id);
      setIsMobileMenuOpen(false);
    }}
    className={`w-full flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 ${
      activePage === id
        ? "bg-primary text-white shadow-xl shadow-primary/20 scale-105 border border-primary-hover/30"
        : "text-gray-500 dark:text-gray-400 hover:bg-primary/10 hover:text-primary dark:hover:bg-white/5 dark:hover:text-white"
    }`}
  >
    <span className="text-xl flex-shrink-0">{icon}</span>
    <span className="font-bold tracking-wide text-sm">{label}</span>
  </button>
);

export default function AOPrepTracker() {
  const [examId, setExamId] = useState(null); // 'kpsc_ao', 'kpsc_kas', 'kea_pdo'
  const [stream, setStream] = useState(null); // 'A' or 'B'
  const [activePage, setActivePage] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState("light"); // Strictly enforced light mode only
  const [mounted, setMounted] = useState(false);

  // Bookmarking & Spaced Repetition Deck
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState([]);
  const [deckExamFilter, setDeckExamFilter] = useState("current");
  const [deckSourceFilter, setDeckSourceFilter] = useState("all");
  const [revealedDeckCards, setRevealedDeckCards] = useState({});
  const [reviewedCardQuestions, setReviewedCardQuestions] = useState([]);

  // Day Notes States
  const [dayNotes, setDayNotes] = useState({});
  const [expandedNotesDays, setExpandedNotesDays] = useState({});

  // Pomodoro Nature Timer States
  const [pomodoroTimeLeft, setPomodoroTimeLeft] = useState(1500); // 25 minutes default
  const [pomodoroIsActive, setPomodoroIsActive] = useState(false);
  const [pomodoroMode, setPomodoroMode] = useState("study"); // 'study', 'shortBreak', 'longBreak'
  const [pomodoroActiveTask, setPomodoroActiveTask] = useState("");
  const [pomodoroAmbientSound, setPomodoroAmbientSound] = useState("off"); // 'off', 'rain', 'ocean', 'zen'
  const [pomodoroIsCollapsed, setPomodoroIsCollapsed] = useState(true);

  // Unified checklist state instead of checklistA/B
  const [checklist, setChecklist] = useState([]);

  // Document hub state
  const [searchDocQuery, setSearchDocQuery] = useState("");

  // Quiz Hub States
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Mock Test Simulator States
  const [selectedTest, setSelectedTest] = useState(null);
  const [testAnswers, setTestAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState({});
  const [testTimeLeft, setTestTimeLeft] = useState(7200);
  const [testScoreSummary, setTestScoreSummary] = useState(null);
  const [currentTestQuestion, setCurrentTestQuestion] = useState(0);
  const [recentScores, setRecentScores] = useState({});

  // Kannada Qualifying Test & Drill States
  const [kannadaTestActive, setKannadaTestActive] = useState(false);
  const [kannadaAnswers, setKannadaAnswers] = useState({});
  const [kannadaTimeLeft, setKannadaTimeLeft] = useState(3600); // 60 minutes
  const [kannadaSubmitted, setKannadaSubmitted] = useState(false);
  const [kannadaScoreSummary, setKannadaScoreSummary] = useState(null);
  const [currentKannadaQuestion, setCurrentKannadaQuestion] = useState(0);
  const [kannadaMarkedForReview, setKannadaMarkedForReview] = useState({});
  const [translationRevealed, setTranslationRevealed] = useState({});
  const [userTranslations, setUserTranslations] = useState({});
  const [activeGrammarTopic, setActiveGrammarTopic] = useState(null);

  // ==========================================
  // 3. PERSISTENCE, THEME & TIMERS
  // ==========================================
  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
      // Load onboarding selection
      const savedExam = localStorage.getItem("ao_exam");
      const savedStream = localStorage.getItem("ao_stream");
      if (savedExam) {
        setExamId(savedExam);
      }
      if (savedStream) {
        setStream(savedStream);
      }

      // Load mock scores dictionary
      const savedScores = localStorage.getItem("ao_mock_scores_dict");
      if (savedScores) {
        setRecentScores(JSON.parse(savedScores));
      }

      // Load bookmarks
      const savedBookmarks = localStorage.getItem("ao_bookmarks");
      if (savedBookmarks) {
        try {
          setBookmarkedQuestions(JSON.parse(savedBookmarks));
        } catch (e) {
          console.error(e);
        }
      }

      // Load day notes
      const savedNotes = localStorage.getItem("ao_day_notes");
      if (savedNotes) {
        try {
          setDayNotes(JSON.parse(savedNotes));
        } catch (e) {
          console.error(e);
        }
      }

      // Enforce default light theme strictly
      setTheme("light");
      localStorage.setItem("ao_theme", "light");
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("dark");
    }, 0);
  }, []);

  // Sync checklist when examId or stream changes
  useEffect(() => {
    if (!examId || !stream) return;
    const storageKey = `${examId}_checklist_${stream}`;
    const saved = localStorage.getItem(storageKey);
    const defaultPlan = EXAMS_CONFIG[examId].streams[stream].studyPlan;
    setTimeout(() => {
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length === defaultPlan.length) {
          setChecklist(parsed);
        } else {
          setChecklist(defaultPlan);
        }
      } else {
        setChecklist(defaultPlan);
      }
    }, 0);
  }, [examId, stream]);

  // Theme Toggle Trigger (Disabled - Enforced Light Mode Only)
  const toggleTheme = () => {
    // No-op
  };

  // Save selection
  const handleSelectExam = (selected) => {
    setExamId(selected);
    if (selected) {
      localStorage.setItem("ao_exam", selected);
    } else {
      localStorage.removeItem("ao_exam");
      setStream(null);
      localStorage.removeItem("ao_stream");
    }
  };

  const handleSelectStream = (selected) => {
    setStream(selected);
    localStorage.setItem("ao_stream", selected);
    setActivePage("dashboard");
  };

  // Switch Stream manually
  const handleResetStream = () => {
    setStream(null);
    localStorage.removeItem("ao_stream");
  };

  // Toggle Day Completion
  const toggleDayComplete = (index) => {
    const updated = [...checklist];
    updated[index].done = !updated[index].done;
    setChecklist(updated);
    const storageKey = `${examId}_checklist_${stream}`;
    localStorage.setItem(storageKey, JSON.stringify(updated));
  };

  // Toggle bookmark for Spaced Repetition deck
  const toggleBookmark = useCallback((questionObj, source, sourceName) => {
    setBookmarkedQuestions(prev => {
      const exists = prev.some(item => item.question === questionObj.question);
      let updated;
      if (exists) {
        updated = prev.filter(item => item.question !== questionObj.question);
      } else {
        updated = [
          ...prev,
          {
            examId,
            stream,
            source, // 'quiz' or 'mock'
            sourceName, // e.g. quiz.chapter or test.title
            question: questionObj.question,
            options: questionObj.options,
            answer: questionObj.answer,
            explanation: questionObj.explanation,
            bookmarkedAt: new Date().toISOString()
          }
        ];
      }
      localStorage.setItem("ao_bookmarks", JSON.stringify(updated));
      return updated;
    });
  }, [examId, stream]);

  // Web Audio Ambient Synthesizer
  const audioCtxRef = useRef(null);
  const soundNodesRef = useRef([]);

  const playChime = useCallback(() => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const playTone = (freq, time, duration) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.3, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        
        osc.start(time);
        osc.stop(time + duration);
      };

      const now = ctx.currentTime;
      playTone(523.25, now, 0.4); // C5
      playTone(659.25, now + 0.15, 0.5); // E5
      playTone(783.99, now + 0.3, 0.8); // G5
    } catch (e) {
      console.warn("Failed to play chime:", e);
    }
  }, []);

  const stopAmbientSound = useCallback(() => {
    if (soundNodesRef.current) {
      soundNodesRef.current.forEach(node => {
        try { node.stop(); } catch (e) {}
        try { node.disconnect(); } catch (e) {}
      });
      soundNodesRef.current = [];
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
      try { audioCtxRef.current.close(); } catch (e) {}
      audioCtxRef.current = null;
    }
  }, []);

  const startAmbientSound = useCallback((type) => {
    stopAmbientSound();
    if (type === "off") return;

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const nodes = [];

      // Helper to create white noise buffer
      const createNoiseBuffer = () => {
        const bufferSize = 2 * ctx.sampleRate;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }
        return noiseBuffer;
      };

      if (type === "rain") {
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer();
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(600, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);

        noise.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);
        noise.start();
        nodes.push(noise);

        // Schedule random raindrops
        const dripInterval = setInterval(() => {
          if (ctx.state === "closed") {
            clearInterval(dripInterval);
            return;
          }
          try {
            const osc = ctx.createOscillator();
            const dripGain = ctx.createGain();
            osc.connect(dripGain);
            dripGain.connect(ctx.destination);

            osc.type = "sine";
            const pitch = 800 + Math.random() * 800;
            osc.frequency.setValueAtTime(pitch, ctx.currentTime);
            dripGain.gain.setValueAtTime(0, ctx.currentTime);
            dripGain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 0.01);
            dripGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.1);

            osc.start();
            osc.stop(ctx.currentTime + 0.12);
          } catch (e) {}
        }, 150);

        nodes.push({ stop: () => clearInterval(dripInterval), disconnect: () => {} });

      } else if (type === "ocean") {
        const noise = ctx.createBufferSource();
        noise.buffer = createNoiseBuffer();
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(400, ctx.currentTime);
        filter.Q.setValueAtTime(1, ctx.currentTime);

        const waveGain = ctx.createGain();
        waveGain.gain.setValueAtTime(0.1, ctx.currentTime);

        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime);

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(150, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        const gainLfo = ctx.createOscillator();
        gainLfo.frequency.setValueAtTime(0.12, ctx.currentTime);
        const gainLfoGain = ctx.createGain();
        gainLfoGain.gain.setValueAtTime(0.06, ctx.currentTime);
        gainLfo.connect(gainLfoGain);
        
        gainLfoGain.connect(waveGain.gain);
        
        noise.connect(filter);
        filter.connect(waveGain);
        waveGain.connect(ctx.destination);

        noise.start();
        lfo.start();
        gainLfo.start();

        nodes.push(noise, lfo, gainLfo);

      } else if (type === "zen") {
        const osc1 = ctx.createOscillator();
        osc1.frequency.setValueAtTime(110, ctx.currentTime);

        const osc2 = ctx.createOscillator();
        osc2.frequency.setValueAtTime(110.5, ctx.currentTime);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(220, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc1.start();
        osc2.start();

        nodes.push(osc1, osc2);
      }

      soundNodesRef.current = nodes;
    } catch (e) {
      console.warn("Failed to start audio:", e);
    }
  }, [stopAmbientSound]);

  // Audio Context side-effects
  useEffect(() => {
    if (pomodoroIsActive && pomodoroAmbientSound !== "off") {
      startAmbientSound(pomodoroAmbientSound);
    } else {
      stopAmbientSound();
    }
    return () => {
      stopAmbientSound();
    };
  }, [pomodoroIsActive, pomodoroAmbientSound, startAmbientSound, stopAmbientSound]);

  // Pomodoro timer ticking logic
  useEffect(() => {
    let timerInterval = null;
    if (pomodoroIsActive) {
      timerInterval = setInterval(() => {
        setPomodoroTimeLeft(prev => {
          if (prev <= 1) {
            setPomodoroIsActive(false);
            playChime();
            if (pomodoroMode === "study") {
              setPomodoroMode("shortBreak");
              return 300; // 5 min break
            } else {
              setPomodoroMode("study");
              return 1500; // 25 min study
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerInterval);
    }
    return () => clearInterval(timerInterval);
  }, [pomodoroIsActive, pomodoroMode, playChime]);

  // Progress Calculations
  const completedDaysCount = checklist.filter((d) => d.done).length;
  const progressPercentage = checklist.length > 0 ? Math.round((completedDaysCount / checklist.length) * 100) : 0;



  // ==========================================
  // 4. MOCK EXAM HANDLERS (Negative Marking Engine)
  // ==========================================
  const handleStartTest = (test) => {
    setSelectedTest(test);
    setTestAnswers({});
    setMarkedForReview({});
    setTestScoreSummary(null);
    setTestTimeLeft(test.duration * 60);
    setCurrentTestQuestion(0);
  };

  const handleToggleMarkReview = (index) => {
    setMarkedForReview((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleSubmitTest = useCallback(() => {
    if (!selectedTest) return;

    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    selectedTest.questions.forEach((q, idx) => {
      const answered = testAnswers[idx];
      if (answered === undefined) {
        unattemptedCount++;
      } else if (answered === q.answer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    });

    const rawScore = correctCount * 3;
    const penalty = incorrectCount * 0.75;
    const finalScore = parseFloat((rawScore - penalty).toFixed(2));

    const resultSummary = {
      totalQuestions: selectedTest.questions.length,
      correct: correctCount,
      incorrect: incorrectCount,
      unattempted: unattemptedCount,
      rawScore: rawScore,
      penalty: penalty,
      finalScore: finalScore,
      maxMarks: selectedTest.questions.length * 3
    };

    setTestScoreSummary(resultSummary);

    const updatedScores = {
      ...recentScores,
      [`${examId}_${selectedTest.id}`]: finalScore
    };
    setRecentScores(updatedScores);
    localStorage.setItem("ao_mock_scores_dict", JSON.stringify(updatedScores));
  }, [selectedTest, testAnswers, recentScores, examId]);

  // Mock Test timer effect
  useEffect(() => {
    if (!selectedTest || testScoreSummary) return;

    const timer = setInterval(() => {
      setTestTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [selectedTest, testScoreSummary, handleSubmitTest]);

  const formatSeconds = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Kannada Qualifying Test Submit Handler
  const handleSubmitKannadaTest = useCallback(() => {
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    KANNADA_MOCK_EXAM.questions.forEach((q, idx) => {
      const ans = kannadaAnswers[idx];
      if (ans === undefined) {
        unattemptedCount++;
      } else if (ans === q.answer) {
        correctCount++;
      } else {
        incorrectCount++;
      }
    });

    const finalScore = correctCount * 5; // 5 marks per correct answer, total 50
    const passed = finalScore >= 17.5; // 35% passing standard

    setKannadaScoreSummary({
      totalQuestions: KANNADA_MOCK_EXAM.questions.length,
      correctCount,
      incorrectCount,
      unattemptedCount,
      score: finalScore,
      passed
    });
    setKannadaSubmitted(true);
  }, [kannadaAnswers]);

  // Kannada Test timer effect
  useEffect(() => {
    if (!kannadaTestActive || kannadaSubmitted) return;

    const timer = setInterval(() => {
      setKannadaTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitKannadaTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [kannadaTestActive, kannadaSubmitted, handleSubmitKannadaTest]);

  // ==========================================
  // 5. HELPER COMPONENTS & CUSTOM SVG ICONS
  // ==========================================

  // If no exam selected, render beautiful premium Exam Selection Hub Onboarding Screen
  if (!examId) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center p-6 relative overflow-hidden">
        
        {/* Decorative Nature Glows */}
        <div className="absolute top-[-10%] left-[-20%] w-[60rem] h-[60rem] rounded-full bg-primary/5 dark:bg-primary/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[60rem] h-[60rem] rounded-full bg-emerald-500/5 dark:bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

        {/* Global Floating Theme Switcher */}


        <div className="max-w-5xl w-full text-center z-10 py-12">
          
          {/* Logo Brand */}
          <div className="inline-flex items-center space-x-3 mb-6 bg-white dark:bg-white/5 border border-border px-6 py-3 rounded-full shadow-lg">
            <span className="text-2xl animate-bounce">🎓</span>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-primary">Krak Prep Arena</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-800 dark:text-white mb-6 leading-tight">
            Karnataka State <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-500 to-amber-500 dark:to-yellow-500">
              Krak Portal
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed">
            Evolve your revision with a config-driven 30-day intensive syllabus, official KEA/KPSC gazette documents, and live mock engines with negative-marking simulations.
          </p>

          <h3 className="text-xs font-extrabold text-slate-500 dark:text-gray-400 uppercase tracking-[0.3em] mb-8">
            SELECT AN ACTIVE RECRUITMENT PORTAL
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left max-w-6xl mx-auto">
            {Object.keys(EXAMS_CONFIG).map((key) => {
              const exam = EXAMS_CONFIG[key];
              const themeVars = exam.themeVariables[theme];
              return (
                <button
                  key={key}
                  onClick={() => handleSelectExam(key)}
                  className="glass-panel border-2 hover:scale-102 transition-all duration-300 rounded-[2.5rem] p-8 group relative flex flex-col text-left hover:shadow-2xl"
                  style={{
                    borderColor: themeVars["--border"],
                    "--border": themeVars["--border"]
                  }}
                >
                  <div 
                    className="absolute top-0 right-0 w-16 h-16 rounded-bl-[3rem] flex items-center justify-center text-xl font-black"
                    style={{ backgroundColor: themeVars["--primary"] + "1a", color: themeVars["--primary"] }}
                  >
                    {exam.statusIcon}
                  </div>
                  <div 
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: themeVars["--primary"] + "1a" }}
                  >
                    {exam.statusIcon}
                  </div>
                  <h3 
                    className="text-lg font-black text-slate-800 dark:text-white mb-2 group-hover:text-primary transition-colors"
                    style={{ "--primary": themeVars["--primary"] }}
                  >
                    {exam.name.split(" (")[0]}
                  </h3>
                  <p 
                    className="text-[10px] font-black uppercase tracking-widest mb-4"
                    style={{ color: themeVars["--primary"] }}
                  >
                    {exam.board.replace("STATE ", "")}
                  </p>
                  <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed mb-6">
                    {exam.streams.A.desc.slice(0, 110)}...
                  </p>
                  <div className="mt-auto flex flex-col gap-3 w-full">
                    <span 
                      className="inline-block text-[9px] font-bold px-2.5 py-1 rounded-full border text-center uppercase tracking-wide"
                      style={{ 
                        backgroundColor: themeVars["--primary"] + "10", 
                        color: themeVars["--primary"], 
                        borderColor: themeVars["--primary"] + "20" 
                      }}
                    >
                      {exam.status}
                    </span>
                    <span 
                      className="font-black inline-flex items-center text-[10px] tracking-wider uppercase"
                      style={{ color: themeVars["--primary"] }}
                    >
                      Launch Portal <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-16 flex items-center justify-center space-x-6 text-slate-400 dark:text-gray-500 text-xs font-black tracking-wider">
            <span>🎓 MULTI-EXAM MATRIX</span>
            <span>•</span>
            <span>🚀 LIVE BRAND SHAPING</span>
            <span>•</span>
            <span>⚖️ SCALABLE COMPILERS</span>
          </div>

        </div>
      </div>
    );
  }

  const selectedExamObj = EXAMS_CONFIG[examId];

  // If no pathway selected, render beautiful premium Stream Onboarding Screen specific to dynamic selected exam
  if (!stream) {
    return (
      <div style={selectedExamObj.themeVariables[theme]} className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center p-6 relative overflow-hidden">
        
        {/* Decorative Nature Glows */}
        <div className="absolute top-[-10%] left-[-20%] w-[60rem] h-[60rem] rounded-full bg-primary/5 dark:bg-primary/5 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[60rem] h-[60rem] rounded-full bg-emerald-500/5 dark:bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

        {/* Global Floating Controls */}
        <div className="absolute top-6 right-6 z-50">
          <button 
            onClick={() => handleSelectExam(null)}
            className="px-4 py-2.5 rounded-full bg-white dark:bg-white/5 border border-border text-xs font-black uppercase tracking-wider hover:scale-105 active:scale-95 transition-all shadow-md text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
          >
            ← Back to Hub
          </button>
        </div>

        <div className="max-w-4xl w-full text-center z-10">
          
          {/* Logo Brand */}
          <div className="inline-flex items-center space-x-3 mb-6 bg-white dark:bg-white/5 border border-border px-6 py-3 rounded-full shadow-lg">
            <span className="text-2xl animate-bounce">{selectedExamObj.statusIcon}</span>
            <span className="text-xs font-black uppercase tracking-[0.25em] text-primary">{selectedExamObj.board}</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-800 dark:text-white mb-6 leading-tight">
            Prepare for <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-emerald-500 to-amber-500 dark:to-yellow-500">
              {selectedExamObj.name}
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed">
            Select your specific specialized stream or syllabus pathway to load your high-end study arena dashboard.
          </p>

          <h3 className="text-xs font-extrabold text-slate-500 dark:text-gray-400 uppercase tracking-[0.3em] mb-8">
            SELECT YOUR RECRUITMENT PATHWAY TO BEGIN
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto">
            
            {/* Stream A Card */}
            <button
              onClick={() => handleSelectStream("A")}
              className="glass-panel border-2 hover:border-primary/60 hover:scale-102 transition-all duration-300 rounded-[2.5rem] p-8 md:p-10 group relative flex flex-col text-left hover:shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[5rem] flex items-center justify-center text-3xl font-black text-primary/80">A</div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">📋</div>
              <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3 group-hover:text-primary transition-colors">
                {selectedExamObj.streams.A.name.split(" (")[0]}
              </h3>
              <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed mb-6">
                {selectedExamObj.streams.A.desc}
              </p>
              <span className="mt-auto text-primary font-black inline-flex items-center text-xs tracking-wider uppercase">
                Activate Stream A Checklist <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </span>
            </button>

            {/* Stream B Card */}
            <button
              onClick={() => handleSelectStream("B")}
              className="glass-panel border-2 hover:border-primary/60 hover:scale-102 transition-all duration-300 rounded-[2.5rem] p-8 md:p-10 group relative flex flex-col text-left hover:shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-[5rem] flex items-center justify-center text-3xl font-black text-primary/80">B</div>
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-3xl mb-8 group-hover:scale-110 transition-transform">🛠️</div>
              <h3 className="text-xl font-black text-slate-800 dark:text-white mb-3 group-hover:text-primary transition-colors">
                {selectedExamObj.streams.B.name.split(" (")[0]}
              </h3>
              <p className="text-slate-600 dark:text-gray-400 text-xs leading-relaxed mb-6">
                {selectedExamObj.streams.B.desc}
              </p>
              <span className="mt-auto text-primary font-black inline-flex items-center text-xs tracking-wider uppercase">
                Activate Stream B Checklist <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </span>
            </button>

          </div>

          <div className="mt-16 flex items-center justify-center space-x-6 text-slate-400 dark:text-gray-500 text-xs font-black tracking-wider">
            <span>🛡️ OFFLINE ENGINE</span>
            <span>•</span>
            <span>⚡ COMPILATION SECURE</span>
            <span>•</span>
            <span>📑 LOCALIZED CHECKLISTS</span>
          </div>

        </div>
      </div>
    );
  }

  const activeSyllabusChecklist = checklist;
  const streamLabel = selectedExamObj.streams[stream].name;

  const filteredDocuments = selectedExamObj.documents.filter(doc => 
    doc.title.toLowerCase().includes(searchDocQuery.toLowerCase()) || 
    doc.description.toLowerCase().includes(searchDocQuery.toLowerCase())
  );

  return (
    <div style={selectedExamObj.themeVariables[theme]} className="min-h-screen bg-background text-foreground flex flex-col md:flex-row relative">
      
      {/* Mobile/Tablet Header */}
      <header className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-card border-b border-border sticky top-0 z-50 shadow-sm transition-colors">
        <h1 className="text-md font-black tracking-tight text-slate-800 dark:text-white flex items-center space-x-2">
          <span className="text-primary text-xl">{selectedExamObj.statusIcon}</span>
          <span>Krak • {selectedExamObj.name.split(" (")[0]}</span>
        </h1>
        <div className="flex items-center space-x-3">

          <span className="text-[10px] bg-primary/10 border border-primary/20 text-primary px-2.5 py-1 rounded-full font-black uppercase">
            Stream {stream}
          </span>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-slate-500 dark:text-gray-400 font-bold text-xl focus:outline-none"
          >
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>

      {/* Collapse-Responsive Sidebar Drawer */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 md:relative md:translate-x-0 transition-transform duration-300
        w-72 md:w-80 bg-white dark:bg-sidebar border-r border-border p-6 md:p-8 flex flex-col justify-between shadow-2xl md:shadow-none
        ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div>
          {/* Logo Brand Header */}
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white text-xl shadow-lg shadow-primary/20">{selectedExamObj.statusIcon}</div>
              <div>
                <h1 className="text-md font-black tracking-tight text-slate-800 dark:text-white leading-none">Krak • {selectedExamObj.name.split(" (")[0]}</h1>
                <span className="text-[9px] text-slate-400 dark:text-gray-500 uppercase tracking-widest font-black">{selectedExamObj.board.split(" (")[0]}</span>
              </div>
            </div>
            {/* Collapse button inside mobile drawer */}
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden p-1.5 text-slate-400 hover:text-slate-600 focus:outline-none"
            >
              ✕
            </button>
          </div>
 
          {/* Navigation Links */}
          <nav className="space-y-2">
            <SidebarItem id="dashboard" icon="📊" label="Overview" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="analytics" icon="📈" label="Performance Hub" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="study" icon="📅" label="Syllabus & 30-Day plan" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="quizzes" icon="⚡" label="Practice Quizzes" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="mock" icon="📝" label="Mock test Center" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="deck" icon="🧠" label="Revision Deck" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="kannada" icon="💡" label="Kannada Qualifier" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="documents" icon="📚" label="Official Documents" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
            <SidebarItem id="downloads" icon="📥" label="Download Papers" activePage={activePage} setActivePage={setActivePage} setIsMobileMenuOpen={setIsMobileMenuOpen} />
          </nav>
        </div>
 
        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-border mt-8">
          
          {/* Pathway status */}
          <div className="mb-6 p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-border">
            <p className="text-[9px] font-black text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">Selected Stream</p>
            <p className="text-xs font-bold text-slate-800 dark:text-white leading-snug mb-3">{streamLabel}</p>
            <div className="flex flex-col gap-2">
              <button
                onClick={handleResetStream}
                className="text-[9px] font-bold text-primary hover:underline flex items-center gap-1 uppercase tracking-wider text-left"
              >
                🔄 Change Pathway
              </button>
              <button
                onClick={() => handleSelectExam(null)}
                className="text-[9px] font-extrabold text-red-500 hover:text-red-400 flex items-center gap-1 uppercase tracking-wider text-left"
              >
                🎓 Switch Exam Hub
              </button>
            </div>
          </div>
 
          {/* Progress Box */}
          <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Curriculum Mastery</span>
              <span className="text-xs font-black text-slate-800 dark:text-white">{progressPercentage}%</span>
            </div>
            <div className="w-full bg-slate-200 dark:bg-gray-800 rounded-full h-1.5">
              <div 
                className="bg-primary h-1.5 rounded-full transition-all duration-500 shadow-md shadow-primary/40" 
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>
            <p className="text-[9px] text-slate-400 dark:text-gray-500 mt-2 text-right">{completedDaysCount}/{checklist.length} Days Logged</p>
          </div>
        </div>
      </aside>
 
      {/* Backdrop overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          onClick={() => setIsMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-30 md:hidden"
        ></div>
      )}
 
      {/* Main Study Arena */}
      <main className="flex-1 p-6 md:p-10 lg:p-12 overflow-auto transition-all">
        <div className="max-w-6xl mx-auto">
 
          {/* Desktop Toolbar Header */}
          <header className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6 mb-12 border-b border-border pb-8">
            <div>
              <h2 className="text-xs font-black text-primary uppercase tracking-[0.25em] mb-2">
                {activePage === "dashboard" ? "OVERVIEW" : activePage === "deck" ? "REVISION DECK" : activePage.replace("-", " ").toUpperCase()}
              </h2>
              <h1 className="text-4xl md:text-5xl font-black text-slate-800 dark:text-white tracking-tight leading-none">
                {activePage === "dashboard" ? "Study Arena" : activePage === "deck" ? "Revision Deck" : `${activePage.replace("-", " ")} Hub`}
              </h1>
            </div>
 
            {/* Glowing Exam Status Widget & Floating Toolbar Controls */}
            <div className="flex flex-wrap items-center gap-4">
              

 
              <div className="inline-flex items-center bg-primary/10 border border-primary/30 px-6 py-3.5 rounded-2xl gap-3.5 shadow-sm">
                <span className="text-2xl animate-pulse">{selectedExamObj.statusIcon}</span>
                <div>
                  <p className="text-[9px] font-black text-primary uppercase tracking-widest leading-none mb-1">{selectedExamObj.board} Exam Status</p>
                  <p className="text-base font-black text-slate-800 dark:text-white leading-none">
                    {selectedExamObj.status.split(" (")[0]}{" "}
                    <span className="text-xs text-slate-400 dark:text-gray-500 font-medium">
                      ({selectedExamObj.status.includes(" (") ? selectedExamObj.status.split(" (")[1].replace(")", "") : ""})
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </header>

          {/* ==========================================
              A. DASHBOARD OVERVIEW SCREEN
              ========================================== */}
          {activePage === "dashboard" && (
            <div className="space-y-10 animate-in fade-in duration-500">
              
              {/* Core Stats Section */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Revision completeness */}
                <div className="glass-panel trend-card rounded-3xl p-6 relative overflow-hidden group">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-xl mb-4 group-hover:scale-110 transition-transform">📈</div>
                  <h4 className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider mb-1">Syllabus Mastered</h4>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-white">{progressPercentage}%</h3>
                  <div className="w-full bg-slate-200 dark:bg-gray-800 rounded-full h-1.5 mt-4">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                  </div>
                </div>

                {/* Score Widget */}
                <div className="glass-panel trend-card rounded-3xl p-6 relative overflow-hidden group">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-xl mb-4 group-hover:scale-110 transition-transform">🏆</div>
                  <h4 className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider mb-1">Last Mock score</h4>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-white">
                    {Object.keys(recentScores).filter(k => k.startsWith(examId)).length > 0 ? (
                      `${Math.max(...Object.keys(recentScores).filter(k => k.startsWith(examId)).map(k => recentScores[k]))} / ${selectedExamObj.mockExams[0].questions.length * 3}`
                    ) : (
                      "No Attempt"
                    )}
                  </h3>
                  <p className="text-[10px] text-slate-400 dark:text-gray-500 mt-4 font-bold uppercase tracking-wider">{selectedExamObj.board}-standard negative engine active</p>
                </div>

                {/* Study Rhythm */}
                <div className="glass-panel trend-card rounded-3xl p-6 relative overflow-hidden group">
                  <div className="w-12 h-12 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-500 text-xl mb-4 group-hover:scale-110 transition-transform">🔥</div>
                  <h4 className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider mb-1">Study Rhythm</h4>
                  <h3 className="text-3xl font-black text-slate-800 dark:text-white">Active</h3>
                  <p className="text-[10px] text-slate-400 dark:text-gray-500 mt-4 font-bold uppercase tracking-wider">Continuous Daily Target Tracker active</p>
                </div>

              </div>

              {/* Main Arena Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* 30-Day Milestones Summary */}
                <section className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                        <span>📅</span> Upcoming Milestones
                      </h3>
                      <button 
                        onClick={() => setActivePage("study")}
                        className="text-xs text-primary font-bold hover:underline"
                      >
                        Detailed Plan →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {activeSyllabusChecklist.filter(d => !d.done).slice(0, 3).map((item, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl flex items-start justify-between hover:border-primary/20 transition-all trend-card"
                        >
                          <div>
                            <span className="text-[9px] font-black uppercase text-primary tracking-widest">{item.day} • {item.subject}</span>
                            <p className="text-xs text-slate-600 dark:text-gray-400 mt-1 leading-relaxed">{item.topic.slice(0, 100)}...</p>
                          </div>
                          <button
                            onClick={() => toggleDayComplete(activeSyllabusChecklist.findIndex(d => d.day === item.day))}
                            className="text-lg bg-primary/10 hover:bg-primary/20 p-2 rounded-xl text-primary transition-all ml-4 flex-shrink-0"
                            title="Mark as completed"
                          >
                            ✓
                          </button>
                        </div>
                      ))}
                      {activeSyllabusChecklist.filter(d => !d.done).length === 0 && (
                        <div className="text-center py-10 bg-primary/5 rounded-2xl border border-primary/15">
                          <span className="text-4xl">🎉</span>
                          <h4 className="font-bold text-slate-800 dark:text-white mt-3">All Days Mastered!</h4>
                          <p className="text-xs text-slate-500 dark:text-gray-400 mt-1">You are completely prepared for the {selectedExamObj.name} exam!</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                    <span className="text-xs text-slate-400 dark:text-gray-500 font-medium">Progress saved automatically.</span>
                  </div>
                </section>

                {/* Documents Hub Fast Access */}
                <section className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-extrabold text-slate-800 dark:text-white flex items-center gap-2">
                        <span>📚</span> Official {selectedExamObj.board.split(" (")[0]} Board PDFs
                      </h3>
                      <button 
                        onClick={() => setActivePage("documents")}
                        className="text-xs text-primary font-bold hover:underline"
                      >
                        All Documents →
                      </button>
                    </div>
 
                    <div className="space-y-4">
                      {selectedExamObj.documents.slice(0, 3).map((doc, idx) => (
                        <div 
                          key={idx} 
                          className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl flex items-center justify-between hover:border-primary/20 transition-all trend-card"
                        >
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">📄</span>
                            <div>
                              <h4 className="text-xs font-bold text-slate-800 dark:text-white">{doc.title}</h4>
                              <span className="text-[10px] text-slate-400 dark:text-gray-500 font-medium">{doc.size} • PDF Reference</span>
                            </div>
                          </div>
                          <a 
                            href={`/pdfs/${doc.filename}`}
                            download
                            className="bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-border p-2.5 rounded-xl text-xs font-bold transition-all text-slate-700 dark:text-white shadow-sm"
                            title="Download PDF"
                          >
                            💾
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 dark:text-gray-500 leading-normal mt-6">
                    Disclaimer: These official recruitment documents are loaded natively from your system and copied to local public repository folders.
                  </p>
                </section>

              </div>
            </div>
          )}

          {/* ==========================================
              A2. PERFORMANCE ANALYTICS DASHBOARD SCREEN
              ========================================== */}
          {/* ==========================================
              A2. PERFORMANCE ANALYTICS DASHBOARD SCREEN
              ========================================== */}
          {activePage === "analytics" && (() => {
            // Dynamic Subject Mastery from active checklist (works for all exams)
            const uniqueSubjects = Array.from(new Set(checklist.map(d => d.subject.split(":")[0])));
            
            const subjectMastery = uniqueSubjects.map(subName => {
              const totalItems = checklist.filter(d => d.subject.split(":")[0] === subName).length;
              const completedItems = checklist.filter(d => d.subject.split(":")[0] === subName && d.done).length;
              const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
              return {
                name: subName,
                pct,
                completed: completedItems,
                total: totalItems
              };
            });

            // Mock Attempts Timeline
            const attempts = selectedExamObj.mockExams.map((exam, idx) => {
              const score = recentScores[`${examId}_${exam.id}`];
              return {
                id: exam.id,
                title: exam.title || `Mock Exam ${idx + 1}`,
                score: score !== undefined ? score : null,
                maxScore: exam.questions.length * 3
              };
            });

            const attempted = attempts.filter(a => a.score !== null);

            // Inject Sample Simulated History for visually stunning demonstration
            const handleInjectSampleData = () => {
              const mockTestIds = selectedExamObj.mockExams.map(m => m.id);
              const simulated = {};
              mockTestIds.forEach((id, i) => {
                const max = selectedExamObj.mockExams[0].questions.length * 3;
                // progressive mock score scaling
                const progressPct = 0.52 + (i * 0.09) + (Math.random() * 0.05);
                simulated[`${examId}_${id}`] = Math.min(max, Math.round(max * progressPct));
              });
              
              // also simulate some checklist items mastered to show analytics working
              const newChecklist = checklist.map(item => {
                return {
                  ...item,
                  done: Math.random() < 0.45
                };
              });

              setChecklist(newChecklist);
              const storageKey = `${examId}_checklist_${stream}`;
              localStorage.setItem(storageKey, JSON.stringify(newChecklist));

              const updatedScores = { ...recentScores, ...simulated };
              setRecentScores(updatedScores);
              localStorage.setItem("ao_mock_scores_dict", JSON.stringify(updatedScores));
            };

            // Generate smart actionable study advice
            const weakestSubject = [...subjectMastery].sort((a, b) => a.pct - b.pct)[0];
            const strongestSubject = [...subjectMastery].sort((a, b) => b.pct - a.pct)[0];
            
            let adviceHeader = "👉 Get Started!";
            let adviceText = "Your curriculum mastery is currently at 0%. We recommend starting with Day 1 under the Syllabus & 30-Day Plan tab to unlock your foundation.";
            let adviceAction = "Launch Day 1 Core Studies";
            let actionPage = "study";

            if (progressPercentage > 0) {
              if (weakestSubject && weakestSubject.pct < 60) {
                adviceHeader = `⚠️ Review Needed: ${weakestSubject.name}`;
                adviceText = `Your mastery coverage in "${weakestSubject.name}" is currently at ${weakestSubject.pct}%. We strongly recommend dedicating your next study session to checklist objectives and practice quizzes in this chapter.`;
                adviceAction = `Go to ${weakestSubject.name} Syllabus`;
                actionPage = "study";
              } else if (attempted.length > 0) {
                const lastAttempt = attempted[attempted.length - 1];
                const lastPct = (lastAttempt.score / lastAttempt.maxScore) * 100;
                if (lastPct < 50) {
                  adviceHeader = "🎯 Focus Area: Mock Exam Performance";
                  adviceText = `Your latest performance on "${lastAttempt.title}" was ${Math.round(lastPct)}%. Focus on reviewing the detailed solutions audit inside the Mock Test Center to patch conceptual gaps.`;
                  adviceAction = "Open Mock Test Center";
                  actionPage = "mock";
                } else {
                  adviceHeader = "🔥 Keep Up The Rhythm!";
                  adviceText = `Excellent effort! Your current strongest chapter is "${strongestSubject.name}" at ${strongestSubject.pct}% mastery. Maintain this high rhythm across other topics.`;
                  adviceAction = "Take Chapterized Quizzes";
                  actionPage = "quizzes";
                }
              }
            }

            return (
              <div className="space-y-10 animate-in fade-in duration-500">
                
                {/* Intro Banner */}
                <div className="glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-2xl font-black text-slate-800 dark:text-white">Prep Performance Analytics</h3>
                    <p className="text-xs text-slate-500 dark:text-gray-400 max-w-xl leading-relaxed">
                      Visualize score timelines, track real-time mastery coverage derived directly from your daily study checklist, and act on targeted learning alerts.
                    </p>
                  </div>
                  <button
                    onClick={handleInjectSampleData}
                    className="px-5 py-3 bg-primary/10 hover:bg-primary/25 border border-primary/30 text-primary text-xs font-black rounded-xl transition-all"
                  >
                    📈 Inject Demo simulated Prep Scores
                  </button>
                </div>

                {/* Main Dashboard Rows */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Pane: Charts */}
                  <div className="lg:col-span-8 space-y-8">
                    
                    {/* SVG Score Timeline Curve Graph */}
                    <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
                      <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                        <h4 className="font-extrabold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                          <span>📈</span> Mock Exam Score Trajectory
                        </h4>
                        <span className="text-[10px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider">Timed Practice timeline</span>
                      </div>

                      {attempted.length === 0 ? (
                        <div className="text-center py-16 space-y-6">
                          <span className="text-5xl block">📊</span>
                          <div className="space-y-2">
                            <h5 className="font-bold text-slate-700 dark:text-white text-xs">No Mock Test Scores Registered</h5>
                            <p className="text-[11px] text-slate-400 dark:text-gray-500 max-w-xs mx-auto leading-relaxed">
                              Complete a practice test inside the simulator or click &quot;Inject Demo Prep Scores&quot; above to populate this SVG trend graph.
                            </p>
                          </div>
                          <button
                            onClick={() => setActivePage("mock")}
                            className="px-5 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all"
                          >
                            🚀 Open Mock test Center
                          </button>
                        </div>
                      ) : (() => {
                        // Math and coordinates configuration for SVG plotting
                        const width = 500;
                        const height = 180;
                        const paddingX = 40;
                        const paddingY = 25;
                        
                        const points = attempted.map((item, idx) => {
                          const x = paddingX + (idx * (width - paddingX * 2)) / Math.max(1, attempted.length - 1);
                          const y = height - paddingY - (item.score / item.maxScore) * (height - paddingY * 2);
                          return { x, y, score: item.score, maxScore: item.maxScore, title: item.title };
                        });

                        const pathD = points.map((p, idx) => `${idx === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
                        const fillD = attempted.length > 1 
                          ? `${pathD} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z` 
                          : "";

                        return (
                          <div className="space-y-4">
                            
                            {/* Graphic Canvas wrapper */}
                            <div className="relative w-full aspect-[5/2.2] bg-slate-50 dark:bg-black/10 rounded-2xl border border-border p-4 flex items-center justify-center">
                              <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full overflow-visible">
                                <defs>
                                  <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.0" />
                                  </linearGradient>
                                </defs>

                                {/* Grid Axes lines */}
                                <line x1={paddingX} y1={height - paddingY} x2={width - paddingX} y2={height - paddingY} stroke="currentColor" className="text-border" strokeWidth="1.5" />
                                <line x1={paddingX} y1={paddingY} x2={paddingX} y2={height - paddingY} stroke="currentColor" className="text-border" strokeWidth="1.5" />
                                
                                {/* 50% & 80% dotted benchmark target lines */}
                                <line x1={paddingX} y1={height - paddingY - 0.5 * (height - paddingY * 2)} x2={width - paddingX} y2={height - paddingY - 0.5 * (height - paddingY * 2)} stroke="currentColor" className="text-slate-300 dark:text-gray-800" strokeDasharray="3,3" strokeWidth="1" />
                                <text x={width - paddingX + 5} y={height - paddingY - 0.5 * (height - paddingY * 2) + 3} className="fill-slate-400 dark:fill-gray-600 text-[8px] font-bold">50%</text>

                                <line x1={paddingX} y1={height - paddingY - 0.8 * (height - paddingY * 2)} x2={width - paddingX} y2={height - paddingY - 0.8 * (height - paddingY * 2)} stroke="currentColor" className="text-slate-300 dark:text-gray-800" strokeDasharray="3,3" strokeWidth="1" />
                                <text x={width - paddingX + 5} y={height - paddingY - 0.8 * (height - paddingY * 2) + 3} className="fill-emerald-500/70 text-[8px] font-bold">80%</text>

                                {/* Curve Path Area Fill */}
                                {attempted.length > 1 && (
                                  <path d={fillD} fill="url(#chartGradient)" />
                                )}

                                {/* Curve Stroke Line */}
                                <path d={pathD} fill="none" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                                {/* Interactive Dot Pointers */}
                                {points.map((p, idx) => (
                                  <g key={idx} className="group/dot cursor-pointer">
                                    <circle cx={p.x} cy={p.y} r="6" fill="var(--primary)" className="stroke-white dark:stroke-black stroke-2 shadow-sm transition-transform duration-200 hover:scale-150" />
                                    
                                    {/* Tooltip Hover Bubble */}
                                    <g className="opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200 pointer-events-none">
                                      <rect x={p.x - 50} y={p.y - 35} width="100" height="25" rx="6" className="fill-slate-800 dark:fill-white" />
                                      <text x={p.x} y={p.y - 20} className="fill-white dark:fill-slate-800 text-[8px] font-black text-center" textAnchor="middle">
                                        {p.score} / {p.maxScore} MARKS
                                      </text>
                                    </g>
                                  </g>
                                ))}

                                {/* X Axis Indicators */}
                                {points.map((p, idx) => (
                                  <text key={idx} x={p.x} y={height - 8} className="fill-slate-400 dark:fill-gray-500 text-[8px] font-bold text-center" textAnchor="middle">
                                    T{idx + 1}
                                  </text>
                                ))}
                              </svg>
                            </div>

                            {/* Attempts List */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                              {attempted.map((item, idx) => {
                                const pct = Math.round((item.score / item.maxScore) * 100);
                                return (
                                  <div key={idx} className="p-3 bg-white dark:bg-white/5 border border-border rounded-xl flex items-center justify-between text-xs font-bold">
                                    <div className="space-y-0.5">
                                      <span className="block text-slate-800 dark:text-white">{item.title}</span>
                                      <span className="text-[10px] text-slate-400 dark:text-gray-500 font-normal">Attempt #{idx + 1}</span>
                                    </div>
                                    <div className="text-right">
                                      <span className="block text-slate-800 dark:text-white">{item.score} / {item.maxScore}</span>
                                      <span className={`text-[10px] font-black ${pct >= 60 ? "text-emerald-600" : "text-amber-600"}`}>{pct}% Correct</span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                          </div>
                        );
                      })()}
                    </div>

                    {/* Chapter-wise curriculum coverage tracking */}
                    <div className="glass-panel rounded-3xl p-6">
                      <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                        <h4 className="font-extrabold text-sm text-slate-800 dark:text-white flex items-center gap-2">
                          <span>📊</span> Subject Coverage Breakdown
                        </h4>
                        <span className="text-[10px] text-slate-400 dark:text-gray-500 font-bold uppercase tracking-wider">Curriculum mastery</span>
                      </div>

                      <div className="space-y-5">
                        {subjectMastery.map((sub, idx) => (
                          <div key={idx} className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold">
                              <span className="text-slate-800 dark:text-white">{sub.name}</span>
                              <span className="text-slate-500 dark:text-gray-400">{sub.pct}% ({sub.completed} / {sub.total} Tasks)</span>
                            </div>
                            
                            {/* Mastery Slider bar */}
                            <div className="w-full bg-slate-100 dark:bg-white/5 border border-border/50 h-3 rounded-full overflow-hidden">
                              <div
                                className="bg-primary h-full rounded-full transition-all duration-500"
                                style={{ width: `${sub.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Pane: Smart Recommendations */}
                  <div className="lg:col-span-4 space-y-8">
                    
                    {/* Recommendation Card */}
                    <div className="glass-panel rounded-3xl p-6 border-2 border-primary/20 relative overflow-hidden bg-primary/5 active-glow">
                      <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
                      
                      <div className="space-y-4">
                        <span className="text-3xl block">💡</span>
                        <h4 className="font-black text-sm text-slate-800 dark:text-white uppercase tracking-wider">{adviceHeader}</h4>
                        <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
                          {adviceText}
                        </p>
                        <button
                          onClick={() => setActivePage(actionPage)}
                          className="w-full py-3 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm"
                        >
                          {adviceAction}
                        </button>
                      </div>
                    </div>

                    {/* Stats Highlights Summary widget */}
                    <div className="glass-panel rounded-3xl p-6 space-y-6">
                      <h4 className="font-extrabold text-sm text-slate-800 dark:text-white border-b border-border pb-3">
                        ⏱️ Study Stats Overview
                      </h4>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-slate-50 dark:bg-white/5 border border-border rounded-xl text-center">
                          <span className="text-[10px] text-slate-400 dark:text-gray-500 uppercase block font-bold tracking-wider">Days Mastered</span>
                          <span className="text-lg font-black text-slate-800 dark:text-white">
                            {(() => {
                              const totalDays = checklist.length;
                              const completedDays = checklist.filter(d => d.done).length;
                              return `${completedDays} / ${totalDays}`;
                            })()}
                          </span>
                        </div>

                        <div className="p-3 bg-slate-50 dark:bg-white/5 border border-border rounded-xl text-center">
                          <span className="text-[10px] text-slate-400 dark:text-gray-500 uppercase block font-bold tracking-wider">Mocks Taken</span>
                          <span className="text-lg font-black text-slate-800 dark:text-white">
                            {attempted.length}
                          </span>
                        </div>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            );
          })()}

          {/* ==========================================
              B. SYLLABUS & 30-DAY CORE MASTERY SCREEN
              ========================================== */}
          {activePage === "study" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              <div className="p-6 glass-panel rounded-3xl">
                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{selectedExamObj.name} Comprehensive Core Mastery Syllabus</h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                  Engineered directly from {selectedExamObj.board.split(" (")[0]} exam requirements. Since the exam dates are awaited, this dynamic curriculum guarantees complete and thorough coverage of every topic in the official PDF syllabus.
                </p>
              </div>

              <div className="space-y-4">
                {activeSyllabusChecklist.map((day, idx) => (
                  <div 
                    key={idx} 
                    className={`glass-panel rounded-3xl p-6 flex flex-col gap-4 transition-all duration-300 ${
                      day.done 
                        ? "border-primary/20 bg-primary/[0.02] opacity-70" 
                        : "hover:border-primary/40"
                    }`}
                  >
                    {/* Main Row */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2.5">
                          <span className="text-xs bg-primary/10 border border-primary/20 text-primary px-3 py-1 rounded-full font-black uppercase">
                            {day.day}
                          </span>
                          <h4 className="text-lg font-extrabold text-slate-800 dark:text-white">{day.subject}</h4>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed max-w-4xl">{day.topic}</p>
                      </div>

                      <div className="flex items-center space-x-3 flex-shrink-0">
                        {/* Notes Toggle Button */}
                        <button
                          onClick={() => setExpandedNotesDays(prev => ({ ...prev, [idx]: !prev[idx] }))}
                          className={`px-4 py-3 rounded-2xl text-xs font-black tracking-wider transition-all flex items-center gap-1.5 shadow-sm active:scale-[0.98] ${
                            expandedNotesDays[idx]
                              ? "bg-primary/20 text-primary border border-primary/30"
                              : "bg-white dark:bg-white/5 border border-border text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
                          }`}
                        >
                          📓 Notes {dayNotes[`${examId}_${stream}_day_${idx}`] ? "•" : ""}
                        </button>

                        {/* Mastered Button */}
                        <button
                          onClick={() => toggleDayComplete(idx)}
                          className={`px-6 py-3 rounded-2xl text-xs font-black tracking-wider transition-all whitespace-nowrap shadow-sm hover:scale-105 active:scale-95 ${
                            day.done
                              ? "bg-primary text-white"
                              : "bg-white dark:bg-white/5 border border-border text-slate-700 dark:text-white hover:bg-slate-50 dark:hover:bg-white/10"
                          }`}
                        >
                          {day.done ? "✓ Mastered" : "Mark Mastered"}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Notes Area */}
                    {expandedNotesDays[idx] && (
                      <div className="border-t border-border/50 pt-4 mt-2 space-y-4 animate-in slide-in-from-top-2 duration-200">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                            Study Notes for {day.day}
                          </span>
                          <div className="flex items-center gap-2">
                            {/* Focus Button */}
                            <button
                              onClick={() => {
                                setPomodoroActiveTask(`${day.day}: ${day.subject}`);
                                setPomodoroTimeLeft(1500); // Reset to 25 mins
                                setPomodoroMode("study");
                                setPomodoroIsActive(true);
                                setPomodoroIsCollapsed(false);
                              }}
                              className="px-3.5 py-1.5 bg-primary/10 hover:bg-primary/25 border border-primary/30 text-primary text-[10px] font-black rounded-lg transition-all flex items-center gap-1.5"
                            >
                              ⏱️ Start 25m Focus Session
                            </button>
                          </div>
                        </div>

                        <textarea
                          rows="4"
                          placeholder="Write key concepts, definitions, formulas, or paste external reference URLs (e.g. YouTube videos, PDF guides)..."
                          value={dayNotes[`${examId}_${stream}_day_${idx}`] || ""}
                          onChange={(e) => {
                            const val = e.target.value;
                            setDayNotes(prev => {
                              const updated = { ...prev, [`${examId}_${stream}_day_${idx}`]: val };
                              localStorage.setItem("ao_day_notes", JSON.stringify(updated));
                              return updated;
                            });
                          }}
                          className="w-full p-4 bg-white dark:bg-black/20 border border-border rounded-2xl text-xs text-slate-700 dark:text-white focus:border-primary focus:outline-none placeholder-slate-400 leading-relaxed shadow-inner"
                        />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ==========================================
              C. PRACTICE QUIZZES SCREEN
              ========================================== */}
          {activePage === "quizzes" && (
            <div className="animate-in fade-in duration-500">
              
              {!selectedQuiz ? (
                <div className="space-y-6">
                  <div className="p-6 glass-panel rounded-3xl mb-8">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Topic-Wise Practice Hub</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                      Short, interactive assessments seeded from actual syllabus chapters. Instantly review explanations to strengthen your core subject logic.
                    </p>
                  </div>
 
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {selectedExamObj.streams[stream].quizzes.map((quiz, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setSelectedQuiz(quiz);
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="glass-panel hover:border-primary/50 rounded-3xl p-8 text-left hover:-translate-y-1 transition-all group flex flex-col justify-between min-h-[14rem] trend-card"
                      >
                        <div>
                          <span className="text-[10px] text-primary font-bold uppercase tracking-widest">CHAPTER {idx + 1}</span>
                          <h4 className="text-xl font-black text-slate-800 dark:text-white mt-2 group-hover:text-primary transition-colors">{quiz.chapter}</h4>
                          <p className="text-sm text-slate-500 dark:text-gray-400 mt-2 font-medium">{quiz.questions.length} High-Yield Practice Questions</p>
                        </div>
                        <span className="text-primary font-bold text-xs mt-6 inline-flex items-center">
                          Start Chapter Quiz <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="glass-panel rounded-[2.5rem] p-6 md:p-10">
                  <div className="flex justify-between items-center mb-8 border-b border-border pb-6">
                    <div>
                      <button 
                        onClick={() => setSelectedQuiz(null)}
                        className="text-xs text-slate-400 dark:text-gray-500 hover:text-primary mb-2 flex items-center gap-1.5 transition-colors font-bold uppercase"
                      >
                        ← Back to Quizzes
                      </button>
                      <h3 className="text-2xl font-black text-slate-800 dark:text-white">{selectedQuiz.chapter}</h3>
                    </div>
                    <span className="text-xs bg-primary/10 border border-primary/20 text-primary px-3 py-1.5 rounded-full font-black uppercase">
                      Practice Mode
                    </span>
                  </div>

                  <div className="space-y-10 mb-10">
                    {selectedQuiz.questions.map((q, idx) => (
                      <div key={idx} className="border-b border-border/40 pb-8 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between gap-4 mb-2">
                          <span className="text-xs text-primary font-bold uppercase tracking-wider">QUESTION {idx + 1}</span>
                          <button
                            onClick={() => toggleBookmark(q, "quiz", selectedQuiz.chapter)}
                            className={`p-1.5 rounded-lg transition-all border ${
                              bookmarkedQuestions.some(item => item.question === q.question)
                                ? "bg-primary/10 text-primary border-primary/20"
                                : "bg-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white border-transparent"
                            }`}
                            title={bookmarkedQuestions.some(item => item.question === q.question) ? "Remove Bookmark" : "Bookmark Question"}
                          >
                            🔖
                          </button>
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 dark:text-white mb-6 leading-relaxed">{q.question}</h4>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {q.options.map((opt, i) => {
                            const isSelected = quizAnswers[idx] === opt;
                            const isCorrect = q.answer === opt;
                            let btnStyle = "border-border text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 bg-white dark:bg-transparent";

                            if (quizSubmitted) {
                              if (isCorrect) btnStyle = "bg-green-500/10 border-green-500 text-green-600 dark:text-green-400 font-bold";
                              else if (isSelected) btnStyle = "bg-red-500/10 border-red-500 text-red-600 dark:text-red-400";
                            } else if (isSelected) {
                              btnStyle = "bg-primary/15 border-primary text-primary font-bold";
                            }

                            return (
                              <button
                                key={i}
                                disabled={quizSubmitted}
                                onClick={() => setQuizAnswers({...quizAnswers, [idx]: opt})}
                                className={`p-4 border-2 rounded-2xl text-left transition-all text-sm flex items-center shadow-sm ${btnStyle}`}
                              >
                                <span className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-black/30 text-slate-700 dark:text-white flex items-center justify-center mr-3 text-xs uppercase font-extrabold">{String.fromCharCode(65 + i)}</span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>

                        {/* Explain block */}
                        {quizSubmitted && (
                          <div className="mt-6 p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl text-xs text-slate-500 dark:text-gray-400 leading-relaxed">
                            <span className="font-bold text-slate-800 dark:text-white block mb-1">💡 Detailed Explanation:</span>
                            {q.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4 border-t border-border pt-8">
                    {!quizSubmitted ? (
                      <button
                        onClick={() => setQuizSubmitted(true)}
                        className="px-8 py-4 bg-primary hover:bg-primary-hover text-white font-bold rounded-2xl text-sm transition-all shadow-lg shadow-primary/20 hover:scale-102 active:scale-98"
                      >
                        Submit Answers
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setQuizAnswers({});
                          setQuizSubmitted(false);
                        }}
                        className="px-8 py-4 bg-white dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 text-slate-800 dark:text-white font-bold rounded-2xl border border-border text-sm transition-all shadow-sm"
                      >
                        Retry Chapter Practice
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedQuiz(null)}
                      className="px-8 py-4 text-slate-400 dark:text-gray-500 hover:text-slate-800 dark:hover:text-white font-bold text-sm"
                    >
                      Close Quiz
                    </button>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* ==========================================
              D. MOCK TEST SIMULATOR SCREEN
              ========================================== */}
          {activePage === "mock" && (
            <div className="animate-in fade-in duration-500">
              
              {!selectedTest ? (
                <div className="space-y-8">
                  <div className="p-6 glass-panel rounded-3xl">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">{selectedExamObj.board.split(" (")[0]} Official Simulator Engine</h3>
                    <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed">
                      Practice under real exam bounds. {selectedExamObj.board.split(" (")[0]} papers feature **{selectedExamObj.mockExams[0].questions.length * 3} Marks** and **-0.25 (1/4th) negative marking** rules.
                    </p>
                  </div>
 
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {selectedExamObj.mockExams.map((test, idx) => {
                      if (test.id === "paper2_agri" && stream !== "A") return null;
                      if (test.id === "paper2_tech" && stream !== "B") return null;
                      if (test.streamFilter && test.streamFilter !== stream) return null;
 
                      const savedScore = recentScores[`${examId}_${test.id}`];
 
                      return (
                        <div
                          key={idx}
                          className="glass-panel rounded-3xl p-6 flex flex-col justify-between group transition-all trend-card"
                        >
                          <div>
                            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary text-2xl mb-6">📄</div>
                            <h4 className="text-lg font-black text-slate-800 dark:text-white group-hover:text-primary transition-colors leading-tight mb-2">{test.title}</h4>
                            <p className="text-xs text-slate-400 dark:text-gray-500 mb-4 font-semibold">{test.subtitle}</p>
                            <div className="flex flex-wrap gap-2 mb-6">
                              <span className="text-[10px] bg-slate-100 dark:bg-white/5 border border-border text-slate-600 dark:text-gray-400 px-2.5 py-1 rounded-full font-bold">{test.duration} Minutes</span>
                              <span className="text-[10px] bg-slate-100 dark:bg-white/5 border border-border text-slate-600 dark:text-gray-400 px-2.5 py-1 rounded-full font-bold">{test.questions.length * 3} Marks</span>
                              <span className="text-[10px] bg-red-500/10 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-full font-bold">-0.25 penalty</span>
                            </div>
                          </div>
 
                          <div className="pt-4 border-t border-border flex items-center justify-between">
                            <div>
                              <span className="text-[9px] text-slate-400 dark:text-gray-500 uppercase tracking-widest block font-black">LATEST SCORE</span>
                              <span className="text-sm font-bold text-slate-800 dark:text-white">{savedScore !== undefined ? `${savedScore} / ${test.questions.length * 3}` : "No Attempt Yet"}</span>
                            </div>
                            <button
                              onClick={() => handleStartTest(test)}
                              className="bg-primary hover:bg-primary-hover text-white text-xs font-black px-4 py-2.5 rounded-xl transition-all shadow-sm hover:scale-105 active:scale-95"
                            >
                              Start
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="glass-panel rounded-[2.5rem] p-6 md:p-10 relative overflow-hidden">
                  
                  {/* Progress Indicator */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200 dark:bg-gray-800">
                    <div 
                      className="h-full bg-primary transition-all duration-300 shadow-md shadow-primary/45"
                      style={{ width: `${(Object.keys(testAnswers).length / selectedTest.questions.length) * 100}%` }}
                    ></div>
                  </div>

                  <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8 border-b border-border pb-6">
                    <div>
                      <button 
                        onClick={() => setSelectedTest(null)}
                        className="text-xs text-slate-400 dark:text-gray-500 hover:text-primary mb-2 flex items-center gap-1.5 transition-colors uppercase font-bold"
                      >
                        ← Quit Exam Simulator
                      </button>
                      <h3 className="text-2xl font-black text-slate-800 dark:text-white">{selectedTest.title}</h3>
                    </div>
                    {!testScoreSummary && (
                      <div className={`px-6 py-3 rounded-2xl font-black text-xl flex items-center gap-2.5 ${testTimeLeft < 300 ? "bg-red-500/10 text-red-500 border border-red-500/30 animate-pulse" : "bg-primary/5 text-primary border border-primary/20 active-glow"}`}>
                        <span>⏱</span> {formatSeconds(testTimeLeft)}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Left Question Player */}
                    <div className="lg:col-span-2 space-y-8">
                      {!testScoreSummary ? (
                        <div>
                          <div className="flex items-center space-x-3 mb-3">
                            <span className="text-xs font-black tracking-widest text-primary uppercase">
                              QUESTION {currentTestQuestion + 1} of {selectedTest.questions.length}
                            </span>
                            {markedForReview[currentTestQuestion] && (
                              <span className="text-[10px] bg-yellow-500/15 text-yellow-600 dark:text-yellow-500 border border-yellow-500/20 px-2 py-0.5 rounded-full font-bold">
                                ⭐ Marked For Review
                              </span>
                            )}
                          </div>

                          <div className="flex justify-between items-start gap-4 mb-8">
                            <h4 className="text-xl font-bold text-slate-800 dark:text-white leading-relaxed">
                              {selectedTest.questions[currentTestQuestion].question}
                            </h4>
                            <button
                              onClick={() => toggleBookmark(selectedTest.questions[currentTestQuestion], "mock", selectedTest.title)}
                              className={`p-1.5 rounded-lg transition-all border ${
                                bookmarkedQuestions.some(item => item.question === selectedTest.questions[currentTestQuestion].question)
                                  ? "bg-primary/10 text-primary border-primary/20"
                                  : "bg-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white border-transparent"
                              }`}
                              title={bookmarkedQuestions.some(item => item.question === selectedTest.questions[currentTestQuestion].question) ? "Remove Bookmark" : "Bookmark Question"}
                            >
                              🔖
                            </button>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            {selectedTest.questions[currentTestQuestion].options.map((opt, i) => {
                              const isSelected = testAnswers[currentTestQuestion] === opt;
                              return (
                                <button
                                  key={i}
                                  onClick={() => setTestAnswers({...testAnswers, [currentTestQuestion]: opt})}
                                  className={`p-4 border-2 rounded-2xl text-left transition-all text-sm flex items-center ${
                                    isSelected 
                                      ? "bg-primary/10 border-primary text-primary font-bold shadow-lg shadow-primary/5" 
                                      : "border-border text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-white/5 bg-white dark:bg-transparent"
                                  }`}
                                >
                                  <span className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-black/20 text-slate-700 dark:text-white flex items-center justify-center mr-4 text-xs font-bold uppercase">{String.fromCharCode(65 + i)}</span>
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          <div className="flex flex-wrap gap-4 mt-10 pt-6 border-t border-border">
                            <button
                              onClick={() => setCurrentTestQuestion(Math.max(0, currentTestQuestion - 1))}
                              className="px-6 py-3.5 bg-slate-100 dark:bg-white/5 border border-border hover:bg-slate-200 dark:hover:bg-white/10 rounded-xl text-xs font-black text-slate-700 dark:text-white transition-all shadow-sm"
                            >
                              Previous Question
                            </button>
                            {currentTestQuestion < selectedTest.questions.length - 1 ? (
                              <button
                                onClick={() => setCurrentTestQuestion(currentTestQuestion + 1)}
                                className="px-6 py-3.5 bg-primary hover:bg-primary-hover rounded-xl text-xs font-black transition-all text-white shadow-md shadow-primary/20 hover:scale-103 active:scale-97"
                              >
                                Next Question
                              </button>
                            ) : (
                              <button
                                onClick={handleSubmitTest}
                                className="px-6 py-3.5 bg-green-600 hover:bg-green-700 rounded-xl text-xs font-black transition-all text-white shadow-lg shadow-green-600/20 hover:scale-103 active:scale-97"
                              >
                                Submit Completed Exam
                              </button>
                            )}
                            <button
                              onClick={() => handleToggleMarkReview(currentTestQuestion)}
                              className="px-6 py-3.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 dark:text-yellow-500 rounded-xl text-xs font-bold transition-all ml-auto"
                            >
                              {markedForReview[currentTestQuestion] ? "⭐ Unmark Review" : "⭐ Mark for Review"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        // Test Performance Screen
                        <div className="bg-slate-50 dark:bg-white/5 rounded-3xl p-6 md:p-8 border border-border space-y-8 animate-in fade-in duration-500">
                          
                          <div className="text-center py-6 border-b border-border">
                            <span className="text-5xl">📊</span>
                            <h3 className="text-2xl font-black text-slate-800 dark:text-white mt-4">KPSC Score Report Card</h3>
                            <p className="text-sm text-slate-500 dark:text-gray-400 mt-1">Calculated under official board guidelines (-0.25 wrong penalty)</p>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                            <div className="p-4 bg-white dark:bg-black/20 rounded-2xl border border-border shadow-sm">
                              <span className="text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase block">Correct</span>
                              <span className="text-2xl font-black text-green-600 dark:text-green-400">{testScoreSummary.correct}</span>
                            </div>
                            <div className="p-4 bg-white dark:bg-black/20 rounded-2xl border border-border shadow-sm">
                              <span className="text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase block">Incorrect</span>
                              <span className="text-2xl font-black text-red-500 dark:text-red-400">{testScoreSummary.incorrect}</span>
                            </div>
                            <div className="p-4 bg-white dark:bg-black/20 rounded-2xl border border-border shadow-sm">
                              <span className="text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase block">Unattempted</span>
                              <span className="text-2xl font-black text-slate-500 dark:text-gray-400">{testScoreSummary.unattempted}</span>
                            </div>
                            <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20 shadow-sm">
                              <span className="text-[9px] text-primary font-black uppercase block">Net Score</span>
                              <span className="text-2xl font-black text-primary">{testScoreSummary.finalScore} / {testScoreSummary.maxMarks}</span>
                            </div>
                          </div>

                          <div className="space-y-6 pt-6 border-t border-border">
                            <h4 className="font-black text-slate-800 dark:text-white text-lg">💡 Question Review & Keys</h4>
                            <div className="space-y-6">
                              {selectedTest.questions.map((q, idx) => {
                                const answered = testAnswers[idx];
                                const isCorrect = answered === q.answer;
                                return (
                                  <div key={idx} className="p-5 bg-white dark:bg-black/20 rounded-2xl border border-border shadow-sm">
                                    <div className="flex items-center justify-between mb-2">
                                      <span className="text-xs text-primary font-bold">Q{idx + 1} Review</span>
                                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                                        answered === undefined 
                                          ? "bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-gray-400" 
                                          : (isCorrect ? "bg-green-500/10 text-green-600 dark:text-green-400" : "bg-red-500/10 text-red-600 dark:text-red-400")
                                      }`}>
                                        {answered === undefined ? "UNATTEMPTED" : (isCorrect ? "CORRECT" : "WRONG")}
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-start gap-4 mb-3">
                                      <p className="text-sm font-bold text-slate-800 dark:text-white">{q.question}</p>
                                      <button
                                        onClick={() => toggleBookmark(q, "mock", selectedTest.title)}
                                        className={`p-1.5 rounded-lg transition-all border ${
                                          bookmarkedQuestions.some(item => item.question === q.question)
                                            ? "bg-primary/10 text-primary border-primary/20"
                                            : "bg-transparent text-slate-400 hover:text-slate-600 dark:hover:text-white border-transparent"
                                        }`}
                                        title={bookmarkedQuestions.some(item => item.question === q.question) ? "Remove Bookmark" : "Bookmark Question"}
                                      >
                                        🔖
                                      </button>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-gray-400"><span className="font-bold text-slate-800 dark:text-white">Your Answer:</span> {answered || "None"}</p>
                                    <p className="text-xs text-green-600 dark:text-green-400 mt-1"><span className="font-bold text-green-600 dark:text-green-500">Correct Answer:</span> {q.answer}</p>
                                    <div className="mt-3 pt-3 border-t border-border text-[11px] text-slate-500 dark:text-gray-400 leading-normal">
                                      <span className="font-bold text-slate-800 dark:text-white block mb-1">Explanation:</span>
                                      {q.explanation}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                        </div>
                      )}
                    </div>

                    {/* Right Question Palette */}
                    <aside className="bg-slate-50 dark:bg-white/5 rounded-3xl p-6 border border-border flex flex-col">
                      <h4 className="font-black text-slate-800 dark:text-white text-sm mb-6 flex justify-between items-center">
                        <span>Navigation Palette</span>
                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{Object.keys(testAnswers).length} Answered</span>
                      </h4>

                      <div className="grid grid-cols-4 gap-2.5">
                        {selectedTest.questions.map((_, i) => {
                          const answered = testAnswers[i] !== undefined;
                          const marked = markedForReview[i] === true;
                          let paletteStyle = "bg-white dark:bg-white/5 border border-border text-slate-400 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-white/10";

                          if (testScoreSummary) {
                            const isCorrect = testAnswers[i] === selectedTest.questions[i].answer;
                            paletteStyle = testAnswers[i] === undefined 
                              ? "bg-slate-300 dark:bg-gray-800 text-slate-500 dark:text-gray-400 border-none" 
                              : (isCorrect ? "bg-green-500 text-white border-none" : "bg-red-500 text-white border-none");
                          } else if (marked) {
                            paletteStyle = "bg-yellow-500 text-black font-black border-none shadow-md shadow-yellow-500/20";
                          } else if (answered) {
                            paletteStyle = "bg-primary text-white font-black border-none shadow-md shadow-primary/20";
                          }

                          if (currentTestQuestion === i && !testScoreSummary) {
                            paletteStyle += " ring-2 ring-primary dark:ring-white scale-110 z-10 font-black";
                          }

                          return (
                            <button
                              key={i}
                              onClick={() => setCurrentTestQuestion(i)}
                              className={`h-11 rounded-xl text-xs font-bold transition-all shadow-sm ${paletteStyle}`}
                            >
                              {i + 1}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-8 space-y-3 pt-6 border-t border-border text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase tracking-wide">
                        <div className="flex items-center space-x-2">
                          <span className="w-3.5 h-3.5 bg-primary rounded-md inline-block"></span>
                          <span>Answered</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-3.5 h-3.5 bg-yellow-500 rounded-md inline-block"></span>
                          <span>Marked For Review</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="w-3.5 h-3.5 bg-white dark:bg-white/5 border border-border rounded-md inline-block"></span>
                          <span>Unvisited / Unanswered</span>
                        </div>
                      </div>

                      {testScoreSummary && (
                        <button
                          onClick={() => {
                            setTestScoreSummary(null);
                            setSelectedTest(null);
                          }}
                          className="w-full mt-8 py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm"
                        >
                          Restart Simulator Hub
                        </button>
                      )}
                    </aside>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* ==========================================
              E. OFFICIAL DOCUMENTS HUB
              ========================================== */}
          {activePage === "documents" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              {/* Document search bar */}
              <div className="glass-panel rounded-3xl p-6 flex flex-col md:flex-row items-center gap-4 justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">Official {selectedExamObj.board.split(" (")[0]} Board Publications</h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400">These official gazettes are loaded dynamically based on your chosen exam pathway.</p>
                </div>
                <div className="w-full md:w-80 relative flex-shrink-0">
                  <input
                    type="text"
                    placeholder="Search documents..."
                    value={searchDocQuery}
                    onChange={(e) => setSearchDocQuery(e.target.value)}
                    className="w-full bg-white dark:bg-white/5 border border-border focus:border-primary/50 text-sm px-4 py-2.5 rounded-2xl focus:outline-none text-slate-800 dark:text-white shadow-sm"
                  />
                  {searchDocQuery && (
                    <button 
                      onClick={() => setSearchDocQuery("")} 
                      className="absolute right-3 top-2.5 text-xs text-slate-400 dark:text-gray-500 hover:text-slate-700 dark:hover:text-white"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {/* Document List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDocuments.map((doc, idx) => (
                  <div
                    key={idx}
                    className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between transition-all trend-card"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[10px] text-primary font-bold uppercase tracking-wider">{doc.date}</span>
                        <span className="text-[10px] bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-gray-400 px-2.5 py-0.5 rounded-full font-bold">{doc.size}</span>
                      </div>
                      <h4 className="text-xl font-black text-slate-800 dark:text-white leading-snug mb-3">{doc.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed mb-6">{doc.description}</p>
                      
                      <div className="mb-6 space-y-2">
                        <span className="text-[9px] font-black uppercase text-slate-400 dark:text-gray-500 tracking-wider block">KEY NOTATION HIGHLIGHTS</span>
                        {doc.highlights.map((h, i) => (
                          <div key={i} className="text-xs text-slate-700 dark:text-gray-300 flex items-center gap-2">
                            <span className="text-primary text-xs font-black">✔</span>
                            <span>{h}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`/pdfs/${doc.filename}`}
                      download
                      className="w-full py-3.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-border text-center rounded-xl text-xs font-black tracking-wide text-slate-700 dark:text-white transition-all flex items-center justify-center gap-2 shadow-sm"
                    >
                      💾 Download Original Document PDF
                    </a>
                  </div>
                ))}
                {filteredDocuments.length === 0 && (
                  <div className="text-center py-20 col-span-2 glass-panel rounded-3xl">
                    <span className="text-4xl">🔍</span>
                    <h4 className="font-bold text-slate-800 dark:text-white mt-3">No Documents Found</h4>
                    <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Try modifying your search query.</p>
                  </div>
                )}
              </div>

            </div>
          )}
          {/* ==========================================
              E2. COMPULSORY KANNADA LANGUAGE QUALIFIER
              ========================================== */}
          {activePage === "kannada" && (
            <div className="space-y-12 animate-in fade-in duration-500">
              
              {/* Core Banner */}
              <div className="glass-panel rounded-3xl p-8 text-center max-w-4xl mx-auto space-y-4">
                <span className="text-5xl">💡</span>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">Compulsory Kannada Language Qualifier</h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed max-w-2xl mx-auto">
                  To qualify for ranking in all KPSC/KEA competitive exams, candidates must pass the compulsory qualifying 
                  Kannada paper with a minimum score of **35%**. Master standard grammar, translation, and vocabulary in this premium mock environment.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
                  <span className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold rounded-full">🏆 35% Qualifying standard</span>
                  <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold rounded-full">⏱️ 60 Mins Duration</span>
                  <span className="px-3 py-1.5 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold rounded-full">📝 10 High-Yield Questions</span>
                </div>
              </div>

              {/* Main Subsections grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Side: Mock Simulator */}
                <div className="lg:col-span-7 space-y-6">
                  
                  {/* Simulator Screen */}
                  <div className="glass-panel rounded-3xl p-6 relative overflow-hidden">
                    
                    {/* Header: Title */}
                    <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">✍️</span>
                        <h4 className="font-black text-slate-800 dark:text-white text-base">Qualifying Mock Simulator</h4>
                      </div>
                      
                      {/* Timer */}
                      {kannadaTestActive && !kannadaSubmitted && (
                        <div className={`px-4 py-2 rounded-xl font-black text-xs flex items-center gap-2 ${kannadaTimeLeft < 300 ? "bg-red-500/10 text-red-500 border border-red-500/30 animate-pulse" : "bg-primary/5 text-primary border border-primary/20 active-glow"}`}>
                          <span>⏱️</span> {formatSeconds(kannadaTimeLeft)}
                        </div>
                      )}
                    </div>

                    {/* State A: Not Started */}
                    {!kannadaTestActive && !kannadaSubmitted && (
                      <div className="text-center py-12 space-y-6">
                        <span className="text-6xl block">📝</span>
                        <div className="space-y-2">
                          <h5 className="font-bold text-slate-800 dark:text-white text-base">Compulsory Kannada Mock Test</h5>
                          <p className="text-xs text-slate-500 dark:text-gray-400 max-w-md mx-auto">
                            Attempt 10 authentic questions covering Sandhigalu, Samasagalu, Tatsama-Tadbhava, proverbs, and translation models.
                          </p>
                        </div>
                        <button
                          onClick={() => {
                            setKannadaAnswers({});
                            setKannadaMarkedForReview({});
                            setKannadaTimeLeft(3600);
                            setCurrentKannadaQuestion(0);
                            setKannadaTestActive(true);
                            setKannadaSubmitted(false);
                            setKannadaScoreSummary(null);
                          }}
                          className="px-6 py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                        >
                          🚀 Launch Qualifying Mock Exam
                        </button>
                      </div>
                    )}

                    {/* State B: Active Test Screen */}
                    {kannadaTestActive && !kannadaSubmitted && (
                      <div className="space-y-6 animate-in fade-in duration-300">
                        {/* Question Progress */}
                        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-gray-500 font-bold">
                          <span>QUESTION {currentKannadaQuestion + 1} OF {KANNADA_MOCK_EXAM.questions.length}</span>
                          <span className="px-2.5 py-1 bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-200 rounded-md">5 MARKS EACH</span>
                        </div>

                        {/* Question Text */}
                        <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-2xl border border-border">
                          <p className="text-sm font-black text-slate-800 dark:text-white leading-relaxed">
                            {KANNADA_MOCK_EXAM.questions[currentKannadaQuestion].question}
                          </p>
                        </div>

                        {/* Options */}
                        <div className="grid grid-cols-1 gap-3">
                          {KANNADA_MOCK_EXAM.questions[currentKannadaQuestion].options.map((option, idx) => {
                            const isSelected = kannadaAnswers[currentKannadaQuestion] === option;
                            return (
                              <button
                                key={idx}
                                onClick={() => {
                                  setKannadaAnswers({
                                    ...kannadaAnswers,
                                    [currentKannadaQuestion]: option
                                  });
                                }}
                                className={`w-full text-left p-4 rounded-2xl text-xs font-bold transition-all flex items-center justify-between border ${
                                  isSelected 
                                    ? "bg-primary text-white border-primary shadow-md shadow-primary/10" 
                                    : "bg-white dark:bg-white/5 border-border hover:bg-slate-50 dark:hover:bg-white/10 text-slate-700 dark:text-gray-300"
                                }`}
                              >
                                <span>{option}</span>
                                <span className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] ${isSelected ? "bg-white text-primary border-white" : "border-slate-300 dark:border-gray-700"}`}>
                                  {isSelected && "✓"}
                                </span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Question Navigation Control */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border mt-8">
                          <button
                            onClick={() => {
                              setKannadaMarkedForReview({
                                ...kannadaMarkedForReview,
                                [currentKannadaQuestion]: !kannadaMarkedForReview[currentKannadaQuestion]
                              });
                            }}
                            className={`px-4 py-3 rounded-xl text-xs font-bold transition-all ${kannadaMarkedForReview[currentKannadaQuestion] ? "bg-amber-500 text-black shadow-md shadow-amber-500/20" : "bg-slate-100 dark:bg-white/5 border border-border text-slate-700 dark:text-white hover:bg-slate-200"}`}
                          >
                            ⭐ {kannadaMarkedForReview[currentKannadaQuestion] ? "Marked" : "Mark for Review"}
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              disabled={currentKannadaQuestion === 0}
                              onClick={() => setCurrentKannadaQuestion(prev => prev - 1)}
                              className="px-4 py-3 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-border text-slate-700 dark:text-white rounded-xl text-xs font-bold disabled:opacity-50"
                            >
                              ← Back
                            </button>
                            {currentKannadaQuestion < KANNADA_MOCK_EXAM.questions.length - 1 ? (
                              <button
                                onClick={() => setCurrentKannadaQuestion(prev => prev + 1)}
                                className="px-4 py-3 bg-primary hover:bg-primary-hover text-white rounded-xl text-xs font-bold"
                              >
                                Next →
                              </button>
                            ) : (
                              <button
                                onClick={handleSubmitKannadaTest}
                                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md shadow-emerald-500/20"
                              >
                                🏁 Finish & Submit
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Navigation Grid Grid */}
                        <div className="pt-4 border-t border-border space-y-3">
                          <p className="text-[10px] text-slate-400 dark:text-gray-500 font-black uppercase tracking-wider">Question Grid</p>
                          <div className="grid grid-cols-5 gap-2">
                            {KANNADA_MOCK_EXAM.questions.map((_, i) => {
                              const answered = kannadaAnswers[i] !== undefined;
                              const marked = kannadaMarkedForReview[i] === true;
                              let btnClass = "bg-white dark:bg-white/5 border border-border text-slate-400 dark:text-gray-400 hover:bg-slate-100";
                              if (marked) {
                                btnClass = "bg-amber-500 text-black border-none font-bold";
                              } else if (answered) {
                                btnClass = "bg-primary text-white border-none font-bold";
                              }
                              if (currentKannadaQuestion === i) {
                                btnClass += " ring-2 ring-primary dark:ring-white scale-110";
                              }
                              return (
                                <button
                                  key={i}
                                  onClick={() => setCurrentKannadaQuestion(i)}
                                  className={`h-10 rounded-xl text-xs font-bold transition-all ${btnClass}`}
                                >
                                  {i + 1}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                      </div>
                    )}

                    {/* State C: Score Report */}
                    {kannadaSubmitted && kannadaScoreSummary && (
                      <div className="space-y-8 animate-in fade-in duration-500">
                        
                        {/* Status Alert Banner */}
                        <div className={`p-6 rounded-3xl text-center space-y-3 border ${
                          kannadaScoreSummary.passed 
                            ? "bg-emerald-50 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-800/30 text-emerald-800 dark:text-emerald-300"
                            : "bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800/30 text-red-800 dark:text-red-300"
                        }`}>
                          <span className="text-4xl block">{kannadaScoreSummary.passed ? "🎉" : "❌"}</span>
                          <h4 className="text-lg font-black">{kannadaScoreSummary.passed ? "QUALIFIED" : "DID NOT QUALIFY"}</h4>
                          <p className="text-xs max-w-md mx-auto leading-relaxed">
                            {kannadaScoreSummary.passed 
                              ? `Congratulations! You scored ${kannadaScoreSummary.score} / 50 marks, which exceeds the mandatory KPSC 35% qualifying hurdle.`
                              : `You scored ${kannadaScoreSummary.score} / 50 marks, which is below the mandatory 35% qualification standard (17.5 marks). Review the grammar modules below and try again.`
                            }
                          </p>
                        </div>

                        {/* Breakdown Metrics */}
                        <div className="grid grid-cols-3 gap-4 text-center">
                          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl">
                            <span className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase block">Correct</span>
                            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{kannadaScoreSummary.correctCount}</span>
                          </div>
                          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl">
                            <span className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase block">Incorrect</span>
                            <span className="text-xl font-black text-red-500">{kannadaScoreSummary.incorrectCount}</span>
                          </div>
                          <div className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl">
                            <span className="text-xs text-slate-400 dark:text-gray-500 font-bold uppercase block">Unattempted</span>
                            <span className="text-xl font-black text-slate-500">{kannadaScoreSummary.unattemptedCount}</span>
                          </div>
                        </div>

                        {/* Question Breakdown List */}
                        <div className="space-y-4">
                          <h5 className="font-bold text-slate-800 dark:text-white text-xs uppercase tracking-wider">Detailed Answers Audit</h5>
                          <div className="space-y-4 max-h-[30rem] overflow-y-auto pr-2 custom-scrollbar">
                            {KANNADA_MOCK_EXAM.questions.map((q, idx) => {
                              const ans = kannadaAnswers[idx];
                              const isCorrect = ans === q.answer;
                              return (
                                <div key={idx} className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl space-y-3">
                                  <p className="text-xs font-bold text-slate-800 dark:text-white leading-relaxed">
                                    <strong>Q{idx + 1}.</strong> {q.question}
                                  </p>
                                  <div className="text-xs space-y-1">
                                    <p className={`font-bold ${isCorrect ? "text-emerald-600 dark:text-emerald-400" : "text-red-500"}`}>
                                      Your Answer: {ans || "Unattempted"} {isCorrect ? "(Correct)" : ""}
                                    </p>
                                    {!isCorrect && (
                                      <p className="text-slate-500 dark:text-gray-400">
                                        Correct Answer: <strong className="text-emerald-600">{q.answer}</strong>
                                      </p>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-slate-500 dark:text-gray-400 bg-white dark:bg-black/20 p-2.5 rounded-xl leading-relaxed border border-border/50">
                                    💡 <strong>Explanation:</strong> {q.explanation}
                                  </p>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Reset button */}
                        <button
                          onClick={() => {
                            setKannadaAnswers({});
                            setKannadaMarkedForReview({});
                            setKannadaTimeLeft(3600);
                            setCurrentKannadaQuestion(0);
                            setKannadaTestActive(true);
                            setKannadaSubmitted(false);
                            setKannadaScoreSummary(null);
                          }}
                          className="w-full py-3.5 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm"
                        >
                          🔄 Retry Mock Qualifying Exam
                        </button>

                      </div>
                    )}

                  </div>

                </div>

                {/* Right Side: Grammar Reference accordions and translation widgets */}
                <div className="lg:col-span-5 space-y-8">
                  
                  {/* Section A: Grammar reference hub */}
                  <div className="glass-panel rounded-3xl p-6 space-y-6">
                    <div className="flex items-center gap-2 border-b border-border pb-3">
                      <span className="text-xl">📚</span>
                      <h4 className="font-black text-slate-800 dark:text-white text-base">Kannada Grammar Cheat Sheet</h4>
                    </div>

                    <div className="space-y-3">
                      {KANNADA_GRAMMAR_RULES.map((rule, idx) => {
                        const isOpen = activeGrammarTopic === idx;
                        return (
                          <div key={idx} className="border border-border rounded-2xl overflow-hidden transition-all duration-300">
                            {/* Header Toggle */}
                            <button
                              onClick={() => setActiveGrammarTopic(isOpen ? null : idx)}
                              className="w-full p-4 bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 flex items-center justify-between text-left font-bold text-xs text-slate-800 dark:text-white transition-colors"
                            >
                              <div>
                                <span className="block text-slate-800 dark:text-white">{rule.topic}</span>
                                <span className="text-[10px] text-slate-400 dark:text-gray-500 font-normal mt-0.5 block">{rule.desc}</span>
                              </div>
                              <span className="text-xs text-slate-400 transition-transform duration-300">
                                {isOpen ? "▲" : "▼"}
                              </span>
                            </button>

                            {/* Slider Drawer */}
                            {isOpen && (
                              <div className="p-4 bg-white dark:bg-transparent border-t border-border space-y-3 animate-in slide-in-from-top duration-300">
                                {rule.details.map((detail, dIdx) => (
                                  <div key={dIdx} className="space-y-1.5 pb-3 border-b border-border last:border-b-0 last:pb-0">
                                    <h5 className="font-black text-slate-800 dark:text-white text-[11px] flex items-center gap-1.5">
                                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                                      {detail.name}
                                    </h5>
                                    <p className="text-[11px] text-slate-500 dark:text-gray-400 leading-relaxed pl-3">
                                      {detail.rule}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section B: Translation practice drills */}
                  <div className="glass-panel rounded-3xl p-6 space-y-6">
                    <div className="flex items-center gap-2 border-b border-border pb-3">
                      <span className="text-xl">🔠</span>
                      <h4 className="font-black text-slate-800 dark:text-white text-base">Translation Practice Engine</h4>
                    </div>

                    <div className="space-y-4">
                      {KANNADA_TRANSLATION_DRILLS.map((drill, idx) => {
                        const revealed = translationRevealed[idx] === true;
                        return (
                          <div key={idx} className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-2xl space-y-4">
                            <div className="space-y-1">
                              <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-200 text-[9px] font-black rounded-md uppercase tracking-wider">DRILL {idx + 1}</span>
                              <p className="text-xs font-black text-slate-800 dark:text-white leading-relaxed">
                                &quot;{drill.english}&quot;
                              </p>
                            </div>

                            {/* Interactive Input Slot */}
                            {!revealed && (
                              <textarea
                                value={userTranslations[idx] || ""}
                                onChange={(e) => {
                                  setUserTranslations({
                                    ...userTranslations,
                                    [idx]: e.target.value
                                  });
                                }}
                                placeholder="Type your Kannada translation here..."
                                className="w-full h-20 p-3 bg-white dark:bg-black/20 border border-border rounded-xl text-xs font-bold text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all custom-scrollbar resize-none"
                              />
                            )}

                            {/* Comparison block */}
                            {revealed && (
                              <div className="space-y-3 animate-in fade-in duration-300">
                                {userTranslations[idx] && (
                                  <div className="p-2.5 bg-white dark:bg-black/10 rounded-xl border border-border text-[10px]">
                                    <span className="text-slate-400 block font-black uppercase tracking-wider mb-1">Your Submission</span>
                                    <span className="text-slate-700 dark:text-slate-300 font-bold">{userTranslations[idx]}</span>
                                  </div>
                                )}
                                <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-800/30 text-[10px] text-emerald-800 dark:text-emerald-300">
                                  <span className="text-emerald-500 block font-black uppercase tracking-wider mb-1">Official Model Translation</span>
                                  <span className="font-bold">{drill.kannada}</span>
                                </div>
                                <div className="pt-2 border-t border-border">
                                  <span className="text-[9px] text-slate-400 block font-black uppercase tracking-wider mb-1">Vocab Guide</span>
                                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                                    {drill.vocab.map((v, vIdx) => (
                                      <div key={vIdx} className="bg-slate-100 dark:bg-white/5 p-1.5 rounded-lg border border-border">
                                        <strong className="text-slate-600 dark:text-gray-400">{v.eng}:</strong> <span className="text-slate-800 dark:text-white font-bold">{v.kan}</span>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            )}

                            {/* Button trigger */}
                            <button
                              onClick={() => {
                                setTranslationRevealed({
                                  ...translationRevealed,
                                  [idx]: !revealed
                                });
                              }}
                              className={`w-full py-2.5 text-center text-xs font-bold rounded-xl border transition-all ${revealed ? "bg-white dark:bg-white/5 border-border hover:bg-slate-100 text-slate-700 dark:text-white" : "bg-slate-800 hover:bg-slate-900 text-white border-transparent"}`}
                            >
                              {revealed ? "✍️ Rewrite / Reset" : "🔍 Compare with Model Translation"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* ==========================================
              F. OFFLINE DOWNLOAD CENTER
              ========================================== */}
          {activePage === "downloads" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              <div className="glass-panel rounded-3xl p-8 text-center max-w-3xl mx-auto space-y-4">
                <span className="text-5xl">📥</span>
                <h3 className="text-2xl font-black text-slate-800 dark:text-white">KPSC AO Previous Year Offline Download Center</h3>
                <p className="text-sm text-slate-600 dark:text-gray-400 leading-relaxed max-w-xl mx-auto">
                  Download authentic, high-quality, printable previous year and official pattern subject papers to practice in offline mode. 
                  Every paper includes the complete question sheet, official option selections, correct answer keys, and rich step-by-step explanations.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
                  <span className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold rounded-full">📄 Print Ready</span>
                  <span className="px-3 py-1.5 bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold rounded-full">✅ Keys Included</span>
                  <span className="px-3 py-1.5 bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold rounded-full">✍️ Offline Practice</span>
                </div>
              </div>

              {/* Section 1: Official Previous Year Papers */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <span className="text-xl">🏛️</span>
                  <h4 className="text-lg font-black text-slate-800 dark:text-white">Official KPSC Previous Year Subject Papers</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* 2022 Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">🌱</span>
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-[10px] font-black tracking-wider rounded-md">2022 PAPER</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-base group-hover:text-emerald-500 transition-colors">KPSC AO 2022 Subject Paper</h4>
                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Official KPSC Agricultural Officer Question Booklet & Explanations</p>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 border-t border-border pt-4">
                        <li className="flex items-center gap-2">⏱️ <strong>Duration:</strong> 120 Minutes</li>
                        <li className="flex items-center gap-2">📝 <strong>Format:</strong> 10 Factual MCQs</li>
                        <li className="flex items-center gap-2">📊 <strong>Marks:</strong> +3.00 / -0.75 Rule</li>
                      </ul>
                    </div>
                    <div className="mt-6 space-y-2">
                      <a
                        href="/pdfs/KPSC_AO_2022_Question_Paper.txt"
                        download="KPSC_AO_2022_Question_Paper.txt"
                        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-center rounded-xl text-xs font-black tracking-wide text-white transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.98]"
                      >
                        📥 Download Question Paper + Key
                      </a>
                    </div>
                  </div>

                  {/* 2017 Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">🌾</span>
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-[10px] font-black tracking-wider rounded-md">2017 PAPER</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-base group-hover:text-emerald-500 transition-colors">KPSC AO 2017 Subject Paper</h4>
                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Official KPSC Assistant Agricultural Officer Paper & Explanations</p>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 border-t border-border pt-4">
                        <li className="flex items-center gap-2">⏱️ <strong>Duration:</strong> 120 Minutes</li>
                        <li className="flex items-center gap-2">📝 <strong>Format:</strong> 10 Factual MCQs</li>
                        <li className="flex items-center gap-2">📊 <strong>Marks:</strong> +3.00 / -0.75 Rule</li>
                      </ul>
                    </div>
                    <div className="mt-6 space-y-2">
                      <a
                        href="/pdfs/KPSC_AO_2017_Question_Paper.txt"
                        download="KPSC_AO_2017_Question_Paper.txt"
                        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-center rounded-xl text-xs font-black tracking-wide text-white transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.98]"
                      >
                        📥 Download Question Paper + Key
                      </a>
                    </div>
                  </div>

                  {/* 2014 Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">🚜</span>
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-[10px] font-black tracking-wider rounded-md">2014 PAPER</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-base group-hover:text-emerald-500 transition-colors">KPSC AO 2014 Subject Paper</h4>
                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Official KPSC Agricultural Officer Question Paper & Explanations</p>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 border-t border-border pt-4">
                        <li className="flex items-center gap-2">⏱️ <strong>Duration:</strong> 120 Minutes</li>
                        <li className="flex items-center gap-2">📝 <strong>Format:</strong> 10 Factual MCQs</li>
                        <li className="flex items-center gap-2">📊 <strong>Marks:</strong> +3.00 / -0.75 Rule</li>
                      </ul>
                    </div>
                    <div className="mt-6 space-y-2">
                      <a
                        href="/pdfs/KPSC_AO_2014_Question_Paper.txt"
                        download="KPSC_AO_2014_Question_Paper.txt"
                        className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-center rounded-xl text-xs font-black tracking-wide text-white transition-all flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/10 hover:shadow-emerald-500/20 active:scale-[0.98]"
                      >
                        📥 Download Question Paper + Key
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 2: Syllabus-Pattern Reference Papers */}
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <span className="text-xl">📝</span>
                  <h4 className="text-lg font-black text-slate-800 dark:text-white">Official Pattern Syllabus Mock Papers</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Paper 1 Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">📊</span>
                        <span className="px-2.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-200 text-[10px] font-black tracking-wider rounded-md">PAPER 1 (GS)</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-base group-hover:text-blue-500 transition-colors">KPSC Paper 1: General Studies & Mental Ability</h4>
                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Official Syllabus Pattern Mock Question Booklet & Explanations</p>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 border-t border-border pt-4">
                        <li className="flex items-center gap-2">⏱️ <strong>Duration:</strong> 120 Minutes</li>
                        <li className="flex items-center gap-2">📝 <strong>Format:</strong> 10 Factual MCQs</li>
                        <li className="flex items-center gap-2">📊 <strong>Marks:</strong> +3.00 / -0.75 Rule</li>
                      </ul>
                    </div>
                    <div className="mt-6 space-y-2">
                      <a
                        href="/pdfs/KPSC_Paper1_General_Studies.txt"
                        download="KPSC_Paper1_General_Studies.txt"
                        className="w-full py-3.5 bg-slate-800 dark:bg-white/5 hover:bg-slate-900 dark:hover:bg-white/10 text-center rounded-xl text-xs font-black tracking-wide text-white dark:text-white transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
                      >
                        📥 Download Question Paper + Key
                      </a>
                    </div>
                  </div>

                  {/* Paper 2 Card */}
                  <div className="glass-panel rounded-3xl p-6 flex flex-col justify-between group hover:border-emerald-500/30 transition-all duration-300 shadow-sm hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">🔬</span>
                        <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 text-[10px] font-black tracking-wider rounded-md">PAPER 2 (AGRI)</span>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-base group-hover:text-emerald-500 transition-colors">KPSC Paper 2: Agriculture Specialization (Stream A)</h4>
                        <p className="text-xs text-slate-400 dark:text-gray-500 mt-1">Official Syllabus Pattern B.Sc. Agriculture Specific Paper</p>
                      </div>
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-gray-400 border-t border-border pt-4">
                        <li className="flex items-center gap-2">⏱️ <strong>Duration:</strong> 120 Minutes</li>
                        <li className="flex items-center gap-2">📝 <strong>Format:</strong> 10 Factual MCQs</li>
                        <li className="flex items-center gap-2">📊 <strong>Marks:</strong> +3.00 / -0.75 Rule</li>
                      </ul>
                    </div>
                    <div className="mt-6 space-y-2">
                      <a
                        href="/pdfs/KPSC_Paper2_Agriculture_StreamA.txt"
                        download="KPSC_Paper2_Agriculture_StreamA.txt"
                        className="w-full py-3.5 bg-slate-800 dark:bg-white/5 hover:bg-slate-900 dark:hover:bg-white/10 text-center rounded-xl text-xs font-black tracking-wide text-white dark:text-white transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
                      >
                        📥 Download Question Paper + Key
                      </a>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==========================================
              H. SPACED REPETITION REVISION DECK
              ========================================== */}
          {activePage === "deck" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              
              {/* Header Banner */}
              <div className="glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2 text-center md:text-left">
                  <span className="text-xs bg-primary/10 border border-primary/20 text-primary px-3 py-1 rounded-full font-black uppercase">
                    Active Recall Engine
                  </span>
                  <h3 className="text-2xl font-black text-slate-800 dark:text-white">🧠 Spaced Repetition Revision Deck</h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400 max-w-xl leading-relaxed">
                    Review your bookmarked questions from quizzes and mock exams. Use active recall to test your memory, reveal the detailed explanation, and prune your deck.
                  </p>
                </div>
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-2xl text-center min-w-[8rem] flex-shrink-0">
                  <span className="block text-[10px] text-slate-400 dark:text-gray-500 uppercase font-black tracking-wider">Active Cards</span>
                  <span className="text-3xl font-black text-slate-800 dark:text-white">{bookmarkedQuestions.length}</span>
                </div>
              </div>

              {/* Tip Alert Banner */}
              {bookmarkedQuestions.length > 0 && (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-start gap-3">
                  <span className="text-xl">💡</span>
                  <div>
                    <h5 className="font-bold text-emerald-800 dark:text-emerald-400 text-xs">Spaced Repetition Tip</h5>
                    <p className="text-[11px] text-slate-600 dark:text-gray-400 mt-0.5 leading-relaxed">
                      Review these cards every 3 days. Active recall (trying to retrieve the answer before revealing it) builds stronger neural pathways than passive re-reading.
                    </p>
                  </div>
                </div>
              )}

              {/* Filter Toolbar */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 glass-panel rounded-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  {/* Exam Filter */}
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400 font-bold">Exam:</span>
                    <select
                      value={deckExamFilter}
                      onChange={(e) => setDeckExamFilter(e.target.value)}
                      className="bg-white dark:bg-white/5 border border-border rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-white outline-none focus:border-primary"
                    >
                      <option value="current">Current Exam Only ({EXAMS_CONFIG[examId]?.name.split(" (")[0]})</option>
                      <option value="all">All Exams</option>
                    </select>
                  </div>

                  {/* Source Filter */}
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-slate-400 font-bold">Source:</span>
                    <select
                      value={deckSourceFilter}
                      onChange={(e) => setDeckSourceFilter(e.target.value)}
                      className="bg-white dark:bg-white/5 border border-border rounded-xl px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-white outline-none focus:border-primary"
                    >
                      <option value="all">All Sources</option>
                      <option value="quiz">Practice Quizzes</option>
                      <option value="mock">Mock Exams</option>
                    </select>
                  </div>
                </div>

                {/* Reset reviewed button */}
                {reviewedCardQuestions.length > 0 && (
                  <button
                    onClick={() => setReviewedCardQuestions([])}
                    className="text-xs text-primary font-bold hover:underline"
                  >
                    🔄 Reset Reviewed Cards ({reviewedCardQuestions.length})
                  </button>
                )}
              </div>

              {/* Cards List / Deck */}
              {(() => {
                // Apply filters
                const filtered = bookmarkedQuestions.filter(item => {
                  const matchExam = deckExamFilter === "all" || item.examId === examId;
                  const matchSource = deckSourceFilter === "all" || item.source === deckSourceFilter;
                  return matchExam && matchSource;
                });

                // Filter out reviewed cards in this session
                const activeReviewList = filtered.filter(item => !reviewedCardQuestions.includes(item.question));

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-20 bg-slate-50 dark:bg-white/5 rounded-3xl border border-border space-y-4">
                      <span className="text-6xl block">🗂️</span>
                      <h4 className="font-extrabold text-slate-800 dark:text-white text-lg">No Cards Match Your Filters</h4>
                      <p className="text-xs text-slate-400 dark:text-gray-500 max-w-sm mx-auto leading-relaxed">
                        Try changing your filters above, or bookmark questions in Practice Quizzes or Mock Tests to populate your revision deck.
                      </p>
                    </div>
                  );
                }

                if (activeReviewList.length === 0) {
                  return (
                    <div className="text-center py-20 bg-primary/5 rounded-3xl border border-primary/20 space-y-4">
                      <span className="text-6xl block">🎉</span>
                      <h4 className="font-extrabold text-slate-800 dark:text-white text-lg">All Filtered Cards Reviewed!</h4>
                      <p className="text-xs text-slate-400 dark:text-gray-500 max-w-sm mx-auto leading-relaxed">
                        You have reviewed all {filtered.length} matching cards in this session. Reset the reviewed status to study them again!
                      </p>
                      <button
                        onClick={() => setReviewedCardQuestions([])}
                        className="px-5 py-2.5 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm"
                      >
                        Reset & Review Again
                      </button>
                    </div>
                  );
                }

                return (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {activeReviewList.map((item, idx) => {
                      const isFlipped = !!revealedDeckCards[item.question];
                      const examName = EXAMS_CONFIG[item.examId]?.name.split(" (")[0] || item.examId.toUpperCase();
                      const sourceLabel = item.source === "quiz" ? "Practice Quiz" : "Mock Test";
                      const sourceColor = item.source === "quiz" ? "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300" : "bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300";

                      return (
                        <div
                          key={idx}
                          className={`glass-panel rounded-3xl p-6 flex flex-col justify-between min-h-[22rem] transition-all duration-300 border-2 ${
                            isFlipped ? "border-primary/30 shadow-md" : "hover:border-primary/20 hover:shadow-md"
                          }`}
                        >
                          <div>
                            {/* Badges / Header */}
                            <div className="flex items-center justify-between mb-4">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-2 py-0.5 bg-slate-100 dark:bg-gray-800 text-slate-500 dark:text-slate-400 text-[9px] font-black uppercase tracking-wider rounded-md">
                                  {examName}
                                </span>
                                <span className={`px-2 py-0.5 ${sourceColor} text-[9px] font-black uppercase tracking-wider rounded-md`}>
                                  {sourceLabel}
                                </span>
                              </div>
                              <span className="text-[10px] text-slate-400 dark:text-gray-500 font-bold">
                                {item.sourceName.slice(0, 20)}{item.sourceName.length > 20 ? "..." : ""}
                              </span>
                            </div>

                            {/* Question text */}
                            <h4 className="text-base font-bold text-slate-800 dark:text-white leading-relaxed mb-6">
                              {item.question}
                            </h4>

                            {/* Options block (Rendered differently based on flip state) */}
                            {isFlipped ? (
                              <div className="space-y-2 mb-6">
                                {item.options.map((opt, oIdx) => {
                                  const isCorrect = opt === item.answer;
                                  return (
                                    <div
                                      key={oIdx}
                                      className={`p-3 rounded-xl border text-xs font-bold flex items-center ${
                                        isCorrect
                                          ? "bg-green-500/10 border-green-500 text-green-700 dark:text-green-400"
                                          : "bg-slate-50 dark:bg-white/5 border-border text-slate-500 dark:text-gray-500"
                                      }`}
                                    >
                                      <span className="w-5 h-5 rounded-md bg-slate-200 dark:bg-black/20 text-slate-700 dark:text-white flex items-center justify-center mr-2.5 text-[10px] font-black uppercase">
                                        {String.fromCharCode(65 + oIdx)}
                                      </span>
                                      {opt}
                                    </div>
                                  );
                                })}
                              </div>
                            ) : (
                              <div className="h-28 bg-slate-50/50 dark:bg-black/10 border border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center p-4 mb-6">
                                <span className="text-xl">👁️‍🗨️</span>
                                <p className="text-[11px] text-slate-400 dark:text-gray-500 mt-2 font-medium">Options and explanation hidden</p>
                              </div>
                            )}

                            {/* Detailed explanation */}
                            {isFlipped && (
                              <div className="p-4 bg-slate-50 dark:bg-white/5 border border-border rounded-xl text-xs text-slate-500 dark:text-gray-400 leading-relaxed mb-6 animate-in fade-in duration-300">
                                <span className="font-bold text-slate-700 dark:text-white block mb-1">💡 Detailed Solution:</span>
                                {item.explanation}
                              </div>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
                            <button
                              onClick={() => toggleBookmark(item, item.source, item.sourceName)}
                              className="text-[10px] font-black text-red-500 hover:text-red-400 uppercase tracking-wider flex items-center gap-1"
                              title="Delete bookmark from deck permanently"
                            >
                              🗑️ Remove Card
                            </button>

                            <div className="flex items-center gap-2">
                              {!isFlipped ? (
                                <button
                                  onClick={() => setRevealedDeckCards(prev => ({ ...prev, [item.question]: true }))}
                                  className="px-4 py-2 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm"
                                >
                                  👁️ Reveal Answer
                                </button>
                              ) : (
                                <>
                                  <button
                                    onClick={() => setRevealedDeckCards(prev => ({ ...prev, [item.question]: false }))}
                                    className="px-3 py-2 bg-white dark:bg-white/5 border border-border text-slate-600 dark:text-white text-xs font-bold rounded-xl hover:bg-slate-50"
                                  >
                                    🙈 Hide
                                  </button>
                                  <button
                                    onClick={() => {
                                      // Add to reviewed list for this session
                                      setReviewedCardQuestions(prev => [...prev, item.question]);
                                      // Clean flipped state
                                      setRevealedDeckCards(prev => {
                                        const copy = { ...prev };
                                        delete copy[item.question];
                                        return copy;
                                      });
                                    }}
                                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black rounded-xl transition-all shadow-sm"
                                  >
                                    ✓ Got It!
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })()}

            </div>
          )}

          {/* ==========================================
              G. MAIN FOOTER
              ========================================== */}

        </div>
      </main>

      {/* ==========================================
          I. FLOATING POMODORO NATURE FOCUS WIDGET
          ========================================== */}
      {mounted && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
          {pomodoroIsCollapsed ? (
            /* Collapsed State Toggle Button */
            <button
              onClick={() => setPomodoroIsCollapsed(false)}
              className={`w-14 h-14 bg-primary hover:bg-primary-hover text-white rounded-full flex items-center justify-center shadow-xl active-glow transition-all hover:scale-105 active:scale-95 text-xl font-bold relative`}
            >
              <span>⏱️</span>
              {pomodoroIsActive && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-[9px] font-black px-1.5 py-0.5 rounded-full text-white animate-pulse">
                  {Math.floor(pomodoroTimeLeft / 60)}m
                </span>
              )}
            </button>
          ) : (
            /* Expanded Pomodoro Panel */
            <div className="w-80 bg-white dark:bg-card border border-border rounded-3xl shadow-2xl p-6 space-y-5 animate-in slide-in-from-bottom-5 duration-300 relative overflow-hidden glass-panel">
              
              {/* Card Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">⏱️</span>
                  <span className="text-xs font-black uppercase text-slate-400 tracking-wider">
                    {pomodoroMode === "study" ? "Study Session" : "Break Time"}
                  </span>
                </div>
                <button
                  onClick={() => setPomodoroIsCollapsed(true)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors text-sm font-bold p-1"
                >
                  ✕
                </button>
              </div>

              {/* Circular Timer Visual */}
              <div className="relative w-40 h-40 mx-auto flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke="currentColor"
                    className="text-slate-100 dark:text-gray-800"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke="var(--primary)"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 - (pomodoroTimeLeft / (pomodoroMode === "study" ? 1500 : pomodoroMode === "shortBreak" ? 300 : 900)) * (2 * Math.PI * 68)}
                    strokeLinecap="round"
                    className="transition-all duration-300"
                  />
                </svg>
                <div className="absolute text-center space-y-1 select-none">
                  <span className="text-3xl font-black text-slate-800 dark:text-white tracking-tight block">
                    {(() => {
                      const m = Math.floor(pomodoroTimeLeft / 60);
                      const s = pomodoroTimeLeft % 60;
                      return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
                    })()}
                  </span>
                  <span className="text-[9px] text-slate-400 dark:text-gray-500 uppercase font-black tracking-widest block">
                    {pomodoroIsActive ? "FOCUSING" : "PAUSED"}
                  </span>
                </div>
              </div>

              {/* Task Title / Indicator */}
              <div className="space-y-1">
                <label className="text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase tracking-wider block">Active Task</label>
                <input
                  type="text"
                  placeholder="What are you studying today?..."
                  value={pomodoroActiveTask}
                  onChange={(e) => setPomodoroActiveTask(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-black/20 border border-border rounded-xl text-xs text-slate-700 dark:text-white focus:border-primary focus:outline-none font-medium"
                />
              </div>

              {/* Mode Selectors */}
              <div className="grid grid-cols-3 gap-1.5 bg-slate-50 dark:bg-black/20 p-1 rounded-xl border border-border/50">
                <button
                  onClick={() => {
                    setPomodoroMode("study");
                    setPomodoroIsActive(false);
                    setPomodoroTimeLeft(1500);
                  }}
                  className={`py-1 text-[9px] font-black uppercase rounded-lg transition-all ${
                    pomodoroMode === "study"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
                  }`}
                >
                  Study
                </button>
                <button
                  onClick={() => {
                    setPomodoroMode("shortBreak");
                    setPomodoroIsActive(false);
                    setPomodoroTimeLeft(300);
                  }}
                  className={`py-1 text-[9px] font-black uppercase rounded-lg transition-all ${
                    pomodoroMode === "shortBreak"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
                  }`}
                >
                  Short
                </button>
                <button
                  onClick={() => {
                    setPomodoroMode("longBreak");
                    setPomodoroIsActive(false);
                    setPomodoroTimeLeft(900);
                  }}
                  className={`py-1 text-[9px] font-black uppercase rounded-lg transition-all ${
                    pomodoroMode === "longBreak"
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-400 hover:text-slate-600 dark:hover:text-white"
                  }`}
                >
                  Long
                </button>
              </div>

              {/* Ambient Sound Selector */}
              <div className="space-y-1">
                <label className="text-[9px] text-slate-400 dark:text-gray-500 font-black uppercase tracking-wider block">Nature Sounds</label>
                <select
                  value={pomodoroAmbientSound}
                  onChange={(e) => setPomodoroAmbientSound(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-black/20 border border-border rounded-xl px-3 py-2 text-xs font-bold text-slate-700 dark:text-white outline-none focus:border-primary"
                >
                  <option value="off">🔇 Silence (No Sound)</option>
                  <option value="rain">🌧️ Rain Forest (Pink Noise)</option>
                  <option value="ocean">🌊 Ocean Waves (LFO Modulated)</option>
                  <option value="zen">🧘 Zen Hum (Binaural Drone)</option>
                </select>
              </div>

              {/* Control Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setPomodoroIsActive(!pomodoroIsActive)}
                  className="flex-1 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-black rounded-xl transition-all shadow-sm flex items-center justify-center gap-1 hover:scale-102 active:scale-98"
                >
                  {pomodoroIsActive ? (
                    <>
                      <span>⏸️</span> Pause Timer
                    </>
                  ) : (
                    <>
                      <span>▶️</span> Start Focus
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setPomodoroIsActive(false);
                    setPomodoroTimeLeft(pomodoroMode === "study" ? 1500 : pomodoroMode === "shortBreak" ? 300 : 900);
                  }}
                  className="p-3 bg-white dark:bg-white/5 border border-border text-slate-600 dark:text-white rounded-xl hover:bg-slate-50 transition-all flex items-center justify-center active:scale-95"
                  title="Reset clock"
                >
                  🔄
                </button>
              </div>

            </div>
          )}
        </div>
      )}
    </div>
  );
}