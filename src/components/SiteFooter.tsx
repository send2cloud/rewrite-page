import { Link } from 'react-router-dom';
import { LEGAL_LINKS } from '@/core/legal';
import { cn } from '@/lib/utils';

interface SiteFooterProps {
  /** Optional short notice shown above the links. */
  children?: React.ReactNode;
  className?: string;
}

const SiteFooter = ({ children, className }: SiteFooterProps) => (
  <footer className={cn('text-center text-xs text-muted-foreground space-y-2', className)}>
    {children}
    <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-1">
      {LEGAL_LINKS.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className="px-2 py-2 underline-offset-4 hover:underline hover:text-foreground transition-colors"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  </footer>
);

export default SiteFooter;
