import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Download,
  FileText,
  Lock,
  Upload,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { Stepper } from '../components/Stepper';
import { useAcademic } from '../context/AcademicContext';

const MBKM_SUBTABS = [
  { id: 'pendaftaran', label: 'Pendaftaran' },
  { id: 'realisasi', label: 'Realisasi & Konversi' },
  { id: 'transkrip', label: 'Upload Transkrip Nilai' },
  { id: 'lintasprodi', label: 'MBKM Lintas Prodi ITK' },
  { id: 'dokumen', label: 'Unduh Dokumen' },
];

const MBKM_STEPS = [
  { number: 1, title: 'Program & Mitra' },
  { number: 2, title: 'Dosen Pembimbing' },
  { number: 3, title: 'Dokumen & Konfirmasi' },
];

const EXCHANGE_COURSE_OPTIONS = [
  { codeItk: 'IF2518005', name: 'Studi/Proyek Independen (10 SKS)' },
  { codeItk: 'IF2518003', name: 'Magang Keprofesian (10 SKS)' },
  { codeItk: 'IF2515101', name: 'Komputasi Awan (3 SKS)' },
  { codeItk: 'IF2515403', name: 'Sains Data (3 SKS)' },
];

export function MbkmWizardPage() {
  const { mbkmStep, setMbkmStep, mbkmForm, setMbkmForm, setMbkmSubmitted, navigate } =
    useAcademic();

  const [subTab, setSubTab] = useState('pendaftaran');
  const [transcriptRows, setTranscriptRows] = useState([
    {
      no: 1,
      mitraCode: 'MSIB-FE-01',
      itkCode: 'IF2518005',
      name: 'Studi/Proyek Independen',
      numeric: '92',
      grade: 'A',
      file: 'Transkrip_MSIB_Raka.pdf',
    },
  ]);
  const [newTranscript, setNewTranscript] = useState({
    course: 'IF2515101',
    numeric: '',
    grade: 'A',
    fileName: '',
  });

  const handleAddTranscript = (e) => {
    e.preventDefault();
    const chosen = EXCHANGE_COURSE_OPTIONS.find((c) => c.codeItk === newTranscript.course);
    if (!chosen || !newTranscript.numeric) return;
    setTranscriptRows((prev) => [
      ...prev,
      {
        no: prev.length + 1,
        mitraCode: `MITRA-0${prev.length + 1}`,
        itkCode: chosen.codeItk,
        name: chosen.name,
        numeric: newTranscript.numeric,
        grade: newTranscript.grade,
        file: newTranscript.fileName || 'Transkrip_MBKM.pdf',
      },
    ]);
    setNewTranscript({ course: 'IF2515101', numeric: '', grade: 'A', fileName: '' });
  };

  return (
    <AppShell
      breadcrumb={`MBKM  /  ${MBKM_SUBTABS.find((t) => t.id === subTab)?.label || 'Pendaftaran'}`}
      title="Merdeka Belajar Kampus Merdeka (MBKM)"
    >
      {/* Schedule Info Banner (replaces broken-encoding SIAKAD notice) */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EFF6FF] px-5 py-3.5 text-xs">
        <div className="flex items-center gap-2.5 font-medium text-[#1E3A8A]">
          <Calendar className="h-4 w-4 shrink-0 text-[#2563EB]" />
          <span>
            Jadwal Pengisian MBKM Perencanaan, Realisasi & Konversi:{' '}
            <strong className="font-bold">10 Agustus 2026 – 3 Desember 2026</strong>
          </span>
        </div>
        <StatusBadge label="Periode Aktif" variant="info" />
      </section>

      {/* Familiar 5 Sub-menu Tabs from SIAKAD MBKM */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-3">
        {MBKM_SUBTABS.map((tab) => {
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`h-11 rounded-lg px-4 text-xs transition-colors ${
                active
                  ? 'bg-[#2563EB] font-semibold text-white'
                  : 'bg-[#F9FAFB] font-medium text-[#4B5563] hover:bg-[#F3F4F6]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {subTab === 'pendaftaran' && (
        <>
          <Stepper steps={MBKM_STEPS} activeStep={mbkmStep} onStepClick={setMbkmStep} />

          <div className="flex flex-col gap-5 rounded-2xl bg-white p-6 sm:p-8">
            {mbkmStep === 1 && (
              <>
                <h2 className="font-heading text-[17px] font-bold text-[#111111]">
                  Langkah 1: Pilih Program & Mitra Pelaksana
                </h2>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-[#374151]">
                    Skema Program MBKM (9 Kegiatan)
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
                    file: 'LoA_Resmi_Dicoding_Raka.pdf',
                    meta: 'Letter of Acceptance (LoA) Mitra • 1.8 MB • Terunggah',
                  },
                  {
                    file: 'SPTJM_ITK_Raka_11241099.pdf',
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
        </>
      )}

      {subTab === 'realisasi' && (
        <section className="flex flex-col gap-4 rounded-2xl bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-heading text-base font-bold text-[#111111]">
                Realisasi & Konversi SKS MBKM
              </h2>
              <p className="text-xs text-[#6B7280]">
                Rencana padanan mata kuliah Kurikulum 2025 untuk kegiatan MSIB / Magang Keprofesian.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('mbkm-status')}
              className="h-11 rounded-lg bg-[#EFF6FF] px-4 text-xs font-semibold text-[#2563EB]"
            >
              Lacak Status Validasi
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                  <th className="px-4 py-2.5">Kode MK ITK</th>
                  <th className="px-4 py-2.5">Mata Kuliah Konversi (Kurikulum 2025)</th>
                  <th className="px-4 py-2.5">SKS</th>
                  <th className="px-4 py-2.5">Status Persetujuan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {[
                  ['IF2518005', 'Studi/Proyek Independen', '10 SKS', 'Disetujui Dosen Wali'],
                  ['IF2518003', 'Magang Keprofesian', '10 SKS', 'Menunggu Koorprodi'],
                ].map(([code, name, sks, st]) => (
                  <tr key={code}>
                    <td className="px-4 py-3 font-semibold text-[#111111]">{code}</td>
                    <td className="px-4 py-3 font-medium text-[#111111]">{name}</td>
                    <td className="px-4 py-3 font-semibold text-[#2563EB]">{sks}</td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        label={st}
                        variant={st.includes('Disetujui') ? 'success' : 'warning'}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {subTab === 'transkrip' && (
        <section className="flex flex-col gap-5 rounded-2xl bg-white p-6">
          <div>
            <h2 className="font-heading text-base font-bold text-[#111111]">
              Upload Transkrip Nilai MBKM
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Isi nilai angka (skala 100), nilai huruf, dan unggah berkas transkrip pertukaran
              (maksimal 2MB).
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                  <th className="px-3.5 py-2.5">No</th>
                  <th className="px-3.5 py-2.5">Kode MK Mitra</th>
                  <th className="px-3.5 py-2.5">Kode MK ITK</th>
                  <th className="px-3.5 py-2.5">Nama MK</th>
                  <th className="px-3.5 py-2.5">Nilai Angka</th>
                  <th className="px-3.5 py-2.5">Nilai Huruf</th>
                  <th className="px-3.5 py-2.5">Transkrip</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F3F4F6]">
                {transcriptRows.map((row) => (
                  <tr key={row.no}>
                    <td className="px-3.5 py-3 text-[#6B7280]">{row.no}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{row.mitraCode}</td>
                    <td className="px-3.5 py-3 font-semibold text-[#111111]">{row.itkCode}</td>
                    <td className="px-3.5 py-3 font-medium text-[#111111]">{row.name}</td>
                    <td className="px-3.5 py-3 font-semibold text-[#111111]">{row.numeric}</td>
                    <td className="px-3.5 py-3 font-heading font-bold text-[#008A2E]">
                      {row.grade}
                    </td>
                    <td className="px-3.5 py-3 text-[#2563EB]">{row.file}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form
            onSubmit={handleAddTranscript}
            className="grid grid-cols-1 gap-3 rounded-xl bg-[#F9FAFB] p-4 sm:grid-cols-2 lg:grid-cols-5"
          >
            <select
              value={newTranscript.course}
              onChange={(e) => setNewTranscript({ ...newTranscript, course: e.target.value })}
              aria-label="Pilih MK Pertukaran"
              className="h-11 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-medium text-[#111111] lg:col-span-2"
            >
              {EXCHANGE_COURSE_OPTIONS.map((c) => (
                <option key={c.codeItk} value={c.codeItk}>
                  {c.codeItk} — {c.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              min="0"
              max="100"
              placeholder="Nilai Angka (0-100)"
              value={newTranscript.numeric}
              onChange={(e) => setNewTranscript({ ...newTranscript, numeric: e.target.value })}
              className="h-11 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs text-[#111111]"
              required
            />
            <select
              value={newTranscript.grade}
              onChange={(e) => setNewTranscript({ ...newTranscript, grade: e.target.value })}
              aria-label="Pilih Nilai Huruf"
              className="h-11 rounded-lg border border-[#E5E7EB] bg-white px-3 text-xs font-semibold text-[#111111]"
            >
              {['A', 'AB', 'B', 'BC', 'C'].map((g) => (
                <option key={g} value={g}>
                  Nilai {g}
                </option>
              ))}
            </select>
            <button
              type="submit"
              className="flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-4 font-heading text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Simpan Nilai</span>
            </button>
          </form>
        </section>
      )}

      {subTab === 'lintasprodi' && (
        <section className="flex flex-col gap-4 rounded-2xl bg-white p-6">
          <h2 className="font-heading text-base font-bold text-[#111111]">
            Mata Kuliah Padanan MBKM Lintas Prodi ITK
          </h2>
          <p className="text-xs text-[#6B7280]">
            Daftar mata kuliah lintas program studi di lingkungan Institut Teknologi Kalimantan yang
            dapat diambil dan disetarakan pada Kurikulum 2025.
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {[
              ['Sistem Informasi', 'Tata Kelola & Audit Sistem Informasi (3 SKS)', 'Padanan: IF2515303 - Tata Kelola Teknologi Informasi'],
              ['Matematika', 'Pemodelan Statistika Lanjut (3 SKS)', 'Padanan: IF2515403 - Sains Data'],
              ['Teknik Elektro', 'Sistem Mikrokontroler & Sensor (3 SKS)', 'Padanan: IF2515104 - Sistem Benam dan IoT'],
              ['Bisnis Digital', 'Kewirausahaan Digital (2 SKS)', 'Padanan: KU2513004 - Kewirausahaan Berbasis Teknologi'],
            ].map(([prodi, mk, eq]) => (
              <div key={mk} className="flex flex-col gap-1.5 rounded-xl bg-[#F9FAFB] p-4">
                <span className="text-[11px] font-bold text-[#2563EB]">Prodi {prodi}</span>
                <p className="font-heading text-[13px] font-semibold text-[#111111]">{mk}</p>
                <p className="text-xs text-[#008A2E]">{eq}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {subTab === 'dokumen' && (
        <section className="flex flex-col gap-3 rounded-2xl bg-white p-6">
          <h2 className="font-heading text-base font-bold text-[#111111]">
            Unduh Dokumen & Template MBKM ITK
          </h2>
          <div className="flex flex-col divide-y divide-[#F3F4F6]">
            {[
              'Template SPTJM Mahasiswa MBKM ITK (DOCX / PDF)',
              'Formulir Persetujuan Konversi SKS Dosen Wali (PDF)',
              'Panduan Logbook & Laporan Akhir MBKM 2026 (PDF)',
            ].map((doc) => (
              <div key={doc} className="flex items-center justify-between gap-3 py-3 text-xs">
                <span className="font-medium text-[#111111]">{doc}</span>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex h-9 items-center gap-1.5 font-semibold text-[#2563EB] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </AppShell>
  );
}
