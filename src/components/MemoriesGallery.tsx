import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  ImagePlus,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import type { MemoryItem } from '../types';

interface MemoriesGalleryProps {
  memories: MemoryItem[];
}

const STORAGE_KEY = 'hikayatna_custom_memories_v1';

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({
  memories: initialMemories,
}) => {
  const [savedMemories, setSavedMemories] = useState<MemoryItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const allMemories = [...initialMemories, ...savedMemories];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Form state for adding a new memory
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [story, setStory] = useState('');
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedMemories));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedMemories]);

  const selectedMemory =
    selectedIndex !== null ? allMemories[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null && !isAddModalOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
        setIsAddModalOpen(false);
      } else if (selectedIndex !== null && allMemories.length > 0) {
        if (e.key === 'ArrowLeft') {
          setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % allMemories.length
          );
        } else if (e.key === 'ArrowRight') {
          setSelectedIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + allMemories.length) % allMemories.length
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, isAddModalOpen, allMemories.length]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setTitle('');
    setDate('');
    setLocation('');
    setStory('');
    setImageDataUrl('');
    setFormError(null);
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanStory = story.trim();

    if (!cleanTitle) {
      setFormError('من فضلك اكتبي عنواناً للذكرى.');
      return;
    }

    const newItem: MemoryItem = {
      id: `custom-${Date.now()}`,
      title: cleanTitle,
      date: date.trim() || 'قريباً إن شاء الله',
      location: location.trim() || 'معاً',
      shortNote: cleanStory || 'لحظة جميلة سنحفظها في حكايتنا.',
      fullStory: cleanStory || 'لحظة جميلة سنعيشها ونحفظها في حكايتنا معاً.',
      imageUrl: imageDataUrl,
    };

    setSavedMemories((prev) => [newItem, ...prev]);
    resetForm();
    setIsAddModalOpen(false);
  };

  const handleDeleteMemory = (id: string) => {
    setSavedMemories((prev) => prev.filter((item) => item.id !== id));
    setSelectedIndex(null);
  };

  return (
    <section id="memories" className="relative z-10 py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-[#E6D5CE]">
          <div>
            <p className="text-xs font-medium text-[#8C5A64] mb-2">
              أرشيف اللحظات الجميلة
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2A1419] text-balance">
              ذكرياتنا
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>لسه هنعملها سوا إن شاء الله</span>
          </button>
        </div>

        {/* Empty State or Gallery Grid */}
        {allMemories.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-white border border-[#E6D5CE] rounded-2xl p-8 sm:p-12 text-center max-w-3xl mx-auto"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-[#F6EAE7] border border-[#E6D5CE] flex items-center justify-center text-[#6B1D2F] mb-5">
              <Heart className="w-6 h-6 fill-[#6B1D2F]/15" />
            </div>

            <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419] mb-3 text-balance">
              حكايتنا لسه في بدايتها
            </h3>

            <p className="text-sm sm:text-base text-[#5E4348] leading-relaxed max-w-lg mx-auto mb-8">
              كل خروجة، وكل صورة، وكل يوم جميل جاي في الطريق هنضيفه هنا سوا عشان يفضل محفوظ بيننا.
            </p>

            <button
              type="button"
              onClick={() => setIsAddModalOpen(true)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm sm:text-base font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>لسه هنعملها سوا إن شاء الله</span>
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allMemories.map((memory, index) => {
              const isFeatured = Boolean(memory.featured) && index === 0;
              const imgBroken = failedImages[memory.id] || !memory.imageUrl;

              return (
                <motion.article
                  key={memory.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`group bg-white border border-[#E6D5CE] rounded-2xl overflow-hidden flex flex-col transition-colors hover:border-[#C87A88] ${
                    isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className="text-right flex-1 flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B1D2F] cursor-pointer"
                  >
                    {/* Photo Frame */}
                    <div
                      className={`relative w-full overflow-hidden bg-[#F2E5E1] ${
                        isFeatured ? 'h-64 sm:h-80' : 'h-56 sm:h-64'
                      }`}
                    >
                      {!imgBroken ? (
                        <img
                          src={memory.imageUrl}
                          alt={memory.title}
                          referrerPolicy="no-referrer"
                          onError={() => markImageFailed(memory.id)}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#F4E6E2] via-[#ECD7D2] to-[#E2C2BA]">
                          <Heart className="w-8 h-8 text-[#6B1D2F]/45 mb-2" />
                          <span className="font-editorial text-lg text-[#2A1419]">
                            {memory.title}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#8C5A64] mb-2">
                          <span>{memory.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{memory.location}</span>
                        </div>

                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#2A1419] group-hover:text-[#6B1D2F] transition-colors mb-2.5">
                          {memory.title}
                        </h3>

                        <p className="text-sm text-[#5E4348] leading-relaxed line-clamp-2">
                          {memory.shortNote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#F4EAE6] flex items-center justify-between text-xs font-medium text-[#6B1D2F]">
                        <span>اقرئي القصة كاملة</span>
                        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Add Memory Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-memory-title"
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 z-50 bg-[#1B0B0F]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#FBF7F4] border border-[#E6D5CE] rounded-2xl p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[#E6D5CE]">
                <h3
                  id="add-memory-title"
                  className="font-editorial text-2xl font-bold text-[#2A1419]"
                >
                  لسه هنعملها سوا إن شاء الله
                </h3>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  aria-label="إغلاق"
                  className="w-10 h-10 rounded-full hover:bg-[#EFE3DF] text-[#5E4348] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddMemory} className="space-y-4">
                <div>
                  <label
                    htmlFor="memory-title"
                    className="block text-xs font-medium text-[#5E4348] mb-1.5"
                  >
                    عنوان الذكرى أو المشوار القادم
                  </label>
                  <input
                    id="memory-title"
                    type="text"
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (formError) setFormError(null);
                    }}
                    placeholder="مثلاً: أول سفرية سوا، أو خروجة على النيل..."
                    className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-[#DFC9C2] rounded-xl text-sm text-[#2A1419] placeholder:text-[#A4888E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="memory-date"
                      className="block text-xs font-medium text-[#5E4348] mb-1.5"
                    >
                      التاريخ (اختياري)
                    </label>
                    <input
                      id="memory-date"
                      type="text"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="قريباً إن شاء الله"
                      className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-[#DFC9C2] rounded-xl text-sm text-[#2A1419] placeholder:text-[#A4888E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="memory-location"
                      className="block text-xs font-medium text-[#5E4348] mb-1.5"
                    >
                      المكان (اختياري)
                    </label>
                    <input
                      id="memory-location"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="أي مكان يجمعنا"
                      className="w-full min-h-[44px] px-4 py-2.5 bg-white border border-[#DFC9C2] rounded-xl text-sm text-[#2A1419] placeholder:text-[#A4888E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="memory-story"
                    className="block text-xs font-medium text-[#5E4348] mb-1.5"
                  >
                    حكايتها أو الوعد المكتوب لها
                  </label>
                  <textarea
                    id="memory-story"
                    rows={3}
                    value={story}
                    onChange={(e) => setStory(e.target.value)}
                    placeholder="اكتبي تفاصيل اليوم أو الحاجة اللي نفسنا نعملها سوا..."
                    className="w-full px-4 py-2.5 bg-white border border-[#DFC9C2] rounded-xl text-sm text-[#2A1419] placeholder:text-[#A4888E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
                  />
                </div>

                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full min-h-[44px] px-4 py-2.5 border border-dashed border-[#C8A8A0] hover:border-[#6B1D2F] bg-white rounded-xl text-xs sm:text-sm text-[#5E4348] hover:text-[#6B1D2F] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-4 h-4" />
                    <span>
                      {imageDataUrl
                        ? 'تم اختيار الصورة — اضغطي لتغييرها'
                        : 'إضافة صورة من الجهاز (اختياري)'}
                    </span>
                  </button>
                </div>

                {formError && (
                  <p role="alert" className="text-xs text-[#9E1C35]">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setIsAddModalOpen(false);
                    }}
                    className="min-h-[44px] px-5 py-2 border border-[#DFC9C2] text-sm font-medium text-[#5E4348] hover:text-[#2A1419] rounded-xl transition-colors cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="min-h-[44px] px-6 py-2 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    حفظ الذكرى
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="memory-modal-title"
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#1B0B0F]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FBF7F4] border border-[#E6D5CE] rounded-2xl shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="إغلاق النافذة"
                className="absolute top-3 left-3 z-10 w-11 h-11 rounded-full bg-[#2A1419]/75 hover:bg-[#6B1D2F] text-[#FBF7F4] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-Resolution Image */}
              <div className="relative w-full h-64 sm:h-96 bg-[#EFE3DF]">
                {!failedImages[selectedMemory.id] && selectedMemory.imageUrl ? (
                  <img
                    src={selectedMemory.imageUrl}
                    alt={selectedMemory.title}
                    referrerPolicy="no-referrer"
                    onError={() => markImageFailed(selectedMemory.id)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F4E6E2] to-[#E2C2BA]">
                    <Heart className="w-10 h-10 text-[#6B1D2F]/45 mb-2" />
                    <span className="font-editorial text-xl text-[#2A1419]">
                      {selectedMemory.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Story Body */}
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8C5A64]">
                    <span>{selectedMemory.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedMemory.location}</span>
                  </div>

                  {selectedMemory.id.startsWith('custom-') && (
                    <button
                      type="button"
                      onClick={() => handleDeleteMemory(selectedMemory.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#9E1C35] hover:underline py-1 px-2 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>حذف</span>
                    </button>
                  )}
                </div>

                <h3
                  id="memory-modal-title"
                  className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419] mb-4"
                >
                  {selectedMemory.title}
                </h3>

                <p className="text-base text-[#4A2E33] leading-[1.9] whitespace-pre-line">
                  {selectedMemory.fullStory}
                </p>

                {/* Prev / Next Memory Controls */}
                {allMemories.length > 1 && (
                  <div className="mt-8 pt-5 border-t border-[#E6D5CE] flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + allMemories.length) %
                            allMemories.length
                        )
                      }
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border border-[#DFC9C2] hover:border-[#6B1D2F] text-xs sm:text-sm font-medium text-[#2A1419] hover:text-[#6B1D2F] rounded-xl transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                      <span>الذكرى السابقة</span>
                    </button>

                    <span className="tabular-nums text-xs text-[#8C5A64]">
                      {selectedIndex + 1} / {allMemories.length}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % allMemories.length)
                      }
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border border-[#DFC9C2] hover:border-[#6B1D2F] text-xs sm:text-sm font-medium text-[#2A1419] hover:text-[#6B1D2F] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>الذكرى التالية</span>
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
