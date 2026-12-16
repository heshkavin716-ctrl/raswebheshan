'use client';

import Link from 'next/link';
import { type ReactNode, useActionState, useRef, useState, useTransition } from 'react';
import { type SetupState, type State, acceptInvite, confirmSetup, finishSetup, restartLogin, sendEmailCode, signIn, verifyCode, verifyEmailCode } from './actions';

/* Team login A, "Cover and page": the cover on the left, the form on the page on the right.
   On a phone the cover becomes a band at the top. */

export function LoginShell({ children, demo }: { children: ReactNode; demo?: boolean }) {
  return (
    <div className="hc bk lg">
      <div className="lg-cover">
        <div className="lg-spine">
          {['8%', '9.2%', '90.8%', '92%'].map((t) => (
            <i className="band" style={{ top: t }} key={t} />
          ))}
        </div>
        <div className="lg-cloth cloth">
          <div className="lg-ribbon" />
          <div className="lg-frame">
            <img className="lg-mark" src="/img/m/logo-white.png" alt="IEEE RAS of IIT logo" />
            <div className="lg-name">Team portal</div>
            <div className="lg-org mono">IEEE RAS of IIT</div>
            <p className="lg-lead">For writers, editors, events and sponsors.</p>
            <div className="lg-only mono">Invite only</div>
          </div>
        </div>
      </div>
      <main className="lg-page">
        <div className="lg-box">
          {children}
          {demo && (
            <p className="lg-demo">
              Demo: sign-in is not connected on this site yet, so nothing can be saved. <Link href="/team-portal/home">Open the demo admin</Link>
            </p>
          )}
        </div>
      </main>
    </div>
  );
}

function Err({ s }: { s?: State }) {
  return s?.error ? (
    <small className="rg-err" role="alert">
      {s.error}
    </small>
  ) : s?.info ? (
    <small className="rg-hint" role="status">
      {s.info}
    </small>
  ) : null;
}

/** Six boxes: one digit each, moves on by itself, takes a pasted code, numeric keyboard on phones. */
function CodeBoxes({ name = 'code', autoFocus }: { name?: string; autoFocus?: boolean }) {
  const [v, setV] = useState<string[]>(Array(6).fill(''));
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const put = (i: number, digits: string) => {
    const d = digits.replace(/\D/g, '');
    if (!d) return;
    const next = [...v];
    d.slice(0, 6 - i)
      .split('')
      .forEach((c, k) => (next[i + k] = c));
    setV(next);
    refs.current[Math.min(5, i + d.length)]?.focus();
  };
  return (
    <>
      <div className="lg-code" role="group" aria-label="6-digit code">
        {v.map((c, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            inputMode="numeric"
            autoComplete={i === 0 ? 'one-time-code' : 'off'}
            maxLength={6}
            value={c}
            aria-label={`Digit ${i + 1}`}
            autoFocus={autoFocus && i === 0}
            onChange={(e) => (e.target.value ? put(i, e.target.value) : setV(v.map((x, j) => (j === i ? '' : x))))}
            onPaste={(e) => {
              e.preventDefault();
              put(0, e.clipboardData.getData('text'));
            }}
            onKeyDown={(e) => {
              if (e.key === 'Backspace' && !c && i > 0) {
                setV(v.map((x, j) => (j === i - 1 ? '' : x)));
                refs.current[i - 1]?.focus();
              }
            }}
          />
        ))}
      </div>
      <input type="hidden" name={name} value={v.join('')} />
    </>
  );
}

