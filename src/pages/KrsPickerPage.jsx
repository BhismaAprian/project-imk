import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, Users } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { CLASS_PARTICIPANTS, KRS_COURSES, PASSED_COURSE_CODES } from '../data/mockData';

function getActiveSlot(course, classKey) {
  if (classKey === 'alt' && !course.altClass.full) {
    return {
      className: course.altClass.name,
      day: course.altClass.day,
      time: course.altClass.time,
      room: course.altClass.room,
      lecturer: course.altClass.lecturer,
    };
  }
  return {
    className: course.className,
    day: course.day,
    time: course.time,
    room: course.room,
    lecturer: course.lecturer,
  };
}

export function KrsPickerPage() {
  const {
    selectedCourseCodes,
    toggleCourseSelection,
    selectedClassMap,
    setCourseClass,
    totalSelectedSks,
    detailCourse,
    setDetailCourse,
    participantsCourse,
    setParticipantsCourse,
    navigate,
  } = useAcademic();

  const [semesterFilter, setSemesterFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);

  const selectedCourses = useMemo(
    () =>
      KRS_COURSES.filter((c) => selectedCourseCodes.includes(c.code)).map((c) => ({
        ...c,
        activeSlot: getActiveSlot(c, selectedClassMap[c.code] || 'main'),
      })),
    [selectedCourseCodes, selectedClassMap]
  );

  // Detect schedule conflicts among currently selected courses
  const conflictCodes = useMemo(() => {
    const conflicts = new Set();
    for (let i = 0; i < selectedCourses.length; i++) {
      for (let j = i + 1; j < selectedCourses.length; j++) {
        const a = selectedCourses[i].activeSlot;
        const b = selectedCourses[j].activeSlot;
        if (a.day === b.day && a.time === b.time) {
          conflicts.add(selectedCourses[i].code);
          conflicts.add(selectedCourses[j].code);
        }
      }
    }
    return conflicts;
  }, [selectedCourses]);

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return KRS_COURSES.filter((course) => {
      if (semesterFilter !== 'all' && course.semester !== Number(semesterFilter)) return false;
      const prereqMet = course.prerequisites.every((p) => PASSED_COURSE_CODES.includes(p));
      if (statusFilter === 'eligible' && !prereqMet) return false;
      if (statusFilter === 'picked' && !selectedCourseCodes.includes(course.code)) return false;
      if (
        q &&
        !course.code.toLowerCase().includes(q) &&
        !course.name.toLowerCase().includes(q) &&
        !course.lecturer.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [semesterFilter, statusFilter, query, selectedCourseCodes]);

  return (
    <AppShell
      breadcrumb="Beranda  /  Rencana Studi (KRS)  /  Penyusunan KRS"
      title="Penyusunan Rencana Studi (KRS)"
    >
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#ECFDF5] px-5 py-3.5">
        <div className="flex items-center gap-2.5 text-[13px] font-semibold text-[#008A2E]">
          <CheckCircle2 className="h-[18px] w-[18px] shrink-0" />
          <span>
            Prasyarat KRS Terpenuhi (Kurikulum 2025) — Batas Beban Maksimal: 24 SKS
          </span>
        </div>
        <span className="font-heading text-[13px] font-bold text-[#008A2E]">
          Terpilih: {totalSelectedSks} / 24 SKS
        </span>
      </section>

      {conflictCodes.size > 0 && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-5 py-3 text-xs font-semibold text-[#D32F2F]">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            Terdeteksi jadwal bentrok pada hari & jam yang sama. Ubah pilihan kelas melalui dropdown
            kelas.
          </span>
        </div>
      )}

      {savedBanner && (
        <div className="rounded-xl bg-[#EFF6FF] px-5 py-3 text-xs font-semibold text-[#2563EB]">
          Rencana Studi ({totalSelectedSks} SKS) berhasil disimpan dan dikirim ke Dosen Wali.
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-[15px] font-bold text-[#111111]">
              Pilih Mata Kuliah Kurikulum 2025 ({filteredCourses.length} MK)
            </h2>
            <button
              type="button"
              onClick={() => navigate('kurikulum')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Lihat Struktur Kurikulum
            </button>
          </div>

          {/* Filter & Select Bar */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="flex h-11 items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3">
              <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari kode / MK / dosen..."
                aria-label="Cari mata kuliah KRS"
                className="w-full bg-transparent text-xs text-[#111111] placeholder-[#6B7280] focus:outline-none"
              />
            </div>

            <select
              value={semesterFilter}
              onChange={(e) => setSemesterFilter(e.target.value)}
              aria-label="Filter Semester Kurikulum"
              className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-medium text-[#111111] focus:border-[#2563EB] focus:outline-none"
            >
              <option value="all">Semua Semester (5–7)</option>
              <option value="5">Semester 5 (Wajib Prodi)</option>
              <option value="6">Semester 6 (Pilihan)</option>
              <option value="7">Semester 7 (Spesialisasi)</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter Status Kelayakan"
              className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-medium text-[#111111] focus:border-[#2563EB] focus:outline-none"
            >
              <option value="all">Semua Status Prasyarat</option>
              <option value="eligible">Prasyarat Terpenuhi</option>
              <option value="picked">Sudah Dipilih ({selectedCourseCodes.length})</option>
            </select>
          </div>

          {/* Course List */}
          <div className="flex flex-col gap-3">
            {filteredCourses.map((course) => {
              const picked = selectedCourseCodes.includes(course.code);
              const classKey = selectedClassMap[course.code] || 'main';
              const slot = getActiveSlot(course, classKey);
              const prereqMet = course.prerequisites.every((p) => PASSED_COURSE_CODES.includes(p));
              const hasConflict = conflictCodes.has(course.code);

              return (
                <div
                  key={course.code}
                  className={`flex flex-col gap-3 rounded-xl p-4 transition-colors ${
                    hasConflict
                      ? 'border border-[#FECACA] bg-[#FEF2F2]'
                      : picked
                      ? 'bg-[#EFF6FF]'
                      : 'bg-[#F9FAFB]'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setDetailCourse(course)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#2563EB]">
                          Sem {course.semester}
                        </span>
                        <span className="font-heading text-[13px] font-semibold text-[#111111] hover:text-[#2563EB]">
                          {course.code} • {course.name}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#4B5563]">
                        {slot.day} {slot.time} • {slot.room} • {course.sks} SKS • {slot.lecturer}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCourseSelection(course.code)}
                      className="flex min-h-[40px] items-center"
                    >
                      <StatusBadge
                        label={picked ? 'Dipilih' : prereqMet ? 'Pilih MK' : 'Prasyarat Kurang'}
                        variant={
                          hasConflict ? 'error' : picked ? 'info' : prereqMet ? 'locked' : 'warning'
                        }
                      />
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E7EB]/70 pt-2.5">
                    <div className="flex items-center gap-2">
                      <label
                        htmlFor={`class-select-${course.code}`}
                        className="text-[11px] font-semibold text-[#4B5563]"
                      >
                        Kelas:
                      </label>
                      <select
                        id={`class-select-${course.code}`}
                        value={classKey}
                        onChange={(e) => setCourseClass(course.code, e.target.value)}
                        className="h-9 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-medium text-[#111111] focus:border-[#2563EB] focus:outline-none"
                      >
                        <option value="main">
                          {course.className} ({course.day}, {course.time})
                        </option>
                        <option value="alt" disabled={course.altClass.full}>
                          {course.altClass.name} ({course.altClass.day}, {course.altClass.time})
                          {course.altClass.full ? ' — Penuh' : ''}
                        </option>
                      </select>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setParticipantsCourse(course)}
                        className="flex h-9 items-center gap-1.5 rounded-lg bg-white px-2.5 text-[11px] font-semibold text-[#2563EB] hover:bg-[#F3F4F6]"
                      >
                        <Users className="h-3.5 w-3.5" />
                        <span>{course.quota}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setSavedBanner(true)}
            className="mt-1 h-[50px] w-full rounded-lg bg-[#2563EB] font-heading text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Simpan Rencana Studi ({totalSelectedSks} SKS)
          </button>
        </div>

        {/* Right: Vertical Timeline List */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-[15px] font-bold text-[#111111]">
              Pratinjau Jadwal Terpilih ({selectedCourses.length})
            </h2>
            <button
              type="button"
              onClick={() => navigate('jadwal')}
              className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
            >
              Buka Jadwal Lengkap
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {selectedCourses.map((course) => {
              const hasConflict = conflictCodes.has(course.code);
              return (
                <div
                  key={course.code}
                  className={`flex items-center gap-3 rounded-[10px] px-3.5 py-3 ${
                    hasConflict ? 'bg-[#FEF2F2]' : 'bg-[#F9FAFB]'
                  }`}
                >
                  <span
                    className={`h-11 w-[3px] shrink-0 rounded-sm ${
                      hasConflict ? 'bg-[#D32F2F]' : 'bg-[#2563EB]'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-[11px] font-bold ${
                        hasConflict ? 'text-[#D32F2F]' : 'text-[#2563EB]'
                      }`}
                    >
                      {course.activeSlot.day}, {course.activeSlot.time}
                    </p>
                    <p className="truncate font-heading text-[13px] font-semibold text-[#111111]">
                      {course.name} ({course.activeSlot.className})
                    </p>
                    <p
                      className={`text-[11px] ${
                        hasConflict ? 'font-semibold text-[#D32F2F]' : 'text-[#008A2E]'
                      }`}
                    >
                      {course.activeSlot.room} •{' '}
                      {hasConflict ? 'Bentrok Jadwal' : 'Aman (Bebas Bentrok)'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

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

      <Modal
        open={Boolean(detailCourse)}
        onClose={() => setDetailCourse(null)}
        title={detailCourse ? `${detailCourse.code} — ${detailCourse.name}` : ''}
        subtitle={
          detailCourse
            ? `${detailCourse.sks} SKS • Kurikulum 2025 • Semester ${detailCourse.semester}`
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
              <StatusBadge label="Kelas Utama" variant="info" />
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
