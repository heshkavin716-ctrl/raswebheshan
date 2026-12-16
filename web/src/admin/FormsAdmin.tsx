'use client';

import { useState, useTransition } from 'react';
import type { FormConfig } from '@/lib/forms';
import { checkGoogleLink, saveForm } from './actions';
import { Sortable, Switch } from './Sortable';

export type FormRow = { form: FormConfig; state: string; count: number | null };

/** Admin: each registration form uses the built-in form or a Google Form link. */
export function FormsAdmin({ rows, canEdit }: { rows: FormRow[]; canEdit: boolean }) {
  const [forms, setForms] = useState(() => Object.fromEntries(rows.map((r) => [r.form.slug, r.form])));
  const [sel, setSel] = useState(rows[0].form.slug);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const f = forms[sel];
  const patch = (p: Partial<FormConfig>) => setForms({ ...forms, [sel]: { ...f, ...p } });
  const setQ = (key: string, p: Partial<FormConfig['questions'][number]>) => patch({ questions: f.questions.map((q) => (q.key === key ? { ...q, ...p } : q)) });
  const cv = f.questions.find((q) => q.key === 'cv');

  const check = () =>
    start(async () => {
      const r = await checkGoogleLink(f.googleUrl);
      setMsg({ ok: r.ok, text: r.message ?? '' });
    });
  const save = () =>
    start(async () => {
      const r = await saveForm(f);
      setMsg({ ok: r.ok, text: r.message ?? '' });
    });

  return (
    <>
      <div className="ad-top">
        <div>
          <div className="ad-kick">
            <span className="ad-desk">Forms</span>
            <span className="ad-phone">Events · Form</span>
          </div>
          <h1 className="ad-h1 ad-desk">Registration forms</h1>
          <h1 className="ad-h1 ad-phone">{f.title}</h1>
          <p className="ad-sub">Each event uses the built-in form or a Google Form link. Switch any time before it opens.</p>
        </div>
      </div>

      <div className="fm-grid">
        <section className="ad-card fm-list ad-desk" aria-label="Forms">
          {rows.map(({ form, state, count }) => {
            const cur = forms[form.slug];
            return (
              <button type="button" key={form.slug} className={`fm-item${sel === form.slug ? ' on' : ''}`} style={{ width: '100%', textAlign: 'left', border: 0, background: sel === form.slug ? undefined : 'none', cursor: 'pointer' }} onClick={() => { setSel(form.slug); setMsg(null); }}>
                <span className="t">{form.title}</span>
                <span className={`ad-pillbtn${cur.source === 'google' ? ' g' : ''}`}>{cur.source === 'google' ? 'Google form' : 'Built-in form'}</span>
                <span className="s">{form.slug === 'join' ? state : state === 'Open' ? (count === null ? '[N] registrations' : `${count} registration${count === 1 ? '' : 's'}`) : state}</span>
              </button>
            );
          })}
        </section>

        <section className="ad-card fm-edit">
          <h2 className="ad-desk">{f.title}</h2>
          <span className="fm-lab">Form source</span>
          <div className="fm-seg" role="group" aria-label="Form source">
            <button type="button" className={f.source === 'builtin' ? 'on' : ''} disabled={!canEdit} onClick={() => patch({ source: 'builtin' })}>
              <span className="ad-desk">Built-in form</span>
              <span className="ad-phone">Built-in</span>
            </button>
            <button type="button" className={f.source === 'google' ? 'on' : ''} disabled={!canEdit} onClick={() => patch({ source: 'google' })}>
              <span className="ad-desk">Google Form link</span>
              <span className="ad-phone">Google Form</span>
            </button>
          </div>
          <p className="ad-foot ad-desk" style={{ marginTop: 20 }}>
            {f.source === 'builtin' ? 'Built-in form: answers are saved in the admin and counted on the event page.' : 'Google Form link: the Register button opens your Google Form in a new tab. Answers stay in Google Sheets.'}
          </p>

          <div className="ad-phone">
            <label className="fm-lab" htmlFor="gl-p">
              Google Form link
            </label>
            <input id="gl-p" className="fm-in" style={{ marginTop: 0 }} value={f.googleUrl} disabled={!canEdit} onChange={(e) => patch({ googleUrl: e.target.value })} placeholder="[Paste the link]" />
            <button type="button" className="bo" style={{ width: '100%', justifyContent: 'center', marginTop: 24, borderColor: '#f0e6e2', color: '#fff' }} onClick={check} disabled={pending || !f.googleUrl}>
              Check link
            </button>
            <p className="ad-foot">The Register button opens this link in a new tab. Answers stay in Google Sheets.</p>
          </div>

          <div className="ad-desk">
            <div className="fm-qh">
              <span>Questions</span>
              <span>Required</span>
            </div>
            <Sortable
              items={f.questions.map((q) => ({ ...q, id: q.key }))}
              disabled={!canEdit}
              onChange={(next) => patch({ questions: next.map((q) => ({ key: q.key, label: q.label, required: q.required, enabled: q.enabled, ...(q.custom ? { custom: true } : {}) })) })}
              row={(q, grip) => (
                <>
                  {grip}
                  {q.custom ? (
                    <input className="fm-in" style={{ margin: 0, height: 36, flex: 1 }} value={q.label} maxLength={120} disabled={!canEdit} onChange={(e) => setQ(q.key, { label: e.target.value })} aria-label="Question" />
                  ) : (
                    <span className="nm">{q.label}</span>
                  )}
                  {q.custom && (
                    <button type="button" className="ad-up" onClick={() => patch({ questions: f.questions.filter((x) => x.key !== q.key) })}>
                      Remove
                    </button>
                  )}
                  <Switch
                    on={q.key === 'cv' ? q.enabled : q.required}
                    disabled={!canEdit}
                    label={q.key === 'cv' ? 'Ask for a CV' : `${q.label} is required`}
                    onChange={(v) => setQ(q.key, q.key === 'cv' ? { enabled: v } : { required: v })}
                  />
                </>
              )}
            />
            <button
              type="button"
              className="ad-add"
              disabled={!canEdit || f.questions.length >= 30}
              onClick={() => patch({ questions: [...f.questions, { key: `q_${Date.now().toString(36)}`, label: 'New question', required: false, enabled: true, custom: true }] })}
            >
              + Add a question
            </button>

            {cv?.enabled && (
              <div className="fm-cv">
                <label>
                  Company that asked for CVs
                  <input className="fm-in" value={f.cvCompany} disabled={!canEdit} onChange={(e) => patch({ cvCompany: e.target.value })} placeholder="[Company name]" />
                </label>
                <label>
                  Delete CVs on
                  <input className="fm-in" type="date" value={f.cvDeleteOn} disabled={!canEdit} onChange={(e) => patch({ cvDeleteOn: e.target.value })} />
                </label>
              </div>
            )}

            <div className="fm-dates">
              <label>
                Opens
                <input className="fm-in" type="date" value={f.opensAt} disabled={!canEdit || f.alwaysOpen} onChange={(e) => patch({ opensAt: e.target.value })} />
              </label>
              <label>
                Closes
                <input className="fm-in" type="date" value={f.closesAt} disabled={!canEdit || f.alwaysOpen} onChange={(e) => patch({ closesAt: e.target.value })} />
              </label>
            </div>

            <div className="fm-g">
              <b>If you pick Google Form link:</b>
              <div className="r">
                <input className="fm-in" value={f.googleUrl} disabled={!canEdit} onChange={(e) => patch({ googleUrl: e.target.value })} placeholder="[Paste the Google Form link]" aria-label="Google Form link" />
                <button type="button" className="bo" onClick={check} disabled={pending || !f.googleUrl}>
                  Check link
                </button>
              </div>
              <p>The site shows an Open the form button. Answers stay in Google Sheets.</p>
            </div>
          </div>

          <div className="fm-save">
            {msg && (
              <span className={`fm-msg ${msg.ok ? 'ok' : 'bad'}`} role="status">
                {msg.text}
              </span>
            )}
            <button type="button" className="bc" onClick={save} disabled={pending || !canEdit}>
              {pending ? 'Working…' : 'Save'}
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
