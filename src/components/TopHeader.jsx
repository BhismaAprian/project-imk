import { Bell, CheckCircle2, Lock, Menu, Search } from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { STUDENT_PROFILE } from '../data/mockData';

export function TopHeader({ breadcrumb, title, onOpenMenu }) {
  const { navigate, searchQuery, setSearchQuery, isKrsUnlocked, readyCount } = useAcademic();

  return (
    <header className="w-full border-b border-[#E5E7EB] bg-white">
      <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-7">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Buka menu navigasi"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#F3F4F6] text-[#111111] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#6B7280]">{breadcrumb}</p>
            <h1 className="truncate font-heading text-base font-bold text-[#111111] sm:text-lg">
              {title}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => navigate('krs')}
            className={`flex h-11 items-center gap-2 rounded-[10px] px-3 text-xs font-semibold transition-colors ${
              isKrsUnlocked
                ? 'bg-[#ECFDF5] text-[#008A2E] hover:bg-[#D1FAE5]'
                : 'bg-[#FFFBEB] text-[#B45309] hover:bg-[#FEF3C7]'
            }`}
          >
            {isKrsUnlocked ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <Lock className="h-4 w-4 shrink-0" />
            )}
            <span className="whitespace-nowrap">
              Kesiapan KRS: {readyCount}/3
            </span>
          </button>

          <div className="hidden h-11 w-[240px] items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3.5 xl:flex">
            <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari mata kuliah, nilai..."
              aria-label="Cari mata kuliah, nilai, atau layanan"
              className="w-full bg-transparent text-xs text-[#111111] placeholder-[#6B7280] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => navigate('pengumuman')}
            aria-label="Lihat 3 pengumuman baru"
            className="flex h-11 items-center gap-2 rounded-[10px] bg-[#EFF6FF] px-3 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
          >
            <Bell className="h-4 w-4 shrink-0" />
            <span className="hidden sm:inline">3 Baru</span>
          </button>

          <div className="hidden h-7 w-px bg-[#E5E7EB] sm:block" />

          <button
            type="button"
            onClick={() => navigate('profil')}
            className="flex min-h-[44px] items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-[#F9FAFB]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-heading text-[13px] font-semibold text-white">
              {STUDENT_PROFILE.initials}
            </span>
            <span className="hidden md:block">
              <span className="block font-heading text-[13px] font-semibold leading-tight text-[#111111]">
                {STUDENT_PROFILE.shortName}
              </span>
              <span className="block text-[11px] font-medium text-[#6B7280]">
                {STUDENT_PROFILE.nim} • {STUDENT_PROFILE.program}
              </span>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
