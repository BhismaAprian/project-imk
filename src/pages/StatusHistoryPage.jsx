import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { STATUS_LEGEND, STUDENT_STATUS_HISTORY } from '../data/mockData';

function renderCodeChip(code) {
  if (code === 'N') {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#ECFDF5] font-heading text-xs font-bold text-[#008A2E]">
        N
      </span>
    );
  }
  if (code === 'C') {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#FFFBEB] font-heading text-xs font-bold text-[#B45309]">
        C
      </span>
    );
  }
  return <span className="text-xs text-[#9CA3AF]">—</span>;
}

export function StatusHistoryPage() {
  return (
    <AppShell
      breadcrumb="Laporan  /  Mahasiswa  /  Histori Status Per Angkatan"
      title="Histori Status Mahasiswa Per Angkatan"
    >
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5">
        <h2 className="font-heading text-sm font-bold text-[#111111]">
          Legenda Kode Status Akademik
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {STATUS_LEGEND.map((item) => (
            <StatusBadge
              key={item.code}
              label={`${item.code} = ${item.label}`}
              variant={item.variant}
            />
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5">
        <h3 className="mb-3 font-heading text-[15px] font-bold text-[#111111]">
          Riwayat Status Semester 1 – 8 (Angkatan 2024 • S1 Informatika)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                <th className="px-3.5 py-2.5">NIM</th>
                <th className="px-3.5 py-2.5">Nama Mahasiswa</th>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                  <th key={sem} className="px-2.5 py-2.5 text-center">
                    Sem {sem}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs">
              {STUDENT_STATUS_HISTORY.map((row) => (
                <tr key={row.nim} className={row.isMe ? 'bg-[#EFF6FF]/70' : ''}>
                  <td className="px-3.5 py-3 font-semibold text-[#4B5563]">{row.nim}</td>
                  <td className="px-3.5 py-3 font-semibold text-[#111111]">
                    {row.name}
                    {row.isMe && (
                      <span className="ml-2 rounded bg-[#2563EB] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        Anda
                      </span>
                    )}
                  </td>
                  {row.statuses.map((st, idx) => (
                    <td key={idx} className="px-2.5 py-3 text-center">
                      {renderCodeChip(st)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
