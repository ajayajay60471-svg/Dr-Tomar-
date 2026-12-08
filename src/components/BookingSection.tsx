import { FormEvent, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Video } from 'lucide-react';
import { CLINIC_IMAGES, CLINIC_INFO, TIME_SLOTS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface BookingSectionProps {
  preselectedConcern: string;
}

interface BookingConfirmation {
  referenceId: string;
  patientName: string;
  phone: string;
  mode: 'In-Clinic Visit' | 'Phone / Video Guidance';
  concern: string;
  dateLabel: string;
  timeSlot: string;
}

const CONCERN_OPTIONS = [
  'Hair Fall, Dandruff & Thinning',
  'Pimples, Acne Marks & Pits',
  'Unwanted Hair, Moles, Warts & Tattoos',
  'Melasma, Dark Circles & Skin Brightness',
  'Ringworm, Eczema, Vitiligo & Tinea',
  'HydraFacial, Carbon Peel & Skin Polishing',
  'Laser Hair, Tattoo, Mole & Wart Removal',
  'General Skin & Hair Consultation',
];

function getUpcomingClinicDates() {
  const dates: { iso: string; label: string }[] = [];
  const today = new Date();
  let offset = 0;
  while (dates.length < 6) {
    const candidate = new Date(today);
    candidate.setDate(today.getDate() + offset);
    const iso = candidate.toISOString().split('T')[0];
    const dayShort = candidate.toLocaleDateString('en-IN', { weekday: 'short' });
    const dateNum = candidate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' });
    dates.push({ iso, label: `${dayShort}, ${dateNum}` });
    offset += 1;
  }
  return dates;
}

export function BookingSection({ preselectedConcern }: BookingSectionProps) {
  const clinicDates = useMemo(() => getUpcomingClinicDates(), []);

  const [mode, setMode] = useState<'In-Clinic Visit' | 'Phone / Video Guidance'>('In-Clinic Visit');
  const [concern, setConcern] = useState<string>(CONCERN_OPTIONS[0]);
  const [selectedDate, setSelectedDate] = useState<string>(clinicDates[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [locationMedia, setLocationMedia] = useState<'entrance' | 'video' | 'board'>('entrance');

  useEffect(() => {
    if (preselectedConcern) {
      if (CONCERN_OPTIONS.includes(preselectedConcern)) {
        setConcern(preselectedConcern);
      } else {
        setConcern(CONCERN_OPTIONS[CONCERN_OPTIONS.length - 1]);
        setNotes(`Requested procedure: ${preselectedConcern}`);
      }
      setConfirmation(null);
    }
  }, [preselectedConcern]);

  const validateForm = () => {
    const nextErrors: { name?: string; phone?: string } = {};
    if (patientName.trim().length < 2) {
      nextErrors.name = 'Please enter patient full name.';
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit mobile number for confirmation.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const chosenDateObj = clinicDates.find((d) => d.iso === selectedDate) || clinicDates[0];
    const randomCode = Math.floor(1000 + Math.random() * 9000);

    setConfirmation({
      referenceId: `TOMAR-${randomCode}`,
      patientName: patientName.trim(),
      phone: phone.trim(),
      mode,
      concern,
      dateLabel: chosenDateObj ? chosenDateObj.label : selectedDate,
      timeSlot: selectedSlot,
    });
  };

  const handleReset = () => {
    setConfirmation(null);
    setPatientName('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="book-consultation" className="py-20 lg:py-24 bg-[#F4F6F7] border-t border-[#E5E9EC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Appointment Scheduler */}
          <div className="lg:col-span-7 bg-white border border-[#E2E7EB] rounded-xl p-6 sm:p-8">
            <div className="pb-6 border-b border-[#E5E9EC]">
              <p className="text-xs font-medium text-[#0D5C63]">
                Direct Appointment <span aria-hidden="true">·</span> {CLINIC_INFO.brandShort}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-1">
                Book Your Consultation
              </h2>
              <p className="text-sm text-[#4A5965] mt-2">
                OPD Consultation Fee:{' '}
                <strong className="font-mono tabular-nums font-semibold text-[#0F1B24]">
                  {CLINIC_INFO.consultationFee}
                </strong>{' '}
                · Select a morning or evening slot in Anuppur, or call{' '}
                <a
                  href={`tel:+91${CLINIC_INFO.phoneRaw}`}
                  className="font-mono tabular-nums text-[#0D5C63] font-medium hover:underline"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            {confirmation ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="py-8 space-y-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#0D5C63] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-[#0D5C63]">
                      Request Noted <span aria-hidden="true">·</span> Ref{' '}
                      <span className="font-mono tabular-nums">{confirmation.referenceId}</span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#0F1B24] mt-1">
                      Appointment slot reserved for {confirmation.patientName}
                    </h3>
                    <p className="text-sm text-[#4A5965] mt-1">
                      Clinic desk will confirm on{' '}
                      <span className="font-mono tabular-nums text-[#0F1B24]">
                        {confirmation.phone}
                      </span>{' '}
                      before your scheduled slot.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-y border-[#E5E9EC] text-sm">
                  <div>
                    <p className="text-xs text-[#4A5965]">Visit Type</p>
                    <p className="font-medium text-[#0F1B24] mt-0.5">{confirmation.mode}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5965]">Date & Time</p>
                    <p className="font-medium text-[#0F1B24] font-mono tabular-nums mt-0.5">
                      {confirmation.dateLabel} · {confirmation.timeSlot}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5965]">Selected Concern</p>
                    <p className="font-medium text-[#0F1B24] mt-0.5">{confirmation.concern}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#4A5965]">Doctor &amp; Consultation Fee</p>
                    <p className="font-medium text-[#0F1B24] mt-0.5">
                      {CLINIC_INFO.brandShort} ·{' '}
                      <span className="font-mono tabular-nums">{CLINIC_INFO.consultationFee}</span>{' '}
                      OPD Fee
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#4A5965]">{CLINIC_INFO.addressHindi}</p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 text-sm font-medium text-[#0D5C63] border border-[#0D5C63] rounded-md hover:bg-[#0D5C63]/5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Book Another Appointment
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="pt-6 space-y-6">
                <div>
                  <label className="block text-xs font-medium text-[#4A5965] mb-2">
                    Consultation Mode
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setMode('In-Clinic Visit')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        mode === 'In-Clinic Visit'
                          ? 'bg-[#0D5C63] text-white border-[#0D5C63]'
                          : 'bg-white text-[#0F1B24] border-[#E2E7EB] hover:bg-[#F4F6F7]'
                      }`}
                    >
                      <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>In-Clinic Visit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('Phone / Video Guidance')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        mode === 'Phone / Video Guidance'
                          ? 'bg-[#0D5C63] text-white border-[#0D5C63]'
                          : 'bg-white text-[#0F1B24] border-[#E2E7EB] hover:bg-[#F4F6F7]'
                      }`}
                    >
                      <Video className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Phone / Video Review</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-concern"
                    className="block text-xs font-medium text-[#4A5965] mb-1.5"
                  >
                    Treatment / Concern
                  </label>
                  <select
                    id="booking-concern"
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md focus:outline-none focus:border-[#0D5C63]"
                  >
                    {CONCERN_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A5965] mb-2">
                    Select Date
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {clinicDates.map((d) => {
                      const active = selectedDate === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => setSelectedDate(d.iso)}
                          className={`py-2 px-2 text-xs font-medium rounded-md border text-center transition-colors cursor-pointer font-mono tabular-nums ${
                            active
                              ? 'bg-[#0D5C63]/10 text-[#094348] border-[#0D5C63]'
                              : 'bg-white text-[#2C3B47] border-[#E2E7EB] hover:border-[#94A3B0]'
                          }`}
                        >
                          {d.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#4A5965] mb-2">
                    Clinic Time Slot (Morning 10–2 · Evening 5–8)
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = selectedSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`py-2 px-2 text-xs font-medium rounded-md border text-center transition-colors cursor-pointer font-mono tabular-nums whitespace-nowrap ${
                            active
                              ? 'bg-[#0D5C63]/10 text-[#094348] border-[#0D5C63]'
                              : 'bg-white text-[#2C3B47] border-[#E2E7EB] hover:border-[#94A3B0]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="block text-xs font-medium text-[#4A5965] mb-1.5"
                    >
                      Patient Full Name <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="patient-name"
                      type="text"
                      value={patientName}
                      onChange={(e) => {
                        setPatientName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g., Rahul Tiwari"
                      className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md focus:outline-none focus:border-[#0D5C63]"
                      required
                    />
                    {errors.name && (
                      <p className="text-xs text-[#B91C1C] mt-1" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="block text-xs font-medium text-[#4A5965] mb-1.5"
                    >
                      Mobile Number <span className="text-[#B91C1C]">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g., 98260 00000"
                      className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md font-mono tabular-nums focus:outline-none focus:border-[#0D5C63]"
                      required
                    />
                    {errors.phone && (
                      <p className="text-xs text-[#B91C1C] mt-1" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-notes"
                    className="block text-xs font-medium text-[#4A5965] mb-1.5"
                  >
                    Problem Summary (Optional)
                  </label>
                  <input
                    id="patient-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g., Chehre par jhaiyan / hair fall for 6 months"
                    className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md focus:outline-none focus:border-[#0D5C63]"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#4A5965]">
                    Consultation Fee:{' '}
                    <span className="font-mono tabular-nums font-semibold text-[#0F1B24]">
                      {CLINIC_INFO.consultationFee}
                    </span>{' '}
                    · Helpline:{' '}
                    <span className="font-mono tabular-nums text-[#0F1B24]">
                      {CLINIC_INFO.phoneDisplay}
                    </span>
                  </p>
                  <button
                    type="submit"
                    className="px-6 py-3 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Confirm Appointment Request
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right: Clinic Location, Entrance & Directions Video */}
          <aside id="location" className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E2E7EB] rounded-xl overflow-hidden">
              <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E9EC] bg-[#0F1B24]">
                <AnimatePresence mode="wait">
                  {locationMedia === 'entrance' && (
                    <motion.div
                      key="entrance"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full"
                    >
                      <ClinicImage
                        src={CLINIC_IMAGES.clinicEntranceClean}
                        alt="Dr. U. K. Tomar Skin Care & Laser Center entrance in Anuppur"
                        className="w-full h-full object-cover object-[center_22%]"
                        fallbackTitle="Skin Care & Laser Center Entrance"
                      />
                    </motion.div>
                  )}
                  {locationMedia === 'video' && (
                    <motion.div
                      key="video"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full"
                    >
                      <video
                        src={CLINIC_IMAGES.clinicDirectionsVideo}
                        poster={CLINIC_IMAGES.clinicEntranceClean}
                        controls
                        playsInline
                        preload="metadata"
                        aria-label="Street directions video from Tirupati Medical Stores to Dr. U. K. Tomar Clinic"
                        className="w-full h-full object-contain bg-[#0F1B24]"
                      />
                    </motion.div>
                  )}
                  {locationMedia === 'board' && (
                    <motion.div
                      key="board"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="w-full h-full"
                    >
                      <ClinicImage
                        src={CLINIC_IMAGES.clinicResultsBoard}
                        alt="Tvacha, Saundarya evam Laser Paramarsh Center treatment board"
                        className="w-full h-full object-cover"
                        fallbackTitle="Skin Care & Laser Center Display Board"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div
                className="grid grid-cols-3 border-b border-[#E5E9EC] bg-[#F4F6F7]"
                role="tablist"
                aria-label="Clinic location media views"
              >
                {(
                  [
                    { id: 'entrance', label: 'Clinic Entrance' },
                    { id: 'video', label: 'Directions Video' },
                    { id: 'board', label: 'Services Board' },
                  ] as const
                ).map((tab, idx) => {
                  const active = locationMedia === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLocationMedia(tab.id)}
                      className={`relative py-2.5 px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        idx < 2 ? 'border-r border-[#E5E9EC]' : ''
                      } ${active ? 'bg-white text-[#0D5C63]' : 'text-[#4A5965] hover:text-[#0F1B24]'}`}
                    >
                      {active && (
                        <motion.span
                          layoutId="locationMediaUnderline"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-x-0 bottom-0 h-0.5 bg-[#0D5C63]"
                          aria-hidden="true"
                        />
                      )}
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#0D5C63]">{CLINIC_INFO.clinicHindi}</p>
                  <h3 className="font-display text-2xl font-semibold text-[#0F1B24] mt-1">
                    {CLINIC_INFO.clinicEnglish}
                  </h3>
                  <p className="text-xs text-[#4A5965] font-mono tabular-nums mt-1">
                    {CLINIC_INFO.regNumber}
                  </p>
                </div>

                <div className="space-y-3.5 text-sm text-[#2C3B47] pt-3 border-t border-[#E5E9EC]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#0D5C63] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#0F1B24]">{CLINIC_INFO.addressEnglish}</p>
                      <p className="text-xs text-[#4A5965] mt-0.5">{CLINIC_INFO.addressHindi}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#0D5C63] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="space-y-0.5">
                      <p className="font-mono tabular-nums text-xs sm:text-sm text-[#0F1B24]">
                        {CLINIC_INFO.timingsEnglish}
                      </p>
                      <p className="text-xs text-[#4A5965]">{CLINIC_INFO.timingsHindi}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#0D5C63] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:+91${CLINIC_INFO.phoneRaw}`}
                      className="font-mono tabular-nums font-medium text-[#0F1B24] hover:text-[#0D5C63] transition-colors"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#0D5C63] shrink-0" aria-hidden="true" />
                    <p className="text-xs text-[#4A5965]">
                      Walk-in and prior phone appointments welcome during morning & evening hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
