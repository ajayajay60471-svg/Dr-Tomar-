export type TreatmentCategory = 'all' | 'skin' | 'hair' | 'laser';

export interface TreatmentItem {
  id: string;
  number: string;
  title: string;
  hindiSubtitle: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  recovery: string;
  sessions: string;
  summary: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  specialist: string;
  diagnosticMethod: string;
  protocolSteps: string[];
  idealFor: string;
}

export interface ConcernOption {
  id: string;
  label: string;
  hindiLabel: string;
  domain: 'Hair & Scalp' | 'Clinical Skin' | 'Laser & Glow';
  specialist: string;
  stages: {
    early: {
      label: string;
      workup: string;
      modality: string;
      timeline: string;
      notes: string;
    };
    established: {
      label: string;
      workup: string;
      modality: string;
      timeline: string;
      notes: string;
    };
  };
}

export interface DoctorProfile {
  name: string;
  hindiName: string;
  credentials: string;
  role: string;
  registration: string;
  phone: string;
  address: string;
  hindiAddress: string;
  timings: string;
  hindiTimings: string;
  image: string;
  imageAlt: string;
  education: string[];
  specialties: string[];
  bio: string;
}

export interface EquipmentItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  uses: string;
}

export interface ClinicalCaseStudy {
  id: string;
  title: string;
  category: string;
  timeframe: string;
  primaryMetric: string;
  metricLabel: string;
  secondaryMetric: string;
  protocolSummary: string;
  patientQuote: string;
  patientName: string;
  patientDetail: string;
}

export const CLINIC_IMAGES = {
  doctorFrontPortrait: '/src/assets/images/dr_tomar_real_portrait_1796485504945.jpg',
  doctorDeskLit: '/src/assets/images/dr_tomar_desk_lit_1796397462872.jpg',
  doctorHeroExecutive: '/src/assets/images/dr_tomar_hero_executive_1796397024916.jpg',
  doctorDeskCoat: '/src/assets/images/dr_tomar_desk_coat_1796395393133.jpg',
  hydrafacialSuite: '/src/assets/images/clinic_hydrafacial_suite_1796395393219.jpg',
  laserSuite: '/src/assets/images/clinic_laser_system_1796395392615.jpg',
  rfDuoMachine: '/assets/aistudio/IMG-20261204-WA0004_fea3322e.jpg',
  clinicResultsBoard: '/assets/aistudio/IMG-20261204-WA0007_60dbeb0f.jpg',
  clinicEntranceClean: '/assets/aistudio/IMG-20261204-WA0006_b593cf1e.jpg',
  clinicDirectionsVideo: '/assets/aistudio/VID-20261204-WA0008_694f2f18.mp4',
};

export const CLINIC_INFO = {
  brandShort: 'Dr. U. K. Tomar',
  clinicEnglish: 'Skin Care & Laser Center',
  clinicHindi: 'त्वचा, सौन्दर्य एवं लेजर परामर्श सेंटर',
  consultationFee: '₹300',
  phoneDisplay: '+91 83191 23586',
  phoneRaw: '8319123586',
  regNumber: 'Reg. No. DA/4660 PNDT/2020-21/78',
  addressEnglish: 'Opposite Mandakini Hotel, Beside Saas-Bahu Collection, Anuppur (M.P.)',
  addressHindi: 'मंदाकिनी होटल के सामने, सास-बहू कलेक्शन के बगल में, अनूपपुर',
  timingsEnglish: 'Morning: 10:00 AM – 02:00 PM · Evening: 05:00 PM – 08:00 PM',
  timingsHindi: 'समय : सुबह 10 बजे से 2 बजे तक, सायं 5 बजे से 8 बजे तक',
};

