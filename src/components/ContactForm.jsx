import { recordEvent } from '../analytics';
import { useRef, useState } from 'react';
import { Check, ChevronDown, Mail, LoaderCircle } from 'lucide-react';

const emailConfig = {
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '',
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '',
};
const configured = Object.values(emailConfig).every(Boolean);

export default function ContactForm() {
  const formRef = useRef(null);
  const inFlight = useRef(false);
  const [state, setState] = useState('idle');
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    setDraft('');
    const form = formRef.current;
    if (!form.reportValidity()) return;
    const fields = Object.fromEntries(new FormData(form));
    if (fields.website) { setState('error'); setMessage('Please email me directly using the address below.'); return; }
    const params = { from_name: fields.from_name.trim(), from_email: fields.from_email.trim(), reply_to: fields.from_email.trim(), subject: fields.subject, message: fields.message.trim(), to_name: 'Parth Dhage' };
    if (!params.from_name || params.message.length < 20 || params.message.length > 5000) {
      setState('error');setMessage('Please enter your name and a message between 20 and 5,000 characters.');return;
    }
    const body = `From: ${params.from_name} <${params.from_email}>\n\n${params.message}`;
    setDraft(`mailto:dhage.parth82@gmail.com?subject=${encodeURIComponent(params.subject)}&body=${encodeURIComponent(body)}`);
    if (!configured) {
      setState('draft');
      setMessage('Your draft is ready. Open your email app to review and send it.');
      return;
    }
    inFlight.current = true;
    setState('sending'); setMessage('Sending your message…');
    try {
      const { default: emailjs } = await import('@emailjs/browser');
      const response = await emailjs.send(emailConfig.serviceId, emailConfig.templateId, params, { publicKey: emailConfig.publicKey, limitRate: { id: 'portfolio-contact', throttle: 10000 } });
      if (response.status !== 200) throw new Error('Delivery failed');
      recordEvent('contact_accepted');
      setState('sent'); setMessage('Your message was accepted by the email service. Thank you for reaching out.'); form.reset();
    } catch {
      setState('error'); setMessage('The message could not be sent. Please try again, or use your email app below.');
    } finally {
      inFlight.current = false;
    }
  }
  return <div>
    <p className="mb-6 max-w-lg text-base leading-7 text-muted">For software engineering opportunities, project collaborations, or technical discussions, please get in touch.</p>
    {state === 'sent' ? <div className="rounded-xl border border-accent/30 bg-accent/5 p-6" role="status"><Check className="mb-3 text-accent" size={26} /><p className="text-lg text-white">{message}</p></div> : <form ref={formRef} onSubmit={submit} onChange={() => {
      if (state === 'draft' || state === 'error') {
        setState('idle');
        setMessage('');
        setDraft('');
      }
    }} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2"><label className="form-label">Your name<input name="from_name" autoComplete="name" required maxLength={100} className="form-input" placeholder="Name" disabled={state === 'sending'} /></label><label className="form-label">Email address<input name="from_email" type="email" autoComplete="email" required maxLength={254} className="form-input" placeholder="you@example.com" disabled={state === 'sending'} /></label></div>
      <label className="form-label">What’s it about?<span className="relative block"><select name="subject" className="form-input appearance-none pr-10" disabled={state === 'sending'}><option>Software opportunity</option><option>Project collaboration</option><option>A question about your work</option><option>Let’s connect</option></select><ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-4 text-muted" aria-hidden="true" /></span></label>
      <label className="form-label">Message<textarea name="message" required minLength={20} maxLength={5000} rows={5} className="form-input resize-y" placeholder="Please describe the opportunity, project, or question…" disabled={state === 'sending'} /></label>
      <div className="honeypot" aria-hidden="true"><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
      <div className="flex flex-wrap items-center gap-4"><button type="submit" className="primary-button contact-submit" disabled={state === 'sending'}>{state === 'sending' ? <LoaderCircle size={17} className="animate-spin" aria-hidden="true" /> : null}{state === 'sending' ? 'Sending…' : configured ? 'Send message' : 'Prepare email draft'}</button></div>
      {message && <div role="status" aria-live="polite" className={`form-feedback ${state === 'error' ? 'is-error' : ''}`}><p>{message}</p>{draft && state !== 'sending' && <a className="mt-3 inline-flex items-center gap-2 border-b border-accent/50 pb-1 font-medium text-accent" href={draft}><Mail size={15} aria-hidden="true" />Open email app</a>}</div>}
    </form>}
    <p className="mt-7 border-t border-edge pt-5 text-sm text-muted">Prefer direct email? <a className="text-accent" href="mailto:dhage.parth82@gmail.com">dhage.parth82@gmail.com</a></p>
  </div>;
}
