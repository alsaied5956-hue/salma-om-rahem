import React from 'react';
import {
  Music,
  Pause,
  Play,
  Volume2,
  VolumeX,
  Lock,
  AlertCircle,
} from 'lucide-react';

interface MusicPlayerProps {
  title: string;
  artist: string;
  dedication: string;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  loadError: boolean;
  onTogglePlay: () => void;
  onSeek: (nextTime: number) => void;
  onToggleMute: () => void;
  onVolumeChange: (nextVolume: number) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  title,
  artist,
  dedication,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  loadError,
  onTogglePlay,
  onSeek,
  onToggleMute,
  onVolumeChange,
}) => {
  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section id="music" className="relative z-10 py-10 sm:py-14 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#E6D5CE] rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#EFE3DF]">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#6B1D2F] text-[#FBF7F4] flex items-center justify-center shrink-0">
                <Music className="w-6 h-6" />
              </div>

              <div>
                <p className="inline-flex items-center gap-1.5 text-xs text-[#8C5A64] mb-1">
                  <Lock className="w-3 h-3" />
                  <span>أغنيتنا الثابتة للأبد</span>
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#2A1419] leading-tight">
                  {title}
                </h2>
                <p className="text-xs sm:text-sm text-[#5E4348] mt-1">
                  {artist} <span aria-hidden="true">·</span> {dedication}
                </p>
              </div>
            </div>

            {/* Subtle Animated Equalizer Bars */}
            <div
              aria-hidden="true"
              className="flex items-end gap-1.5 h-8 self-start md:self-center px-2"
            >
              {[0.55, 0.95, 0.7, 1, 0.6].map((peak, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-[#6B1D2F] origin-bottom transition-transform duration-300"
                  style={{
                    height: '28px',
                    transform: isPlaying ? `scaleY(${peak})` : 'scaleY(0.22)',
                    animation: isPlaying
                      ? `pulse ${0.65 + i * 0.14}s ease-in-out infinite alternate`
                      : 'none',
                  }}
                />
              ))}
            </div>
          </div>

          {/* Controls & Scrubber */}
          <div className="pt-6 space-y-5">
            {/* Scrubber Row (LTR layout for natural audio progress direction) */}
            <div dir="ltr" className="flex items-center gap-3">
              <span className="tabular-nums text-xs font-medium text-[#5E4348] w-11 text-left">
                {formatTime(currentTime)}
              </span>

              <div className="relative flex-1 flex items-center">
                <input
                  type="range"
                  aria-label="شريط تقدم الأغنية"
                  min={0}
                  max={duration || 100}
                  step={0.5}
                  value={currentTime}
                  onChange={(e) => onSeek(Number(e.target.value))}
                  className="romantic-range w-full"
                  style={{
                    background: `linear-gradient(to right, #6B1D2F ${progressPercent}%, #EADAD4 ${progressPercent}%)`,
                    borderRadius: '9999px',
                    height: '5px',
                  }}
                />
              </div>

              <span className="tabular-nums text-xs font-medium text-[#5E4348] w-11 text-right">
                {formatTime(duration)}
              </span>
            </div>

            {/* Play/Pause + Volume */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل الأغنية'}
                className="inline-flex items-center justify-center gap-2 min-w-[140px] min-h-[46px] px-6 py-2.5 bg-[#6B1D2F] hover:bg-[#561524] text-[#FBF7F4] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>إيقاف مؤقت</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>تشغيل الأغنية</span>
                  </>
                )}
              </button>

              {/* Volume Control */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'إلغاء كتم الصوت' : 'كتم الصوت'}
                  className="p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#5E4348] hover:text-[#6B1D2F] rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
                >
                  {isMuted || volume === 0 ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <div dir="ltr" className="w-24 flex items-center">
                  <input
                    type="range"
                    aria-label="مستوى الصوت"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => onVolumeChange(Number(e.target.value))}
                    className="romantic-range w-full"
                    style={{
                      background: `linear-gradient(to right, #6B1D2F ${(isMuted ? 0 : volume) * 100}%, #EADAD4 ${(isMuted ? 0 : volume) * 100}%)`,
                      borderRadius: '9999px',
                      height: '5px',
                    }}
                  />
                </div>
              </div>
            </div>

            {loadError && (
              <div
                role="alert"
                className="flex items-center gap-2 text-xs text-[#9E1C35] bg-[#FDF2F4] border border-[#F3D1D8] rounded-xl px-4 py-3"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>حدثت مشكلة مؤقتة في تشغيل الصوت، اضغطي تشغيل للمحاولة مرة أخرى.</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
