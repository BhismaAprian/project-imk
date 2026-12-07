import { useState } from 'react';
import { ArrowLeft, CalendarClock, Lock } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { CLASS_EVALUATIONS, STUDENT_PROFILE } from '../data/mockData';

export function EvaluasiKelasPage() {
  const { isIpdComplete, navigate } = useAcademic();
  const [periodTerm, setPeriodTerm] = useState('Gasal');
  const [periodYear, setPeriodYear] = useState('2026');
  const [selectedClass, setSelectedClass] = useState(null);

  if (selectedClass) {
    return (
      <AppShell
        breadcrumb="Laporan  /  Evaluasi Per Kelas  /  Data Evaluasi Semester"
        title="Data Evaluasi Semester"
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSelectedClass(null)}
            className="flex h-11 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-xs font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar Kelas</span>
          </button>
          <StatusBadge label={`Kurikulum ${selectedClass.curriculum}`} variant="info" />
        </div>

        <section className="grid grid-cols-1 gap-4 rounded-2xl bg-white p-6 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="text-[#6B7280]">Mahasiswa</span>
            <span className="font-semibold text-[#111111]">
              {STUDENT_PROFILE.nim} — {STUDENT_PROFILE.name}
            </span>
            <span className="text-[#6B7280]">Mata Kuliah</span>
            <span className="font-semibold text-[#111111]">
              {selectedClass.code} | {selectedClass.name} ({selectedClass.className})
            </span>
            <span className="text-[#6B7280]">Program Studi</span>
            <span className="font-semibold text-[#111111]">{STUDENT_PROFILE.program}</span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="text-[#6B7280]">Periode</span>
            <span className="font-semibold text-[#111111]">
              Semester {periodTerm} {periodYear}/{Number(periodYear) + 1}
            </span>
            <span className="text-[#6B7280]">Dosen Pengampu</span>
            <span className="font-semibold text-[#111111]">{selectedClass.lecturer}</span>
            <span className="text-[#6B7280]">Batas Permanen Nilai</span>
            <span className="font-semibold text-[#B45309]">{selectedClass.permanentDate}</span>
          </div>
        </section>

        {!isIpdComplete && (
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-6 py-4">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 shrink-0 text-[#D32F2F]" />
              <div>
                <p className="font-heading text-sm font-bold text-[#991B1B]">
                  Nilai Akhir Terkunci — Belum Mengisi Kuesioner IPD/IPM
                </p>
                <p className="text-xs text-[#B91C1C]">
                  Selesaikan Kuesioner Dosen & MK (IPD/IPM) untuk membuka tampilan Nilai Akhir Angka
                  dan Huruf.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate('ipd-list')}
              className="h-11 rounded-lg bg-[#2563EB] px-4 font-heading text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Isi Kuesioner IPD/IPM
            </button>
          </section>
        )}

        <section className="flex flex-col gap-4 rounded-2xl bg-white p-6">
          <h2 className="font-heading text-[15px] font-bold text-[#111111]">
            Rincian Komponen Penilaian
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                  <th className="px-4 py-2.5">No.</th>
                  <th className="px-4 py-2.5">Jenis Penilaian</th>
                  <th className="px-4 py-2.5">Persentase (%)</th>
                  <th className="px-4 py-2.5">Nilai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6] text-xs">
                {selectedClass.components.map((comp) => (
                  <tr key={comp.no}>
                    <td className="px-4 py-3 text-[#6B7280]">{comp.no}</td>
                    <td className="px-4 py-3 font-medium text-[#111111]">{comp.type}</td>
                    <td className="px-4 py-3 text-[#4B5563]">{comp.weight}%</td>
                    <td className="px-4 py-3 font-semibold text-[#111111]">
                      {isIpdComplete ? comp.score : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-4 py-3.5">
              <span className="text-xs font-semibold text-[#4B5563]">Nilai Akhir (Angka)</span>
              <span className="font-heading text-base font-bold text-[#111111]">
                {isIpdComplete ? selectedClass.finalNumeric : 'Terkunci (Isi IPD/IPM)'}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#EFF6FF] px-4 py-3.5">
              <span className="text-xs font-semibold text-[#1E3A8A]">Nilai Akhir (Huruf)</span>
              <span className="font-heading text-base font-bold text-[#2563EB]">
                {isIpdComplete ? selectedClass.finalGrade : 'Terkunci'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B7280]">
            <CalendarClock className="h-4 w-4 text-[#2563EB]" />
            <span>
              Nilai akan dipermanenkan secara otomatis pada{' '}
              <strong className="text-[#111111]">{selectedClass.permanentDate}</strong>.
            </span>
          </div>
        </section>
      </AppShell>
    );
  }

  return (
    <AppShell breadcrumb="Laporan  /  Nilai  /  Evaluasi Per Kelas" title="Evaluasi Per Kelas">
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4">
        <div>
          <h2 className="font-heading text-[15px] font-bold text-[#111111]">
            Daftar Kelas Semester {periodTerm} {periodYear}/{Number(periodYear) + 1}
          </h2>
          <p className="text-xs text-[#6B7280]">
            Pilih mata kuliah untuk melihat komponen penilaian UTS, UAS, Tugas, dan Nilai Akhir.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={periodTerm}
            onChange={(e) => setPeriodTerm(e.target.value)}
            aria-label="Pilih Semester"
            className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
          >
            <option value="Gasal">Gasal</option>
            <option value="Genap">Genap</option>
            <option value="Pendek">Pendek</option>
          </select>
          <select
            value={periodYear}
            onChange={(e) => setPeriodYear(e.target.value)}
            aria-label="Pilih Tahun"
            className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
          </select>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-5">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                <th className="px-4 py-2.5">Kurikulum</th>
                <th className="px-4 py-2.5">Kode MK</th>
                <th className="px-4 py-2.5">Nama Mata Kuliah</th>
                <th className="px-4 py-2.5">SKS</th>
                <th className="px-4 py-2.5">Kelas</th>
                <th className="px-4 py-2.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs">
              {CLASS_EVALUATIONS.map((item) => (
                <tr key={item.code}>
                  <td className="px-4 py-3 text-[#6B7280]">{item.curriculum}</td>
                  <td className="px-4 py-3 font-semibold text-[#111111]">{item.code}</td>
                  <td className="px-4 py-3 font-medium text-[#111111]">{item.name}</td>
                  <td className="px-4 py-3 text-[#4B5563]">{item.sks}</td>
                  <td className="px-4 py-3 text-[#4B5563]">{item.className}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedClass(item)}
                      className="h-9 rounded-lg bg-[#EFF6FF] px-3.5 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
                    >
                      Lihat Evaluasi
                    </button>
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
