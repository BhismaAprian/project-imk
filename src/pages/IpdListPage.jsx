import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { IPD_COURSES } from '../data/mockData';

export function IpdListPage() {
  const { ipdCompletedIds, isIpdComplete, setActiveIpdCourse, completeAllIpd, navigate } =
    useAcademic();

  const progress = Math.round((ipdCompletedIds.length / IPD_COURSES.length) * 100);

  return (
    <AppShell
      breadcrumb="Beranda  /  Angket IPD & IPM  /  Daftar Mata Kuliah"
      title="Evaluasi Dosen (IPD & IPM)"
    >
      {/* Progress Card */}
      <section className="flex flex-col gap-3 rounded-2xl bg-white px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-[15px] font-bold text-[#111111]">
            Progres Pengisian Kuesioner Semester Lalu
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-[13px] font-bold text-[#2563EB]">
              {ipdCompletedIds.length} dari {IPD_COURSES.length} Mata Kuliah Selesai ({progress}%)
            </span>
            {!isIpdComplete && (
              <button
                type="button"
                onClick={completeAllIpd}
                className="h-9 rounded-lg bg-[#EFF6FF] px-3 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
              >
                Selesaikan Semua (Demo)
              </button>
            )}
          </div>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
          <div
            className={`h-full rounded-full transition-all ${
              isIpdComplete ? 'bg-[#008A2E]' : 'bg-[#2563EB]'
            }`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </section>

      {/* Course List */}
      <section className="flex flex-col gap-3.5">
        {IPD_COURSES.map((course) => {
          const done = ipdCompletedIds.includes(course.code);
          return (
            <div
              key={course.code}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4"
            >
              <div>
                <h3 className="font-heading text-[15px] font-semibold text-[#111111]">
                  {course.code} — {course.name}
                </h3>
                <p className="mt-0.5 text-[13px] text-[#6B7280]">
                  Dosen Pengampu: {course.lecturer}
                </p>
              </div>
              <div className="flex items-center gap-3.5">
                <StatusBadge
                  label={done ? 'Selesai' : 'Belum Diisi'}
                  variant={done ? 'success' : 'error'}
                />
                {!done && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIpdCourse(course);
                      navigate('ipd-form');
                    }}
                    className="h-12 rounded-lg bg-[#2563EB] px-4 font-heading text-[13px] font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    Isi Kuesioner
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </section>
    </AppShell>
  );
}
