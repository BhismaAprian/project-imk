import { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Star, Upload } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';

export function SikapPage() {
  const { setSikapRealisasiSaved, sikapPlanned, setSikapPlanned, navigate } = useAcademic();
  const [tab, setTab] = useState(1);
  const [committed, setCommitted] = useState(true);
  const [savedNotice, setSavedNotice] = useState('');

  return (
    <AppShell
      breadcrumb={`Beranda  /  Kegiatan SIKAP  /  ${tab === 1 ? 'Realisasi' : 'Perencanaan'}`}
      title={tab === 1 ? 'Formulir Kegiatan SIKAP (SK2PM)' : 'Perencanaan Kegiatan SIKAP (SK2PM)'}
    >
      {/* Tab Stepper */}
      <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-3.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => {
            setTab(1);
            setSavedNotice('');
          }}
          className={`flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[13px] transition-colors ${
            tab === 1
              ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
              : 'bg-[#F9FAFB] font-semibold text-[#008A2E]'
          }`}
        >
          {tab === 1 ? <Upload className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
          <span>1. Realisasi Kegiatan</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab(2);
            setSavedNotice('');
          }}
          className={`flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[13px] transition-colors ${
            tab === 2
              ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
              : 'bg-[#F9FAFB] font-medium text-[#4B5563]'
          }`}
        >
          <Star className="h-4 w-4" />
          <span>2. Perencanaan SK2PM</span>
        </button>
      </div>

      {savedNotice && (
        <div className="flex items-center justify-between rounded-xl bg-[#ECFDF5] px-5 py-3 text-xs font-semibold text-[#008A2E]">
          <span>{savedNotice}</span>
          <button
            type="button"
            onClick={() => navigate('ipd-list')}
            className="underline"
          >
            Lanjut ke Angket IPD/IPM
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Form Card */}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-6 lg:col-span-8">
          {tab === 1 ? (
            <>
              <h2 className="font-heading text-base font-bold text-[#111111]">
                Lapor Realisasi Kegiatan Mahasiswa
              </h2>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Kategori Bidang SIKAP
                </label>
                <input
                  type="text"
                  defaultValue="Penalaran & Keilmuan (Kompetisi Nasional)"
                  className="h-[50px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Nama Kegiatan / Prestasi
                </label>
                <input
                  type="text"
                  defaultValue="Juara 2 Hackathon Inovasi Digital Kalimantan 2026"
                  className="h-[50px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Tanggal Pelaksanaan
                </label>
                <input
                  type="text"
                  defaultValue="14 Juli 2026 — 16 Juli 2026"
                  className="h-[50px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div className="flex h-[88px] items-center justify-center gap-3 rounded-xl border border-dashed border-[#9CA3AF] bg-[#F9FAFB] px-4">
                <Upload className="h-5 w-5 text-[#2563EB]" />
                <span className="text-[13px] font-medium text-[#111111]">
                  Sertifikat_Hackathon_Bhisma_2026.pdf (1.4 MB) • Terlampir
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSikapRealisasiSaved(true);
                    setSavedNotice('Draf realisasi SIKAP tersimpan.');
                  }}
                  className="h-12 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
                >
                  Simpan Draf
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSikapRealisasiSaved(true);
                    setTab(2);
                  }}
                  className="h-12 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Simpan & Lanjut Perencanaan
                </button>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-heading text-base font-bold text-[#111111]">
                Rencana Kegiatan Semester Gasal 2026/2027
              </h2>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Target Poin Semester Ini
                </label>
                <input
                  type="text"
                  defaultValue="25 Poin (Kompetisi GEMASTIK + Kepanitiaan Prodi)"
                  className="h-[50px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Deskripsi Rencana Kegiatan
                </label>
                <textarea
                  rows={3}
                  defaultValue="Mengikuti seleksi GEMASTIK Divisi Desain Pengalaman Pengguna (UX Design) dan menjadi panitia Seminar Nasional Teknologi Informasi ITK."
                  className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setCommitted((prev) => !prev)}
                className="flex min-h-[48px] items-center gap-3 rounded-[10px] bg-[#EFF6FF] px-4 py-2 text-left"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                    committed ? 'bg-[#2563EB] text-white' : 'border border-[#9CA3AF] bg-white'
                  }`}
                >
                  {committed && <Check className="h-3.5 w-3.5" />}
                </span>
                <span className="text-xs font-medium text-[#1E3A8A]">
                  Saya berkomitmen merealisasikan rencana kegiatan SK2PM di atas pada semester ini.
                </span>
              </button>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setTab(1)}
                  className="flex h-12 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>Kembali</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSikapPlanned(true);
                    setSavedNotice('Perencanaan SIKAP (SK2PM) berhasil disimpan!');
                  }}
                  className="h-12 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  Simpan Perencanaan Kegiatan
                </button>
              </div>
            </>
          )}
        </div>

        {/* Right Summary */}
        <div className="flex flex-col gap-3.5 rounded-2xl bg-white p-6 lg:col-span-4">
          <h3 className="font-heading text-[15px] font-bold text-[#111111]">
            {tab === 1 ? 'Ringkasan Poin SIKAP Anda' : 'Proyeksi Total Poin'}
          </h3>
          <p className={`font-heading text-[28px] font-bold ${tab === 1 ? 'text-[#2563EB]' : 'text-[#008A2E]'}`}>
            {tab === 1 ? '65 / 100 Poin' : '90 / 100 Poin'}
          </p>
          <StatusBadge
            label={
              sikapPlanned
                ? 'Prasyarat SIKAP Terpenuhi'
                : tab === 1
                ? 'Minimal Semester 5 Terpenuhi'
                : '90% Target Kelulusan'
            }
            variant="success"
          />
          <div className="h-px w-full bg-[#E5E7EB]" />
          <p className="font-heading text-[13px] font-semibold text-[#111111]">
            Catatan Prasyarat KRS:
          </p>
          <p className="text-xs leading-relaxed text-[#6B7280]">
            Setelah melaporkan realisasi dan menyimpan Tab 2 (Perencanaan SK2PM), prasyarat SIKAP
            untuk membuka Formulir FRS/KRS otomatis terpenuhi.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