export const DOCTOR_PROFILE: DoctorProfile = {
  name: 'Dr. U. K. Tomar',
  hindiName: 'डॉ. यू. के. तोमर',
  credentials:
    'PG Diploma in Clinical Cosmetologist (PGDCC) Mumbai · DBHC Bhopal, P.G.C.S.D. (Certificate Skin Disease) · Cosmetic & Laser Expert Mumbai',
  role: 'Clinical Cosmetologist, Skin Disease & Laser Specialist',
  registration: 'Reg. No. DA/4660 PNDT/2020-21/78',
  phone: '+91 83191 23586',
  address: 'Opposite Mandakini Hotel, Beside Saas-Bahu Collection, Anuppur (M.P.)',
  hindiAddress: 'मंदाकिनी होटल के सामने, सास-बहू कलेक्शन के बगल में, अनूपपुर',
  timings: '10:00 AM – 02:00 PM & 05:00 PM – 08:00 PM',
  hindiTimings: 'सुबह 10 बजे से 2 बजे तक · सायं 5 बजे से 8 बजे तक',
  image: CLINIC_IMAGES.doctorFrontPortrait,
  imageAlt: 'Dr. U. K. Tomar in white medical lab coat with stethoscope seated at his Anuppur clinic consultation desk',
  education: [
    'PG Diploma in Clinical Cosmetologist (PGDCC), Mumbai',
    'DBHC Bhopal · P.G.C.S.D. (Certificate Skin Disease)',
    'Cosmetic & Laser Expert, Mumbai',
  ],
  specialties: [
    'Laser Mole, Wart, Tattoo, Birthmark & Unwanted Hair Removal',
    'HydraFacial, Carbon Peel, Skin Rejuvenation & Chemical Peels',
    'Hair Fall & Baldness Meso Therapy, Acne Scars, Melasma & Vitiligo',
  ],
  bio: 'Dr. U. K. Tomar leads Anuppur’s dedicated Skin Care & Laser Consultation Center (त्वचा, सौन्दर्य एवं लेजर परामर्श सेंटर), combining clinical skin disease management with precision laser systems, HydraFacial skin rejuvenation, and hair fall Meso Therapy.',
};

