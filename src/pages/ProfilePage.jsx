import { useState } from 'react';
import { Download, Pencil, Save, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { OFFICIAL_DOCUMENTS, STUDENT_PROFILE } from '../data/mockData';

const TABS = [
  { id: 'biodata', label: 'Biodata' },
  { id: 'akademik', label: 'Akademik' },
  { id: 'pekerjaan', label: 'Pekerjaan Mahasiswa' },
  { id: 'orangtua', label: 'Orang Tua' },
  { id: 'wali', label: 'Wali' },
  { id: 'vaksin', label: 'Data Vaksin' },
  { id: 'riwayat', label: 'Riwayat Perubahan Data' },
];

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState('biodata');
  const [isEditing, setIsEditing] = useState(false);
  const [phone, setPhone] = useState(STUDENT_PROFILE.phone);
  const [address, setAddress] = useState(STUDENT_PROFILE.address);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    setSavedNotice(true);
  };

  const handleCancel = () => {
    setPhone(STUDENT_PROFILE.phone);
    setAddress(STUDENT_PROFILE.address);
    setIsEditing(false);
  };

  return (
    <AppShell breadcrumb="Data  /  Biodata Mahasiswa" title="Biodata & Profil Mahasiswa">
      {/* Hero Profile + Action Bar (Sunting / Simpan / Batalkan) */}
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

        <div className="flex flex-wrap items-center gap-2.5">
          <StatusBadge label="Mahasiswa Aktif" variant="success" />
          {!isEditing ? (
            <button
              type="button"
              onClick={() => {
                setSavedNotice(false);
                setIsEditing(true);
              }}
              className="flex h-11 items-center gap-2 rounded-lg bg-[#EFF6FF] px-4 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
            >
              <Pencil className="h-3.5 w-3.5" />
              <span>Sunting Biodata</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="flex h-11 items-center gap-2 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
              >
                <Save className="h-3.5 w-3.5" />
                <span>Simpan</span>
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="flex h-11 items-center gap-2 rounded-lg border border-[#E5E7EB] bg-white px-4 text-xs font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
              >
                <X className="h-3.5 w-3.5" />
                <span>Batalkan</span>
              </button>
            </>
          )}
        </div>
      </section>

      {savedNotice && (
        <div className="rounded-xl bg-[#ECFDF5] px-5 py-3 text-xs font-semibold text-[#008A2E]">
          Perubahan biodata kontak berhasil disimpan dan tercatat pada Riwayat Perubahan Data.
        </div>
      )}

      {/* Familiar 7-Tab SIAKAD Biodata Navigation */}
      <div className="flex flex-wrap gap-2 rounded-2xl bg-white p-3">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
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

      {/* Tab Content + Official Documents */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-6 lg:col-span-8">
          {activeTab === 'biodata' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Informasi Pribadi & Kontak (Data Dummy)
              </h3>
              <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
                {[
                  ['NIK (Dummy)', STUDENT_PROFILE.nik],
                  ['Tempat, Tanggal Lahir', STUDENT_PROFILE.birthInfo],
                  ['Jenis Kelamin', STUDENT_PROFILE.gender],
                  ['Agama', STUDENT_PROFILE.religion],
                  ['Email Institusi', STUDENT_PROFILE.email],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
                    <span className="text-[#6B7280]">{k}</span>
                    <span className="font-semibold text-[#111111]">{v}</span>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span className="text-[#6B7280]">Nomor WhatsApp</span>
                  {isEditing ? (
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="h-10 w-full max-w-[260px] rounded-lg border border-[#2563EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
                    />
                  ) : (
                    <span className="font-semibold text-[#111111]">{phone}</span>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 py-3">
                  <span className="text-[#6B7280]">Alamat Domisili</span>
                  {isEditing ? (
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="h-10 w-full max-w-[340px] rounded-lg border border-[#2563EB] bg-[#F9FAFB] px-3 text-xs font-semibold text-[#111111]"
                    />
                  ) : (
                    <span className="font-semibold text-[#111111]">{address}</span>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'akademik' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Data Akademik & Perwalian
              </h3>
              <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
                {[
                  ['Fakultas', STUDENT_PROFILE.faculty],
                  ['Program Studi', STUDENT_PROFILE.program],
                  ['Jalur Penerimaan', STUDENT_PROFILE.entryPath],
                  ['NISN (Dummy)', STUDENT_PROFILE.nisn],
                  ['Besaran UKT', `${STUDENT_PROFILE.uktNominal} (${STUDENT_PROFILE.uktGroup})`],
                  ['Dosen Wali', STUDENT_PROFILE.advisor],
                  ['NIP Dosen Wali', STUDENT_PROFILE.advisorNip],
                  ['Kurikulum Aktif', STUDENT_PROFILE.curriculum],
                  ['Batas Beban SKS', `${STUDENT_PROFILE.maxSks} SKS`],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
                    <span className="text-[#6B7280]">{k}</span>
                    <span className="font-semibold text-[#111111]">{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'pekerjaan' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Pekerjaan Mahasiswa
              </h3>
              <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
                {[
                  ['Status Pekerjaan', STUDENT_PROFILE.work.status],
                  ['Instansi / Perusahaan', STUDENT_PROFILE.work.company],
                  ['Peran di Kampus', STUDENT_PROFILE.work.role],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
                    <span className="text-[#6B7280]">{k}</span>
                    <span className="font-semibold text-[#111111]">{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'orangtua' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Informasi Orang Tua (Data Dummy)
              </h3>
              <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
                {[
                  ['No. Kartu Keluarga (Dummy)', STUDENT_PROFILE.parents.kkNumber],
                  ['Nama Ayah', STUDENT_PROFILE.parents.fatherName],
                  ['Pekerjaan / Telepon Ayah', `${STUDENT_PROFILE.parents.fatherJob} • ${STUDENT_PROFILE.parents.fatherPhone}`],
                  ['Pendapatan Ayah', STUDENT_PROFILE.parents.fatherIncome],
                  ['Nama Ibu', STUDENT_PROFILE.parents.motherName],
                  ['Pekerjaan / Telepon Ibu', `${STUDENT_PROFILE.parents.motherJob} • ${STUDENT_PROFILE.parents.motherPhone}`],
                  ['Pendapatan Ibu', STUDENT_PROFILE.parents.motherIncome],
                  ['Alamat Orang Tua', STUDENT_PROFILE.parents.address],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
                    <span className="text-[#6B7280]">{k}</span>
                    <span className="font-semibold text-[#111111]">{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'wali' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Data Wali Mahasiswa
              </h3>
              <div className="flex flex-col divide-y divide-[#F3F4F6] text-xs">
                {[
                  ['Nama Wali', STUDENT_PROFILE.guardian.name],
                  ['Hubungan Keluarga', STUDENT_PROFILE.guardian.relation],
                  ['Nomor Telepon', STUDENT_PROFILE.guardian.phone],
                  ['Alamat Wali', STUDENT_PROFILE.guardian.address],
                ].map(([k, v]) => (
                  <div key={k} className="flex flex-wrap justify-between gap-2 py-3">
                    <span className="text-[#6B7280]">{k}</span>
                    <span className="font-semibold text-[#111111]">{v}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'vaksin' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Riwayat Vaksinasi Mahasiswa
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                      <th className="px-3.5 py-2.5">Tahap</th>
                      <th className="px-3.5 py-2.5">Jenis Vaksin</th>
                      <th className="px-3.5 py-2.5">Tanggal</th>
                      <th className="px-3.5 py-2.5">Lokasi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {STUDENT_PROFILE.vaccine.map((v) => (
                      <tr key={v.dose}>
                        <td className="px-3.5 py-3 font-semibold text-[#111111]">{v.dose}</td>
                        <td className="px-3.5 py-3 text-[#4B5563]">{v.type}</td>
                        <td className="px-3.5 py-3 text-[#4B5563]">{v.date}</td>
                        <td className="px-3.5 py-3 text-[#4B5563]">{v.location}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {activeTab === 'riwayat' && (
            <>
              <h3 className="font-heading text-[15px] font-bold text-[#111111]">
                Riwayat Perubahan Data PDDIKTI
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                      <th className="px-3.5 py-2.5">No</th>
                      <th className="px-3.5 py-2.5">Periode</th>
                      <th className="px-3.5 py-2.5">Kolom Data</th>
                      <th className="px-3.5 py-2.5">Data Lama</th>
                      <th className="px-3.5 py-2.5">Data Baru</th>
                      <th className="px-3.5 py-2.5">Waktu Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6]">
                    {STUDENT_PROFILE.changeHistory.map((h) => (
                      <tr key={h.no}>
                        <td className="px-3.5 py-3 text-[#6B7280]">{h.no}</td>
                        <td className="px-3.5 py-3 font-medium text-[#111111]">{h.period}</td>
                        <td className="px-3.5 py-3 font-semibold text-[#111111]">{h.field}</td>
                        <td className="px-3.5 py-3 text-[#6B7280]">{h.oldVal}</td>
                        <td className="px-3.5 py-3 font-semibold text-[#008A2E]">{h.newVal}</td>
                        <td className="px-3.5 py-3 text-[#6B7280]">{h.updatedAt}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>

        <div className="flex flex-col gap-3 rounded-2xl bg-white p-6 lg:col-span-4">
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
                  className="flex min-h-[36px] shrink-0 items-center gap-1.5 font-semibold text-[#2563EB] hover:underline"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
