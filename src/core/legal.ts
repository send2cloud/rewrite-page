/** Facts the legal pages share. Change them here, not in the pages. */
export const LEGAL = {
  siteName: 'rewrite.page',
  contactEmail: 'legal@rewrite.page',
  governingLaw: 'Washington State, USA',
  lastUpdated: '28 December 2026',
} as const;

export interface LegalLink {
  to: string;
  label: string;
}

export const LEGAL_LINKS: LegalLink[] = [
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/cookies', label: 'Storage' },
  { to: '/takedown', label: 'Takedown' },
];
