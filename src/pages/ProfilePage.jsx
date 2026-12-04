import { Download } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { OFFICIAL_DOCUMENTS, STUDENT_PROFILE } from '../data/mockData';

export function ProfilePage() {
  return (
    <AppShell breadcrumb="Beranda  /  Profil Mahasiswa" title="Profil & Dokumen Mahasiswa">
      {/* Hero Profile */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-5">
        <div className="flex items-center gap-4">
          <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-heading text-[22px] font-bold text-white">
            {STUDENT_PROFILE.initials}
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#111111]">
              {STUDENT_PROFILE.name}
            </h2>
            <p className="mt-0.5 text-[13px] text-[#6B7280]">
              NIM: {STUDENT_PROFILE.nim} • {STUDENT_PROFILE.program} • Angkatan{' '}
              {STUDENT_PROFILE.angkatan}
            </p>
          </div>
        </div>
        <StatusBadge label="Mahasiswa Aktif" variant="success" />
      </section>

      {/* 2 Columns */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-col gap-2.5 rounded-2xl bg-white p-5">
            <h3 className="font-heading text-[15px] font-bold text-[#111111]">
              Data Pribadi & Kontak
            </h3>
            <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
              {[
                ['Tempat, Tanggal Lahir', STUDENT_PROFILE.birthInfo],
                ['Email Institusi', STUDENT_PROFILE.email],
                ['Nomor WhatsApp', STUDENT_PROFILE.phone],
                ['Alamat Domisili', STUDENT_PROFILE.address],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 py-2.5">
                  <span className="text-[#6B7280]">{k}</span>
                  <span className="text-right font-semibold text-[#111111]">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5 rounded-2xl bg-white p-5">
            <h3 className="font-heading text-[15px] font-bold text-[#111111]">
              Informasi Perwalian Akademik
            </h3>
            <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
              {[
                ['Dosen Wali', STUDENT_PROFILE.advisor],
                ['NIP Dosen Wali', STUDENT_PROFILE.advisorNip],
                ['Kurikulum', STUDENT_PROFILE.curriculum],
                ['Batas Beban SKS', '24 SKS (IPS >= 3.50)'],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 py-2.5">
                  <span className="text-[#6B7280]">{k}</span>
                  <span className="text-right font-semibold text-[#111111]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-6">
          <div className="flex flex-col gap-3 rounded-2xl bg-white p-5">
            <h3 className="font-heading text-[15px] font-bold text-[#111111]">
              Dokumen Akademik Resmi
            </h3>
            <div className="flex flex-col divide-y divide-[#F3F4F6]">
              {OFFICIAL_DOCUMENTS.map((doc) => (
                <div key={doc.title} className="flex items-center justify-between gap-3 py-3 text-xs">
                  <div>
                    <p className="font-medium text-[#111111]">{doc.title}</p>
                    <p className="text-[11px] text-[#6B7280]">{doc.meta}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="flex min-h-[36px] items-center gap-1.5 font-semibold text-[#2563EB] hover:underline"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Unduh PDF</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}
