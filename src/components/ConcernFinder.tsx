import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { CONCERN_PROTOCOLS } from '../data/clinicData';

interface ConcernFinderProps {
  onSelectProtocol: (concernLabel: string, specialist: string) => void;
}

export function ConcernFinder({ onSelectProtocol }: ConcernFinderProps) {
  const [selectedConcernId, setSelectedConcernId] = useState<string>(CONCERN_PROTOCOLS[0].id);
  const [stageKey, setStageKey] = useState<'early' | 'established'>('early');

  const activeConcern =
    CONCERN_PROTOCOLS.find((item) => item.id === selectedConcernId) || CONCERN_PROTOCOLS[0];
  const stageDetails = activeConcern.stages[stageKey];

  return (
    <section id="diagnostics" className="py-20 lg:py-24 bg-[#F4F6F7] border-y border-[#E5E9EC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs font-medium text-[#0D5C63]">
            Pre-Consultation Assessment <span aria-hidden="true">·</span> Diagnostic Pathway
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-2 [text-wrap:balance]">
            Understand your diagnostic workup before you visit
          </h2>
          <p className="text-[15px] text-[#4A5965] leading-relaxed mt-3">
            Select your primary skin or hair concern and duration to review the diagnostic tests,
            expected clinical timeline, and specialist assigned at the clinic.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Concern Selection Column */}
          <div className="lg:col-span-5 space-y-2" role="tablist" aria-label="Select primary concern">
            {CONCERN_PROTOCOLS.map((item) => {
              const isSelected = item.id === activeConcern.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedConcernId(item.id)}
                  className={`relative w-full text-left px-5 py-4 rounded-lg border transition-all duration-150 cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-white border-[#0D5C63] text-[#0F1B24] shadow-sm'
                      : 'bg-white/60 border-[#E2E7EB] text-[#4A5965] hover:bg-white hover:text-[#0F1B24]'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="text-xs text-[#4A5965]">{item.domain}</p>
                    <p className="text-base font-semibold text-[#0F1B24] mt-0.5 truncate">
                      {item.label}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                      isSelected ? 'text-[#0D5C63] translate-x-0.5' : 'text-[#94A3B0]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Diagnostic Result Panel */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7EB] rounded-xl p-6 sm:p-8 shadow-[0_12px_32px_-20px_rgba(15,27,36,0.12)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E9EC]">
              <div>
                <p className="text-xs font-medium text-[#4A5965]">
                  {activeConcern.specialist} <span aria-hidden="true">·</span>{' '}
                  {activeConcern.hindiLabel}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1B24] mt-1">
                  {activeConcern.label}
                </h3>
              </div>

              <div
                className="inline-flex items-center p-1 bg-[#F4F6F7] border border-[#E5E9EC] rounded-lg shrink-0 self-start"
                role="group"
                aria-label="Condition duration stage"
              >
                {(['early', 'established'] as const).map((key) => {
                  const active = stageKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStageKey(key)}
                      className={`relative px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active ? 'text-[#0F1B24]' : 'text-[#4A5965] hover:text-[#0F1B24]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="concernStagePill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-white rounded-md shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">
                        {key === 'early' ? 'Early / Active' : 'Long-Standing'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeConcern.id}-${stageKey}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="py-6 space-y-5"
              >
                <div>
                  <p className="text-xs font-medium text-[#4A5965]">Presentation Profile</p>
                  <p className="text-sm font-semibold text-[#0F1B24] mt-1">{stageDetails.label}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  <div>
                    <p className="text-xs font-medium text-[#0D5C63]">Clinical Assessment</p>
                    <p className="text-sm text-[#2C3B47] leading-relaxed mt-1.5">
                      {stageDetails.workup}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#0D5C63]">Recommended Modality</p>
                    <p className="text-sm text-[#2C3B47] leading-relaxed mt-1.5">
                      {stageDetails.modality}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#E5E9EC]">
                  <div>
                    <p className="text-xs font-medium text-[#4A5965]">Expected Timeline</p>
                    <p className="text-sm text-[#0F1B24] font-medium mt-1">
                      {stageDetails.timeline}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#4A5965]">OPD Consultation Fee &amp; Hours</p>
                    <p className="text-sm text-[#0F1B24] font-medium font-mono tabular-nums mt-1">
                      ₹300 · 10 AM – 2 PM · 5 PM – 8 PM
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#4A5965] pt-2 leading-relaxed">{stageDetails.notes}</p>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 border-t border-[#E5E9EC] flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-[#4A5965]">
                Opp. Mandakini Hotel, Beside Saas-Bahu Collection, Anuppur
              </span>
              <button
                type="button"
                onClick={() => onSelectProtocol(activeConcern.label, activeConcern.specialist)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Book {activeConcern.domain} Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
