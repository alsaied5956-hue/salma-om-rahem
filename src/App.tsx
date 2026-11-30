import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { AppConfig } from './types';
import { FloatingParticles } from './components/FloatingParticles';
import { LockGate } from './components/LockGate';
import { TopNav } from './components/TopNav';
import { HeroCounter } from './components/HeroCounter';
import { MusicPlayer } from './components/MusicPlayer';
import { MemoriesGallery } from './components/MemoriesGallery';
import { LoveLetterSection } from './components/LoveLetterSection';

/**
 * ============================================================================
 * إعدادات التخصيص السريع (CONFIG)
 * عدّل أي قيمة هنا لتخصيص الصفحة بأسمائكم، تاريخكم، أغنيتكم، ذكرياتكم، ورسالتك.
 * ============================================================================
 */
export const CONFIG: AppConfig = {
  // عنوان الموقع في الشريط العلوي
  siteTitle: 'حكايتنا',

  // اسم حبيبتك (يظهر في شاشة الدخول، العنوان الرئيسي، والرسالة)
  girlfriendName: 'Salma ((Om Rahem))',

  // اسمك أو توقيعك في نهاية الرسالة
  yourName: 'alsaied',

  // كلمة السر للدخول (تعمل سواء بحروف كبيرة أو صغيرة، الافتراضي: love)
  secretPassword: 'love',

  // تلميح يظهر عند الضغط على "تلميح سري" في شاشة الدخول
  passwordHint: 'كلمة السر هي كلمة الحب بالإنجليزية (love)',

  // نصوص شاشة الدخول الترحيبية
  welcomeTitle: 'مساحة صغيرة محفوظة لنا وحدنا',
  welcomeSubtitle:
    'جمعتُ لكِ هنا أيامنا التي تمرّ كالنسيم، وأجمل ذكرياتنا، وكلماتٍ أردتُ أن تبقى بيننا للأبد.',

  // نصوص القسم الرئيسي (Hero)
  heroKicker: 'حكاية بدأت صدفة، وصارت أجمل أقداري',
  heroHeadline: 'كل يوم يمر معكِ هو عمر جديد يا',
  heroLead:
    'هذه الصفحة هي أرشيفنا الصغير؛ مكان نعود إليه لنتذكر ضحكاتنا الأولى، والأيام التي صار فيها وجودكِ طمأنينتي الدائمة.',

  // صورة الغلاف الرئيسية (يمكن استبدالها بأي رابط صورة مباشرة)
  heroImageUrl: '/src/assets/images/hero_love_letters_1796076090528.jpg',

  // تاريخ بداية العلاقة بصيغة ISO (YYYY-MM-DDTHH:mm:ss)
  // محسوب بدقة لبداية حكايتكم منذ ٣٥ يوماً (٢٦ أكتوبر ٢٠٢٦)
  startDate: '2026-10-26T00:00:00',

  // عبارة دافئة أسفل عداد الأيام
  counterCaption:
    'كل ثانية في هذا العداد كانت سبباً جديداً يجعلني أتمسك بكِ أكثر.',

  // أغنية الصفحة الثابتة (لا تتغير)
  music: Object.freeze({
    title: 'عايشة حالة حب معاك (حالة حب)',
    artist: 'إليسا',
    dedication: 'إهداء خاص إلى Salma ((Om Rahem))',
    url: '/assets/aistudio/Albumaty.Com.Elissa.7alet.7ob_ce6c17c4.mp3',
  }),

  // الرسالة الشخصية (مكتوبة بنبرة دافئة وطبيعية)
  letter: {
    kicker: 'من القلب مباشرة',
    title: 'رسالة أردتُ أن أتركها لكِ هنا',
    greeting: 'حبيبتي الغالية،',
    paragraphs: [
      'أحياناً تمر الأيام بسرعة لدرجة أننا ننسى أن نتوقف ونقول لمن نحبهم كم هم غالون علينا. عشان كده عملتلك المكان الصغير ده، عشان يكون شاهد على كل لحظة حلوة عشناها مع بعض، ويفكرك دايماً إن وجودك في حياتي غيّر كل حاجة للأجمل.',
      'من أول مرة اتكلمنا فيها وأنا حاسس إن فيه راحة غريبة في كلامك، كأني أعرفك من سنين طويلة. معاكِ اتعلمت إن التفاصيل البسيطة—مكالمة آخر اليوم، ضحكة في وسط الزحمة، أو كلمة تطمن—هي اللي بتصنع المعنى الحقيقي للحياة.',
      'بوعدك إني هفضل دايماً السند والأمان، وإني مهما عدت الأيام هفضل أبصلك بنفس الانبهار بتاع أول مرة. شكراً على صبرك، وعلى حنيتك، وعلى إنك بتخليني أحسن نسخة من نفسي كل يوم.',
      'خلي الصفحة دي دايماً مفتوحة بيننا، وكل ما تحتاجي تعرفي قد إيه إنتِ غالية عندي، ارجعي اقرئي السطور دي وتأكدي إن قلبي معاكي في كل خطوة.',
    ],
    closing: 'مع كل حبي واشتياقي الدائم،',
  },

  // قائمة الذكريات واللحظات الخاصة
  // يمكنك إضافة أو تعديل أي ذكرى وتغيير رابط الصورة (imageUrl) بسهولة
  memories: [
    {
      id: 'mem-1',
      featured: true,
      title: 'أول قعدة وقهوة طويلة',
      date: '٢٦ أكتوبر ٢٠٢٦',
      location: 'الكافيه الهادئ',
      shortNote:
        'اليوم الذي نسينا فيه الوقت تماماً وسط الكلام والضحك، وكأن الدنيا كلها توقفت عند طاولتنا.',
      fullStory:
        'كنتُ متوتراً قليلاً في أول خمس دقائق، لكن بمجرد أن بدأتِ بالحديث وابتسمتِ، اختفى كل التوتر فجأة. جلسنا ساعات نتحدث في كل شيء ولا شيء، ومن يومها عرفتُ أن هذا المكان سيظل يحمل ذكرى بداية أجمل فصل في حياتي.',
      imageUrl: '/src/assets/images/memory_first_cafe_1796076090683.jpg',
    },
    {
      id: 'mem-2',
      title: 'مشية الغروب عند البحر',
      date: '٢ نوفمبر ٢٠٢٦',
      location: 'الكورنيش وقت الغروب',
      shortNote:
        'ألوان السماء وقتها كانت تشبه هدوء صوتكِ، والمشي بجانبكِ كان كافياً ليمحو أي تعب.',
      fullStory:
        'كانت الشمس تنزل ببطء فوق المياه، والهواء بارد قليلاً، لكن خطواتنا بجانب بعضها جعلت المساء دافئاً. التقطنا بضحك عشرات الصور، لكن أجمل صورة بقيت محفورة في ذاكرتي ولم تلتقطها الكاميرا.',
      imageUrl: '/src/assets/images/memory_sunset_corniche_1796076090757.jpg',
    },
    {
      id: 'mem-3',
      title: 'أمسية المطر والشاي الدافئ',
      date: '١١ نوفمبر ٢٠٢٦',
      location: 'عند النافذة',
      shortNote:
        'صوت المطر على الزجاج وأضواء الشارع البعيدة، وحديث دافئ استمر حتى منتصف الليل.',
      fullStory:
        'عندما بدأ المطر يتساقط فجأة، وجدنا أنفسنا نراقب قطرات المطر على الشباك مع كوب شاي ساخن. كانت واحدة من أكثر الليالي هدوءاً وطمأنينة، حيث لم نحتج إلى أي شيء سوى وجودنا معاً.',
      imageUrl: '/src/assets/images/memory_rainy_evening_1796076091636.jpg',
    },
    {
      id: 'mem-4',
      title: 'أول وردة وجواب مكتوب بالإيد',
      date: '١٩ نوفمبر ٢٠٢٦',
      location: 'هدية مفاجئة',
      shortNote:
        'كلمات كتبتها على ورق لأن الشاشات لا تكفي أحياناً لحمل كل ما في القلب.',
      fullStory:
        'اخترتُ لكِ ورداً هادئاً يشبه رقتكِ، وكتبتُ لكِ رسالة بخط يدي رغم أن خطي ليس الأجمل. فرحتكِ بالظرف والورد كانت تسوى الدنيا وما فيها عندي.',
      imageUrl: '/src/assets/images/memory_roses_envelope_1796076091709.jpg',
    },
    {
      id: 'mem-5',
      title: 'سهرة هادئة تحت الأضواء',
      date: '٢٦ نوفمبر ٢٠٢٦',
      location: 'التراس المفتوح',
      shortNote:
        'حديث عن أحلامنا الصغيرة والكبيرة، ووعود بأيام قادمة أكثر إشراقاً.',
      fullStory:
        'جلسنا تحت أضواء السهرة الدافئة نخطط لمستقبلنا خطوة بخطوة. كل خطة كنا نحكيها كان فيها اسمكِ بجانب اسمي، وهذا وحده كان كافياً لأنام وأنا مطمئن القلب.',
      imageUrl: '/src/assets/images/memory_twilight_terrace_1796076092444.jpg',
    },
  ],

  // البطاقات التفاعلية ("افتحيها لما..." و "أسباب بحبك عشانها")
  notes: [
    {
      id: 'n1',
      category: 'open-when',
      prompt: 'افتحيها لما تحسي إن يومك كان متعب',
      message:
        'خدي نفس عميق وارتاحي دلوقتي.. كل تعب النهاردة هيعدي، وأنا فخور بيكي وبمجهودك في كل خطوة. كلميني في أي وقت عشان أسمعك وأشيل عنكِ ولو شوية من التعب.',
    },
    {
      id: 'n2',
      category: 'open-when',
      prompt: 'افتحيها لما توحشيني وأنا مش جنبك',
      message:
        'لو تعرفي أنا بفكر فيكي كام مرة في اليوم مكنتيش حسيتي بمسافة أبداً. كلها مسافة طريق أو مكالمة ونرجع نتكلم، وقلبي معاكي في كل ثانية.',
    },
    {
      id: 'n3',
      category: 'open-when',
      prompt: 'افتحيها لما تكوني مبسوطة وعايزة تشاركيني',
      message:
        'يا رب دايماً ضحكتك مالية حياتنا! فرحتك هي فرحتي الكبيرة، ومستني تحكيلي كل التفاصيل الصغيرة عشان أفرح معاكي من تاني.',
    },
    {
      id: 'n4',
      category: 'reasons',
      prompt: 'ضحكتك اللي بتغير مودي في ثانية',
      message:
        'مهما كان يومي زحمة أو مضغوط، مجرد ما أسمع صوت ضحكتك كل القلق بيختفي وبحس إن الدنيا لسه بخير.',
    },
    {
      id: 'n5',
      category: 'reasons',
      prompt: 'حنيتك وتفاصيلك الصغيرة',
      message:
        'بتفتكري أدق التفاصيل اللي بحبها وبتسألي عليا بطريقة تخلي قلبي يطمن إن فيه حد شايل همي بجد وبيفهمني من غير كلام كتير.',
    },
    {
      id: 'n6',
      category: 'reasons',
      prompt: 'وجودك اللي بيديني طاقة وأمان',
      message:
        'معاكِ مش محتاج أتصنع أي حاجة؛ بكون على طبيعتي تماماً، وحاسس إني في بيتي كل ما نكون سوا.',
    },
  ],

  footerNote: 'صُنع بحب وامتنان لكل لحظة جمعتنا',
};

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const startMusicPlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    setLoadError(false);
    audio.volume = isMuted ? 0 : volume;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  };

  const handleUnlock = () => {
    startMusicPlayback();
    setIsUnlocked(true);
  };

  const handleLock = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    setIsUnlocked(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTogglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        setLoadError(false);
        await audio.play();
        setIsPlaying(true);
      } catch {
        setLoadError(true);
        setIsPlaying(false);
      }
    }
  };

  const handleSeek = (nextTime: number) => {
    setCurrentTime(nextTime);
    if (audioRef.current) {
      audioRef.current.currentTime = nextTime;
    }
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    if (nextVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div dir="rtl" className="relative min-h-screen bg-[#FBF7F4] text-[#2A1419]">
      {/* Persistent Locked Audio Element — preloads immediately and plays on unlock click */}
      <audio
        ref={audioRef}
        src={CONFIG.music.url}
        preload="auto"
        loop
        onLoadedMetadata={() => {
          if (audioRef.current) {
            setDuration(audioRef.current.duration || 0);
            setLoadError(false);
          }
        }}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setLoadError(true);
          setIsPlaying(false);
        }}
      />

      {/* Subtle non-blocking floating hearts & rose petals */}
      <FloatingParticles />

      <AnimatePresence mode="wait">
        {!isUnlocked ? (
          <LockGate
            key="lock-gate"
            girlfriendName={CONFIG.girlfriendName}
            welcomeTitle={CONFIG.welcomeTitle}
            welcomeSubtitle={CONFIG.welcomeSubtitle}
            secretPassword={CONFIG.secretPassword}
            passwordHint={CONFIG.passwordHint}
            onUnlock={handleUnlock}
          />
        ) : (
          <motion.div
            key="main-experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col min-h-screen"
          >
            <TopNav siteTitle={CONFIG.siteTitle} onLock={handleLock} />

            <main className="flex-1">
              <HeroCounter
                girlfriendName={CONFIG.girlfriendName}
                heroKicker={CONFIG.heroKicker}
                heroHeadline={CONFIG.heroHeadline}
                heroLead={CONFIG.heroLead}
                heroImageUrl={CONFIG.heroImageUrl}
                startDate={CONFIG.startDate}
                counterCaption={CONFIG.counterCaption}
              />

              <MusicPlayer
                title={CONFIG.music.title}
                artist={CONFIG.music.artist}
                dedication={CONFIG.music.dedication}
                isPlaying={isPlaying}
                currentTime={currentTime}
                duration={duration}
                volume={volume}
                isMuted={isMuted}
                loadError={loadError}
                onTogglePlay={handleTogglePlay}
                onSeek={handleSeek}
                onToggleMute={() => setIsMuted((m) => !m)}
                onVolumeChange={handleVolumeChange}
              />

              <MemoriesGallery memories={CONFIG.memories} />

              <LoveLetterSection
                girlfriendName={CONFIG.girlfriendName}
                yourName={CONFIG.yourName}
                letter={CONFIG.letter}
                notes={CONFIG.notes}
              />
            </main>

            <footer className="relative z-10 border-t border-[#E6D5CE] bg-[#F8F1EC] py-8 mt-8">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#7A4B54]">
                <p className="font-editorial text-base text-[#2A1419]">
                  {CONFIG.siteTitle} · {CONFIG.girlfriendName} و {CONFIG.yourName}
                </p>
                <p>{CONFIG.footerNote}</p>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
