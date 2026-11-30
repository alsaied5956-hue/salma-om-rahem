import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, Heart } from 'lucide-react';

interface HeroCounterProps {
  girlfriendName: string;
  heroKicker: string;
  heroHeadline: string;
  heroLead: string;
  heroImageUrl: string;
  startDate: string;
  counterCaption: string;
}

interface ElapsedTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateElapsedTime(startIso: string, now: Date): ElapsedTime {
  const start = new Date(startIso);
  if (Number.isNaN(start.getTime()) || now <= start) {
    return { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  let hours = now.getHours() - start.getHours();
  let minutes = now.getMinutes() - start.getMinutes();
  let seconds = now.getSeconds() - start.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }
  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }
  if (hours < 0) {
    hours += 24;
    days -= 1;
  }
  if (days < 0) {
    // Days in the previous month relative to 'now'
    const prevMonthLastDay = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += prevMonthLastDay;
    months -= 1;
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
    minutes: Math.max(0, minutes),
    seconds: Math.max(0, seconds),
  };
}

export const HeroCounter: React.FC<HeroCounterProps> = ({
  girlfriendName,
  heroKicker,
  heroHeadline,
  heroLead,
  heroImageUrl,
  startDate,
  counterCaption,
}) => {
  const [now, setNow] = useState<Date>(() => new Date());
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const elapsed = useMemo(() => calculateElapsedTime(startDate, now), [startDate, now]);

  const totalDays = useMemo(() => {
    const start = new Date(startDate);
    if (Number.isNaN(start.getTime()) || now <= start) return 0;
    return Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  }, [startDate, now]);

  const formattedStartDate = useMemo(() => {
    const parsed = new Date(startDate);
    if (Number.isNaN(parsed.getTime())) return startDate;
    return new Intl.DateTimeFormat('ar-EG', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(parsed);
  }, [startDate]);

  const counterUnits = [
    { label: 'سنة', value: elapsed.years },
    { label: 'شهر', value: elapsed.months },
    { label: 'يوم', value: elapsed.days },
    { label: 'ساعة', value: elapsed.hours },
    { label: 'دقيقة', value: elapsed.minutes },
    { label: 'ثانية', value: elapsed.seconds },
  ];

  return (
    <section id="top" className="relative z-10 pt-8 sm:pt-12 pb-12 sm:pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Typographic Hierarchy Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8"
          >
            <p className="text-xs sm:text-sm font-medium text-[#8C5A64] mb-4">
              {heroKicker}
            </p>

            <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[3.35rem] font-bold text-[#2A1419] leading-[1.24] mb-5 text-balance">
              {heroHeadline}{' '}
              <span className="text-[#6B1D2F]">{girlfriendName}</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5E4348] leading-[1.85] max-w-xl mb-8">
              {heroLead}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#letter"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F]"
              >
                <span>اقرئي رسالتي</span>
                <Heart className="w-4 h-4" />
              </a>

              <a
                href="#memories"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 border border-[#DFC9C2] hover:border-[#6B1D2F] text-[#2A1419] hover:text-[#6B1D2F] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F]"
              >
                <span>تصفحي ذكرياتنا</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Visual Anchor Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-[#E6D5CE] bg-[#F2E5E1]">
              {!imgFailed && heroImageUrl ? (
                <img
                  src={heroImageUrl}
                  alt={`لحظات دافئة مهداة إلى ${girlfriendName}`}
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#F4E6E2] via-[#EBD6D0] to-[#E2C2BA]">
                  <Heart className="w-10 h-10 text-[#6B1D2F]/50 mb-3" />
                  <p className="font-editorial text-2xl text-[#2A1419]">
                    حكايتنا بدأت هنا
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Full-Width Live Relationship Counter Strip */}
        <motion.div
          id="counter"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-14 scroll-mt-24 bg-white border border-[#E6D5CE] rounded-2xl p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-6 border-b border-[#EFE3DF]">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419]">
              منذ أن بدأت حكايتنا
            </h2>
            <p className="text-xs sm:text-sm text-[#7A4B54]">
              بداية الحكاية · {formattedStartDate} · إجمالي{' '}
              <span className="tabular-nums font-medium text-[#6B1D2F]">
                {totalDays}
              </span>{' '}
              يوم معاً
            </p>
          </div>

          <div
            aria-label="عداد مدة العلاقة المباشر"
            className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6 py-7"
          >
            {counterUnits.map((unit) => (
              <div
                key={unit.label}
                className="flex flex-col items-center justify-center text-center py-2 px-1"
              >
                <span className="tabular-nums font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#6B1D2F] leading-none mb-2">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm font-medium text-[#5E4348]">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-[#EFE3DF] text-center">
            <p className="font-editorial text-lg sm:text-xl text-[#4A2E33] leading-relaxed">
              {counterCaption}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