export const EQUIPMENT_SHOWCASE: EquipmentItem[] = [
  {
    id: 'eq-hydrafacial',
    title: 'Multi-Stage HydraFacial & Skin Management Console',
    subtitle: 'S1–S4 Medical Serum Infusion · Hydro-Dermabrasion',
    image: CLINIC_IMAGES.hydrafacialSuite,
    imageAlt: 'Multi-function HydraFacial skin management instrument in Dr. U. K. Tomar clinic',
    uses: 'Deep pore extraction, exfoliation, hydration, skin polishing, and instant glow therapy.',
  },
  {
    id: 'eq-laser',
    title: 'Triple-Probe Medical Laser & IPL Workstation',
    subtitle: 'Permanent Hair Reduction · Pigment & Tattoo Toning',
    image: CLINIC_IMAGES.laserSuite,
    imageAlt: 'Triple-probe medical laser system at Skin Care & Laser Center Anuppur',
    uses: 'Unwanted hair reduction, Q-switched carbon peel, melasma toning, and tattoo/birthmark clearance.',
  },
  {
    id: 'eq-rf',
    title: 'RF-DUO 2.92 & Clinical Dermaroller / Centrifuge Unit',
    subtitle: 'Mole/Wart Removal · Scar Revision · Mesotherapy Prep',
    image: CLINIC_IMAGES.rfDuoMachine,
    imageAlt: 'RF-DUO radiofrequency cautery and hair mesotherapy centrifuge system',
    uses: 'Precision radiofrequency mole, wart & skin tag removal plus PRP/Mesotherapy preparation.',
  },
];

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'laser-hair-tattoo',
    number: '01.',
    title: 'Laser Hair, Tattoo, Mole & Wart Removal',
    hindiSubtitle: 'लेजर द्वारा अनचाहे बाल, मस्से, तिल व टैटू हटाना',
    category: 'laser',
    categoryLabel: 'Laser Procedures',
    duration: '20–45 Mins',
    recovery: 'Minimal to Zero Downtime',
    sessions: '1–6 Sessions',
    summary:
      'Precision medical laser and RF-DUO protocols for permanent unwanted hair reduction, painless mole and skin tag removal, birthmarks, and unwanted tattoo clearance.',
    featured: true,
    image: CLINIC_IMAGES.laserSuite,
    imageAlt: 'Triple-probe laser treatment console in Dr. Tomar skin care center',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Skin Tone Calibration · Lesion Depth Inspection',
    protocolSteps: [
      'Clinical evaluation of hair follicle thickness, pigment depth, or benign mole/wart margins.',
      'Targeted cooling gel and precision laser wavelength or RF micro-tip application.',
      'Soothing post-laser recovery balm and daily sun protection regimen.',
    ],
    idealFor: 'Facial/body unwanted hair, raised moles, skin tags, birthmarks, and amateur/professional tattoos.',
  },
  {
    id: 'hydrafacial-carbon-peel',
    number: '02.',
    title: 'HydraFacial, Carbon Peel & Skin Polishing',
    hindiSubtitle: 'हाइड्रा फेशियल, कार्बन पील व केमिकल पील द्वारा निखार',
    category: 'laser',
    categoryLabel: 'Glow & Resurfacing',
    duration: '40 Mins',
    recovery: 'Immediate Glow · Zero Downtime',
    sessions: 'Single or Monthly',
    summary:
      'Four-step S1–S4 HydraFacial vortex cleansing paired with laser Carbon Peel and medical chemical peels for blackhead clearance, pore tightening, and even skin brightness.',
    featured: true,
    image: CLINIC_IMAGES.hydrafacialSuite,
    imageAlt: 'HydraFacial skin management console with four active serum chambers',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Sebum & Pore Congestion Assessment',
    protocolSteps: [
      'Hydro-dermabrasion cleansing using S1–S4 medical serums to unclog pores painlessly.',
      'Activated medical carbon mask followed by gentle laser peel for oil control and glow.',
      'Barrier-hydrating ultrasonic serum infusion and broad-spectrum sunscreen seal.',
    ],
    idealFor: 'Dull skin tone, clogged pores, pre-event radiance, tanning, and oily congestion.',
  },
  {
    id: 'acne-scar-dermaroller',
    number: '03.',
    title: 'Acne, Dark Spots & Scar Pit Treatment',
    hindiSubtitle: 'मुँहासे, दाग-धब्बे, गड्ढे व डर्मा रोलर उपचार',
    category: 'skin',
    categoryLabel: 'Skin & Acne',
    duration: '35 Mins',
    recovery: '24–48 Hours Mild Redness',
    sessions: '4–6 Sessions',
    summary:
      'Combined medical acne control, targeted chemical peels, and medical Dermaroller / Laser resurfacing to flatten acne pits and fade stubborn post-pimple marks.',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Acne Grade & Scar Depth Evaluation',
    protocolSteps: [
      'Control active pimples and oil production with prescription topical and oral care.',
      'Medical-grade Dermaroller collagen induction and targeted scar resurfacing.',
      'Pigment-correcting post-care serums to prevent dark spots after healing.',
    ],
    idealFor: 'Active pimples, post-acne dark marks, open pores, and pitted acne scars.',
  },
  {
    id: 'hair-fall-mesotherapy',
    number: '04.',
    title: 'Hair Fall, Dandruff & Baldness Mesotherapy',
    hindiSubtitle: 'मेसो थेरेपी द्वारा बालों का झड़ना, रूसी व गंजेपन का उपचार',
    category: 'hair',
    categoryLabel: 'Hair Restoration',
    duration: '40 Mins',
    recovery: 'Same-Day Return',
    sessions: '4–6 Sessions',
    summary:
      'Scalp Meso Therapy and follicular growth factor nutrition combined with anti-dandruff medical treatment to strengthen weak roots and slow pattern hair thinning.',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Scalp Root Density & Dandruff Assessment',
    protocolSteps: [
      'Evaluate hair shedding pattern, scalp flakiness, and nutritional deficiencies.',
      'Micro-channel Meso Therapy delivering peptides and growth nutrients directly to follicles.',
      'Customized home scalp lotion and supplement plan to sustain thicker regrowth.',
    ],
    idealFor: 'Excessive hair fall, thinning crown, early baldness, and chronic scalp dandruff.',
  },
  {
    id: 'melasma-dark-circles',
    number: '05.',
    title: 'Melasma, Under-Eye Dark Circles & Pigmentation',
    hindiSubtitle: 'झाइयाँ, आँखों के नीचे कालापन व असमान रंगत का इलाज',
    category: 'skin',
    categoryLabel: 'Skin & Pigment',
    duration: '30 Mins',
    recovery: 'Zero Downtime',
    sessions: '4–6 Sessions',
    summary:
      'Targeted depigmenting chemical peels, laser toning, and gentle under-eye brightening protocols tailored specifically for stubborn facial melasma and dark circles.',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Pigment Depth & Under-Eye Shadow Check',
    protocolSteps: [
      'Identify epidermal vs. deep dermal melasma or under-eye vascular shadowing.',
      'Apply mild, steroid-free brightening peels or low-fluence laser toning.',
      'Daily melanin-regulating creams and strict UV defense maintenance.',
    ],
    idealFor: 'Cheek and forehead melasma (झाइयाँ), sun tanning, and dark under-eye circles.',
  },
  {
    id: 'clinical-skin-diseases',
    number: '06.',
    title: 'Vitiligo, Ringworm, Eczema & Tinea Care',
    hindiSubtitle: 'सफेद दाग, दाद, खाज-खुजली व सेहुआँ का चिकित्सकीय उपचार',
    category: 'skin',
    categoryLabel: 'Clinical Skin',
    duration: '25 Mins',
    recovery: 'Non-Invasive Medical Care',
    sessions: 'Consultation + Follow-up',
    summary:
      'Accurate medical diagnosis and complete course therapy for recurring fungal ringworm (दाद-खुजली), tinea versicolor (सेहुआँ), vitiligo (सफेद दाग), and skin allergies.',
    specialist: 'Dr. U. K. Tomar',
    diagnosticMethod: 'Clinical Skin Examination & Medication History Review',
    protocolSteps: [
      'Stop steroid-mixed over-the-counter creams that worsen fungal infections.',
      'Prescribe targeted antifungal, immunomodulatory, or repigmentation protocols.',
      'Hygiene and preventive follow-up schedule until complete clearance.',
    ],
    idealFor: 'Recurring itching, ringworm patches, white patches (सफेद दाग), tinea, and eczema.',
  },
];

