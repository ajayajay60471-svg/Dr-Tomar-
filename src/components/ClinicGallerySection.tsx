import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Film, Image as ImageIcon, Play, Plus, Trash2, Upload, X } from 'lucide-react';
import { CLINIC_IMAGES } from '../data/clinicData';
import {
  deleteDoctorMedia,
  getAllDoctorMedia,
  saveDoctorMedia,
  StoredMediaRecord,
} from '../utils/mediaStorage';
import { ClinicImage } from './ClinicImage';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Skin Care' | 'Hair Care' | 'Laser Treatment' | 'Clinic Update';
  mediaType: 'image' | 'video';
  src: string;
  isDoctorUpload: boolean;
  dateLabel: string;
}

const DEFAULT_CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'default-entrance',
    title: 'Clinic Front & Services Display (अनूपपुर क्लिनिक)',
    category: 'Clinic Update',
    mediaType: 'image',
    src: CLINIC_IMAGES.clinicEntranceClean,
    isDoctorUpload: false,
    dateLabel: 'Clinic Highlight',
  },
  {
    id: 'default-directions',
    title: 'How to Reach Clinic — Lane Beside Saas-Bahu Collection',
    category: 'Clinic Update',
    mediaType: 'video',
    src: CLINIC_IMAGES.clinicDirectionsVideo,
    isDoctorUpload: false,
    dateLabel: 'Wayfinding Video',
  },
  {
    id: 'default-laser',
    title: 'Triple-Probe Laser Hair, Tattoo & Pigment System',
    category: 'Laser Treatment',
    mediaType: 'image',
    src: CLINIC_IMAGES.laserSuite,
    isDoctorUpload: false,
    dateLabel: 'Clinic Equipment',
  },
  {
    id: 'default-hydra',
    title: 'Multi-Stage HydraFacial & S1–S4 Serum Console',
    category: 'Skin Care',
    mediaType: 'image',
    src: CLINIC_IMAGES.hydrafacialSuite,
    isDoctorUpload: false,
    dateLabel: 'Clinic Equipment',
  },
];

const CATEGORIES: GalleryItem['category'][] = [
  'Skin Care',
  'Hair Care',
  'Laser Treatment',
  'Clinic Update',
];

