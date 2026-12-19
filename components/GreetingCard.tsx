'use client';

import { useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Flower2, Copy, Check, RefreshCw } from 'lucide-react';
import jasmineStillLife from '@/src/assets/images/jasmine_morning_still_life_1797668374627.jpg';

const WARM_WISHES = [
  'الحمد لله دايماً يا حاجة أميرة، ربنا يديم عليكِ الصحة والعافية وراحة البال يا رب.',
  'ربنا يبارك في عمرك ويملى أيامك بالخير والبركة والطمأنينة دايماً يا حاجة أميرة.',
  'صباحك ومساكِ فل وياسمين، ربنا يفرح قلبك ويحفظك لينا بألف خير وسلامة.',
  'يا رب تكوني دايماً في أحسن حال، ويجعل كل خطوة في يومك سعادة وهنا ورضا.',
  'منورة الدنيا كلها يا حاجة أميرة، ربنا يرزقك دوام العافية ويطمن قلبك دايماً.',
];

const STORAGE_KEY = 'hajja_amira_flowers_count';
const STORAGE_EVENT = 'hajja-amira-flowers-updated';
let memoryFlowersCount = 0;

function subscribeToFlowers(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getFlowersSnapshot(): number {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return memoryFlowersCount;
    const parsed = parseInt(saved, 10);
    return Number.isNaN(parsed) || parsed < 0 ? memoryFlowersCount : parsed;
  } catch {
    return memoryFlowersCount;
  }
}

function getFlowersServerSnapshot(): number {
  return 0;
}

export default function GreetingCard() {
  const [hasReplied, setHasReplied] = useState(false);
  const [wishIndex, setWishIndex] = useState(0);
  const [justSentFlower, setJustSentFlower] = useState(false);
  const [copied, setCopied] = useState(false);

  const flowersCount = useSyncExternalStore(
    subscribeToFlowers,
    getFlowersSnapshot,
    getFlowersServerSnapshot
  );

  const handleReplyClick = () => {
    if (!hasReplied) {
      setHasReplied(true);
    } else {
      setWishIndex((prev) => (prev + 1) % WARM_WISHES.length);
    }
  };

  const handleSendFlower = () => {
    const next = flowersCount + 1;
    memoryFlowersCount = next;
    setJustSentFlower(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Fallback already stored in memoryFlowersCount
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
    window.setTimeout(() => {
      setJustSentFlower(false);
    }, 1800);
  };

  const handleCopyGreeting = async () => {
    const greetingText = hasReplied
      ? `ازيك يا حاجه اميره — ${WARM_WISHES[wishIndex]}`
      : 'ازيك يا حاجه اميره، يارب تكوني بألف خير وصحة وسعادة دايماً.';
    try {
      await navigator.clipboard.writeText(greetingText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = greetingText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const formatArabicCount = (count: number) => {
    if (count === 1) return 'تم إهداء وردة ياسمين واحدة';
    if (count === 2) return 'تم إهداء وردتين ياسمين';
    return `تم إهداء ${count.toLocaleString('ar-EG')} وردات ياسمين`;
  };

  return (
    <section
      aria-label="بطاقة تحية للحاجة أميرة"
      className="w-full max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-10 sm:py-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch bg-[#FFFFFF] border border-[#E7E0D5] rounded-3xl p-6 sm:p-10 lg:p-12"
      >
        {/* Right Column (RTL Start): Primary Greeting & Warm Interaction */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-8">
          <div className="space-y-6">
            {/* Unboxed editorial metadata line */}
            <div className="flex items-center gap-2.5 text-sm text-[#6B645C]">
              <span>تحية طيبة</span>
              <span aria-hidden="true">·</span>
              <span>بكل ود وتقدير</span>
            </div>

            {/* Dominant Hero Headline */}
            <h1 className="font-[family-name:var(--font-amiri)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[#1C1917] leading-[1.35] text-balance">
              ازيك يا حاجه اميره
            </h1>

            {/* Subtle editorial hairline divider */}
            <hr className="border-t border-[#EBE4D8]" />

            {/* Warm Subheading */}
            <p className="text-base sm:text-lg text-[#44403C] leading-[1.85] max-w-xl">
              يا رب تكوني بألف خير وصحة وسعادة، ودايماً بخير ومنورة حياتنا
              بطيبتك ودعواتك الجميلة.
            </p>
          </div>

          {/* Interactive Response Area */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              {hasReplied && (
                <motion.blockquote
                  key={wishIndex}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="border-y border-[#E5DDD0] py-5"
                >
                  <p className="font-[family-name:var(--font-amiri)] text-xl sm:text-2xl text-[#1F4E3D] leading-[1.7]">
                    «{WARM_WISHES[wishIndex]}»
                  </p>
                </motion.blockquote>
              )}
            </AnimatePresence>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleReplyClick}
                className="inline-flex items-center justify-center gap-2.5 min-h-[46px] px-6 py-2.5 rounded-xl bg-[#1F4E3D] text-[#FFFFFF] text-sm sm:text-base font-medium hover:bg-[#173D2F] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E3D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {hasReplied ? (
                  <>
                    <RefreshCw className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>دعوة جميلة تانية</span>
                  </>
                ) : (
                  <>
                    <Heart className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>الحمد لله بخير</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleSendFlower}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#F6F2EB] text-[#1C1917] border border-[#E5DDD0] text-sm sm:text-base font-medium hover:bg-[#EDE6DA] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E3D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Flower2
                  className="w-4 h-4 text-[#1F4E3D] shrink-0"
                  aria-hidden="true"
                />
                <span>إهداء وردة ياسمين</span>
              </button>

              <button
                type="button"
                onClick={handleCopyGreeting}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-4 py-2.5 rounded-xl text-[#57534E] hover:text-[#1C1917] hover:bg-[#F6F2EB] text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F4E3D] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-4 h-4 text-[#1F4E3D] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-[#1F4E3D]">تم النسخ</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>نسخ التحية</span>
                  </>
                )}
              </button>
            </div>

            {/* Quiet Floral Gratitude Line */}
            <div className="min-h-[24px] flex items-center text-sm text-[#6B645C] tabular-nums">
              {flowersCount > 0 ? (
                <motion.p
                  key={flowersCount}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2"
                >
                  <span>{formatArabicCount(flowersCount)}</span>
                  {justSentFlower && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#1F4E3D] font-medium">
                        تستاهل كل خير
                      </span>
                    </>
                  )}
                </motion.p>
              ) : (
                <p>اضغطي «الحمد لله بخير» لقراءة دعوة طيبة من القلب.</p>
              )}
            </div>
          </div>
        </div>

        {/* Left Column (RTL End): Editorial Morning Jasmine & Tea Photograph */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative w-full min-h-[260px] sm:min-h-[340px] lg:h-full rounded-2xl overflow-hidden bg-[#EBE4D8]">
            <Image
              src={jasmineStillLife}
              alt="زهور الياسمين الأبيض وفنجان شاي دافئ في ضوء الصباح"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
              referrerPolicy="no-referrer"
              priority
            />
          </div>
          <p className="mt-3 text-xs text-[#78716C] text-left">
            فنجان شاي دافئ مع ياسمين الصباح
          </p>
        </div>
      </motion.div>
    </section>
  );
}
