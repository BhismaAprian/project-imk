import { Lock } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { IPD_COURSES } from '../data/mockData';

export function KrsLockedPage() {
  const { uktPaid, ipdCompletedIds, isIpdComplete, sikapPlanned, isKrsUnlocked, navigate } =
    useAcademic();

  const gates = [
    {
      title: 'Tahap 1: Pembayaran UKT Semester Gasal 2026/2027',
      desc: uktPaid
        ? 'Pembayaran Rp 5.500.000 telah terverifikasi lunas pada 12 Agu 2026.'
        : 'Tagihan UKT semester berjalan belum dibayarkan.',
      badge: uktPaid ? 'Selesai' : 'Belum Dibayar',
      variant: uktPaid ? 'success' : 'error',
      btnLabel: uktPaid ? 'Lihat Bukti UKT' : 'Bayar UKT Sekarang',
      actionPrimary: !uktPaid,
      target: 'ukt',
    },
    {
      title: 'Tahap 2: Pengisian Angket IPD/IPM Dosen',
      desc: isIpdComplete
        ? 'Seluruh 4 mata kuliah semester lalu telah selesai dievaluasi.'
        : `Anda masih memiliki ${
            IPD_COURSES.length - ipdCompletedIds.length
          } mata kuliah semester lalu yang belum dievaluasi.`,
      badge: isIpdComplete ? 'Selesai' : 'Belum Selesai',
      variant: isIpdComplete ? 'success' : 'error',
      btnLabel: isIpdComplete ? 'Lihat Daftar IPD' : 'Isi Angket Sekarang',
      actionPrimary: !isIpdComplete,
      target: 'ipd-list',
    },
    {
      title: 'Tahap 3: Realisasi & Perencanaan SIKAP (SK2PM)',
      desc: sikapPlanned
        ? 'Realisasi dan Perencanaan SK2PM semester baru telah tersimpan.'
        : 'Realisasi 65 poin tercatat, namun Rencana SK2PM semester baru belum disubmit.',
      badge: sikapPlanned ? 'Selesai' : 'Perlu Perencanaan',
      variant: sikapPlanned ? 'success' : 'warning',
      btnLabel: sikapPlanned ? 'Lihat SIKAP' : 'Lengkapi Perencanaan SIKAP',
      actionPrimary: !sikapPlanned,
      target: 'sikap',
    },
  ];

  return (
    <AppShell
      breadcrumb="Proses  /  Formulir Rencana Studi (FRS)  /  Cek Prasyarat"
      title="Akses Formulir Rencana Studi (FRS) Belum Terbuka"
    >
      <section className="flex items-center gap-4 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-6 py-5">
        <Lock className="h-7 w-7 shrink-0 text-[#D32F2F]" />
        <div>
          <h2 className="font-heading text-lg font-bold text-[#991B1B]">
            {isKrsUnlocked
              ? 'Seluruh Prasyarat FRS Telah Terpenuhi!'
              : 'Formulir Rencana Studi (FRS) Masih Terkunci'}
          </h2>
          <p className="mt-0.5 text-[13px] text-[#B91C1C]">
            {isKrsUnlocked
              ? 'Anda sekarang dapat membuka Formulir Rencana Studi (FRS).'
              : 'Selesaikan prasyarat yang tertunda di bawah ini agar Anda dapat mengisi Formulir Rencana Studi tanpa kendala.'}
          </p>
        </div>
      </section>

      {/* Gate Cards */}
      <section className="flex flex-col gap-4">
        {gates.map((gate) => (
          <div
            key={gate.title}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-5"
          >
            <div className="flex flex-col gap-1.5">
              <div>
                <StatusBadge label={gate.badge} variant={gate.variant} />
              </div>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">{gate.title}</h3>
              <p className="text-[13px] text-[#6B7280]">{gate.desc}</p>
            </div>

            <button
              type="button"
              onClick={() => navigate(gate.target)}
              className={`h-12 rounded-lg px-5 font-heading text-[13px] font-semibold transition-colors ${
                gate.actionPrimary
                  ? 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                  : 'bg-[#F3F4F6] text-[#4B5563] hover:bg-[#E5E7EB]'
              }`}
            >
              {gate.btnLabel}
            </button>
          </div>
        ))}
      </section>

      {isKrsUnlocked && (
        <button
          type="button"
          onClick={() => navigate('krs')}
          className="h-12 self-end rounded-lg bg-[#008A2E] px-6 font-heading text-sm font-semibold text-white hover:bg-[#007024]"
        >
          Buka Formulir KRS Sekarang
        </button>
      )}
    </AppShell>
  );
}
