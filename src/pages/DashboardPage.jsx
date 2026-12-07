import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  ClipboardCheck,
  CreditCard,
  Lock,
  Star,
  TrendingUp,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { ANNOUNCEMENTS, IPD_COURSES, RECENT_RESULTS, STUDENT_PROFILE } from '../data/mockData';

export function DashboardPage() {
  const { navigate, uktPaid, ipdCompletedIds, isIpdComplete, sikapPlanned, isKrsUnlocked } =
    useAcademic();

  const prerequisites = [
    {
      title: '1. Pembayaran UKT',
      desc: uktPaid ? 'Lunas (Rp 5.500.000)' : 'Tagihan Rp 5.500.000 Belum Dibayar',
      badge: uktPaid ? 'Lunas' : 'Belum Bayar',
      variant: uktPaid ? 'success' : 'error',
      Icon: CreditCard,
      target: 'ukt',
    },
    {
      title: '2. Angket IPD/IPM',
      desc: `${ipdCompletedIds.length} dari ${IPD_COURSES.length} MK Selesai`,
      badge: isIpdComplete ? 'Selesai' : 'Belum Lengkap',
      variant: isIpdComplete ? 'success' : 'error',
      Icon: ClipboardCheck,
      target: 'ipd-list',
    },
    {
      title: '3. SIKAP / SK2PM',
      desc: sikapPlanned
        ? 'Realisasi 65 Poin • Rencana Terkirim'
        : 'Realisasi 65 Poin • Perlu Rencana',
      badge: sikapPlanned ? 'Terpenuhi' : 'Perlu Perencanaan',
      variant: sikapPlanned ? 'success' : 'warning',
      Icon: Star,
      target: 'sikap',
    },
    {
      title: '4. Formulir Rencana Studi (FRS)',
      desc: isKrsUnlocked ? 'Akses Terbuka (Maks 24 SKS)' : 'Menunggu Tahap 1, 2 & 3',
      badge: isKrsUnlocked ? 'Terbuka' : 'Terkunci',
      variant: isKrsUnlocked ? 'info' : 'locked',
      Icon: isKrsUnlocked ? BookOpen : Lock,
      target: 'krs',
    },
  ];

  const metrics = [
    { label: 'IPK Kumulatif', value: STUDENT_PROFILE.ipk, sub: `IPS: ${STUDENT_PROFILE.ips}`, bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: TrendingUp },
    { label: 'SKS Tempuh', value: `${STUDENT_PROFILE.sksDone} SKS`, sub: `Maks Beban: ${STUDENT_PROFILE.maxSks} SKS`, bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: BookOpen },
    { label: 'Poin SK2PM', value: `${STUDENT_PROFILE.sikapPoints} / ${STUDENT_PROFILE.sikapTarget}`, sub: 'Memenuhi Syarat', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: Star },
    { label: 'Peringkat IPK', value: STUDENT_PROFILE.rank, sub: 'Angkatan 2024', bg: 'bg-[#FFFBEB]', color: 'text-[#B45309]', Icon: Award },
    { label: 'Skor IAET', value: String(STUDENT_PROFILE.iaetScore), sub: 'Terverifikasi', bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: Calendar },
  ];

  const quickTiles = [
    { label: 'Formulir FRS', sub: 'Rencana Studi', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: BookOpen, target: 'krs' },
    { label: 'Evaluasi Kelas', sub: 'Nilai & Komponen', bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: Award, target: 'evaluasi' },
    { label: 'Ranking IPK/IPS', sub: 'Peringkat Angkatan', bg: 'bg-[#FFFBEB]', color: 'text-[#B45309]', Icon: TrendingUp, target: 'ranking' },
    { label: 'Angket IPD', sub: 'Evaluasi Dosen MK', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: ClipboardCheck, target: 'ipd-list' },
    { label: 'Program MBKM', sub: 'Pendaftaran & Konversi', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: Briefcase, target: 'mbkm' },
    { label: 'Jadwal Kuliah', sub: 'Grid Mingguan', bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: Calendar, target: 'jadwal' },
  ];

  return (
    <AppShell breadcrumb="Beranda  /  Dashboard Akademik" title="Dashboard Akademik">
      {/* 1. Hero Greeting Card */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#EFF6FF] px-6 py-5">
        <div>
          <h2 className="font-heading text-[22px] font-bold text-[#1E3A8A]">
            Selamat Datang, {STUDENT_PROFILE.name}
          </h2>
          <p className="mt-1 text-[13px] font-medium text-[#2563EB]">
            {STUDENT_PROFILE.semester} • {STUDENT_PROFILE.program} • Dosen Wali:{' '}
            {STUDENT_PROFILE.advisor}
          </p>
        </div>
        <StatusBadge label="Mahasiswa Aktif" variant="success" />
      </section>

      {/* 2. Alur Prasyarat KRS Step-by-Step Banner */}
      <section className="flex flex-col gap-3.5 rounded-2xl bg-white px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-[15px] font-bold text-[#111111]">
              Tahapan Wajib Sebelum Mengisi Formulir FRS / KRS
            </h3>
            <p className="text-xs text-[#6B7280]">
              Selesaikan 3 prasyarat berurutan di bawah ini untuk membuka akses pemilihan mata kuliah.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate(isKrsUnlocked ? 'krs' : 'krs-locked')}
            className={`flex h-11 items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors ${
              isKrsUnlocked
                ? 'bg-[#ECFDF5] text-[#008A2E] hover:bg-[#D1FAE5]'
                : 'bg-[#FEF2F2] text-[#D32F2F] hover:bg-[#FEE2E2]'
            }`}
          >
            {isKrsUnlocked ? <BookOpen className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
            <span>{isKrsUnlocked ? 'Buka Formulir KRS' : 'Lihat Kendala KRS'}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {prerequisites.map((item) => {
            const { Icon } = item;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => navigate(item.target)}
                className={`flex flex-col gap-2 rounded-xl p-3.5 text-left transition-colors ${
                  item.variant === 'locked'
                    ? 'bg-[#F3F4F6] hover:bg-[#E5E7EB]'
                    : 'bg-[#F9FAFB] hover:bg-[#F3F4F6]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <Icon
                    className={`h-[18px] w-[18px] ${
                      item.variant === 'locked' ? 'text-[#6B7280]' : 'text-[#2563EB]'
                    }`}
                  />
                  <StatusBadge label={item.badge} variant={item.variant} />
                </div>
                <p className="font-heading text-[13px] font-semibold text-[#111111]">{item.title}</p>
                <p className="text-[11px] text-[#6B7280]">{item.desc}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. 5 Metric Cards */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
        {metrics.map(({ label, value, sub, bg, color, Icon }) => (
          <div key={label} className="flex items-center gap-3 rounded-xl bg-white p-3.5">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${bg}`}>
              <Icon className={`h-[18px] w-[18px] ${color}`} />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-[#6B7280]">{label}</p>
              <p className="font-heading text-base font-bold text-[#111111]">{value}</p>
              <p className={`text-[10px] font-medium ${color}`}>{sub}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 4. Middle Row: Recent Results + Notice Board */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold text-[#111111]">
              Hasil Studi Terakhir (Semester Genap)
            </h3>
            <button
              type="button"
              onClick={() => navigate('transkrip')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Lihat Transkrip Penuh
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="rounded-md bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                  <th className="px-3 py-2">Mata Kuliah</th>
                  <th className="px-3 py-2">SKS</th>
                  <th className="px-3 py-2">Nilai</th>
                  <th className="px-3 py-2">Bobot</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] text-xs">
                {RECENT_RESULTS.slice(0, 4).map((row) => (
                  <tr key={row.code}>
                    <td className="px-3 py-2.5 font-medium text-[#111111]">{row.name}</td>
                    <td className="px-3 py-2.5 text-[#4B5563]">{row.sks} SKS</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`inline-flex h-6 w-10 items-center justify-center rounded-md font-heading text-[11px] font-bold ${
                          row.grade.startsWith('A')
                            ? 'bg-[#ECFDF5] text-[#008A2E]'
                            : 'bg-[#EFF6FF] text-[#2563EB]'
                        }`}
                      >
                        {row.grade}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[#4B5563]">{row.weight}</td>
                    <td className="px-3 py-2.5">
                      <StatusBadge label={row.status} variant="success" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-heading text-sm font-bold text-[#111111]">
              Papan Pengumuman Kampus
            </h3>
            <button
              type="button"
              onClick={() => navigate('pengumuman')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Lihat Semua (4)
            </button>
          </div>

          <div className="flex flex-col divide-y divide-[#F3F4F6]">
            {ANNOUNCEMENTS.slice(0, 3).map((ann) => (
              <button
                key={ann.id}
                type="button"
                onClick={() => navigate('pengumuman')}
                className="flex items-start gap-3 py-2.5 text-left transition-colors hover:bg-[#FAFAFA]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                  <Calendar className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-xs font-semibold text-[#111111]">{ann.title}</p>
                  <p className="mt-0.5 text-[11px] text-[#4B5563]">{ann.summary}</p>
                  <p className="mt-0.5 text-[10px] font-medium text-[#6B7280]">{ann.date}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quick Access 6 Tiles */}
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5">
        <h3 className="font-heading text-sm font-bold text-[#111111]">
          Akses Cepat Layanan Terpadu
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {quickTiles.map(({ label, sub, bg, color, Icon, target }) => (
            <button
              key={label}
              type="button"
              onClick={() => navigate(target)}
              className="flex flex-col gap-1.5 rounded-[10px] bg-[#F9FAFB] p-3.5 text-left transition-colors hover:bg-[#F3F4F6]"
            >
              <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${bg}`}>
                <Icon className={`h-[17px] w-[17px] ${color}`} />
              </span>
              <span className="font-heading text-xs font-semibold text-[#111111]">{label}</span>
              <span className="text-[10px] text-[#6B7280]">{sub}</span>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
