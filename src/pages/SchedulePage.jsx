import { useMemo, useState } from 'react';
import { Calendar, Clock, LayoutGrid, List, MapPin, User } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { useAcademic } from '../context/AcademicContext';
import { KRS_COURSES } from '../data/mockData';

const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

export function SchedulePage() {
  const { selectedCourseCodes, selectedClassMap, totalSelectedSks, navigate } = useAcademic();
  const [viewMode, setViewMode] = useState('grid');
  const [dayFilter, setDayFilter] = useState('all');

  const activeSchedule = useMemo(() => {
    const list = KRS_COURSES.filter((c) => selectedCourseCodes.includes(c.code));
    const source = list.length > 0 ? list : KRS_COURSES.slice(0, 5);
    return source.map((course) => {
      const classKey = selectedClassMap[course.code] || 'main';
      if (classKey === 'alt' && !course.altClass.full) {
        return {
          ...course,
          activeClass: course.altClass.name,
          activeDay: course.altClass.day,
          activeTime: course.altClass.time,
          activeRoom: course.altClass.room,
          activeLecturer: course.altClass.lecturer,
        };
      }
      return {
        ...course,
        activeClass: course.className,
        activeDay: course.day,
        activeTime: course.time,
        activeRoom: course.room,
        activeLecturer: course.lecturer,
      };
    });
  }, [selectedCourseCodes, selectedClassMap]);

  const filteredList = useMemo(() => {
    if (dayFilter === 'all') return activeSchedule;
    return activeSchedule.filter((item) => item.activeDay === dayFilter);
  }, [activeSchedule, dayFilter]);

  return (
    <AppShell
      breadcrumb="Beranda  /  Jadwal Kuliah Mingguan"
      title="Jadwal Perkuliahan Semester Gasal"
    >
      {/* Top Summary & Controls */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="text-[11px] font-medium text-[#6B7280]">Total Mata Kuliah</p>
            <p className="font-heading text-lg font-bold text-[#111111]">
              {activeSchedule.length} MK ({totalSelectedSks} SKS)
            </p>
          </div>
          <div className="h-8 w-px bg-[#E5E7EB]" />
          <div>
            <p className="text-[11px] font-medium text-[#6B7280]">Periode Perkuliahan</p>
            <p className="font-heading text-sm font-semibold text-[#2563EB]">
              Senin – Jumat • 08:00 – 16:00 WITA
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex rounded-xl bg-[#F3F4F6] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                viewMode === 'grid' ? 'bg-white text-[#2563EB]' : 'text-[#4B5563]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Grid Mingguan</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors ${
                viewMode === 'list' ? 'bg-white text-[#2563EB]' : 'text-[#4B5563]'
              }`}
            >
              <List className="h-3.5 w-3.5" />
              <span>Daftar Harian</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('krs')}
            className="h-11 rounded-lg bg-[#EFF6FF] px-4 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
          >
            Ubah di KRS
          </button>
        </div>
      </section>

      {viewMode === 'grid' ? (
        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
          {DAYS.map((day) => {
            const items = activeSchedule.filter((item) => item.activeDay === day);
            return (
              <div key={day} className="flex flex-col gap-3 rounded-2xl bg-white p-4">
                <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2.5">
                  <span className="font-heading text-sm font-bold text-[#111111]">{day}</span>
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
                    {items.length} MK
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-[#FAFAFA] p-6 text-center">
                    <Calendar className="h-5 w-5 text-[#9CA3AF]" />
                    <p className="mt-2 text-xs font-medium text-[#6B7280]">Tidak ada kelas</p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2.5">
                    {items.map((item) => (
                      <div
                        key={item.code}
                        className="flex flex-col gap-1.5 rounded-xl border-l-[3px] border-[#2563EB] bg-[#F9FAFB] p-3"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#2563EB]">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{item.activeTime}</span>
                        </div>
                        <p className="font-heading text-[13px] font-semibold leading-snug text-[#111111]">
                          {item.name}
                        </p>
                        <p className="text-[11px] font-medium text-[#4B5563]">
                          {item.code} • {item.activeClass} ({item.sks} SKS)
                        </p>
                        <div className="mt-1 flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{item.activeRoom}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                          <User className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{item.activeLecturer}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      ) : (
        <section className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDayFilter('all')}
              className={`h-10 rounded-lg px-3.5 text-xs font-semibold ${
                dayFilter === 'all' ? 'bg-[#2563EB] text-white' : 'bg-white text-[#4B5563]'
              }`}
            >
              Semua Hari
            </button>
            {DAYS.map((day) => (
              <button
                key={day}
                type="button"
                onClick={() => setDayFilter(day)}
                className={`h-10 rounded-lg px-3.5 text-xs font-semibold ${
                  dayFilter === day ? 'bg-[#2563EB] text-white' : 'bg-white text-[#4B5563]'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            {filteredList.map((item) => (
              <div
                key={item.code}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-[54px] w-[140px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[#EFF6FF]">
                    <span className="font-heading text-sm font-bold text-[#2563EB]">
                      {item.activeDay}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1E40AF]">
                      {item.activeTime}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-heading text-[15px] font-semibold text-[#111111]">
                      {item.code} — {item.name} ({item.activeClass})
                    </h2>
                    <p className="mt-0.5 text-[13px] text-[#6B7280]">
                      {item.activeRoom} • {item.activeLecturer} • {item.sks} SKS
                    </p>
                  </div>
                </div>
                <StatusBadge label="Terjadwal" variant="success" />
              </div>
            ))}
          </div>
        </section>
      )}
    </AppShell>
  );
}
