import { useState } from 'react';
import { AppShell } from '../components/AppShell';
import { StatusBadge } from '../components/StatusBadge';
import { ANNOUNCEMENTS } from '../data/mockData';

const CATEGORIES = ['Semua (4)', 'Akademik & KRS', 'MBKM', 'Keuangan UKT'];

export function AnnouncementsPage() {
  const [selectedCat, setSelectedCat] = useState('Semua (4)');

  const filtered =
    selectedCat === 'Semua (4)'
      ? ANNOUNCEMENTS
      : ANNOUNCEMENTS.filter((item) => item.category === selectedCat);

  return (
    <AppShell
      breadcrumb="Beranda  /  Papan Pengumuman Kampus"
      title="Pengumuman & Informasi Akademik"
    >
      <div className="flex flex-wrap gap-2.5">
        {CATEGORIES.map((cat) => {
          const active = selectedCat === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`h-11 rounded-lg px-4 text-[13px] transition-colors ${
                active
                  ? 'bg-[#EFF6FF] font-semibold text-[#2563EB]'
                  : 'bg-white font-medium text-[#4B5563] hover:bg-[#F3F4F6]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-4">
        {filtered.map((item) => (
          <article key={item.id} className="flex flex-col gap-2.5 rounded-2xl bg-white px-6 py-5">
            <div className="flex items-center justify-between gap-2">
              <StatusBadge label={item.category} variant={item.variant} />
              <span className="text-xs font-medium text-[#6B7280]">{item.date}</span>
            </div>
            <h2 className="font-heading text-base font-bold text-[#111111]">{item.title}</h2>
            <p className="text-[13px] leading-relaxed text-[#4B5563]">{item.body}</p>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
