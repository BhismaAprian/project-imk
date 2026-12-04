import { Check, Clock, Lock } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useAcademic } from '../context/AcademicContext';

const TRACKER_STEPS = [
  { title: '1. Berkas Terkirim', sub: '20 Agu 2026', bg: 'bg-[#ECFDF5]', color: 'text-[#008A2E]', Icon: Check },
  { title: '2. Review Dosen Wali', sub: 'Sedang Diproses', bg: 'bg-[#EFF6FF]', color: 'text-[#2563EB]', Icon: Clock },
  { title: '3. Acc Koorprodi', sub: 'Menunggu', bg: 'bg-[#F3F4F6]', color: 'text-[#6B7280]', Icon: Clock },
  { title: '4. Terbit SK Konversi', sub: 'Menunggu', bg: 'bg-[#F3F4F6]', color: 'text-[#6B7280]', Icon: Lock },
];

export function MbkmStatusPage() {
  const { mbkmForm, navigate } = useAcademic();

  return (
    <AppShell
      breadcrumb="Beranda  /  Program MBKM  /  Status Pengajuan"
      title="Status Pengajuan MBKM"
    >
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-base font-bold text-[#111111]">
            Alur Validasi Pengajuan MBKM Batch 7
          </h2>
          <button
            type="button"
            onClick={() => navigate('mbkm')}
            className="text-xs font-semibold text-[#2563EB] hover:underline"
          >
            Ubah Formulir Pengajuan
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TRACKER_STEPS.map(({ title, sub, bg, color, Icon }) => (
            <div key={title} className={`flex items-center gap-3 rounded-[10px] p-3.5 ${bg}`}>
              <Icon className={`h-[18px] w-[18px] shrink-0 ${color}`} />
              <div>
                <p className="font-heading text-xs font-semibold text-[#111111]">{title}</p>
                <p className={`text-[11px] font-medium ${color}`}>{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl bg-white p-6">
        <h3 className="font-heading text-base font-bold text-[#111111]">
          Rincian Program & Berkas Terlampir
        </h3>
        <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
          {[
            ['Program MBKM', mbkmForm.program],
            ['Mitra Pelaksana', mbkmForm.partner],
            ['Target Ekuivalensi SKS', '20 SKS Mata Kuliah Pilihan & Proyek Independen'],
            ['Dosen Pembimbing', mbkmForm.advisorName],
            ['LoA & SPTJM', 'LoA_Resmi_Dicoding_Bhisma.pdf & SPTJM_ITK_Bhisma.pdf'],
          ].map(([k, v]) => (
            <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
              <span className="text-[#6B7280]">{k}</span>
              <span className="font-semibold text-[#111111]">{v}</span>
            </div>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
