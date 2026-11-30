import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronDown, ChevronUp, Heart, Mail, MailOpen } from 'lucide-react';
import type { LoveNoteItem } from '../types';

interface LoveLetterSectionProps {
  girlfriendName: string;
  yourName: string;
  letter: {
    kicker: string;
    title: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
  };
  notes: LoveNoteItem[];
}

export const LoveLetterSection: React.FC<LoveLetterSectionProps> = ({
  girlfriendName,
  yourName,
  letter,
  notes,
}) => {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [showFullLetter, setShowFullLetter] = useState(false);
  const [activeTab, setActiveTab] = useState<'open-when' | 'reasons'>('open-when');
  const [revealedNotes, setRevealedNotes] = useState<Record<string, boolean>>({});

  const visibleParagraphs = showFullLetter
    ? letter.paragraphs
    : letter.paragraphs.slice(0, 2);

  const hasMoreParagraphs = letter.paragraphs.length > 2;

  const filteredNotes = notes.filter((n) => n.category === activeTab);

  const toggleNote = (id: string) => {
    setRevealedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="letter" className="relative z-10 py-12 sm:py-16 scroll-mt-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
        {/* Part 1: Wax-Sealed Envelope & Personal Love Letter */}
        <div>
          <div className="text-center max-w-xl mx-auto mb-8">
            <p className="text-xs font-medium text-[#8C5A64] mb-2">
              {letter.kicker}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2A1419] text-balance">
              {letter.title}
            </h2>
          </div>

          <AnimatePresence mode="wait">
            {!isEnvelopeOpen ? (
              <motion.div
                key="closed-envelope"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="max-w-2xl mx-auto bg-white border border-[#E6D5CE] rounded-2xl p-8 sm:p-12 text-center shadow-[0_16px_40px_-24px_rgba(107,29,47,0.14)]"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-[#6B1D2F] text-[#FBF7F4] flex items-center justify-center mb-6 shadow-md">
                  <Mail className="w-7 h-7" />
                </div>

                <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419] mb-3">
                  ظرف مختوم خصيصاً لـ {girlfriendName}
                </p>
                <p className="text-sm sm:text-base text-[#5E4348] leading-relaxed max-w-md mx-auto mb-8">
                  كلمات مكتوبة من القلب بعيداً عن الزحمة.. افتحي الظرف عندما تكونين مستعدة للقراءة.
                </p>

                <button
                  type="button"
                  onClick={() => setIsEnvelopeOpen(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-8 py-3 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  <span>افتحي الرسالة</span>
                </button>
              </motion.div>
            ) : (
              <motion.article
                key="open-letter"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-3xl mx-auto bg-[#FFFDFB] border border-[#E6D5CE] rounded-2xl p-6 sm:p-10 lg:p-12 shadow-[0_18px_50px_-24px_rgba(107,29,47,0.12)]"
              >
                <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-[#EFE3DF]">
                  <span className="font-editorial text-xl sm:text-2xl font-bold text-[#6B1D2F]">
                    {letter.greeting}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEnvelopeOpen(false)}
                    className="text-xs font-medium text-[#7A4B54] hover:text-[#6B1D2F] py-1.5 px-3 rounded-lg border border-[#EAE0DC] hover:border-[#C87A88] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    إغلاق الظرف
                  </button>
                </div>

                {/* Comfortable 65ch Reading Measure */}
                <div className="max-w-[65ch] mx-auto space-y-5 font-editorial text-lg sm:text-[1.25rem] text-[#2A1419] leading-[2]">
                  {visibleParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {hasMoreParagraphs && (
                  <div className="max-w-[65ch] mx-auto mt-6">
                    <button
                      type="button"
                      onClick={() => setShowFullLetter((s) => !s)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2 bg-[#F6EAE7] hover:bg-[#EEDAD5] text-[#6B1D2F] text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>
                        {showFullLetter ? 'طيّ باقي الرسالة' : 'قراءة الرسالة كاملة'}
                      </span>
                      {showFullLetter ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}

                <div className="max-w-[65ch] mx-auto mt-8 pt-6 border-t border-[#EFE3DF] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="font-editorial text-lg text-[#5E4348]">
                      {letter.closing}
                    </p>
                    <p className="font-editorial text-2xl font-bold text-[#6B1D2F] mt-1">
                      {yourName}
                    </p>
                  </div>
                  <Heart className="w-5 h-5 text-[#C87A88] fill-[#C87A88]/25 self-start sm:self-end" />
                </div>
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        {/* Part 2: Interactive "Open When..." & "Reasons I Love You" Notes */}
        <div className="pt-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 pb-6 mb-8 border-b border-[#E6D5CE]">
            <div>
              <p className="text-xs font-medium text-[#8C5A64] mb-2">
                ملاحظات ووعود صغيرة
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419]">
                بطاقات مفتوحة لقلبكِ
              </h3>
            </div>

            {/* Interactive Segmented Filter Tabs */}
            <div
              role="tablist"
              aria-label="تصنيف البطاقات"
              className="inline-flex items-center gap-1 p-1 bg-[#F2E6E2] rounded-xl self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'open-when'}
                onClick={() => setActiveTab('open-when')}
                className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'open-when'
                    ? 'bg-white text-[#6B1D2F] shadow-sm'
                    : 'text-[#5E4348] hover:text-[#2A1419]'
                }`}
              >
                افتحيها لما...
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'reasons'}
                onClick={() => setActiveTab('reasons')}
                className={`px-4 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'reasons'
                    ? 'bg-white text-[#6B1D2F] shadow-sm'
                    : 'text-[#5E4348] hover:text-[#2A1419]'
                }`}
              >
                أسباب بحبك عشانها
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredNotes.map((note) => {
              const isRevealed = Boolean(revealedNotes[note.id]);

              return (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => toggleNote(note.id)}
                  aria-expanded={isRevealed}
                  className={`text-right p-6 rounded-2xl border transition-all duration-200 flex flex-col justify-between min-h-[172px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] cursor-pointer ${
                    isRevealed
                      ? 'bg-[#6B1D2F] border-[#6B1D2F] text-[#FBF7F4]'
                      : 'bg-white border-[#E6D5CE] hover:border-[#C87A88] text-[#2A1419]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-xs ${
                          isRevealed ? 'text-[#F3D1D8]' : 'text-[#8C5A64]'
                        }`}
                      >
                        {note.category === 'open-when'
                          ? 'افتحيها وقتها'
                          : 'سبب من قلبي'}
                      </span>
                      <Heart
                        className={`w-4 h-4 shrink-0 ${
                          isRevealed
                            ? 'text-[#F3D1D8] fill-[#F3D1D8]/30'
                            : 'text-[#C87A88]'
                        }`}
                      />
                    </div>

                    <h4 className="font-editorial text-xl font-bold leading-snug mb-3">
                      {note.prompt}
                    </h4>
                  </div>

                  {isRevealed ? (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm leading-relaxed text-[#FAF0F2] pt-3 border-t border-white/20"
                    >
                      {note.message}
                    </motion.p>
                  ) : (
                    <p className="text-xs font-medium text-[#6B1D2F] pt-3 border-t border-[#F4EAE6]">
                      اضغطي لفتح البطاقة
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
