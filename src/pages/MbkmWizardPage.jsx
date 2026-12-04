import { ArrowLeft, ArrowRight, Check, FileText, Lock } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { Stepper } from '../components/Stepper';
import { useAcademic } from '../context/AcademicContext';

const MBKM_STEPS = [
  { number: 1, title: 'Program & Mitra' },
  { number: 2, title: 'Dosen Pembimbing' },
  { number: 3, title: 'Dokumen & Konfirmasi' },
];

export function MbkmWizardPage() {
  const { mbkmStep, setMbkmStep, mbkmForm, setMbkmForm, setMbkmSubmitted, navigate } =
    useAcademic();

  const stepLabels = {
    1: 'Step 1: Program & Mitra',
    2: 'Step 2: Dosen Pembimbing',
    3: 'Step 3: Dokumen & Konfirmasi',
  };

  return (
    <AppShell
      breadcrumb={`Beranda  /  Program MBKM  /  ${stepLabels[mbkmStep]}`}
      title="Pendaftaran Program MBKM"
    >
      <Stepper steps={MBKM_STEPS} activeStep={mbkmStep} onStepClick={setMbkmStep} />

      <div className="flex flex-col gap-5 rounded-2xl bg-white p-7 sm:p-8">
        {mbkmStep === 1 && (
          <>
            <h2 className="font-heading text-[17px] font-bold text-[#111111]">
              Langkah 1: Pilih Program & Mitra Pelaksana
            </h2>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[#374151]">
                Skema Program MBKM
              </label>
              <input
                type="text"
                value={mbkmForm.program}
                onChange={(e) => setMbkmForm({ ...mbkmForm, program: e.target.value })}
                className="h-[52px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[#374151]">
                Nama Mitra / Perusahaan
              </label>
              <input
                type="text"
                value={mbkmForm.partner}
                onChange={(e) => setMbkmForm({ ...mbkmForm, partner: e.target.value })}
                className="h-[52px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[13px] font-semibold text-[#374151]">
                Kategori Keikutsertaan & Target Konversi
              </label>
              <input
                type="text"
                value={mbkmForm.category}
                onChange={(e) => setMbkmForm({ ...mbkmForm, category: e.target.value })}
                className="h-[52px] rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 text-[13px] text-[#111111] focus:border-[#2563EB] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => navigate('mbkm-status')}
                className="h-12 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
              >
                Lihat Status Pengajuan
              </button>
              <button
                type="button"
                onClick={() => setMbkmStep(2)}
                className="flex h-12 items-center gap-2 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <span>Lanjut ke Dosen Pembimbing</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {mbkmStep === 2 && (
          <>
            <h2 className="font-heading text-[17px] font-bold text-[#111111]">
              Langkah 2: Penetapan Dosen Pembimbing
            </h2>
            <button
              type="button"
              onClick={() =>
                setMbkmForm({ ...mbkmForm, sameAsAdvisor: !mbkmForm.sameAsAdvisor })
              }
              className="flex min-h-[52px] items-center gap-3 rounded-xl border border-[#2563EB] bg-[#EFF6FF] px-4 text-left"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md ${
                  mbkmForm.sameAsAdvisor
                    ? 'bg-[#2563EB] text-white'
                    : 'border border-[#9CA3AF] bg-white'
                }`}
              >
                {mbkmForm.sameAsAdvisor && <Check className="h-3.5 w-3.5" />}
              </span>
              <span className="text-[13px] font-semibold text-[#111111]">
                Dosen Pembimbing MBKM sama dengan Dosen Wali Akademik saya (Terisi Otomatis)
              </span>
            </button>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  NIP Dosen Pembimbing
                </label>
                <div className="flex h-[52px] items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] px-4 text-[13px] font-medium text-[#4B5563]">
                  <Lock className="h-4 w-4 text-[#6B7280]" />
                  <span>{mbkmForm.advisorNip}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-[#374151]">
                  Nama Lengkap & Gelar
                </label>
                <div className="flex h-[52px] items-center gap-2.5 rounded-xl border border-[#E5E7EB] bg-[#F3F4F6] px-4 text-[13px] font-medium text-[#4B5563]">
                  <Lock className="h-4 w-4 text-[#6B7280]" />
                  <span>{mbkmForm.advisorName}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setMbkmStep(1)}
                className="flex h-12 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
              <button
                type="button"
                onClick={() => setMbkmStep(3)}
                className="flex h-12 items-center gap-2 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <span>Lanjut ke Unggah Berkas</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </>
        )}

        {mbkmStep === 3 && (
          <>
            <h2 className="font-heading text-[17px] font-bold text-[#111111]">
              Langkah 3: Unggah Berkas & Konfirmasi Akhir
            </h2>

            {[
              {
                file: 'LoA_Resmi_Dicoding_Bhisma.pdf',
                meta: 'Letter of Acceptance (LoA) Mitra • 1.8 MB • Terunggah',
              },
              {
                file: 'SPTJM_ITK_Bhisma_11241018.pdf',
                meta: 'Surat Pernyataan Tanggung Jawab Mutlak • 940 KB • Terunggah',
              },
            ].map((doc) => (
              <div
                key={doc.file}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#9CA3AF] bg-[#F9FAFB] px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-[#2563EB]" />
                  <div>
                    <p className="font-heading text-[13px] font-semibold text-[#111111]">
                      {doc.file}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">{doc.meta}</p>
                  </div>
                </div>
                <StatusBadge label="Siap Kirim" variant="success" />
              </div>
            ))}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setMbkmStep(2)}
                className="flex h-12 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMbkmSubmitted(true);
                  navigate('mbkm-status');
                }}
                className="h-12 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Kirim Pengajuan MBKM
              </button>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
