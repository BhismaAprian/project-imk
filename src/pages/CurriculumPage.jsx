import { useMemo, useState } from 'react';
import { BookOpen, GitBranch, Search } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import {
  COURSE_PREREQUISITES,
  CURRICULUM_2025,
  PASSED_COURSE_CODES,
} from '../data/mockData';

export function CurriculumPage() {
  const [activeTab, setActiveTab] = useState('curriculum');
  const [selectedSem, setSelectedSem] = useState('all');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCurriculum = useMemo(() => {
    return CURRICULUM_2025.filter((block) =>
      selectedSem === 'all' ? true : block.semester === Number(selectedSem)
    )
      .map((block) => ({
        ...block,
        courses: block.courses.filter(
          (c) =>
            !normalizedQuery ||
            c.code.toLowerCase().includes(normalizedQuery) ||
            c.name.toLowerCase().includes(normalizedQuery) ||
            c.en.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((block) => block.courses.length > 0);
  }, [selectedSem, normalizedQuery]);

  const filteredPrereqs = useMemo(() => {
    return COURSE_PREREQUISITES.filter((block) =>
      selectedSem === 'all' ? true : block.semester === Number(selectedSem)
    )
      .map((block) => ({
        ...block,
        items: block.items.filter(
          (item) =>
            !normalizedQuery ||
            item.code.toLowerCase().includes(normalizedQuery) ||
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.requires.some(
              (req) =>
                req.code.toLowerCase().includes(normalizedQuery) ||
                req.name.toLowerCase().includes(normalizedQuery)
            )
        ),
      }))
      .filter((block) => block.items.length > 0);
  }, [selectedSem, normalizedQuery]);

  const semesterOptions =
    activeTab === 'curriculum' ? [1, 2, 3, 4, 5, 6, 7, 8] : [2, 3, 4, 5, 6, 7];

  return (
    <AppShell
      breadcrumb="Beranda  /  Kurikulum 2025 & Prasyarat"
      title="Kurikulum & Prasyarat Mata Kuliah"
    >
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white px-6 py-5">
        <div>
          <h2 className="font-heading text-lg font-bold text-[#111111]">
            Kurikulum Program Studi 11111 — S1 Informatika
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7280]">
            Fakultas Sains dan Teknologi Informasi • Tahun Kurikulum: 2025 • Periode Gasal 2026/2027
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusBadge label="Kurikulum 2025" variant="info" />
          <StatusBadge label="8 Semester • 64+ Mata Kuliah" variant="success" />
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-2xl bg-white p-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              setActiveTab('curriculum');
              setSelectedSem('all');
            }}
            className={`flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[13px] transition-colors ${
              activeTab === 'curriculum'
                ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
                : 'bg-[#F9FAFB] font-medium text-[#4B5563] hover:bg-[#F3F4F6]'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            <span>Struktur Kurikulum (Semester 1–8)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('prerequisites');
              setSelectedSem('all');
            }}
            className={`flex h-12 items-center justify-center gap-2 rounded-[10px] px-5 text-[13px] transition-colors ${
              activeTab === 'prerequisites'
                ? 'bg-[#EFF6FF] font-heading font-semibold text-[#2563EB]'
                : 'bg-[#F9FAFB] font-medium text-[#4B5563] hover:bg-[#F3F4F6]'
            }`}
          >
            <GitBranch className="h-4 w-4" />
            <span>Daftar Prasyarat Mata Kuliah</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedSem('all')}
              className={`h-10 rounded-lg px-3.5 text-xs transition-colors ${
                selectedSem === 'all'
                  ? 'bg-[#2563EB] font-semibold text-white'
                  : 'bg-[#F3F4F6] font-medium text-[#4B5563] hover:bg-[#E5E7EB]'
              }`}
            >
              Semua
            </button>
            {semesterOptions.map((sem) => (
              <button
                key={sem}
                type="button"
                onClick={() => setSelectedSem(String(sem))}
                className={`h-10 rounded-lg px-3.5 text-xs transition-colors ${
                  selectedSem === String(sem)
                    ? 'bg-[#2563EB] font-semibold text-white'
                    : 'bg-[#F3F4F6] font-medium text-[#4B5563] hover:bg-[#E5E7EB]'
                }`}
              >
                Sem {sem}
              </button>
            ))}
          </div>

          <div className="flex h-11 w-full items-center gap-2 rounded-[10px] bg-[#F3F4F6] px-3.5 sm:w-[290px]">
            <Search className="h-4 w-4 shrink-0 text-[#6B7280]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kode atau nama mata kuliah..."
              aria-label="Cari kode atau nama mata kuliah"
              className="w-full bg-transparent text-xs text-[#111111] placeholder-[#6B7280] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {activeTab === 'curriculum' ? (
        <section className="flex flex-col gap-4">
          {filteredCurriculum.map((block) => (
            <div key={block.semester} className="flex flex-col gap-3 rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-bold text-[#111111]">
                  Semester {block.semester}
                </h3>
                <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#2563EB]">
                  Total {block.totalSks} SKS • {block.courses.length} Mata Kuliah
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="rounded-lg bg-[#F9FAFB] text-[11px] font-semibold text-[#6B7280]">
                      <th className="px-3.5 py-2.5">Kode</th>
                      <th className="px-3.5 py-2.5">Mata Kuliah (Indonesia / Inggris)</th>
                      <th className="px-3.5 py-2.5">SKS</th>
                      <th className="px-3.5 py-2.5">Status Studi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F4F6] text-xs">
                    {block.courses.map((course) => {
                      const passed = PASSED_COURSE_CODES.includes(course.code);
                      return (
                        <tr key={course.code}>
                          <td className="px-3.5 py-3 font-semibold text-[#111111]">
                            {course.code}
                          </td>
                          <td className="px-3.5 py-3">
                            <p className="font-semibold text-[#111111]">{course.name}</p>
                            <p className="text-[11px] text-[#6B7280]">{course.en}</p>
                          </td>
                          <td className="px-3.5 py-3 font-semibold text-[#111111]">
                            {course.sks} SKS
                          </td>
                          <td className="px-3.5 py-3">
                            <StatusBadge
                              label={passed ? 'Lulus' : 'Belum Diambil'}
                              variant={passed ? 'success' : 'locked'}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <section className="flex flex-col gap-4">
          {filteredPrereqs.map((block) => (
            <div key={block.semester} className="flex flex-col gap-3 rounded-2xl bg-white p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-heading text-base font-bold text-[#111111]">
                  Prasyarat Mata Kuliah — Semester {block.semester}
                </h3>
                <span className="text-xs font-semibold text-[#6B7280]">
                  {block.items.length} Mata Kuliah Bersyarat
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                {block.items.map((item) => {
                  const allMet = item.requires.every((req) =>
                    PASSED_COURSE_CODES.includes(req.code)
                  );
                  return (
                    <div
                      key={item.code}
                      className="flex flex-col justify-between gap-3 rounded-xl bg-[#F9FAFB] p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[11px] font-bold text-[#2563EB]">{item.code}</p>
                          <h4 className="font-heading text-sm font-semibold text-[#111111]">
                            {item.name}
                          </h4>
                        </div>
                        <StatusBadge
                          label={allMet ? 'Prasyarat Terpenuhi' : 'Belum Memenuhi'}
                          variant={allMet ? 'success' : 'warning'}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5 border-t border-[#E5E7EB] pt-2.5">
                        {item.requires.map((req) => {
                          const met = PASSED_COURSE_CODES.includes(req.code);
                          return (
                            <div
                              key={req.code}
                              className="flex flex-wrap items-center justify-between gap-2 text-xs"
                            >
                              <span className="text-[#4B5563]">
                                [Semester {req.sem}] {req.code} - {req.name} (min {req.minGrade})
                              </span>
                              <span
                                className={`font-semibold ${
                                  met ? 'text-[#008A2E]' : 'text-[#B45309]'
                                }`}
                              >
                                {met ? 'Lulus' : 'Belum'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      )}
    </AppShell>
  );
}
