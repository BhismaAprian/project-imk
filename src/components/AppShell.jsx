import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { TopHeader } from './TopHeader';

export function AppShell({ breadcrumb, title, children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-[#FAFAFA] text-[#111111]">
      <Sidebar mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          breadcrumb={breadcrumb}
          title={title}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />
        <main className="flex-1 px-4 py-5 sm:px-7 sm:py-6">
          <div className="mx-auto flex w-full max-w-[1180px] flex-col gap-5">{children}</div>
        </main>
      </div>
    </div>
  );
}