export function LoginFlow({ initial = 1 }: { initial?: 1 | 2 }) {
  const [s1, a1, p1] = useActionState(signIn, undefined);
  const [s2, a2, p2] = useActionState(verifyCode, undefined);
  const [s3, a3, p3] = useActionState(verifyEmailCode, undefined);
  const [mail, setMail] = useState<State>();
  const [emailMode, setEmailMode] = useState(false);
  const [, tx] = useTransition();
  const [show, setShow] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [backup, setBackup] = useState(false);
  const step = s2?.step === 1 || s3?.step === 1 ? 1 : s1?.step === 2 || initial === 2 || s2?.step === 2 ? 2 : 1;

  if (step === 2) {
    return (
      <>
        <div className="kick mono">Step 2 of 2</div>
        <h1>Enter your code</h1>
        {emailMode ? (
          <form action={a3}>
            <p className="lg-sub">Type the 6-digit code we emailed you.</p>
            <CodeBoxes autoFocus />
            <Err s={s3?.error ? s3 : mail} />
            <button className="bc lg-go" disabled={p3}>
              {p3 ? 'Checking…' : 'Verify'}
            </button>
            <button type="button" className="lg-link" onClick={() => setEmailMode(false)}>
              Use my authenticator app
            </button>
          </form>
        ) : (
          <form action={a2}>
            <p className="lg-sub">
              {backup ? 'Type one of your backup codes. Each one works once.' : 'Open your authenticator app and type the 6-digit code for RAS of IIT.'}
            </p>
            {backup ? (
              <input name="code" className="rg-in" aria-label="Backup code" autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="XXXXX-XXXXX" autoFocus />
            ) : (
              <CodeBoxes autoFocus />
            )}
            <Err s={s2} />
            <button className="bc lg-go" disabled={p2}>
              {p2 ? 'Checking…' : 'Verify'}
            </button>
            <button
              type="button"
              className="lg-link"
              onClick={() =>
                tx(async () => {
                  const r = await sendEmailCode();
                  setMail(r);
                  if (!r?.error) setEmailMode(true);
                })
              }
            >
              Use an email code instead
            </button>
            <button type="button" className="lg-link" style={{ marginTop: 14 }} onClick={() => setBackup(!backup)}>
              {backup ? 'Use my authenticator app' : 'Use a backup code'}
            </button>
            {mail?.error && <Err s={mail} />}
          </form>
        )}
        <p className="lg-lost">Lost your phone? An Admin can reset your authenticator.</p>
        <button type="button" className="lg-link" style={{ margin: '18px 0 0' }} onClick={() => tx(() => restartLogin())}>
          Start again
        </button>
      </>
    );
  }

  return (
    <>
      <div className="kick mono">Step 1 of 2</div>
      <h1>Sign in</h1>
      <p className="lg-sub">Use the email your invite came to.</p>
      <form action={a1}>
        <div className="rg-field">
          <label htmlFor="e">Email</label>
          <input id="e" name="email" type="email" className="rg-in" autoComplete="username" placeholder="name@iit.ac.lk" required />
        </div>
        <div className="rg-field">
          <label htmlFor="p">Password</label>
          <div className="lg-pw">
            <input id="p" name="password" type={show ? 'text' : 'password'} className="rg-in" autoComplete="current-password" required />
            <button type="button" onClick={() => setShow(!show)} aria-pressed={show}>
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>
        <button type="button" className="lg-forgot" onClick={() => setForgot(!forgot)}>
          Forgot password?
        </button>
        {forgot && <small className="rg-hint">Ask an Admin to send you a new invite. There is no public reset.</small>}
        <Err s={s1} />
        <button className="bc lg-go" disabled={p1}>
          {p1 ? 'Checking…' : 'Continue'}
        </button>
      </form>
      <div className="lg-foot">
        <p>Next: a 6-digit code from your authenticator app.</p>
        <p>No account? Ask an Admin to invite you.</p>
      </div>
    </>
  );
}

/** From the invite link: choose a password. */
export function InviteForm({ token, name }: { token: string; name: string }) {
  const [s, a, p] = useActionState(acceptInvite, undefined);
  return (
    <>
      <div className="kick mono">Invite</div>
      <h1>Welcome{name ? `, ${name.split(' ')[0]}` : ''}</h1>
      <p className="lg-sub">Choose a password. At least 10 characters, with letters and a number. Next you set up your authenticator app.</p>
      <form action={a}>
        <input type="hidden" name="token" value={token} />
        <div className="rg-field">
          <label htmlFor="pw">Password</label>
          <input id="pw" name="password" type="password" className="rg-in" autoComplete="new-password" required minLength={10} />
        </div>
        <div className="rg-field">
          <label htmlFor="pw2">Type it again</label>
          <input id="pw2" name="again" type="password" className="rg-in" autoComplete="new-password" required />
        </div>
        <Err s={s} />
        <button className="bc lg-go" disabled={p}>
          {p ? 'Saving…' : 'Continue'}
        </button>
      </form>
    </>
  );
}

/** Authenticator set-up: scan the QR code (or type the key), confirm with one code, then save the backup codes. */
export function SetupForm({ qr, secret }: { qr: string; secret: string }) {
  const [s, a, p] = useActionState<SetupState, FormData>(confirmSetup, undefined);
  const [saved, setSaved] = useState(false);
  const [, tx] = useTransition();
  if (s?.codes) {
    return (
      <>
        <div className="kick mono">Step 3 of 3</div>
        <h1>Save your backup codes</h1>
        <p className="lg-sub">Each code works once if you lose your phone. They are shown only now. Keep them somewhere safe.</p>
        <ul className="lg-codes">
          {s.codes.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <label className="rg-check" style={{ marginTop: 22 }}>
          <input type="checkbox" checked={saved} onChange={(e) => setSaved(e.target.checked)} />
          <i />
          <span>I have saved these codes.</span>
        </label>
        <button className="bc lg-go" disabled={!saved} onClick={() => tx(() => finishSetup())}>
          Open the portal
        </button>
      </>
    );
  }
  return (
    <>
      <div className="kick mono">Step 2 of 3</div>
      <h1>Set up your authenticator</h1>
      <p className="lg-sub">Scan this with an authenticator app (Google Authenticator, Microsoft Authenticator, Aegis and others), or type the key.</p>
      <div className="lg-qr">
        <img src={qr} alt="QR code for your authenticator app" />
      </div>
      <span className="lg-key">{secret}</span>
      <form action={a}>
        <p className="lg-sub" style={{ marginTop: 20 }}>Then type the 6-digit code the app shows.</p>
        <CodeBoxes />
        <Err s={s} />
        <button className="bc lg-go" disabled={p}>
          {p ? 'Checking…' : 'Confirm'}
        </button>
      </form>
    </>
  );
}