export function ClinicGallerySection() {
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const [uploadedItems, setUploadedItems] = useState<GalleryItem[]>([]);
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Skin Care');
  const [uploadError, setUploadError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const objectUrlsRef = useRef<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let active = true;

    getAllDoctorMedia()
      .then((records) => {
        if (!active) return;
        const mapped: GalleryItem[] = records.map((rec) => {
          const url = URL.createObjectURL(rec.blob);
          objectUrlsRef.current.push(url);
          const dateLabel = new Date(rec.createdAt).toLocaleDateString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
          });
          return {
            id: rec.id,
            title: rec.title,
            category: rec.category,
            mediaType: rec.mediaType,
            src: url,
            isDoctorUpload: true,
            dateLabel,
          };
        });
        setUploadedItems(mapped);
      })
      .catch(() => {
        // IndexedDB unavailable in private browsing; keep default gallery intact
      });

    return () => {
      active = false;
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current = [];
    };
  }, []);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setUploadError('');
    if (!file) return;

    const isImage = file.type.startsWith('image/');
    const isVideo = file.type.startsWith('video/');

    if (!isImage && !isVideo) {
      setUploadError('Please choose a valid photo (JPG, PNG, WebP) or video (MP4, WebM, MOV).');
      return;
    }

    if (file.size > 100 * 1024 * 1024) {
      setUploadError('File size must be under 100 MB.');
      return;
    }

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    const nextPreview = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(nextPreview);
    if (!title.trim()) {
      const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
      setTitle(cleanName.slice(0, 60));
    }
  };

  const resetUploadForm = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl('');
    setTitle('');
    setCategory('Skin Care');
    setUploadError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUploadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setUploadError('Please select a photo or video from your device first.');
      return;
    }
    const finalTitle = title.trim() || 'Clinic Photo / Video Update';
    const mediaType: 'image' | 'video' = selectedFile.type.startsWith('video/') ? 'video' : 'image';

    setIsSaving(true);
    setUploadError('');

    const record: StoredMediaRecord = {
      id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      title: finalTitle,
      category,
      mediaType,
      mimeType: selectedFile.type,
      createdAt: Date.now(),
      blob: selectedFile,
    };

    try {
      await saveDoctorMedia(record);
      const persistentUrl = URL.createObjectURL(record.blob);
      objectUrlsRef.current.push(persistentUrl);

      const newItem: GalleryItem = {
        id: record.id,
        title: record.title,
        category: record.category,
        mediaType: record.mediaType,
        src: persistentUrl,
        isDoctorUpload: true,
        dateLabel: 'Added Today',
      };

      setUploadedItems((prev) => [newItem, ...prev]);
      resetUploadForm();
      setShowUploadPanel(false);
    } catch {
      setUploadError('Could not save this file in browser storage. Try a smaller file.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteUpload = async (item: GalleryItem) => {
    try {
      await deleteDoctorMedia(item.id);
      setUploadedItems((prev) => prev.filter((x) => x.id !== item.id));
      if (lightboxItem?.id === item.id) setLightboxItem(null);
      URL.revokeObjectURL(item.src);
    } catch {
      // Ignore deletion errors cleanly
    }
  };

  const combinedGallery = [...uploadedItems, ...DEFAULT_CLINIC_GALLERY];
  const visibleItems =
    filter === 'all'
      ? combinedGallery
      : combinedGallery.filter((item) => item.mediaType === filter);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-white border-t border-[#E5E9EC]">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#0D5C63]">
              Clinic Media Gallery <span aria-hidden="true">·</span> Photos &amp; Videos
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1B24] tracking-tight mt-2 [text-wrap:balance]">
              Clinic showcase, patient updates &amp; doctor media uploads
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div
              className="inline-flex items-center gap-1 p-1 bg-[#F4F6F7] border border-[#E5E9EC] rounded-lg"
              role="tablist"
              aria-label="Filter gallery by media type"
            >
              {(
                [
                  { id: 'all', label: 'All Media' },
                  { id: 'image', label: 'Photos' },
                  { id: 'video', label: 'Videos' },
                ] as const
              ).map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive ? 'text-[#0F1B24]' : 'text-[#4A5965] hover:text-[#0F1B24]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="galleryFilterTab"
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

            <button
              type="button"
              onClick={() => setShowUploadPanel((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showUploadPanel ? (
                <>
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Close Upload</span>
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Upload Photo / Video</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Doctor Upload Form Drawer */}
        <AnimatePresence>
          {showUploadPanel && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mb-10 bg-[#F4F6F7] border border-[#E2E7EB] rounded-xl p-6 sm:p-8"
            >
              <form onSubmit={handleUploadSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <label
                    htmlFor="doctor-media-input"
                    className="flex flex-col items-center justify-center aspect-[4/3] w-full bg-white border border-dashed border-[#B7C3CC] hover:border-[#0D5C63] rounded-lg cursor-pointer overflow-hidden transition-colors p-4 text-center"
                  >
                    {previewUrl && selectedFile ? (
                      selectedFile.type.startsWith('video/') ? (
                        <video
                          src={previewUrl}
                          controls
                          playsInline
                          className="w-full h-full object-contain bg-[#0F1B24] rounded"
                        />
                      ) : (
                        <img
                          src={previewUrl}
                          alt="Selected upload preview"
                          className="w-full h-full object-cover rounded"
                        />
                      )
                    ) : (
                      <div className="space-y-2">
                        <Upload className="w-7 h-7 text-[#0D5C63] mx-auto" aria-hidden="true" />
                        <p className="text-sm font-semibold text-[#0F1B24]">
                          Choose Photo or Video from Device
                        </p>
                        <p className="text-xs text-[#4A5965]">
                          Supports JPG, PNG, WebP, MP4, MOV up to 100 MB
                        </p>
                      </div>
                    )}
                    <input
                      ref={fileInputRef}
                      id="doctor-media-input"
                      type="file"
                      accept="image/*,video/*"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[#0D5C63]">Doctor Media Desk</p>
                    <h3 className="font-display text-2xl font-semibold text-[#0F1B24] mt-1">
                      Add new clinic photo or procedure video
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="media-title"
                        className="block text-xs font-medium text-[#4A5965] mb-1.5"
                      >
                        Title / Caption
                      </label>
                      <input
                        id="media-title"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Laser Mole Removal Case or Clinic Video"
                        className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md focus:outline-none focus:border-[#0D5C63]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="media-category"
                        className="block text-xs font-medium text-[#4A5965] mb-1.5"
                      >
                        Category
                      </label>
                      <select
                        id="media-category"
                        value={category}
                        onChange={(e) => setCategory(e.target.value as GalleryItem['category'])}
                        className="w-full h-11 px-3 text-sm text-[#0F1B24] bg-white border border-[#D4DCE2] rounded-md focus:outline-none focus:border-[#0D5C63]"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {uploadError && (
                    <p className="text-xs text-[#B91C1C]" role="alert">
                      {uploadError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#4A5965]">
                      Saved locally in this browser so uploaded photos &amp; videos remain visible.
                    </p>
                    <div className="flex items-center gap-3">
                      {selectedFile && (
                        <button
                          type="button"
                          onClick={resetUploadForm}
                          className="px-4 py-2 text-xs font-medium text-[#4A5965] hover:text-[#0F1B24] cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={isSaving}
                        className="px-5 py-2.5 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] disabled:opacity-60 rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {isSaving ? 'Saving...' : 'Publish to Gallery'}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
              <motion.article
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-[#E2E7EB] hover:border-[#0D5C63] rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="relative aspect-[4/3] w-full bg-[#0F1B24] overflow-hidden border-b border-[#E5E9EC] cursor-pointer text-left"
                  aria-label={`Open ${item.title}`}
                >
                  {item.mediaType === 'video' ? (
                    <>
                      <video
                        src={item.src}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-[#0F1B24]/25">
                        <span className="w-11 h-11 rounded-full bg-white/95 text-[#0F1B24] flex items-center justify-center shadow-md">
                          <Play className="w-5 h-5 ml-0.5" aria-hidden="true" />
                        </span>
                      </span>
                    </>
                  ) : (
                    <ClinicImage
                      src={item.src}
                      alt={item.title}
                      className={`w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300 ${
                        item.id === 'default-entrance' ? 'object-[center_22%]' : ''
                      }`}
                      fallbackTitle={item.title}
                    />
                  )}
                </button>

                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#4A5965] flex items-center gap-1.5">
                      {item.mediaType === 'video' ? (
                        <Film className="w-3.5 h-3.5 text-[#0D5C63] shrink-0" aria-hidden="true" />
                      ) : (
                        <ImageIcon
                          className="w-3.5 h-3.5 text-[#0D5C63] shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.dateLabel}</span>
                    </p>
                    <h3 className="font-display text-lg font-semibold text-[#0F1B24] mt-1 leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#E5E9EC]">
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="text-xs font-medium text-[#0D5C63] hover:text-[#094348] cursor-pointer"
                    >
                      {item.mediaType === 'video' ? 'Watch Video' : 'View Photo'}
                    </button>

                    {item.isDoctorUpload && (
                      <button
                        type="button"
                        onClick={() => handleDeleteUpload(item)}
                        aria-label={`Delete ${item.title}`}
                        className="inline-flex items-center gap-1 text-xs text-[#B91C1C] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Media Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#0F1B24]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-xl overflow-hidden border border-[#E2E7EB] shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E9EC]">
                <div>
                  <p className="text-xs text-[#4A5965]">
                    {lightboxItem.category} <span aria-hidden="true">·</span>{' '}
                    {lightboxItem.dateLabel}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#0F1B24]">
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close media preview"
                  className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#4A5965] hover:text-[#0F1B24] hover:bg-[#F4F6F7] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#0F1B24] max-h-[70vh] flex items-center justify-center">
                {lightboxItem.mediaType === 'video' ? (
                  <video
                    src={lightboxItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[70vh] object-contain"
                  />
                ) : (
                  <img
                    src={lightboxItem.src}
                    alt={lightboxItem.title}
                    className="w-full max-h-[70vh] object-contain"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
