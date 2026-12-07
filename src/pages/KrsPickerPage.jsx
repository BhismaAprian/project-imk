import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Printer,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { Modal } from '../components/Modal';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import {
  CLASS_PARTICIPANTS,
  FRS_PERIOD_DATES,
  KRS_COURSES,
  PASSED_COURSE_CODES,
  STUDENT_PROFILE,
} from '../data/mockData';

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
    frsApproved,
    setFrsApproved,
    totalSelectedSks,
    detailCourse,
    setDetailCourse,
    participantsCourse,
    setParticipantsCourse,
    navigate,
  } = useAcademic();

  const [periodTerm, setPeriodTerm] = useState('Gasal');
  const [periodYear, setPeriodYear] = useState('2026');
  const [semesterFilter, setSemesterFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [quickLinkModal, setQuickLinkModal] = useState(null);
  const [savedBanner, setSavedBanner] = useState(false);

  const remainingSks = Math.max(0, STUDENT_PROFILE.maxSks - totalSelectedSks);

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

  const quickLinkInfo = {
    ulang: {
      title: 'MK Harus Diulang',
      body: 'Tidak ada mata kuliah dengan nilai D atau E yang wajib diulang. Seluruh mata kuliah Semester 1–4 lulus dengan minimal nilai BC.',
    },
    wajib: {
      title: 'MK Wajib Diambil (Pergantian Kurikulum 2025)',
      body: 'Seluruh mata kuliah wajib Kurikulum 2025 untuk Semester 1–4 telah terpenuhi. Fokus Semester 5 adalah 6 mata kuliah wajib prodi.',
    },
    prasyarat: {
      title: 'Pengecekan Pelanggaran Prasyarat',
      body: 'Tidak ditemukan pelanggaran prasyarat pada mata kuliah yang sedang diambil pada Formulir Rencana Studi (FRS) aktif.',
    },
    ekivalensi: {
      title: 'Rekapitulasi Ekivalensi Kurikulum',
      body: 'Konversi otomatis mata kuliah Kurikulum 2020 ke Kurikulum 2025 (74 SKS) telah disahkan oleh Koordinator Program Studi S1 Informatika.',
    },
  };

  return (
    <AppShell
      breadcrumb="Proses  /  Formulir Rencana Studi (FRS)"
      title="Formulir Rencana Studi (FRS)"
    >
      {/* Period Dates Strip (familiar from SIAKAD ITK) */}
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EFF6FF] px-5 py-3.5 text-xs">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[#1E3A8A]">
          <span>
            <strong className="font-semibold">Pengisian:</strong> {FRS_PERIOD_DATES.pengisian}
          </span>
          <span>
            <strong className="font-semibold">Perubahan:</strong> {FRS_PERIOD_DATES.perubahan}
          </span>
          <span>
            <strong className="font-semibold">Drop:</strong> {FRS_PERIOD_DATES.drop}
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="flex h-10 items-center gap-2 rounded-lg bg-white px-3.5 font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
        >
          <Printer className="h-4 w-4" />
          <span>FRS Versi Cetak</span>
        </button>
      </section>

      {/* Student FRS Header Card (familiar SIAKAD summary fields, redesigned clean) */}
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="text-[#6B7280]">NIM / Nama</span>
            <span className="font-semibold text-[#111111]">
              {STUDENT_PROFILE.nim} — {STUDENT_PROFILE.name}
            </span>
            <span className="text-[#6B7280]">IPK / IPS Terakhir</span>
            <span className="font-semibold text-[#111111]">
              {STUDENT_PROFILE.ipk} / {STUDENT_PROFILE.ips}
            </span>
            <span className="text-[#6B7280]">Skor SK2PM</span>
            <span className="font-semibold text-[#111111]">{STUDENT_PROFILE.sikapPoints} Poin</span>
            <span className="text-[#6B7280]">Skor IAET</span>
            <span className="font-semibold text-[#111111]">{STUDENT_PROFILE.iaetScore}</span>
          </div>

          <div className="grid grid-cols-2 gap-y-2 text-xs">
            <span className="self-center text-[#6B7280]">Periode FRS</span>
            <div className="flex items-center gap-2">
              <select
                value={periodTerm}
                onChange={(e) => setPeriodTerm(e.target.value)}
                aria-label="Semester Periode"
                className="h-9 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 text-xs font-semibold text-[#111111]"
              >
                <option value="Gasal">Gasal</option>
                <option value="Genap">Genap</option>
                <option value="Pendek">Pendek</option>
              </select>
              <select
                value={periodYear}
                onChange={(e) => setPeriodYear(e.target.value)}
                aria-label="Tahun Periode"
                className="h-9 rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 text-xs font-semibold text-[#111111]"
              >
                <option value="2026">2026</option>
                <option value="2025">2025</option>
                <option value="2024">2024</option>
              </select>
            </div>
            <span className="text-[#6B7280]">Dosen Wali</span>
            <span className="font-semibold text-[#111111]">{STUDENT_PROFILE.advisor}</span>
            <span className="text-[#6B7280]">Batas / Sisa SKS</span>
            <span className="font-semibold text-[#2563EB]">
              {STUDENT_PROFILE.maxSks} / {remainingSks} SKS (Diambil: {totalSelectedSks} SKS)
            </span>
          </div>
        </div>

        {/* Familiar SIAKAD Quick Links */}
        <div className="flex flex-wrap items-center gap-2 border-t border-[#E5E7EB] pt-3 text-xs">
          <span className="font-semibold text-[#6B7280]">Tautan Cepat:</span>
          <button
            type="button"
            onClick={() => setQuickLinkModal(quickLinkInfo.ulang)}
            className="rounded-lg bg-[#F3F4F6] px-3 py-1.5 font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            MK Harus Diulang
          </button>
          <button
            type="button"
            onClick={() => setQuickLinkModal(quickLinkInfo.wajib)}
            className="rounded-lg bg-[#F3F4F6] px-3 py-1.5 font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            MK Wajib Kurikulum
          </button>
          <button
            type="button"
            onClick={() => navigate('kurikulum')}
            className="rounded-lg bg-[#F3F4F6] px-3 py-1.5 font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            MK Belum Diambil
          </button>
          <button
            type="button"
            onClick={() => setQuickLinkModal(quickLinkInfo.prasyarat)}
            className="rounded-lg bg-[#F3F4F6] px-3 py-1.5 font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            Pengambilan Melanggar Prasyarat
          </button>
          <button
            type="button"
            onClick={() => setQuickLinkModal(quickLinkInfo.ekivalensi)}
            className="rounded-lg bg-[#F3F4F6] px-3 py-1.5 font-medium text-[#2563EB] hover:bg-[#EFF6FF]"
          >
            Ekivalensi
          </button>
        </div>
      </section>

      {conflictCodes.size > 0 && (
        <div className="flex items-center gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-5 py-3 text-xs font-semibold text-[#D32F2F]">
          <AlertTriangle className="h-4 w-4 shrink-0" />
          <span>
            Terdeteksi jadwal bentrok pada hari & jam yang sama. Ubah pilihan kelas melalui dropdown
            kelas di bawah.
          </span>
        </div>
      )}

      {savedBanner && (
        <div className="rounded-xl bg-[#ECFDF5] px-5 py-3 text-xs font-semibold text-[#008A2E]">
          Perubahan Formulir Rencana Studi ({totalSelectedSks} SKS) berhasil disimpan.
        </div>
      )}

      {/* Active FRS Table (Parity with SIAKAD list_frs.php) */}
      <section className="flex flex-col gap-3 rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-[15px] font-bold text-[#111111]">
            Daftar Mata Kuliah pada FRS ({periodTerm} {periodYear})
          </h2>
          <button
            type="button"
            onClick={() => navigate('jadwal')}
            className="min-h-[36px] text-xs font-semibold text-[#2563EB] hover:underline"
          >
            Lihat Jadwal Kuliah
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                <th className="px-3.5 py-2.5">Kode</th>
                <th className="px-3.5 py-2.5">Mata Kuliah</th>
                <th className="px-3.5 py-2.5">SKS</th>
                <th className="px-3.5 py-2.5">Kelas</th>
                <th className="px-3.5 py-2.5">Dosen Pengampu</th>
                <th className="px-3.5 py-2.5">Keterangan</th>
                <th className="px-3.5 py-2.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6] text-xs">
              {selectedCourses.map((course) => {
                const hasConflict = conflictCodes.has(course.code);
                return (
                  <tr
                    key={course.code}
                    className={
                      course.isUpperSemester
                        ? 'bg-[#FEF2F2]/70'
                        : hasConflict
                        ? 'bg-[#FFFBEB]'
                        : ''
                    }
                  >
                    <td className="px-3.5 py-3 font-semibold text-[#111111]">{course.code}</td>
                    <td className="px-3.5 py-3 font-medium text-[#111111]">
                      <button
                        type="button"
                        onClick={() => setDetailCourse(course)}
                        className="text-left hover:text-[#2563EB] hover:underline"
                      >
                        {course.name}
                      </button>
                    </td>
                    <td className="px-3.5 py-3 font-semibold text-[#111111]">{course.sks}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{course.activeSlot.className}</td>
                    <td className="px-3.5 py-3 text-[#4B5563]">{course.activeSlot.lecturer}</td>
                    <td className="px-3.5 py-3">
                      {hasConflict ? (
                        <StatusBadge label="Bentrok Jadwal" variant="error" />
                      ) : course.isUpperSemester ? (
                        <StatusBadge label="Semester Atas" variant="error" />
                      ) : (
                        <StatusBadge label="Sesuai Semester" variant="success" />
                      )}
                    </td>
                    <td className="px-3.5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          toggleCourseSelection(course.code);
                          setFrsApproved(false);
                        }}
                        aria-label={`Drop ${course.name}`}
                        className="inline-flex h-9 items-center gap-1 rounded-lg px-2.5 text-xs font-semibold text-[#D32F2F] hover:bg-[#FEF2F2]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Drop</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-[#F9FAFB] font-heading text-xs font-bold text-[#111111]">
                <td colSpan={2} className="px-3.5 py-3 text-right">
                  Total SKS Diambil
                </td>
                <td className="px-3.5 py-3 text-[#2563EB]">{totalSelectedSks} SKS</td>
                <td colSpan={4} className="px-3.5 py-3 font-sans font-medium text-[#6B7280]">
                  Sisa kuota SKS yang masih dapat diambil: {remainingSks} SKS
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Legend & Approval Status Banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs text-[#4B5563]">
            <span className="inline-block h-3.5 w-6 rounded bg-[#FECACA] border border-[#D32F2F]/40" />
            <span>Keterangan: Mahasiswa mengambil mata kuliah semester atas</span>
          </div>
          <div
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold ${
              frsApproved
                ? 'border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]'
                : 'border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              {frsApproved
                ? 'PERSETUJUAN DOSEN WALI TELAH DILAKUKAN'
                : 'MENUNGGU PERSETUJUAN DOSEN WALI'}
            </span>
          </div>
        </div>
      </section>

      {/* Course Picker (Kurikulum 2025 with Selects) */}
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-[15px] font-bold text-[#111111]">
            Tambah / Ubah Kelas Mata Kuliah (Kurikulum 2025)
          </h2>
          <button
            type="button"
            onClick={() => {
              setSavedBanner(true);
              setFrsApproved(true);
            }}
            className="h-11 rounded-lg bg-[#2563EB] px-5 font-heading text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Simpan Perubahan FRS ({totalSelectedSks} SKS)
          </button>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <div className="flex h-11 items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3">
            <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode / MK / dosen..."
              aria-label="Cari mata kuliah FRS"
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
            <option value="6">Semester 6 (Semester Atas)</option>
            <option value="7">Semester 7 (Semester Atas / Pilihan)</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter Status Kelayakan"
            className="h-11 rounded-[10px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 text-xs font-medium text-[#111111] focus:border-[#2563EB] focus:outline-none"
          >
            <option value="all">Semua Status Prasyarat</option>
            <option value="eligible">Prasyarat Terpenuhi</option>
            <option value="picked">Sudah Diambil ({selectedCourseCodes.length})</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {filteredCourses.map((course) => {
            const picked = selectedCourseCodes.includes(course.code);
            const classKey = selectedClassMap[course.code] || 'main';
            const slot = getActiveSlot(course, classKey);
            const prereqMet = course.prerequisites.every((p) => PASSED_COURSE_CODES.includes(p));

            return (
              <div
                key={course.code}
                className={`flex flex-col justify-between gap-3 rounded-xl p-4 ${
                  picked ? 'bg-[#EFF6FF]' : 'bg-[#F9FAFB]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setDetailCourse(course)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-white px-2 py-0.5 text-[10px] font-bold text-[#2563EB]">
                        Sem {course.semester}
                      </span>
                      <span className="font-heading text-[13px] font-semibold text-[#111111]">
                        {course.code} — {course.name}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-[#4B5563]">
                      {slot.day} {slot.time} • {slot.room} • {course.sks} SKS • {slot.lecturer}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      toggleCourseSelection(course.code);
                      setFrsApproved(false);
                    }}
                    className="flex min-h-[36px] items-center"
                  >
                    <StatusBadge
                      label={picked ? 'Diambil' : prereqMet ? 'Ambil MK' : 'Prasyarat Kurang'}
                      variant={picked ? 'info' : prereqMet ? 'locked' : 'warning'}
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
                      className="h-9 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-xs font-medium text-[#111111]"
                    >
                      <option value="main">
                        Kelas {course.className} ({course.day}, {course.time})
                      </option>
                      <option value="alt" disabled={course.altClass.full}>
                        Kelas {course.altClass.name} ({course.altClass.day}, {course.altClass.time})
                        {course.altClass.full ? ' — Penuh' : ''}
                      </option>
                    </select>
                  </div>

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
            );
          })}
        </div>
      </section>

      <Modal
        open={Boolean(quickLinkModal)}
        onClose={() => setQuickLinkModal(null)}
        title={quickLinkModal?.title || ''}
        maxWidth="max-w-[520px]"
      >
        <p className="text-[13px] leading-relaxed text-[#4B5563]">{quickLinkModal?.body}</p>
        <button
          type="button"
          onClick={() => setQuickLinkModal(null)}
          className="mt-5 h-12 w-full rounded-lg bg-[#2563EB] font-heading text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          Mengerti
        </button>
      </Modal>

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
                  Kelas {detailCourse.className} • {detailCourse.day}, {detailCourse.time} •{' '}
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
                  Kelas {detailCourse.altClass.name} • {detailCourse.altClass.schedule}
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
                Tutup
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
                Ambil Kelas {detailCourse.className} ({detailCourse.sks} SKS)
              </button>
            </div>
          </div>
        )}
      </Modal>
    </AppShell>
  );
}
