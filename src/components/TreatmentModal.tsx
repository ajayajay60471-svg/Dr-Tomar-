import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { TreatmentItem } from '../data/clinicData';

interface TreatmentModalProps {
  treatment: TreatmentItem | null;
  onClose: () => void;
  onBookTreatment: (treatmentTitle: string, specialistName: string) => void;
}

export function TreatmentModal({ treatment, onClose, onBookTreatment }: TreatmentModalProps) {
  useEffect(() => {
    if (!treatment) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [treatment, onClose]);

  return (
    <AnimatePresence>
      {treatment && (
        <motion.div
          key="treatment-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B24]/50 backdrop-blur-[2px] p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          onClick={onClose}
        >
          <motion.div
            key={treatment.id}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl bg-white border border-[#E2E7EB] rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5E9EC]">
              <div>
                <p className="text-xs font-medium text-[#4A5965]">
                  {treatment.categoryLabel} <span aria-hidden="true">·</span> {treatment.specialist}
                </p>
                <h3
                  id="treatment-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1B24] mt-1"
                >
                  {treatment.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close protocol details"
                className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#4A5965] hover:text-[#0F1B24] hover:bg-[#F4F6F7] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-6 overflow-y-auto space-y-6">
              <p className="text-[15px] leading-relaxed text-[#2C3B47]">{treatment.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#E5E9EC]">
                <div>
                  <p className="text-xs text-[#4A5965]">Session Time</p>
                  <p className="text-sm font-semibold text-[#0F1B24] font-mono tabular-nums mt-1">
                    {treatment.duration}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#4A5965]">Typical Plan</p>
                  <p className="text-sm font-semibold text-[#0F1B24] mt-1">{treatment.sessions}</p>
                </div>
                <div>
                  <p className="text-xs text-[#4A5965]">Recovery</p>
                  <p className="text-sm font-semibold text-[#0F1B24] mt-1">{treatment.recovery}</p>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#0D5C63]">
                  Diagnostic Standard
                </h4>
                <p className="text-sm text-[#0F1B24] mt-1.5">{treatment.diagnosticMethod}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold tracking-wide text-[#0D5C63] mb-3">
                  Clinical Protocol Steps
                </h4>
                <ol className="space-y-2.5">
                  {treatment.protocolSteps.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm text-[#2C3B47] leading-relaxed"
                    >
                      <span className="font-mono text-xs text-[#0D5C63] font-medium tabular-nums pt-0.5 shrink-0">
                        0{index + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-4 border-t border-[#E5E9EC]">
                <p className="text-xs font-medium text-[#4A5965]">Clinical Indication</p>
                <p className="text-sm text-[#0F1B24] mt-1">{treatment.idealFor}</p>
              </div>
            </div>

            <div className="px-6 py-4 border-t border-[#E5E9EC] bg-[#FAFBFB] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#4A5965] hover:text-[#0F1B24] transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onBookTreatment(treatment.title, treatment.specialist);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Book This Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
