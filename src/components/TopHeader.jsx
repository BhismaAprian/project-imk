import { Bell, Search } from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';
import { STUDENT_PROFILE } from '../data/mockData';

export function TopHeader({ breadcrumb, title }) {
  const { navigate, searchQuery, setSearchQuery } = useAcademic();

  return (
    <header className="flex min-h-[72px] w-full flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] bg-white px-7 py-3">
      <div>
        <p className="text-[11px] font-medium text-[#6B7280]">{breadcrumb}</p>
        <h1 className="font-heading text-lg font-bold text-[#111111]">{title}</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3.5">
        <div className="flex h-11 w-[260px] items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3.5 sm:w-[280px]">
          <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari mata kuliah, nilai, layanan..."
            aria-label="Cari mata kuliah, nilai, atau layanan"
            className="w-full bg-transparent text-xs text-[#111111] placeholder-[#6B7280] focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => navigate('pengumuman')}
          className="flex h-11 items-center gap-2 rounded-[10px] bg-[#EFF6FF] px-3.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
        >
          <Bell className="h-4 w-4" />
          <span>3 Baru</span>
        </button>

        <div className="hidden h-7 w-px bg-[#E5E7EB] sm:block" />

        <button
          type="button"
          onClick={() => navigate('profil')}
          className="flex min-h-[48px] items-center gap-2.5 rounded-xl px-1.5 text-left transition-colors hover:bg-[#F9FAFB]"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-heading text-[13px] font-semibold text-white">
            {STUDENT_PROFILE.initials}
          </span>
          <span className="hidden sm:block">
            <span className="block font-heading text-[13px] font-semibold leading-tight text-[#111111]">
              {STUDENT_PROFILE.shortName}
            </span>
            <span className="block text-[11px] font-medium text-[#6B7280]">
              {STUDENT_PROFILE.nim} • {STUDENT_PROFILE.program}
            </span>
          </span>
        </button>
      </div>
    </header>
  );
}
