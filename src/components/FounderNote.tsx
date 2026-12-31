export function FounderNote() {
  return <section className="founder-note" aria-labelledby="founder-note-title">
    <img className="founder-portrait" src={`${import.meta.env.BASE_URL}images/samar-founder.jpeg`} alt="Founder of Samar Instruments" width="433" height="433" loading="lazy" />
    <div className="founder-note-copy">
      <h2 id="founder-note-title">A note from our founder</h2>
      <blockquote>
        <p>I started SAMAR during the pandemic. With more than three decades of experience, I am keen to offer our customers a range of new products and after-sales services, going the extra mile to find solutions for you.</p>
        <p>SAMAR will also provide young entrepreneurs with a platform to start their careers, offering mentorship and a launch pad for their ambitions.</p>
      </blockquote>
      <p className="founder-attribution">Founder, SAMAR Instruments</p>
      <a className="founder-linkedin" href="https://www.linkedin.com/in/sanjay-vaidya-4b0a2723/" target="_blank" rel="noopener noreferrer" aria-label="View founder’s LinkedIn profile (opens in a new tab)">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}
