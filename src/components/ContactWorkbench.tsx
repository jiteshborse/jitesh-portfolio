import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
} from 'lucide-react';
import { PROFILE, RESUMES, SOCIALS } from '../data/portfolio';
import { SectionHeader } from './ui/BoltedFrame';

interface ContactWorkbenchProps {
  onCopyEmail: () => void;
}

export function ContactWorkbench({ onCopyEmail }: ContactWorkbenchProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [copiedLocal, setCopiedLocal] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopiedLocal(true);
    setTimeout(() => setCopiedLocal(false), 2200);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${PROFILE.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            _subject: subject || 'New Portfolio Contact Submission',
            subject: subject || 'Portfolio Inquiry',
            message,
            _template: 'table',
            _captcha: 'false',
          }),
        }
      );
      const data = await response.json();
      if (response.ok || data.success === true || data.success === 'true') {
        setStatus('success');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(subject || 'Hello Jitesh')}&body=${encodeURIComponent(
    message
  )}`;

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeader
          eyebrow="06 // Contact & Channels"
          title="WRITE TO ME"
          subtitle="hiring, trading talk, building something, or just want to say hi?"
        />

        {/* Postman / HTTP API Client Window */}
        <div className="border-[1.5px] border-ink bg-card shadow-paper overflow-hidden">
          {/* Window Title Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b-[1.5px] border-ink bg-paper font-mono text-xs">
            <span className="font-semibold text-ink">
              New message — {PROFILE.fullName}
            </span>
            <div className="flex items-center gap-2 text-ink-3 select-none" aria-hidden="true">
              <span className="w-5 h-5 border border-rule flex items-center justify-center">–</span>
              <span className="w-5 h-5 border border-rule flex items-center justify-center">□</span>
              <span className="w-5 h-5 border border-rule flex items-center justify-center">×</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Main Request / Form Composer */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-8 p-5 sm:p-7 space-y-5 border-b-[1.5px] lg:border-b-0 lg:border-r-[1.5px] border-ink"
            >
              {/* Endpoint Request Bar */}
              <div className="flex flex-col sm:flex-row items-stretch gap-2">
                <div className="flex-1 flex items-center border-[1.5px] border-ink bg-paper overflow-hidden font-mono text-xs">
                  <span className="px-3 py-2.5 bg-hazard text-on-swatch font-bold border-r-[1.5px] border-ink shrink-0">
                    POST
                  </span>
                  <span className="px-3 py-2.5 text-ink-2 truncate">
                    mailto:{PROFILE.email} · via formsubmit
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border-[1.5px] border-ink bg-select text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-signal hover:border-signal disabled:opacity-60 transition-colors shrink-0"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send
                      <Send size={13} />
                    </>
                  )}
                </button>
              </div>

              {/* Postman Params / Payload Table */}
              <div className="border-[1.5px] border-ink overflow-x-auto">
                <div className="px-3 py-2 bg-paper border-b-[1.5px] border-ink font-mono text-[10px] uppercase tracking-widest text-ink-3 flex items-center justify-between">
                  <span>PAYLOAD PARAMS</span>
                  <span>CONTENT-TYPE: APPLICATION/JSON</span>
                </div>

                <table className="w-full text-left border-collapse font-mono text-xs">
                  <thead>
                    <tr className="border-b border-rule text-[10px] uppercase text-ink-3 bg-paper/50">
                      <th className="py-2 px-3 w-24 border-r border-rule">Key</th>
                      <th className="py-2 px-3 border-r border-rule">Value</th>
                      <th className="py-2 px-3 hidden sm:table-cell w-44">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    <tr>
                      <td className="py-2.5 px-3 border-r border-rule text-signal-ink font-semibold">
                        to
                      </td>
                      <td className="py-2.5 px-3 border-r border-rule text-ink-2">
                        {PROFILE.email}
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell text-ink-3">
                        recipient (fixed)
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 border-r border-rule text-ink font-semibold">
                        name*
                      </td>
                      <td className="p-0 border-r border-rule">
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="w-full bg-transparent px-3 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:bg-hazard/15"
                        />
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell text-ink-3">
                        sender name
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 border-r border-rule text-ink font-semibold">
                        email*
                      </td>
                      <td className="p-0 border-r border-rule">
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full bg-transparent px-3 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:bg-hazard/15"
                        />
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell text-ink-3">
                        reply-to address
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 border-r border-rule text-ink font-semibold">
                        su
                      </td>
                      <td className="p-0 border-r border-rule">
                        <input
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="SWE role / Project / Trading collab"
                          className="w-full bg-transparent px-3 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:bg-hazard/15"
                        />
                      </td>
                      <td className="py-2.5 px-3 hidden sm:table-cell text-ink-3">
                        subject line
                      </td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 border-r border-rule text-ink font-semibold align-top">
                        body*
                      </td>
                      <td className="p-0 border-r border-rule" colSpan={2}>
                        <textarea
                          required
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Write your message here..."
                          className="w-full bg-transparent px-3 py-2.5 text-ink placeholder:text-ink-3 focus:outline-none focus:bg-hazard/15 resize-y"
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Response Feedback */}
              {status === 'success' && (
                <div
                  role="status"
                  className="flex items-center justify-between gap-3 border-[1.5px] border-run bg-run/10 px-4 py-3 font-mono text-xs text-ink"
                >
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-run shrink-0" />
                    200 OK · Message delivered to {PROFILE.email}. I&apos;ll reply shortly!
                  </span>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="underline text-ink-2 hover:text-ink"
                  >
                    Reset
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 border-[1.5px] border-signal bg-signal/10 px-4 py-3 font-mono text-xs text-ink"
                >
                  <AlertCircle size={16} className="text-signal shrink-0" />
                  Delivery failed — please use &ldquo;Open in Gmail&rdquo; or copy my email below.
                </div>
              )}

              {/* Fallback Quick Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="font-mono text-[11px] text-ink-3">
                  Prefer your own client?
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-paper px-3 py-1.5 font-mono text-xs text-ink hover:bg-hazard hover:text-on-swatch transition-colors"
                  >
                    {copiedLocal ? <Check size={13} /> : <Copy size={13} />}
                    {copiedLocal ? 'Copied email' : 'Copy email'}
                  </button>
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-paper px-3 py-1.5 font-mono text-xs text-ink hover:bg-hazard hover:text-on-swatch transition-colors"
                  >
                    Open in Gmail
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </form>

            {/* Right Sidebar: ELSEWHERE */}
            <aside className="lg:col-span-4 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-paper/40">
              <div className="space-y-4">
                <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink-3 border-b border-rule pb-2">
                  ELSEWHERE
                </div>

                <div className="divide-y divide-rule">
                  {SOCIALS.map((s) => (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group py-2.5 flex items-start justify-between gap-2 hover:text-signal-ink transition-colors"
                    >
                      <div>
                        <div className="font-mono text-xs font-semibold text-ink group-hover:text-signal-ink">
                          {s.name}
                        </div>
                        <div className="font-mono text-[11px] text-ink-3">
                          {s.handle}
                        </div>
                      </div>
                      <ArrowUpRight
                        size={14}
                        className="text-ink-3 group-hover:text-signal-ink shrink-0 mt-0.5"
                      />
                    </a>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-rule space-y-2.5">
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-3">
                  RESUMES (PDF)
                </div>
                {RESUMES.map((doc) => (
                  <div key={doc.id} className="flex items-stretch gap-1.5">
                    <a
                      href={doc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex-1 inline-flex items-center justify-between border-[1.5px] border-ink px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                        doc.id === 'developer'
                          ? 'bg-ink text-paper hover:bg-signal hover:border-signal hover:text-white'
                          : 'bg-hazard text-on-swatch hover:bg-signal hover:border-signal hover:text-white'
                      }`}
                    >
                      <span>{doc.label}</span>
                      <span className="text-[10px] opacity-80">{doc.roleTag}</span>
                    </a>
                    <a
                      href={doc.url}
                      download={doc.fileName}
                      title={`Download ${doc.label}`}
                      aria-label={`Download ${doc.label}`}
                      className="inline-flex items-center justify-center border-[1.5px] border-ink bg-paper text-ink px-2.5 hover:bg-ink hover:text-paper transition-colors"
                    >
                      <ArrowDown size={13} />
                    </a>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
