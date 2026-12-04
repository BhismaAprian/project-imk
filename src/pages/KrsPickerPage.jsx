import { useState } from 'react';
import { CheckCircle2, Users } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { CLASS_PARTICIPANTS, KRS_COURSES } from '../data/mockData';

export function KrsPickerPage() {
  const {
    selectedCourseCodes,
    toggleCourseSelection,
    totalSelectedSks,
    detailCourse,
    setDetailCourse,
    participantsCourse,
    setParticipantsCourse,
    navigate,
  } = useAcademic();
  const [savedBanner, setSavedBanner] = useState(false);

  const selectedCourses = KRS_COURSES.filter((c) => selectedCourseCodes.includes(c.code));

  return (
    <AppShell
      breadcrumb="Beranda  /  Rencana Studi (KRS)  /  Penyusunan KRS"
      title="Penyusunan Rencana Studi (KRS)"
    >
      {/* Top Verified Banner */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#ECFDF5] px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#008A2E]">
          <CheckCircle2 className="h-[18px] w-[18px] shrink-0" />
          <span>
            Seluruh Prasyarat Terpenuhi (UKT Lunas • IPD 4/4 • SIKAP Terencana) — Batas Maksimal:
            24 SKS
          </span>
        </div>
        <span className="font-heading text-[13px] font-bold text-[#008A2E]">
          Terpilih: {totalSelectedSks} / 24 SKS
        </span>
      </section>

      {savedBanner && (
        <div className="rounded-xl bg-[#EFF6FF] px-5 py-3 text-xs font-semibold text-[#2563EB]">
          Rencana Studi ({totalSelectedSks} SKS) berhasil disimpan dan dikirim ke Dosen Wali.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Course Picker */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-[15px] font-bold text-[#111111]">
              Daftar Mata Kuliah Kurikulum 2025 ({KRS_COURSES.length} MK)
            </h2>
            <button
              type="button"
              onClick={() => navigate('kurikulum')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Cek Kurikulum & Prasyarat
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {KRS_COURSES.map((course) => {
              const picked = selectedCourseCodes.includes(course.code);
              return (
                <div
                  key={course.code}
                  className={`flex flex-wrap items-center justify-between gap-3 rounded-xl p-4 transition-colors ${
                    picked ? 'bg-[#EFF6FF]' : 'bg-[#F9FAFB]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setDetailCourse(course)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <p className="font-heading text-[13px] font-semibold text-[#111111] hover:text-[#2563EB]">
                      {course.code} • {course.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#4B5563]">
                      {course.className} • {course.day} {course.time} • {course.room} ({course.sks}{' '}
                      SKS)
                    </p>
                  </button>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setParticipantsCourse(course)}
                      className="flex h-10 items-center gap-1.5 rounded-lg bg-white px-3 text-[11px] font-semibold text-[#2563EB] hover:bg-[#F3F4F6]"
                    >
                      <Users className="h-3.5 w-3.5" />
                      <span>{course.quota}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCourseSelection(course.code)}
                      className="min-h-[44px] flex items-center"
                    >
                      <StatusBadge
                        label={picked ? 'Dipilih' : 'Pilih'}
                        variant={picked ? 'info' : 'locked'}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSavedBanner(true)}
            className="mt-2 h-[50px] w-full rounded-lg bg-[#2563EB] font-heading text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Simpan Rencana Studi ({totalSelectedSks} SKS)
          </button>
        </div>

        {/* Right: Vertical Timeline List */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-[15px] font-bold text-[#111111]">
              Pratinjau Jadwal Terpilih
            </h2>
            <button
              type="button"
              onClick={() => navigate('jadwal')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Jadwal Penuh
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {selectedCourses.map((course) => (
              <div
                key={course.code}
                className="flex items-center gap-3 rounded-[10px] bg-[#F9FAFB] px-3.5 py-3"
              >
                <span className="h-11 w-[3px] shrink-0 rounded-sm bg-[#2563EB]" />
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#2563EB]">
                    {course.day}, {course.time}
                  </p>
                  <p className="font-heading text-[13px] font-semibold text-[#111111]">
                    {course.name} ({course.className})
                  </p>
                  <p className="text-[11px] text-[#008A2E]">
                    {course.room} • Aman (Bebas Bentrok)
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal 5A: Daftar Peserta Kelas */}
      <Modal
        open={Boolean(participantsCourse)}
        onClose={() => setParticipantsCourse(null)}
        title={`Peserta Kelas: ${participantsCourse?.name || ''}`}
        subtitle={`Kapasitas Kuota: ${participantsCourse?.quota || '38/40'} Mahasiswa Terdaftar`}
        maxWidth="max-w-[520px]"
      >
        <div className="flex flex-col divide-y divide-[#F3F4F6]">
          {CLASS_PARTICIPANTS.map((p) => (
            <div key={p.nim} className="flex items-center justify-between py-2.5 text-[13px]">
              <span className="text-[#111111]">
                {p.nim} — {p.name}
              </span>
              <StatusBadge label={p.status} variant="success" />
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setParticipantsCourse(null)}
          className="mt-5 h-12 w-full rounded-lg bg-[#2563EB] font-heading text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          Tutup Daftar Peserta
        </button>
      </Modal>

      {/* Layar 8: Modal Detail Mata Kuliah */}
      <Modal
        open={Boolean(detailCourse)}
        onClose={() => setDetailCourse(null)}
        title={detailCourse ? `${detailCourse.code} — ${detailCourse.name}` : ''}
        subtitle={
          detailCourse
            ? `${detailCourse.sks} SKS • Mata Kuliah Wajib Prodi • Semester 5`
            : ''
        }
        maxWidth="max-w-[720px]"
      >
        {detailCourse && (
          <div className="flex flex-col gap-4">
            <div className="h-px w-full bg-[#E5E7EB]" />
            <p className="text-[13px] leading-relaxed text-[#4B5563]">
              {detailCourse.description}
            </p>

            <div className="flex items-center justify-between rounded-xl border border-[#2563EB] bg-[#EFF6FF] px-4 py-3.5">
              <div>
                <p className="font-heading text-[13px] font-semibold text-[#1E3A8A]">
                  {detailCourse.className} • {detailCourse.day}, {detailCourse.time} •{' '}
                  {detailCourse.room}
                </p>
                <p className="text-xs text-[#2563EB]">
                  Dosen: {detailCourse.lecturer} • Kuota {detailCourse.quota}
                </p>
              </div>
              <StatusBadge label="Terpilih" variant="info" />
            </div>

            <div className="flex items-center justify-between rounded-xl bg-[#F9FAFB] px-4 py-3.5">
              <div>
                <p className="font-heading text-[13px] font-semibold text-[#4B5563]">
                  {detailCourse.altClass.name} • {detailCourse.altClass.schedule}
                </p>
                <p className="text-xs text-[#6B7280]">Dosen: {detailCourse.altClass.lecturer}</p>
              </div>
              <StatusBadge
                label={detailCourse.altClass.full ? 'Penuh (40/40)' : 'Tersedia'}
                variant={detailCourse.altClass.full ? 'error' : 'success'}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="h-12 rounded-lg border border-[#E5E7EB] bg-white px-5 text-[13px] font-semibold text-[#4B5563] hover:bg-[#F9FAFB]"
              >
                Tutup & Kembali ke KRS
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!selectedCourseCodes.includes(detailCourse.code)) {
                    toggleCourseSelection(detailCourse.code);
                  }
                  setDetailCourse(null);
                }}
                className="h-12 rounded-lg bg-[#2563EB] px-6 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
              >
                Pilih {detailCourse.className} ({detailCourse.sks} SKS)
              </button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
