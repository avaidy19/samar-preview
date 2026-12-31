import { EnquiryForm } from '../components/EnquiryForm';
import { ContactIcon } from '../components/ContactIcon';

export function ContactPage() {
  return <div className="contact-page">
    <header className="contact-intro">
      <div><p className="eyebrow">SAMAR INSTRUMENTS</p><h1 id="page-heading" tabIndex={-1}>Contact us.</h1></div>
      <p>For instruments, advice<br /> and technical support.</p>
    </header>
    <div className="contact-columns">
      <EnquiryForm />
      <aside className="contact-information" aria-labelledby="contact-information-title">
        <h2 id="contact-information-title">A direct line to our team.</h2>
        <dl className="contact-details">
          <div><dt><span className="contact-icon"><ContactIcon type="email" /></span>Email us</dt><dd><a href="mailto:info@samarinstruments.com">info@samarinstruments.com <span aria-hidden="true">↗</span></a><a href="mailto:tech@samarinstruments.com">tech@samarinstruments.com <span aria-hidden="true">↗</span></a><small>Technical support</small></dd></div>
          <div><dt><span className="contact-icon contact-icon--peach"><ContactIcon type="phone" /></span>Call us</dt><dd><a href="tel:+919527925789">+91 95279 25789 <span aria-hidden="true">↗</span></a><a href="tel:+912079649984">+91 20 7964 9984 <span aria-hidden="true">↗</span></a></dd></div>
          <div><dt><span className="contact-icon"><ContactIcon type="linkedin" /></span>LinkedIn</dt><dd><a href="https://www.linkedin.com/company/samar-instruments/home/?viewAsMember=true" target="_blank" rel="noopener noreferrer" aria-label="Samar Instruments on LinkedIn (opens in a new tab)">Samar Instruments <span aria-hidden="true">↗</span></a></dd></div>
        </dl>
        <section className="office-location" aria-labelledby="office-title">
          <div className="office-caption"><div><p className="eyebrow">PUNE, INDIA</p><h3 id="office-title">Visit our office.</h3><address>E-1005, Pebbles Urbania,<br />Pune 411021</address></div><a className="directions-link" aria-label="Get directions to Samar Instruments" href="https://www.google.com/maps/search/?api=1&query=Samar+Instruments+E-1005+Pebbles+Urbania+Pune+411021" target="_blank" rel="noopener noreferrer"><ContactIcon type="location" /><span>Directions ↗</span></a></div>
          <iframe className="office-map" title="Samar Instruments office location in Pune" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60528.23961345108!2d73.74278811179866!3d18.528225375445093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bef6ae449e7d%3A0xc4e88e1e8cb42890!2sSAMAR%20INSTRUMENTS!5e0!3m2!1sen!2sin!4v1641467104136!5m2!1sen!2sin" loading="eager" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </section>
      </aside>
    </div>
  </div>;
}