export const CONCERN_PROTOCOLS: ConcernOption[] = [
  {
    id: 'hair-fall',
    label: 'Hair Fall, Dandruff & Thinning',
    hindiLabel: 'बालों का झड़ना, रूसी व गंजापन',
    domain: 'Hair & Scalp',
    specialist: 'Dr. U. K. Tomar',
    stages: {
      early: {
        label: 'Active Hair Shedding or Heavy Dandruff',
        workup: 'Scalp Root Examination & Seborrheic Dandruff Check',
        modality: 'Medical Anti-Dandruff Protocol + Follicle Nutrition Serum',
        timeline: 'Reduced shedding and cleaner scalp within 3–6 weeks',
        notes: 'Early control halts follicle weakening before visible thinning sets in.',
      },
      established: {
        label: 'Visible Crown Thinning or Receding Hairline',
        workup: 'Follicle Density Mapping & Nutritional/Hormonal History',
        modality: 'Scalp Meso Therapy Sessions + Growth Factor Stimulation',
        timeline: '4–6 sessions spaced 2–3 weeks apart · Visible thickness by Month 3',
        notes: 'Delivers concentrated nutrients directly to dormant hair roots.',
      },
    },
  },
  {
    id: 'acne-scars',
    label: 'Pimples, Acne Marks & Pits',
    hindiLabel: 'मुँहासे, दाग-धब्बे व चेहरे के गड्ढे',
    domain: 'Clinical Skin',
    specialist: 'Dr. U. K. Tomar',
    stages: {
      early: {
        label: 'Active Pimples, Blackheads & Redness',
        workup: 'Comedone & Sebum Assessment',
        modality: 'Prescription Acne Control + Salicylic Peel / HydraFacial Cleanse',
        timeline: 'Visible reduction in active breakouts within 4–6 weeks',
        notes: 'Prevents new pimples from leaving permanent pitted scars.',
      },
      established: {
        label: 'Pitted Scars & Old Dark Spots',
        workup: 'Scar Depth Evaluation (Rolling / Boxcar Pits)',
        modality: 'Medical Dermaroller + Laser Scar Remodeling + Carbon Peel',
        timeline: '4–6 monthly sessions for smoother skin texture',
        notes: 'Stimulates natural dermal collagen to lift depressed scars.',
      },
    },
  },
  {
    id: 'moles-hair-tattoo',
    label: 'Unwanted Hair, Moles, Warts & Tattoos',
    hindiLabel: 'अनचाहे बाल, मस्से, तिल व टैटू रिमूवल',
    domain: 'Laser & Glow',
    specialist: 'Dr. U. K. Tomar',
    stages: {
      early: {
        label: 'Raised Moles, Skin Tags or Warts',
        workup: 'Clinical Lesion Inspection',
        modality: 'Precision Laser / RF-DUO Removal under Topical Numbing',
        timeline: 'Single 15–20 minute sitting · Neat healing in 5–7 days',
        notes: 'Clean removal without stitches or harsh acid burning.',
      },
      established: {
        label: 'Permanent Hair Reduction or Tattoo Clearance',
        workup: 'Skin Tone & Pigment/Hair Thickness Calibration',
        modality: 'Multi-Session Medical Laser Protocol',
        timeline: '5–6 scheduled sessions for lasting clearance',
        notes: 'Calibrated safely for Indian skin tones with contact cooling.',
      },
    },
  },
  {
    id: 'melasma-glow',
    label: 'Melasma, Dark Circles & Skin Brightness',
    hindiLabel: 'झाइयाँ, आँखों के नीचे कालापन व निखार',
    domain: 'Laser & Glow',
    specialist: 'Dr. U. K. Tomar',
    stages: {
      early: {
        label: 'Sun Tanning, Dullness & Uneven Tone',
        workup: 'Hydration & Epidermal Pigment Evaluation',
        modality: 'HydraFacial + Carbon Peel + Brightening Serum Plan',
        timeline: 'Immediate refreshed clarity after first session',
        notes: 'Zero downtime procedure safe before weddings or family events.',
      },
      established: {
        label: 'Stubborn Cheek Melasma or Dark Under-Eye Circles',
        workup: 'Melanin Depth Check & Topical Cream History Review',
        modality: 'Medical Chemical Peel + Low-Fluence Laser Toning',
        timeline: 'Progressive lightening over 4–6 sessions',
        notes: 'Steroid-free approach designed to prevent rebound darkening.',
      },
    },
  },
  {
    id: 'clinical-rashes',
    label: 'Ringworm, Eczema, Vitiligo & Tinea',
    hindiLabel: 'दाद, खाज-खुजली, सफेद दाग व सेहुआँ',
    domain: 'Clinical Skin',
    specialist: 'Dr. U. K. Tomar',
    stages: {
      early: {
        label: 'New Itchy Ringworm or White Flaky Patches',
        workup: 'Clinical Skin Examination & Prior Cream Check',
        modality: 'Targeted Antifungal or Calming Medical Therapy',
        timeline: 'Itching relief in 3–5 days · Complete course prevents relapse',
        notes: 'Avoids harmful steroid creams that temporarily hide but spread infection.',
      },
      established: {
        label: 'Chronic Eczema, Psoriasis or Vitiligo (सफेद दाग)',
        workup: 'Patch Distribution & Trigger History Review',
        modality: 'Long-Term Barrier & Repigmentation Clinical Protocol',
        timeline: 'Guided follow-up every 3–4 weeks for steady recovery',
        notes: 'Structured, patient-friendly care focused on lasting comfort.',
      },
    },
  },
];

