import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';
import type { MemoryItem } from '../types';

interface MemoriesGalleryProps {
  memories: MemoryItem[];
}

export const MemoriesGallery: React.FC<MemoriesGalleryProps> = ({ memories }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedMemory =
    selectedIndex !== null ? memories[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        // In RTL, left arrow moves to next memory
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % memories.length
        );
      } else if (e.key === 'ArrowRight') {
        // In RTL, right arrow moves to previous memory
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, memories.length]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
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
              ذكريات لا تُنسى معكِ
            </h2>
          </div>
          <p className="text-sm text-[#5E4348] max-w-md">
            كل صورة هنا تحكي حكاية صغيرة عن يوم جمعنا وترك أثراً جميلاً في قلبي. اضغطي على أي ذكرى لقراءة قصتها كاملة.
          </p>
        </div>

        {/* Bento / Masonry Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memories.map((memory, index) => {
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
      </div>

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
                <div className="flex items-center gap-2 text-xs sm:text-sm text-[#8C5A64] mb-2">
                  <span>{selectedMemory.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMemory.location}</span>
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
                <div className="mt-8 pt-5 border-t border-[#E6D5CE] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + memories.length) % memories.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border border-[#DFC9C2] hover:border-[#6B1D2F] text-xs sm:text-sm font-medium text-[#2A1419] hover:text-[#6B1D2F] rounded-xl transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>الذكرى السابقة</span>
                  </button>

                  <span className="tabular-nums text-xs text-[#8C5A64]">
                    {selectedIndex + 1} / {memories.length}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % memories.length)
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 border border-[#DFC9C2] hover:border-[#6B1D2F] text-xs sm:text-sm font-medium text-[#2A1419] hover:text-[#6B1D2F] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>الذكرى التالية</span>
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
