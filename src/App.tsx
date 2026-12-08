import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import {
  CLINICAL_CASES,
  CLINIC_IMAGES,
  CLINIC_INFO,
  DOCTOR_PROFILE,
  EQUIPMENT_SHOWCASE,
  TREATMENTS,
  TreatmentCategory,
  TreatmentItem,
} from './data/clinicData';
import { Header } from './components/Header';
import { ClinicImage } from './components/ClinicImage';
import { TreatmentModal } from './components/TreatmentModal';
import { ConcernFinder } from './components/ConcernFinder';
import { ClinicGallerySection } from './components/ClinicGallerySection';
import { BookingSection } from './components/BookingSection';

const FILTER_TABS: { id: TreatmentCategory; label: string }[] = [
  { id: 'all', label: 'All Treatments' },
  { id: 'laser', label: 'Laser & Glow' },
  { id: 'skin', label: 'Skin & Acne' },
  { id: 'hair', label: 'Hair Care' },
];

const EASE_CLINICAL = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<TreatmentItem | null>(null);
  const [activeCaseIndex, setActiveCaseIndex] = useState<number>(0);
  const [preselectedConcern, setPreselectedConcern] = useState<string>('');

  const filteredTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  const scrollToBooking = (concernLabel?: string) => {
    if (concernLabel) setPreselectedConcern(concernLabel);
    const el = document.getElementById('book-consultation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeCase = CLINICAL_CASES[activeCaseIndex] || CLINICAL_CASES[0];

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="min-h-screen bg-white text-[#0F1B24]">
        <Header onBookClick={() => scrollToBooking()} />

        <main>
          {/* 1. Hero Section: Architectural Clinical Grid + Enhanced Desk Portrait */}
          <section className="relative overflow-hidden border-b border-[#E5E9EC] bg-[#F7F9FA]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(#D8E0E5_1px,transparent_1px)] [background-size:24px_24px] opacity-60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-white/75 to-white"
            />

            <div className="relative max-w-[1200px] mx-auto px-6 pt-10 pb-12 lg:pt-16 lg:pb-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EASE_CLINICAL }}
                  className="lg:col-span-7 flex flex-col justify-between py-2"
                >
                  <div>
                    <p className="text-xs font-medium text-[#0D5C63]">
                      {CLINIC_INFO.clinicEnglish} <span aria-hidden="true">·</span>{' '}
                      {CLINIC_INFO.clinicHindi}
                    </p>

                    <h1 className="font-display text-[clamp(2.5rem,4.3vw,3.9rem)] font-semibold leading-[1.04] tracking-tight text-[#0F1B24] mt-4 [text-wrap:balance]">
                      Precision medical care for{' '}
                      <em className="italic font-medium text-[#0D5C63]">healthy skin,</em> hair
                      recovery &amp; laser aesthetics.
                    </h1>

                    <p className="text-base sm:text-[17px] leading-relaxed text-[#4A5965] mt-6 max-w-xl">
                      Consult directly with{' '}
                      <strong className="font-semibold text-[#0F1B24]">
                        {DOCTOR_PROFILE.name}
                      </strong>{' '}
                      ({DOCTOR_PROFILE.hindiName}), Clinical Cosmetologist &amp; Laser Specialist.
                      Evidence-based care for acne scars, melasma, permanent laser hair reduction,
                      mole/tattoo removal, HydraFacial, and hair fall Meso Therapy in Anuppur.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.985 }}
                        transition={{ duration: 0.15 }}
                        onClick={() => scrollToBooking()}
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
                      >
                        <span>Book Consultation</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </motion.button>

                      <a
                        href={`tel:+91${CLINIC_INFO.phoneRaw}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F1B24] hover:text-[#0D5C63] underline underline-offset-4 decoration-[#D4DCE2] hover:decoration-[#0D5C63] transition-colors font-mono tabular-nums whitespace-nowrap shrink-0"
                      >
                        <span>Call {CLINIC_INFO.phoneDisplay}</span>
                      </a>

                      <a
                        href="#location"
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#4A5965] hover:text-[#0F1B24] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Clinic Directions</span>
                      </a>
                    </div>
                  </div>

                  <div className="mt-12 pt-6 border-t border-[#E5E9EC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#4A5965]">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck
                        className="w-4 h-4 text-[#0D5C63] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-mono tabular-nums text-[#0F1B24]">
                        {CLINIC_INFO.regNumber}
                      </span>
                    </div>
                    <div className="sm:text-right">
                      <span>{CLINIC_INFO.addressEnglish}</span>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.985 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.08, ease: EASE_CLINICAL }}
                  className="lg:col-span-5"
                >
                  <div className="relative aspect-[3/4] max-h-[550px] w-full rounded-xl overflow-hidden border border-[#E2E7EB] bg-[#F4F6F7] shadow-[0_24px_48px_-24px_rgba(15,27,36,0.2)]">
                    <ClinicImage
                      src={DOCTOR_PROFILE.image}
                      alt={DOCTOR_PROFILE.imageAlt}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={DOCTOR_PROFILE.name}
                    />
                    <div className="absolute inset-x-0 bottom-0 backdrop-blur-md bg-[#0F1B24]/80 border-t border-white/15 px-6 py-4">
                      <p className="font-display text-2xl font-semibold text-white tracking-tight">
                        {DOCTOR_PROFILE.name}{' '}
                        <span className="text-white/80 font-normal text-lg">
                          ({DOCTOR_PROFILE.hindiName})
                        </span>
                      </p>
                      <p className="text-xs text-white/85 mt-0.5">
                        PGDCC (Mumbai) <span aria-hidden="true">·</span> DBHC (Bhopal){' '}
                        <span aria-hidden="true">·</span> P.G.C.S.D.{' '}
                        <span aria-hidden="true">·</span> Cosmetic &amp; Laser Expert
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Full-Width 4-Column Interactive Clinic Metrics Strip */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16, ease: EASE_CLINICAL }}
                className="mt-14 pt-8 border-t border-[#E5E9EC] grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
              >
                <a
                  href="#book-consultation"
                  className="group p-4 rounded-lg border border-transparent hover:border-[#E2E7EB] hover:bg-white transition-all duration-150"
                >
                  <p className="font-mono text-xl sm:text-2xl font-medium text-[#0D5C63] tabular-nums">
                    {CLINIC_INFO.consultationFee}
                  </p>
                  <p className="text-xs text-[#4A5965] mt-1">OPD Consultation Fee</p>
                </a>
                <a
                  href="#book-consultation"
                  className="group p-4 rounded-lg border border-transparent hover:border-[#E2E7EB] hover:bg-white transition-all duration-150"
                >
                  <p className="font-mono text-xl sm:text-2xl font-medium text-[#0F1B24] group-hover:text-[#0D5C63] transition-colors tabular-nums">
                    10–2 · 5–8
                  </p>
                  <p className="text-xs text-[#4A5965] mt-1">Daily Morning &amp; Evening OPD</p>
                </a>
                <a
                  href="#doctor"
                  className="group p-4 rounded-lg border border-transparent hover:border-[#E2E7EB] hover:bg-white transition-all duration-150"
                >
                  <p className="font-mono text-xl sm:text-2xl font-medium text-[#0F1B24] group-hover:text-[#0D5C63] transition-colors tabular-nums">
                    PGDCC · DBHC
                  </p>
                  <p className="text-xs text-[#4A5965] mt-1">P.G.C.S.D. · Mumbai &amp; Bhopal</p>
                </a>
                <a
                  href="#treatments"
                  className="group p-4 rounded-lg border border-transparent hover:border-[#E2E7EB] hover:bg-white transition-all duration-150"
                >
                  <p className="font-mono text-xl sm:text-2xl font-medium text-[#0F1B24] group-hover:text-[#0D5C63] transition-colors tabular-nums">
                    Laser &amp; Hydra
                  </p>
                  <p className="text-xs text-[#4A5965] mt-1">Hair, Moles, Carbon Peel &amp; Meso</p>
                </a>
              </motion.div>
            </div>
          </section>

          {/* Clinical Standards Strip */}
          <section className="bg-white border-b border-[#E5E9EC]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, ease: EASE_CLINICAL }}
              className="max-w-[1200px] mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E5E9EC]"
            >
              <div className="pb-6 md:pb-0 md:pr-8">
                <p className="font-mono text-xs text-[#0D5C63] tabular-nums">01.</p>
                <h2 className="font-display text-xl font-semibold text-[#0F1B24] mt-1">
                  Diagnosis Before Procedure
                </h2>
                <p className="text-sm text-[#4A5965] leading-relaxed mt-2">
                  Every rash, pigmentation patch, or hair fall case receives direct clinical
                  evaluation—avoiding steroid-mixed creams or unverified salon shortcuts.
                </p>
              </div>
              <div className="py-6 md:py-0 md:px-8">
                <p className="font-mono text-xs text-[#0D5C63] tabular-nums">02.</p>
                <h2 className="font-display text-xl font-semibold text-[#0F1B24] mt-1">
                  Calibrated for Indian Skin
                </h2>
                <p className="text-sm text-[#4A5965] leading-relaxed mt-2">
                  Laser wavelengths, chemical peels, and carbon toning settings tuned safely for
                  melanin-rich skin to clear pigment without rebound darkening.
                </p>
              </div>
              <div className="pt-6 md:pt-0 md:pl-8">
                <p className="font-mono text-xs text-[#0D5C63] tabular-nums">03.</p>
                <h2 className="font-display text-xl font-semibold text-[#0F1B24] mt-1">
                  Sterile Single-Use Standards
                </h2>
                <p className="text-sm text-[#4A5965] leading-relaxed mt-2">
                  Individual sterile cartridges for Dermaroller, HydraFacial tips, and Meso Therapy
                  with transparent session plans explained upfront.
                </p>
              </div>
            </motion.div>
          </section>

          {/* 2. Core Treatments & Animated Asymmetric Bento Grid */}
          <section id="treatments" className="py-20 lg:py-24 bg-white">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: EASE_CLINICAL }}
                  className="max-w-2xl"
                >
                  <p className="text-xs font-medium text-[#0D5C63]">
                    Specialized Services <span aria-hidden="true">·</span> Skin, Hair &amp; Laser
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-2 [text-wrap:balance]">
                    Complete cosmetology, hair, and laser procedures under one roof
                  </h2>
                </motion.div>

                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F6F7] border border-[#E5E9EC] rounded-lg self-start"
                  role="tablist"
                  aria-label="Filter treatments by specialty"
                >
                  {FILTER_TABS.map((tab) => {
                    const isActive = activeCategory === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCategory(tab.id)}
                        className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive ? 'text-[#0F1B24]' : 'text-[#4A5965] hover:text-[#0F1B24]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="treatmentCategoryTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-white rounded-md shadow-sm"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredTreatments.map((item) => {
                    const isWide = item.featured && activeCategory === 'all';
                    return (
                      <motion.article
                        layout
                        key={item.id}
                        initial={{ opacity: 0, y: 10, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.24, ease: EASE_CLINICAL }}
                        className={`group bg-white border border-[#E2E7EB] hover:border-[#0D5C63] rounded-xl overflow-hidden transition-colors duration-150 flex flex-col justify-between ${
                          isWide ? 'lg:col-span-2' : 'col-span-1'
                        }`}
                      >
                        {item.image && isWide ? (
                          <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                            <div className="md:col-span-5 aspect-[3/4] md:aspect-auto md:h-full overflow-hidden bg-[#F4F6F7] border-b md:border-b-0 md:border-r border-[#E5E9EC]">
                              <ClinicImage
                                src={item.image}
                                alt={item.imageAlt || item.title}
                                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                                fallbackTitle={item.title}
                              />
                            </div>
                            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between">
                              <div>
                                <p className="text-xs text-[#4A5965]">
                                  {item.categoryLabel} <span aria-hidden="true">·</span>{' '}
                                  <span className="font-mono tabular-nums">{item.duration}</span>{' '}
                                  <span aria-hidden="true">·</span> {item.recovery}
                                </p>
                                <h3 className="font-display text-2xl font-semibold text-[#0F1B24] mt-2">
                                  {item.number} {item.title}
                                </h3>
                                <p className="text-xs text-[#0D5C63] mt-1">{item.hindiSubtitle}</p>
                                <p className="text-sm text-[#4A5965] leading-relaxed mt-3">
                                  {item.summary}
                                </p>
                              </div>

                              <div className="pt-6 mt-6 border-t border-[#E5E9EC] flex items-center justify-between gap-4">
                                <span className="text-xs font-medium text-[#4A5965]">
                                  {item.sessions}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setSelectedTreatment(item)}
                                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D5C63] hover:text-[#094348] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                                >
                                  <span>View Protocol</span>
                                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="p-6 sm:p-7 flex flex-col justify-between h-full">
                            <div>
                              <p className="text-xs text-[#4A5965]">
                                {item.categoryLabel} <span aria-hidden="true">·</span>{' '}
                                <span className="font-mono tabular-nums">{item.duration}</span>{' '}
                                <span aria-hidden="true">·</span> {item.recovery}
                              </p>
                              <h3 className="font-display text-2xl font-semibold text-[#0F1B24] mt-2">
                                {item.number} {item.title}
                              </h3>
                              <p className="text-xs text-[#0D5C63] mt-1">{item.hindiSubtitle}</p>
                              <p className="text-sm text-[#4A5965] leading-relaxed mt-3">
                                {item.summary}
                              </p>
                            </div>

                            <div className="pt-6 mt-6 border-t border-[#E5E9EC] flex items-center justify-between gap-4">
                              <span className="text-xs font-medium text-[#4A5965]">
                                {item.sessions}
                              </span>
                              <button
                                type="button"
                                onClick={() => setSelectedTreatment(item)}
                                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0D5C63] hover:text-[#094348] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                              >
                                <span>View Protocol</span>
                                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        )}
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* 3. Interactive Pre-Consultation Diagnostic Guide */}
          <ConcernFinder onSelectProtocol={(concernLabel) => scrollToBooking(concernLabel)} />

          {/* 4. Doctor Profile & In-Clinic Medical Equipment */}
          <section id="doctor" className="py-20 lg:py-24 bg-white border-b border-[#E5E9EC]">
            <div className="max-w-[1200px] mx-auto px-6 space-y-16">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, ease: EASE_CLINICAL }}
                  className="max-w-2xl mb-10"
                >
                  <p className="text-xs font-medium text-[#0D5C63]">
                    Lead Specialist <span aria-hidden="true">·</span> {DOCTOR_PROFILE.hindiName}
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-2 [text-wrap:balance]">
                    Qualified clinical cosmetology &amp; medical laser expertise
                  </h2>
                </motion.div>

                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: EASE_CLINICAL }}
                  className="border border-[#E2E7EB] rounded-xl overflow-hidden bg-white grid grid-cols-1 lg:grid-cols-12 items-stretch"
                >
                  <div className="lg:col-span-4 aspect-[3/4] lg:aspect-auto lg:h-full bg-[#F4F6F7] border-b lg:border-b-0 lg:border-r border-[#E5E9EC] overflow-hidden">
                    <ClinicImage
                      src={DOCTOR_PROFILE.image}
                      alt={DOCTOR_PROFILE.imageAlt}
                      className="w-full h-full object-cover object-top"
                      fallbackTitle={DOCTOR_PROFILE.name}
                    />
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#4A5965] font-mono tabular-nums">
                        {DOCTOR_PROFILE.registration}
                      </p>
                      <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] mt-1.5">
                        {DOCTOR_PROFILE.name}{' '}
                        <span className="text-[#4A5965] font-normal text-2xl">
                          ({DOCTOR_PROFILE.hindiName})
                        </span>
                      </h3>
                      <p className="text-sm font-medium text-[#0D5C63] mt-1">
                        {DOCTOR_PROFILE.credentials}
                      </p>
                      <p className="text-[15px] text-[#2C3B47] leading-relaxed mt-5">
                        {DOCTOR_PROFILE.bio}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6 pt-6 border-t border-[#E5E9EC]">
                        <div>
                          <p className="text-xs font-medium text-[#4A5965] mb-2">
                            Qualifications &amp; Training
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#0F1B24]">
                            {DOCTOR_PROFILE.education.map((edu) => (
                              <li key={edu}>{edu}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-[#4A5965] mb-2">
                            Core Clinical Focus
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#0F1B24]">
                            {DOCTOR_PROFILE.specialties.map((spec) => (
                              <li key={spec}>{spec}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-[#E5E9EC] flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs font-mono tabular-nums text-[#4A5965]">
                        Consultation Fee:{' '}
                        <strong className="text-[#0F1B24]">{CLINIC_INFO.consultationFee}</strong>{' '}
                        · OPD: {DOCTOR_PROFILE.timings}
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollToBooking()}
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <span>Schedule with Dr. Tomar</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              </div>

              {/* In-Clinic Equipment Gallery */}
              <div>
                <div className="max-w-2xl mb-8">
                  <p className="text-xs font-medium text-[#0D5C63]">
                    Clinic Technology <span aria-hidden="true">·</span> Available Systems in Anuppur
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1B24] mt-1.5">
                    Dedicated laser, HydraFacial, and radiofrequency platforms
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {EQUIPMENT_SHOWCASE.map((eq, index) => (
                    <motion.article
                      key={eq.id}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      whileHover={{ y: -3 }}
                      transition={{ duration: 0.35, delay: index * 0.06, ease: EASE_CLINICAL }}
                      className="group border border-[#E2E7EB] hover:border-[#0D5C63] rounded-xl overflow-hidden bg-white flex flex-col justify-between transition-colors"
                    >
                      <div className="aspect-[4/3] w-full bg-[#F4F6F7] border-b border-[#E5E9EC] overflow-hidden">
                        <ClinicImage
                          src={eq.image}
                          alt={eq.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          fallbackTitle={eq.title}
                        />
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="text-xs text-[#0D5C63] font-medium">{eq.subtitle}</p>
                          <h4 className="font-display text-xl font-semibold text-[#0F1B24] mt-1">
                            {eq.title}
                          </h4>
                          <p className="text-sm text-[#4A5965] leading-relaxed mt-2">{eq.uses}</p>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 5. Documented Patient Cases & Results */}
          <section id="outcomes" className="py-20 lg:py-24 bg-white">
            <div className="max-w-[1200px] mx-auto px-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-[#0D5C63]">
                    Clinical Results <span aria-hidden="true">·</span> Patient Outcomes
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-2 [text-wrap:balance]">
                    Consistent skin and hair recovery across guided protocols
                  </h2>
                </div>

                <div
                  className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F4F6F7] border border-[#E5E9EC] rounded-lg self-start"
                  role="tablist"
                  aria-label="Clinical case outcome categories"
                >
                  {CLINICAL_CASES.map((cs, idx) => {
                    const isActive = activeCaseIndex === idx;
                    return (
                      <button
                        key={cs.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveCaseIndex(idx)}
                        className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isActive ? 'text-[#0F1B24]' : 'text-[#4A5965] hover:text-[#0F1B24]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="caseOutcomeTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-white rounded-md shadow-sm"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">
                          Case 0{idx + 1} · {cs.category.split(' · ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border border-[#E2E7EB] rounded-xl bg-white p-6 sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCase.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: EASE_CLINICAL }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    <div className="lg:col-span-7 space-y-5">
                      <p className="text-xs text-[#4A5965]">
                        {activeCase.category} <span aria-hidden="true">·</span>{' '}
                        {activeCase.timeframe}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1B24]">
                        {activeCase.title}
                      </h3>
                      <p className="text-[15px] text-[#2C3B47] leading-relaxed">
                        {activeCase.protocolSummary}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#E5E9EC]">
                        <div>
                          <p className="font-mono text-3xl font-medium text-[#0D5C63] tabular-nums">
                            {activeCase.primaryMetric}
                          </p>
                          <p className="text-xs text-[#4A5965] mt-1">{activeCase.metricLabel}</p>
                        </div>
                        <div>
                          <p className="font-mono text-3xl font-medium text-[#0F1B24] tabular-nums">
                            {activeCase.secondaryMetric}
                          </p>
                          <p className="text-xs text-[#4A5965] mt-1">
                            Assessed at {activeCase.timeframe}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 pt-6 border-t border-[#E5E9EC] lg:border-t-0 lg:pt-0 lg:border-l lg:pl-8 flex flex-col justify-between h-full">
                      <blockquote className="text-[15px] leading-relaxed text-[#0F1B24]">
                        “{activeCase.patientQuote}”
                      </blockquote>
                      <div className="pt-5 mt-5 border-t border-[#E5E9EC]">
                        <p className="text-sm font-semibold text-[#0F1B24]">
                          {activeCase.patientName}
                        </p>
                        <p className="text-xs text-[#4A5965] mt-0.5">{activeCase.patientDetail}</p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 6. Clinic Photo & Video Gallery with Doctor Upload */}
          <ClinicGallerySection />

          {/* 7. Appointment Booking & Anuppur Clinic Location */}
          <BookingSection preselectedConcern={preselectedConcern} />
        </main>

        {/* 7. Quiet Clinical Footer */}
        <footer className="bg-white border-t border-[#E5E9EC] py-12">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <a href="#top" className="font-display text-2xl font-semibold text-[#0F1B24]">
                {CLINIC_INFO.brandShort}
              </a>
              <p className="text-xs text-[#4A5965] mt-1.5">
                {CLINIC_INFO.clinicHindi} · {CLINIC_INFO.addressHindi}
              </p>
            </div>

            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center gap-6 text-xs text-[#4A5965]"
            >
              <a href="#treatments" className="hover:text-[#0F1B24] transition-colors">
                Treatments
              </a>
              <a href="#diagnostics" className="hover:text-[#0F1B24] transition-colors">
                Diagnostics
              </a>
              <a href="#doctor" className="hover:text-[#0F1B24] transition-colors">
                Doctor
              </a>
              <a href="#outcomes" className="hover:text-[#0F1B24] transition-colors">
                Results
              </a>
              <a href="#gallery" className="hover:text-[#0F1B24] transition-colors">
                Gallery
              </a>
              <a href="#book-consultation" className="hover:text-[#0F1B24] transition-colors">
                Book Appointment
              </a>
            </nav>

            <p className="text-xs text-[#4A5965] font-mono tabular-nums">
              Helpline: {CLINIC_INFO.phoneDisplay}
            </p>
          </div>
        </footer>

        <TreatmentModal
          treatment={selectedTreatment}
          onClose={() => setSelectedTreatment(null)}
          onBookTreatment={(treatmentTitle) => scrollToBooking(treatmentTitle)}
        />
      </div>
    </MotionConfig>
  );
}
