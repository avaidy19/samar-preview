import { useState, type FormEvent } from 'react';
import { Arrow } from './Arrow';

export function EnquiryForm() {
  const [prepared, setPrepared] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const body = [
      `Name: ${values.get('firstName')} ${values.get('lastName')}`,
      `Email: ${values.get('email')}`,
      `Contact number: ${values.get('phone') || 'Not provided'}`,
      `Systems of interest: ${String(values.get('systems') || '').trim() || 'Please help me choose'}`,
    ].join('\n');
    window.location.href = `mailto:info@samarinstruments.com?subject=${encodeURIComponent('System enquiry')}&body=${encodeURIComponent(body)}`;
    setPrepared(true);
  }

  return <form className="enquiry-form" onSubmit={handleSubmit} aria-label="System enquiry">
    <h2 className="form-heading">Send an enquiry</h2>
    <div className="form-name-row">
      <label>First name<input name="firstName" autoComplete="given-name" required maxLength={100} /></label>
      <label>Last name<input name="lastName" autoComplete="family-name" required maxLength={100} /></label>
    </div>
    <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
    <label>Contact number <span className="field-optional">(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
    <label>Systems of interest<textarea name="systems" rows={4} maxLength={2000} placeholder="Tell us which systems you’re interested in" /></label>
    <div><button className="button" type="submit">Continue to email <Arrow /></button>
      <p className="form-note">Opens your email app with your enquiry filled in.</p>
    </div>
    {prepared && <p className="form-note" role="status">Your enquiry is prepared. Send it from your email app to complete your enquiry.</p>}
  </form>;
}
