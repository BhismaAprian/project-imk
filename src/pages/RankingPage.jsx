import { useMemo, useState } from 'react';
import { Award, Search, TrendingUp } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { RANKING_IPK_DATA } from '../data/mockData';

export function RankingPage() {
  const [mode, setMode] = useState('ipk');
  const [angkatan, setAngkatan] = useState('2024');
  const [periodTerm, setPeriodTerm] = useState('Genap');
  const [periodYear, setPeriodYear] = useState('2025');
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RANKING_IPK_DATA.filter((item) => item.angkatan === angkatan)
      .filter(
        (item) =>
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.nim.toLowerCase().includes(q)
      )
      .slice()
      .sort((a, b) => (mode === 'ipk' ? b.ipk - a.ipk : b.ips - a.ips));
  }, [angkatan, mode, query]);

  return (
    <AppShell
      breadcrumb={`Laporan  /  Nilai  /  ${mode === 'ipk' ? 'Ranking IPK' : 'Ranking IPS'}`}
      title="Peringkat Akademik (Ranking IPK & IPS)"
    >
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMode('ipk')}
            className={`flex h-12 items-center justify-center gap-2 rounded-[10px] text-[13px] transition-colors ${
              mode === 'ipk'
                ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
                : 'bg-[#F9FAFB] font-medium text-[#4B5563]'
            }`}
          >
            <Award className="h-4 w-4" />
            <span>Ranking IPK (Kumulatif)</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('ips')}
            className={`flex h-12 items-center justify-center gap-2 rounded-[10px] text-[13px] transition-colors ${
              mode === 'ips'
                ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
                : 'bg-[#F9FAFB] font-medium text-[#4B5563]'
            }`}
          >
            <TrendingUp className="h-4 w-4" />
            <span>Ranking IPS (Per Semester)</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={angkatan}
              onChange={(e) => setAngkatan(e.target.value)}
              aria-label="Filter Tahun Angkatan"
              className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
            >
              <option value="2024">Angkatan 2024</option>
              <option value="2023">Angkatan 2023</option>
            </select>

            {mode === 'ips' && (
              <>
                <select
                  value={periodTerm}
                  onChange={(e) => setPeriodTerm(e.target.value)}
                  aria-label="Periode Semester"
                  className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
                >
                  <option value="Genap">Genap</option>
                  <option value="Gasal">Gasal</option>
                </select>
                <select
                  value={periodYear}
                  onChange={(e) => setPeriodYear(e.target.value)}
                  aria-label="Tahun Periode"
                  className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
                >
                  <option value="2025">2025/2026</option>
                  <option value="2024">2024/2025</option>
                </select>
              </>
            )}
          </div>

          <div className="flex h-11 w-full items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3 sm:w-[260px]">
            <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari nama atau NIM..."
              aria-label="Cari mahasiswa di ranking"
              className="w-full bg-transparent text-xs text-[#111111] placeholder-[#6B7280] focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                <th className="px-4 py-2.5">Peringkat</th>
                <th className="px-4 py-2.5">NIM</th>
                <th className="px-4 py-2.5">Nama Mahasiswa</th>
                <th className="px-4 py-2.5">SKS Lulus</th>
                <th className="px-4 py-2.5">{mode === 'ipk' ? 'IPK' : 'IPS'}</th>
                <th className="px-4 py-2.5">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs">
              {rows.map((item, idx) => (
                <tr key={item.nim} className={item.isMe ? 'bg-[#EFF6FF]/80' : ''}>
                  <td className="px-4 py-3 font-heading font-bold text-[#111111]">#{idx + 1}</td>
                  <td className="px-4 py-3 font-semibold text-[#4B5563]">{item.nim}</td>
                  <td className="px-4 py-3 font-semibold text-[#111111]">{item.name}</td>
                  <td className="px-4 py-3 text-[#4B5563]">{item.sksLulus} SKS</td>
                  <td className="px-4 py-3 font-heading text-sm font-bold text-[#2563EB]">
                    {(mode === 'ipk' ? item.ipk : item.ips).toFixed(2)}
                  </td>
                  <td className="px-4 py-3">
                    {item.isMe ? (
                      <StatusBadge label="Posisi Anda" variant="info" />
                    ) : (
                      <span className="text-[#6B7280]">S1 Informatika {item.angkatan}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
