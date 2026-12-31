export function ContactIcon({ type }: { type: 'email' | 'phone' | 'location' | 'linkedin' }) {
  return <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {type === 'email' && <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 7 9 6 9-6" /></>}
    {type === 'phone' && <path d="M8 3H5a2 2 0 0 0-2 2c0 9 7 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2a13 13 0 0 1-6-6l2-2-2-5Z" />}
    {type === 'location' && <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>}
    {type === 'linkedin' && <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 10v7M11 17v-7M11 13a3 3 0 0 1 6 0v4" /><circle cx="7" cy="7" r=".75" fill="currentColor" stroke="none" /></>}
  </svg>;
}
