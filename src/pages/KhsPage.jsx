import { Award, BookOpen, CheckCircle2, Download, TrendingUp } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { RECENT_RESULTS, STUDENT_PROFILE } from '../data/mockData';

export function KhsPage() {
  const { navigate } = useAcademic();

  const stats = [
    { label: 'IPS Semester Ini', value: '3.82', sub: 'Target Prodi: 3.50', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: TrendingUp },
    { label: 'IPK Kumulatif', value: STUDENT_PROFILE.ipk, sub: 'Sangat Memuaskan', bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: Award },
    { label: 'SKS Semester Ini', value: '21 SKS', sub: 'Maksimal: 24 SKS', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: BookOpen },
    { label: 'Sisa SKS Lulus', value: '56 SKS', sub: 'Total Lulus: 88 SKS', bg: 'bg-[#FFFBEB]', color: 'text-[#B45309]', Icon: CheckCircle2 },
  ];

  return (
    <AppShell breadcrumb="Beranda  /  Hasil Studi (KHS)" title="Kartu Hasil Studi (KHS)">
      <section className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-[19px] font-bold text-[#111111]">
            KHS Semester Genap 2025/2026
          </h2>
          <p className="text-[13px] text-[#6B7280]">
            {STUDENT_PROFILE.name} ({STUDENT_PROFILE.nim}) • {STUDENT_PROFILE.program} •{' '}
            {STUDENT_PROFILE.curriculum}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-12 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-[13px] font-semibold text-[#374151] hover:bg-[#F9FAFB]"
          >
            <Download className="h-4 w-4" />
            <span>Cetak KHS (PDF)</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('transkrip')}
            className="h-12 rounded-lg bg-[#2563EB] px-5 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Buka Transkrip Lengkap
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, sub, bg, color, Icon }) => (
          <div key={label} className="flex items-center gap-3 rounded-xl bg-white p-4">
            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] ${bg}`}>
              <Icon className={`h-[18px] w-[18px] ${color}`} />
            </div>
            <div>
              <p className="text-[11px] text-[#6B7280]">{label}</p>
              <p className="font-heading text-[17px] font-bold text-[#111111]">{value}</p>
              <p className={`text-[10px] font-medium ${color}`}>{sub}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl bg-white p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="rounded-lg bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                <th className="px-3.5 py-2.5">Kode</th>
                <th className="px-3.5 py-2.5">Nama Mata Kuliah</th>
                <th className="px-3.5 py-2.5">SKS</th>
                <th className="px-3.5 py-2.5">Nilai</th>
                <th className="px-3.5 py-2.5">Bobot</th>
                <th className="px-3.5 py-2.5">Mutu</th>
                <th className="px-3.5 py-2.5">Status</th>
                <th className="px-3.5 py-2.5">Dosen Pengampu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs">
              {RECENT_RESULTS.map((row) => (
                <tr key={row.code}>
                  <td className="px-3.5 py-3 font-semibold text-[#111111]">{row.code}</td>
                  <td className="px-3.5 py-3 font-medium text-[#111111]">{row.name}</td>
                  <td className="px-3.5 py-3 text-[#4B5563]">{row.sks}</td>
                  <td className="px-3.5 py-3">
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
                  <td className="px-3.5 py-3 text-[#4B5563]">{row.weight}</td>
                  <td className="px-3.5 py-3 font-semibold text-[#111111]">{row.mutu}</td>
                  <td className="px-3.5 py-3">
                    <StatusBadge label={row.status} variant="success" />
                  </td>
                  <td className="px-3.5 py-3 text-[#4B5563]">{row.lecturer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
