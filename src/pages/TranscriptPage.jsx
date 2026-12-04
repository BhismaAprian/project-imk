import { Download, ShieldCheck } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { STUDENT_PROFILE, TRANSCRIPT_SEMESTERS } from '../data/mockData';

export function TranscriptPage() {
  return (
    <AppShell breadcrumb="Beranda  /  Transkrip Nilai Akademik" title="Transkrip Nilai Akademik">
      <div className="flex flex-col gap-4 rounded-2xl bg-white p-7">
        {/* Kop Universitas */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img src="/logo.png" alt="Logo ITK" className="h-12 w-12 object-contain" />
            <div>
              <h2 className="font-heading text-[17px] font-bold text-[#111111]">
                INSTITUT TEKNOLOGI KALIMANTAN
              </h2>
              <p className="font-heading text-[13px] font-semibold text-[#2563EB]">
                TRANSKRIP AKADEMIK SEMENTARA RESMI
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex h-12 items-center gap-2 rounded-lg bg-[#2563EB] px-5 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <Download className="h-4 w-4" />
            <span>Unduh PDF Ber-TTE</span>
          </button>
        </div>

        {/* Ident Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] bg-[#F9FAFB] px-4 py-3 font-heading text-[13px]">
          <span className="font-semibold text-[#111111]">
            {STUDENT_PROFILE.name} • NIM: {STUDENT_PROFILE.nim} • {STUDENT_PROFILE.program}
          </span>
          <span className="font-bold text-[#2563EB]">
            IPK: {STUDENT_PROFILE.ipk} • Total SKS: {STUDENT_PROFILE.sksDone} SKS • Predikat:
            Sangat Memuaskan
          </span>
        </div>

        {/* 2x2 Semesters Grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {TRANSCRIPT_SEMESTERS.map((sem) => (
            <div key={sem.title} className="flex flex-col gap-2 rounded-[10px] bg-[#FAFAFA] p-4">
              <h3 className="font-heading text-xs font-semibold text-[#111111]">{sem.title}</h3>
              <div className="flex flex-col gap-1.5">
                {sem.courses.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs">
                    <span className="text-[#4B5563]">{c.name}</span>
                    <span
                      className={`font-heading font-bold ${
                        c.grade.startsWith('A') ? 'text-[#008A2E]' : 'text-[#2563EB]'
                      }`}
                    >
                      {c.grade}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Signatory Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-2 text-[11px] text-[#6B7280]">
            <ShieldCheck className="h-4 w-4 text-[#008A2E]" />
            <span>Dokumen resmi divalidasi tanda tangan elektronik BSrE BSSN.</span>
          </div>
          <p className="font-heading text-xs font-semibold text-[#111111]">
            Koorprodi S1 Informatika: Dr. Eng. Armin, S.T., M.T.
          </p>
        </div>
      </div>
    </AppShell>
  );
}
