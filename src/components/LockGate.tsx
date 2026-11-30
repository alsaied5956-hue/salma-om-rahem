import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Eye, EyeOff, Heart, HelpCircle, Lock, AlertCircle } from 'lucide-react';

interface LockGateProps {
  girlfriendName: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  secretPassword: string;
  passwordHint: string;
  onUnlock: () => void;
}

export const LockGate: React.FC<LockGateProps> = ({
  girlfriendName,
  welcomeTitle,
  welcomeSubtitle,
  secretPassword,
  passwordHint,
  onUnlock,
}) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = password.trim().toLowerCase();
    const expected = secretPassword.trim().toLowerCase();

    if (!cleaned) {
      setError('من فضلك اكتبي كلمة السر أولاً.');
      setShakeKey((k) => k + 1);
      return;
    }

    if (cleaned === expected) {
      setError(null);
      onUnlock();
    } else {
      setError('كلمة السر غير صحيحة.. جربي تاني أو شوفي التلميح.');
      setShakeKey((k) => k + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-screen flex items-center justify-center px-4 py-12 z-10"
    >
      <div className="w-full max-w-md">
        <motion.div
          key={shakeKey}
          animate={
            shakeKey > 0
              ? { x: [0, -10, 10, -7, 7, -3, 3, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.42 }}
          className="bg-white/90 backdrop-blur-md border border-[#E6D5CE] rounded-2xl p-8 sm:p-10 shadow-[0_20px_50px_-20px_rgba(107,29,47,0.12)]"
        >
          <div className="flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-full bg-[#F6EAE7] border border-[#E6D5CE] flex items-center justify-center text-[#6B1D2F] mb-6">
              <Heart className="w-5 h-5 fill-[#6B1D2F]/15" />
            </div>

            <p className="text-xs text-[#8C5A64] tracking-wide mb-2">
              {welcomeTitle}
            </p>

            <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-[#2A1419] leading-snug mb-3 text-balance">
              أهلاً يا {girlfriendName}
            </h1>

            <p className="text-sm sm:text-base text-[#5E4348] leading-relaxed mb-8 max-w-sm">
              {welcomeSubtitle}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="secret-password"
                className="block text-xs font-medium text-[#5E4348] mb-2"
              >
                كلمة السر الخاصة بنا
              </label>
              <div className="relative flex items-center">
                <span className="absolute right-3.5 text-[#8C5A64] pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  id="secret-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="اكتبي كلمة السر هنا..."
                  autoComplete="off"
                  className="w-full min-h-[46px] pr-10 pl-11 py-2.5 bg-[#FBF7F4] border border-[#DFC9C2] rounded-xl text-sm text-[#2A1419] placeholder:text-[#A4888E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] focus-visible:border-[#6B1D2F] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'إخفاء كلمة السر' : 'إظهار كلمة السر'}
                  className="absolute left-2 p-2 text-[#8C5A64] hover:text-[#6B1D2F] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 text-xs text-[#9E1C35] bg-[#FDF2F4] border border-[#F3D1D8] rounded-xl px-3.5 py-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full min-h-[46px] py-3 px-6 bg-[#6B1D2F] hover:bg-[#561524] active:scale-[0.99] text-[#FBF7F4] font-medium text-sm rounded-xl transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
            >
              افتحي عالمنا
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#EFE3DF] flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#7A4B54] hover:text-[#6B1D2F] py-1.5 px-3 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'إخفاء التلميح' : 'تلميح سري'}</span>
            </button>

            {showHint && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-[#5E4348] bg-[#FBF7F4] border border-[#EAE0DC] rounded-xl px-4 py-2.5 text-center leading-relaxed"
              >
                {passwordHint}
              </motion.p>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};
