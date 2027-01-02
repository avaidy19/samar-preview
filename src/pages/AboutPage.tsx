import { CustomersSection } from '../components/CustomersSection';
import { FounderNote } from '../components/FounderNote';
import { ContactSupport } from '../components/Support';
import { useSiteActions } from '../components/SiteLayout';

const steps = [
  { title: 'Choose with confidence.', text: 'We understand your application and help you choose a system that fits your research.' },
  { title: 'Get up and running.', text: 'From ordering and shipment to installation, we guide you through bringing a new instrument into your lab.' },
  { title: 'Keep moving forward.', text: 'Our relationship continues after installation, with technical guidance and after-sales support when you need it.' },
];

export function AboutPage() {
  const { onContact } = useSiteActions();
  return <div className="about-page">
    <header className="about-intro">
      <p className="eyebrow">ABOUT SAMAR</p>
      <h1 id="page-heading" tabIndex={-1}>Expert instruments.<br /><span>A personal approach.</span></h1>
    </header>
    <section className="about-story" aria-labelledby="story-title">
      <div><p className="eyebrow">OUR STORY</p><h2 id="story-title">A young company.<br />A wealth of experience.</h2></div>
      <div className="about-story-copy"><p>We’re a team of experienced people working together to serve the analytical instrumentation needs of research and quality control.</p><p>Our experience spans the simplest spectroscope to electron microscopes. We understand that choosing, ordering, installing and running equipment is a significant undertaking. Our role is to help make it simpler.</p></div>
    </section>
    <FounderNote />
    <div className="about-work-customers">
    <section className="about-approach" aria-labelledby="approach-title"><p className="eyebrow">HOW WE WORK</p><h2 id="approach-title">With you at every step.</h2><div className="about-steps">{steps.map((step, index) => <article key={step.title}><span className="about-step-number">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p></article>)}</div></section>
    <CustomersSection />
    </div>
    <ContactSupport message="Let’s find the right system for your research." onContact={onContact} />
  </div>;
}