export const CLINICAL_CASES: ClinicalCaseStudy[] = [
  {
    id: 'case-acne-scar',
    title: 'Acne Scar & Pigmentation Remodeling (मुँहासे एवं स्कार रिमूवल)',
    category: 'Skin & Laser · Dermaroller + Carbon Peel',
    timeframe: '16 Weeks Protocol',
    primaryMetric: '80% Smoother',
    metricLabel: 'Reduction in visible cheek scar depth and marks',
    secondaryMetric: 'Zero Active Flares',
    protocolSummary:
      'Combined medical acne control followed by 4 sessions of medical Dermaroller and Carbon Laser Peel to clear dark marks and lift pitted cheek scars.',
    patientQuote:
      'Pehle mere chehre par kaafi daag aur gaddhe the. Dr. Tomar ke 4 sessions ke baad skin kaafi clean aur smooth ho gayi hai.',
    patientName: 'Rahul Tiwari',
    patientDetail: '26 · Anuppur',
  },
  {
    id: 'case-hair-meso',
    title: 'Crown Thinning & Dandruff Recovery (बालों का झड़ना व मेसो थेरेपी)',
    category: 'Hair Care · Meso Therapy + Scalp Care',
    timeframe: '14 Weeks Protocol',
    primaryMetric: '75% Less Fall',
    metricLabel: 'Shedding stabilized within first 6 weeks',
    secondaryMetric: 'Denser Coverage',
    protocolSummary:
      'Addressed chronic scalp dandruff first, followed by 5 Scalp Meso Therapy sessions and targeted hair follicle nutrition.',
    patientQuote:
      'Baal bahut tezi se jhad rahe the aur rusi bhi thi. Proper treatment aur Meso Therapy se hair fall ruk gaya aur naye baal aane lage.',
    patientName: 'Priya Sahu',
    patientDetail: '29 · Shahdol Road, Anuppur',
  },
  {
    id: 'case-melasma-mole',
    title: 'Facial Melasma & Laser Mole Clearance (झाइयाँ व मस्सा रिमूवर)',
    category: 'Laser & Glow · HydraFacial + Laser Toning',
    timeframe: '12 Weeks Protocol',
    primaryMetric: 'Single Sitting',
    metricLabel: 'Clean painless mole removal with zero stitch mark',
    secondaryMetric: 'Even Tone',
    protocolSummary:
      'Removed raised facial warts cleanly in a single session and lightened stubborn cheek melasma using gentle medical peels and HydraFacial care.',
    patientQuote:
      'Chehre ke masse bina kisi dard ya nishan ke hat gaye aur jhaiyan bhi kaafi hadd tak saaf ho chuki hain.',
    patientName: 'Sunita Patel',
    patientDetail: '36 · Kotma',
  },
];

export const TIME_SLOTS = [
  '10:00 AM',
  '11:15 AM',
  '12:30 PM',
  '05:00 PM',
  '06:15 PM',
  '07:15 PM',
];
