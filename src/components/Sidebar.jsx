import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ClipboardCheck,
  CreditCard,
  FileText,
  GitBranch,
  Home,
  LogOut,
  Megaphone,
  Star,
  User,
} from 'lucide-react';
import { useAcademic } from '../context/AcademicContext';

const NAV_GROUPS = [
  {
    label: 'UTAMA',
    items: [
      { id: 'dashboard', label: 'Dashboard', Icon: Home },
      { id: 'pengumuman', label: 'Pengumuman', Icon: Megaphone },
    ],
  },
  {
    label: 'AKADEMIK & STUDI',
    items: [
      { id: 'ukt', label: 'Pembayaran UKT', Icon: CreditCard },
      { id: 'ipd-list', matchIds: ['ipd-list', 'ipd-form'], label: 'Angket IPD/IPM', Icon: ClipboardCheck },
      { id: 'sikap', label: 'Kegiatan SIKAP', Icon: Star },
      { id: 'krs', matchIds: ['krs', 'krs-locked'], label: 'Rencana Studi (KRS)', Icon: BookOpen },
      { id: 'kurikulum', label: 'Kurikulum & Prasyarat', Icon: GitBranch },
      { id: 'jadwal', label: 'Jadwal Kuliah', Icon: Calendar },
      { id: 'khs', label: 'Hasil Studi (KHS)', Icon: Award },
      { id: 'transkrip', label: 'Transkrip Nilai', Icon: FileText },
    ],
  },
  {
    label: 'KEMAHASISWAAN & AKUN',
    items: [
      { id: 'mbkm', matchIds: ['mbkm', 'mbkm-status'], label: 'Program MBKM', Icon: Briefcase },
      { id: 'profil', label: 'Profil Mahasiswa', Icon: User },
    ],
  },
];

export function Sidebar() {
  const { activePage, navigate, setActivePage, isKrsUnlocked, readyCount, uktPaid, ipdCompletedIds, sikapPlanned } =
    useAcademic();

  return (
    <aside className="flex w-[264px] shrink-0 flex-col justify-between border-r border-[#E5E7EB] bg-white px-4 py-5">
      <div className="flex flex-col gap-3">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-1 pb-2">
          <img src="/logo.png" alt="Logo ITK" className="h-10 w-10 object-contain" />
          <div className="min-w-0">
            <p className="font-heading text-base font-bold leading-tight text-[#111111]">Gerbang ITK</p>
            <p className="text-[11px] font-medium text-[#6B7280]">Portal Akademik Terpadu</p>
          </div>
        </div>

        <div className="h-px w-full bg-[#E5E7EB]" />

        {/* Grouped Navigation */}
        <nav aria-label="Menu Utama" className="flex flex-col gap-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="flex flex-col gap-1">
              <p className="px-2 text-[10px] font-bold tracking-wider text-[#9CA3AF]">{group.label}</p>
              {group.items.map(({ id, matchIds, label, Icon }) => {
                const isActive = matchIds ? matchIds.includes(activePage) : activePage === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => navigate(id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-[13px] transition-colors ${
                      isActive
                        ? 'bg-[#EFF6FF] font-semibold text-[#2563EB]'
                        : 'font-medium text-[#4B5563] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    <span
                      className={`h-5 w-[3px] shrink-0 rounded-sm ${
                        isActive ? 'bg-[#2563EB]' : 'bg-transparent'
                      }`}
                    />
                    <Icon
                      className={`h-[17px] w-[17px] shrink-0 ${
                        isActive ? 'text-[#2563EB]' : 'text-[#6B7280]'
                      }`}
                    />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Widget & Logout */}
      <div className="mt-4 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={() => navigate('krs')}
          className="flex flex-col gap-2 rounded-xl bg-[#F9FAFB] p-3 text-left transition-colors hover:bg-[#F3F4F6]"
        >
          <div className="flex items-center justify-between">
            <span className="font-heading text-xs font-semibold text-[#111111]">Kesiapan KRS</span>
            <span
              className={`text-[11px] font-bold ${
                isKrsUnlocked ? 'text-[#008A2E]' : 'text-[#B45309]'
              }`}
            >
              {readyCount}/3 Syarat
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className={`h-full rounded-full transition-all ${
                isKrsUnlocked ? 'bg-[#008A2E]' : 'bg-[#2563EB]'
              }`}
              style={{ width: `${Math.round((readyCount / 3) * 100)}%` }}
            />
          </div>
          <span className="text-[10px] font-medium text-[#6B7280]">
            {isKrsUnlocked
              ? 'Semua prasyarat KRS terpenuhi'
              : `${uktPaid ? 'UKT Lunas' : 'UKT Belum'} • IPD ${ipdCompletedIds.length}/4 • ${
                  sikapPlanned ? 'SIKAP Siap' : 'SIKAP Belum'
                }`}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActivePage('login')}
          className="flex min-h-[48px] w-full items-center gap-2.5 rounded-lg px-3 text-[13px] font-semibold text-[#D32F2F] transition-colors hover:bg-[#FEF2F2]"
        >
          <LogOut className="h-[17px] w-[17px]" />
          <span>Keluar dari Akun</span>
        </button>
      </div>
    </aside>
  );
}
