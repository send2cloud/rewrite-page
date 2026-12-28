import * as React from 'react';
import { LEGAL } from '@/core/legal';

interface LegalArticleProps {
  title: string;
  children: React.ReactNode;
}

/** One legal document: sets the tab title and renders the text column. */
const LegalArticle = ({ title, children }: LegalArticleProps) => {
  React.useEffect(() => {
    document.title = `${title} — ${LEGAL.siteName}`;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <article className="prose prose-stone dark:prose-invert max-w-none prose-headings:font-serif prose-h1:text-3xl prose-h2:text-xl prose-h2:mt-8">
      <h1>{title}</h1>
      <p className="text-sm text-muted-foreground">Last updated {LEGAL.lastUpdated}</p>
      {children}
    </article>
  );
};

export const ContactEmail = () => <a href={`mailto:${LEGAL.contactEmail}`}>{LEGAL.contactEmail}</a>;

export default LegalArticle;
