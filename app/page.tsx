import GreetingCard from '@/components/GreetingCard';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <header className="w-full border-b border-[#EBE4D8]/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex items-center justify-between gap-8">
          <span className="font-[family-name:var(--font-amiri)] text-xl font-bold text-[#1C1917] whitespace-nowrap shrink-0">
            تحية للحاجة أميرة
          </span>
          <span className="text-xs sm:text-sm text-[#6B645C] whitespace-nowrap shrink-0">
            رسالة ودّ وسلام
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center">
        <GreetingCard />
      </main>

      <footer className="w-full border-t border-[#EBE4D8]/80">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex items-center justify-center text-xs sm:text-sm text-[#78716C]">
          <span>بكل محبة وتقدير للحاجة أميرة</span>
        </div>
      </footer>
    </div>
  );
}
