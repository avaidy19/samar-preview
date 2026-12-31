import { Arrow } from './Arrow';

export function getGoogleFormLinks(url: string) {
  try {
    const form = new URL(url);
    if (form.protocol !== 'https:' || form.hostname !== 'docs.google.com' || !/^\/forms\/d\/(?:e\/)?[^/]+\/viewform$/.test(form.pathname)) return null;
    form.searchParams.delete('embedded');
    const publicUrl = form.toString();
    form.searchParams.set('embedded', 'true');
    return { publicUrl, embedUrl: form.toString() };
  } catch { return null; }
}

export function GoogleEnquiryForm({ url }: { url: string }) {
  const links = getGoogleFormLinks(url);
  if (!links) return <a className="button contact-enquiry" href="mailto:info@samarinstruments.com?subject=Research%20enquiry">Email your enquiry <Arrow /></a>;
  return <section className="enquiry-panel" aria-labelledby="enquiry-title">
    <h2 id="enquiry-title">Send an enquiry</h2>
    <iframe className="google-form" title="Samar Instruments enquiry form" src={links.embedUrl} />
    <a className="form-alternative" href={links.publicUrl} target="_blank" rel="noopener noreferrer">Open in Google Forms <Arrow /></a>
  </section>;
}
