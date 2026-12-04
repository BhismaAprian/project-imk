import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { KRS_COURSES } from '../data/mockData';

export function SchedulePage() {
  return (
    <AppShell
      breadcrumb="Beranda  /  Jadwal Kuliah Mingguan"
      title="Jadwal Perkuliahan Semester Gasal"
    >
      <div className="flex flex-col gap-4">
        {KRS_COURSES.map((item) => (
          <div
            key={item.code}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-[54px] w-[140px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[#EFF6FF]">
                <span className="font-heading text-sm font-bold text-[#2563EB]">{item.day}</span>
                <span className="text-[11px] font-semibold text-[#1E40AF]">{item.time}</span>
              </div>
              <div>
                <h2 className="font-heading text-[15px] font-semibold text-[#111111]">
                  {item.code} — {item.name}
                </h2>
                <p className="mt-0.5 text-[13px] text-[#6B7280]">
                  {item.room} • {item.lecturer}
                </p>
              </div>
            </div>
            <StatusBadge label="Terjadwal" variant="success" />
          </div>
        ))}
      </div>
    </AppShell>
  );
}
