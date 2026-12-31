import { Button } from './Button';

export function SupportSteps() {
  return (
    <section className="support-steps" aria-label="Our support">
      <h2>With you at every step.</h2>
      <p>Choosing your system</p><p>Installation &amp; setup</p><p>Ongoing support</p>
    </section>
  );
}

export function ContactSupport({ message, onContact }: { message: string; onContact: () => void }) {
  return <section className="contact-support" aria-label="Research support"><h2>{message}</h2><Button onClick={onContact}>Talk to Samar</Button></section>;
}
