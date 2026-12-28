import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import SiteFooter from '@/components/SiteFooter';
import { LEGAL } from '@/core/legal';

/** Shared shell for every legal page: header, readable column, footer links. */
const LegalLayout = () => (
  <div className="min-h-screen bg-background text-foreground transition-colors">
    <header className="px-4 py-3 flex items-center justify-between border-b border-border">
      <Link
        to="/"
        className="flex items-center gap-2 p-2 -ml-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span className="font-serif font-bold text-foreground">{LEGAL.siteName}</span>
      </Link>
      <ThemeToggle />
    </header>
    <main className="max-w-2xl mx-auto px-5 pt-10 pb-12">
      <Outlet />
    </main>
    <SiteFooter className="pb-10" />
  </div>
);

export default LegalLayout;
