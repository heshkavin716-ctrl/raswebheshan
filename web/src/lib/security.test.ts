import { describe, expect, it } from 'vitest';
import { defaultForm, formState, isGoogleFormUrl, steps, validate } from './forms';
import { defaultHome, featuredEvent, mergeHome, statusOf } from './home';
import { events } from './events';
import { newSecret, totp, verifyTotp } from './totp';

describe('authenticator codes', () => {
  it('match the RFC 6238 test vector', () => {
    // secret "12345678901234567890" in base32, time 59 s: the last 6 digits of 94287082 are 287082
    expect(totp('GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ', 59_000)).toBe('287082');
  });
  it('accepts the current and neighbouring windows only', () => {
    const s = newSecret();
    const t = 1_700_000_000_000;
    expect(verifyTotp(s, totp(s, t), t)).toBe(true);
    expect(verifyTotp(s, totp(s, t - 30000), t)).toBe(true);
    expect(verifyTotp(s, totp(s, t - 90000), t)).toBe(false);
    expect(verifyTotp(s, 'abcdef', t)).toBe(false);
  });
});

describe('forms', () => {
  it('accepts only Google Form links', () => {
    expect(isGoogleFormUrl('https://docs.google.com/forms/d/e/abc/viewform')).toBe(true);
    expect(isGoogleFormUrl('https://forms.gle/abc')).toBe(true);
    expect(isGoogleFormUrl('http://forms.gle/abc')).toBe(false);
    expect(isGoogleFormUrl('https://docs.google.com.evil.com/forms/x')).toBe(false);
    expect(isGoogleFormUrl('https://example.com/forms/x')).toBe(false);
    expect(isGoogleFormUrl('javascript:alert(1)')).toBe(false);
  });
  it('works out open and closed from the dates', () => {
    const f = defaultForm('techtrek-4');
    expect(formState(f, new Date('2026-12-16')).state).toBe('open');
    expect(formState({ ...f, opensAt: '2027-01-01' }, new Date('2026-12-16')).state).toBe('soon');
    expect(formState({ ...f, closesAt: '2026-12-01' }, new Date('2026-12-16')).state).toBe('closed');
    expect(formState(defaultForm('join'), new Date('2030-01-01')).state).toBe('open');
    expect(formState(defaultForm('vertex-26'), new Date('2026-12-16')).state).toBe('closed');
  });
  it('checks a submission', () => {
    const f = defaultForm('techtrek-4');
    const ok = { answers: { name: 'A B', email: 'a@b.lk', school: 'IIT', team: 'Byte', year: 'Second' }, members: [{ name: 'C D', email: 'c@d.lk' }], consent: { rules: true, cv: false }, hasCv: false };
    expect(steps(f)).toHaveLength(3);
    expect(validate(f, ok).errors).toEqual({});
    expect(validate(f, { ...ok, members: [] }).errors.members).toBeTruthy();
    expect(validate(f, { ...ok, answers: { ...ok.answers, email: 'nope' } }).errors.email).toBeTruthy();
    expect(validate(f, { ...ok, consent: { rules: false, cv: false } }).errors.rules).toBeTruthy();
    expect(validate(f, { ...ok, members: Array.from({ length: 9 }, () => ({ name: 'x', email: 'x@y.lk' })) }).clean.members).toHaveLength(3);
  });
  it('has no team step for the join form', () => {
    expect(steps(defaultForm('join'))).toEqual(['About you', 'Check and send']);
  });
});

describe('home settings', () => {
  it('falls back to the defaults and keeps new sections', () => {
    expect(mergeHome(null)).toEqual(defaultHome);
    const m = mergeHome({ featured: 'vertex-26', sections: [{ key: 'stats', enabled: false }] });
    expect(m.sections[0]).toEqual({ key: 'stats', enabled: false });
    expect(m.sections).toHaveLength(7);
  });
  it('picks the soonest open event for automatic and any chosen event', () => {
    expect(featuredEvent('auto', new Date('2026-12-16')).slug).toBe('techtrek-4');
    expect(featuredEvent('vertex-26').slug).toBe('vertex-26');
  });
  it('computes status from dates, not by hand', () => {
    const by = (s: string) => events.find((e) => e.slug === s)!;
    expect(statusOf(by('techtrek-4'), new Date('2026-12-16')).label).toBe('Registration open');
    expect(statusOf(by('vertex-26'), new Date('2026-12-16')).label).toBe('Results coming soon');
    expect(statusOf(by('vertex-26'), new Date('2026-11-01')).label).toBe('Coming up');
    expect(statusOf(by('micromaze-3'), new Date('2026-12-16')).label).toBe('Results out');
  });
});
