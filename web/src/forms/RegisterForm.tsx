'use client';

import { useMemo, useRef, useState, useTransition } from 'react';
import { type Errors, type FormConfig, type Submission, cvOn, stepOneQuestions, steps, validate, years } from '@/lib/forms';
import { submitRegistration } from './actions';

const schools = [
  'Informatics Institute of Technology (IIT)',
  'University of Moratuwa',
  'University of Kelaniya',
  'University of Sri Jayewardenepura',
  'University of Colombo',
  'University of Peradeniya',
  'University of Ruhuna',
  'SLIIT',
  'NSBM Green University',
];

const placeholders: Record<string, string> = {
  name: 'Your name as on your student ID',
  email: 'you@example.com',
  school: 'Start typing to search',
};

type Member = { name: string; email: string };

/** The built-in registration form: About you, Your team, Check and send. */
export function RegisterForm({ form, title }: { form: FormConfig; title: string }) {
  const stepNames = steps(f(form));
  const hasTeam = stepNames.length === 3;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [members, setMembers] = useState<Member[]>(() => Array.from({ length: Math.max(0, form.teamMin - 1) }, () => ({ name: '', email: '' })));
  const [rules, setRules] = useState(false);
  const [cvOk, setCvOk] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState('');
  const [done, setDone] = useState<null | 'sent' | 'queued' | 'off'>(null);
  const [pending, start] = useTransition();
  const cvRef = useRef<HTMLInputElement>(null);
  const [cvName, setCvName] = useState('');
  const showCv = cvOn(form);

  const submission = useMemo<Submission>(
    () => ({ answers, members, consent: { rules, cv: cvOk }, hasCv: !!cvName }),
    [answers, members, rules, cvOk, cvName],
  );
  const set = (k: string, v: string) => setAnswers((a) => ({ ...a, [k]: v }));

  // which step a problem belongs to
  const stepOf = (key: string) => (key === 'members' || key.startsWith('member') ? 1 : 0);
  const last = stepNames.length - 1;

  function next() {
    const { errors: e } = validate(form, submission);
    const here = Object.fromEntries(Object.entries(e).filter(([k]) => (step === 0 ? stepOf(k) === 0 : stepOf(k) === 1)));
    setErrors(here);
    if (Object.keys(here).length === 0) {
      setStep(step + 1);
      scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function send() {
    const { errors: e } = validate(form, submission);
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) return setStep(hasTeam ? stepOf(first) : 0);
    const fd = new FormData();
    fd.set('data', JSON.stringify(submission));
    const file = cvRef.current?.files?.[0];
    if (file && showCv) fd.set('cv', file);
    start(async () => {
      const r = await submitRegistration(form.slug, fd);
      if (r.ok) return setDone(r.mail);
      setErrors(r.errors);
      setMessage(r.message ?? '');
      const k = Object.keys(r.errors)[0];
      if (k) setStep(hasTeam ? stepOf(k) : 0);
    });
  }

  if (done) {
    return (
      <section className="rg-card" aria-live="polite">
        <div className="kick mono">Registration</div>
        <h2 className="dms rg-h">You are registered.</h2>
        <p className="rg-sub">
          Thank you, {answers.name?.split(' ')[0] || 'friend'}. Your answers are saved for {form.title}.
          {done === 'sent' ? ' A confirmation email is on its way.' : ' The event team will write to the email you gave.'}
        </p>
      </section>
    );
  }

  return (
    <form className="rg-form" onSubmit={(e) => e.preventDefault()} noValidate>
      <ol className="rg-steps mono" aria-label="Steps">
        {stepNames.map((n, i) => (
          <li key={n} className={i < step ? 'done' : i === step ? 'on' : ''} aria-current={i === step ? 'step' : undefined}>
            <i />
            <span>
              {i + 1} &nbsp;{n}
            </span>
          </li>
        ))}
      </ol>
      <h1 className="dms rg-title">{title}</h1>
      <p className="rg-sub">Takes about two minutes. You can check everything before you send.</p>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="rg-trap" />

      {message && (
        <p className="rg-err" role="alert">
          {message}
        </p>
      )}

      {step === 0 && (
        <div>
          {stepOneQuestions(form).map((q) => {
            if (q.key === 'team') {
              return (
                <Field key={q.key} id="team" label="Team name" error={errors.team}>
                  <input id="team" className="rg-in" value={answers.team ?? ''} onChange={(e) => set('team', e.target.value)} placeholder="For example: Byte Builders" maxLength={80} />
                  <small className="rg-hint">
                    {form.teamMin} to {form.teamMax} members. You add them on the next step.
                  </small>
                </Field>
              );
            }
            if (q.key === 'year') {
              return (
                <fieldset className="rg-fs" key={q.key}>
                  <legend>{q.label}</legend>
                  <div className="rg-chips">
                    {years.map((y) => (
                      <label key={y} className={answers.year === y ? 'on' : ''}>
                        <input type="radio" name="year" value={y} checked={answers.year === y} onChange={() => set('year', y)} />
                        {y}
                      </label>
                    ))}
                  </div>
                  {errors.year && <small className="rg-err">{errors.year}</small>}
                </fieldset>
              );
            }
            const isSchool = q.key === 'school';
            return (
              <Field key={q.key} id={q.key} label={q.label} error={errors[q.key]}>
                <input
                  id={q.key}
                  className="rg-in"
                  type={q.key === 'email' ? 'email' : 'text'}
                  autoComplete={q.key === 'email' ? 'email' : q.key === 'name' ? 'name' : 'off'}
                  list={isSchool ? 'schools' : undefined}
                  value={answers[q.key] ?? ''}
                  onChange={(e) => set(q.key, e.target.value)}
                  placeholder={placeholders[q.key] ?? ''}
                />
                {isSchool && (
                  <datalist id="schools">
                    {schools.map((s) => (
                      <option value={s} key={s} />
                    ))}
                  </datalist>
                )}
              </Field>
            );
          })}

          {showCv && (
            <div className="rg-cv">
              <b>Share your CV (optional)</b>
              <p>
                {form.cvCompany} asked for CVs from this event. Only they get it, and we delete it on {form.cvDeleteOn || '[date]'}.
              </p>
              <label className="rg-file">
                <input ref={cvRef} type="file" accept="application/pdf" onChange={(e) => setCvName(e.target.files?.[0]?.name ?? '')} />
                {cvName || 'Upload PDF, up to 5 MB'}
              </label>
              {cvName && (
                <label className="rg-check">
                  <input type="checkbox" checked={cvOk} onChange={(e) => setCvOk(e.target.checked)} />
                  <i />
                  <span>I agree to send my CV to {form.cvCompany} only.</span>
                </label>
              )}
              {errors.cv && <small className="rg-err">{errors.cv}</small>}
            </div>
          )}

          <label className="rg-check">
            <input type="checkbox" checked={rules} onChange={(e) => setRules(e.target.checked)} />
            <i />
            <span>{form.slug === 'join' ? 'I agree to the privacy notice.' : 'I agree to the event rules and the privacy notice.'}</span>
          </label>
          {errors.rules && <small className="rg-err">{errors.rules}</small>}

          <button type="button" className="bc rg-go" onClick={next}>
            {last === 1 && !hasTeam ? 'Check and send' : 'Continue'} <span className="arw">→</span>
          </button>
        </div>
      )}

      {hasTeam && step === 1 && (
        <div>
          <p className="rg-sub" style={{ marginTop: 22 }}>
            Add your teammates. You are already in the team, so add {form.teamMin - 1} to {form.teamMax - 1}.
          </p>
          {members.map((m, i) => (
            <div className="rg-member" key={i}>
              <Field id={`m${i}n`} label={`Member ${i + 2}: full name`} error={errors[`member${i}`]}>
                <input id={`m${i}n`} className="rg-in" value={m.name} onChange={(e) => setMembers(members.map((x, j) => (j === i ? { ...x, name: e.target.value } : x)))} />
              </Field>
              <Field id={`m${i}e`} label="Email">
                <input id={`m${i}e`} type="email" className="rg-in" value={m.email} onChange={(e) => setMembers(members.map((x, j) => (j === i ? { ...x, email: e.target.value } : x)))} />
              </Field>
              {members.length > form.teamMin - 1 && (
                <button type="button" className="rg-link" onClick={() => setMembers(members.filter((_, j) => j !== i))}>
                  Remove this member
                </button>
              )}
            </div>
          ))}
          {errors.members && <small className="rg-err">{errors.members}</small>}
          {members.length < form.teamMax - 1 && (
            <button type="button" className="rg-link add" onClick={() => setMembers([...members, { name: '', email: '' }])}>
              + Add a member
            </button>
          )}
          <div className="rg-row">
            <button type="button" className="bo rg-back2" onClick={() => setStep(0)}>
              <span className="arw">←</span> Back
            </button>
            <button type="button" className="bc rg-go" onClick={next}>
              Continue <span className="arw">→</span>
            </button>
          </div>
        </div>
      )}

      {step === last && (
        <div>
          <p className="rg-sub" style={{ marginTop: 22 }}>
            Read this once more. Anything wrong? Use Edit.
          </p>
          <dl className="rg-review">
            {stepOneQuestions(form).map((q) => (
              <div key={q.key}>
                <dt>{q.key === 'team' ? 'Team name' : q.label}</dt>
                <dd>{answers[q.key] || '—'}</dd>
                <button type="button" className="rg-link" onClick={() => setStep(0)}>
                  Edit
                </button>
              </div>
            ))}
            {hasTeam &&
              members.map((m, i) => (
                <div key={i}>
                  <dt>Member {i + 2}</dt>
                  <dd>{m.name ? `${m.name}, ${m.email}` : '—'}</dd>
                  <button type="button" className="rg-link" onClick={() => setStep(1)}>
                    Edit
                  </button>
                </div>
              ))}
            {showCv && cvName && (
              <div>
                <dt>CV</dt>
                <dd>
                  {cvName}, for {form.cvCompany} only
                </dd>
                <button type="button" className="rg-link" onClick={() => setStep(0)}>
                  Edit
                </button>
              </div>
            )}
          </dl>
          {Object.keys(errors).length > 0 && <small className="rg-err">Something above needs a look. Use Edit to fix it.</small>}
          <div className="rg-row">
            <button type="button" className="bo rg-back2" onClick={() => setStep(step - 1)}>
              <span className="arw">←</span> Back
            </button>
            <button type="button" className="bc rg-go" onClick={send} disabled={pending}>
              {pending ? 'Sending…' : 'Send'} <span className="arw">→</span>
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

const f = (x: FormConfig) => x;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="rg-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <small className="rg-err" role="alert">
          {error}
        </small>
      )}
    </div>
  );
}
