// Small drawn pieces shared by every game world (and by Pulau Nombor).
const tones = ['#f2c29b', '#e0a57a', '#c98b5a', '#a86b42', '#7b4a2c'];
const shirts = ['#e8503a', '#2f80ed', '#27ae60', '#9b51e0', '#f2994a', '#1aa6b7'];
const hairs = ['#2c3338', '#3a2b20', '#5b3a22'];

/** A child, varied by index (skin tone, shirt, hair or tudung). */
export function Kid({ n }: { n: number }) {
  const t = tones[n % 5], s = shirts[(n * 7) % 6], h = hairs[(n * 3) % 3], scarf = n % 4 === 1, sc = shirts[(n + 2) % 6];
  return <svg viewBox="0 0 42 42" aria-hidden="true">
    <path d="M7 42c0-9 28-9 28 0" fill={s} />
    <circle cx="21" cy="20" r="10" fill={t} />
    {scarf
      ? <><path d="M8 22C8 10 34 10 34 22v8c-3-6-23-6-26 0z" fill={sc} /><path d="M9 24c0 8 24 8 24 0v6c0 4-24 4-24 0z" fill={sc} /></>
      : <path d="M11 18c0-8 20-8 20 0-4-3-16-3-20 0z" fill={h} />}
    <circle cx="17.5" cy="21" r="1.4" fill="#1d2b36" /><circle cx="24.5" cy="21" r="1.4" fill="#1d2b36" />
    <path d="M18 25q3 2 6 0" stroke="#1d2b36" strokeWidth="1.4" fill="none" strokeLinecap="round" />
  </svg>;
}

export function Star({ on = true }: { on?: boolean }) {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill={on ? '#ffc727' : '#dbe7ec'} stroke={on ? '#e0a400' : '#c3d0d6'} strokeWidth="1.2" d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z" /></svg>;
}

/** The storybook guide: a reading owl. */
export function Owl() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#f4b63f" />
    <path d="M11 30c0-14 4-20 11-20s11 6 11 20c0 5-5 8-11 8s-11-3-11-8z" fill="#8a5a3b" />
    <path d="M15 31c0-5 3-8 7-8s7 3 7 8c0 3-3 5-7 5s-7-2-7-5z" fill="#f3dcc0" />
    <circle cx="17.5" cy="19" r="4.6" fill="#fff" /><circle cx="26.5" cy="19" r="4.6" fill="#fff" />
    <circle cx="17.8" cy="19.4" r="2" fill="#1d2b36" /><circle cx="26.2" cy="19.4" r="2" fill="#1d2b36" />
    <path d="m20.5 23 1.5 2.4 1.5-2.4z" fill="#e0a400" />
    <path d="M12 12l3 4M32 12l-3 4" stroke="#8a5a3b" strokeWidth="3" strokeLinecap="round" />
  </svg>;
}

/** The puzzle-box guide: a fox in a cap. */
export function Fox() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#6b3fa0" />
    <path d="M9 12l6 10M35 12l-6 10" stroke="#e8823e" strokeWidth="6" strokeLinecap="round" />
    <path d="M10 22c0-7 5-11 12-11s12 4 12 11c0 5-6 13-12 13s-12-8-12-13z" fill="#e8823e" />
    <path d="M14 27c3 0 6 2 8 6 2-4 5-6 8-6-1 4-4 8-8 8s-7-4-8-8z" fill="#fff4e6" />
    <circle cx="17.5" cy="23" r="1.8" fill="#2a1f17" /><circle cx="26.5" cy="23" r="1.8" fill="#2a1f17" />
    <circle cx="22" cy="30" r="1.8" fill="#2a1f17" />
    <path d="M12 15c2-5 18-5 20 0z" fill="#ffd04f" /><path d="M12 15h24" stroke="#d4a017" strokeWidth="2.4" strokeLinecap="round" />
  </svg>;
}

/** The Science guide: a frog explorer with a sun hat and a magnifying glass. */
export function Frog() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#2f6b4f" />
    <ellipse cx="22" cy="29" rx="13" ry="10" fill="#7cc36b" />
    <circle cx="15" cy="19" r="5.5" fill="#7cc36b" /><circle cx="29" cy="19" r="5.5" fill="#7cc36b" />
    <circle cx="15" cy="19" r="3" fill="#fff" /><circle cx="29" cy="19" r="3" fill="#fff" />
    <circle cx="15.6" cy="19.4" r="1.6" fill="#1f2a22" /><circle cx="29.6" cy="19.4" r="1.6" fill="#1f2a22" />
    <path d="M16 30c3 3 9 3 12 0" stroke="#1f4a36" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M10 13c1-6 23-6 24 0z" fill="#e9c46a" /><path d="M7 13.5h30" stroke="#b9861a" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="34" cy="31" r="4" fill="#dff3f7" stroke="#f4b63f" strokeWidth="2" /><path d="M31 34l-3 3" stroke="#f4b63f" strokeWidth="2.4" strokeLinecap="round" />
  </svg>;
}

/** The Geography guide: a penguin traveller with a red scarf and a sun hat. */
export function Penguin() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#1f5f8a" />
    <ellipse cx="22" cy="27" rx="12" ry="13" fill="#13293d" />
    <ellipse cx="22" cy="29" rx="8" ry="10" fill="#fff" />
    <circle cx="18.5" cy="21" r="3" fill="#fff" /><circle cx="25.5" cy="21" r="3" fill="#fff" />
    <circle cx="19" cy="21.4" r="1.6" fill="#13293d" /><circle cx="26" cy="21.4" r="1.6" fill="#13293d" />
    <path d="M20 25l2 3 2-3z" fill="#f4b63f" />
    <path d="M14 31c3 2 13 2 16 0l-1 3c-4 1.6-10 1.6-14 0z" fill="#d64545" />
    <path d="M11 15c1-6 21-6 22 0z" fill="#f4cf6a" /><path d="M8 15.5h28" stroke="#b9861a" strokeWidth="2.4" strokeLinecap="round" />
  </svg>;
}

/** The Life Skills guide: a ginger cat shopkeeper in a striped apron. */
export function Cat() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#a3361a" />
    <path d="M10 13l3 10h18l3-10-8 5h-8z" fill="#f0a04b" />
    <path d="M12 15.5l2 5.5 3.5-2.3zM32 15.5l-2 5.5-3.5-2.3z" fill="#f7c9a0" />
    <ellipse cx="22" cy="25" rx="11" ry="9.5" fill="#f0a04b" />
    <path d="M17 18.5c1.4 1.2 3 1.2 5 0 2 1.2 3.6 1.2 5 0" stroke="#c46f22" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <circle cx="18" cy="24" r="1.9" fill="#1b2a3a" /><circle cx="26" cy="24" r="1.9" fill="#1b2a3a" />
    <path d="M20.6 27.2h2.8l-1.4 1.6z" fill="#d64545" />
    <path d="M22 28.8c-.8 1.4-2.4 1.6-3.4.8M22 28.8c.8 1.4 2.4 1.6 3.4.8" stroke="#1b2a3a" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    <path d="M10.5 26.5l5 .5M10.5 29.5l5-.4M33.5 26.5l-5 .5M33.5 29.5l-5-.4" stroke="#fff" strokeWidth=".9" strokeLinecap="round" />
    <path d="M13 34.5c2-1.6 16-1.6 18 0l-1.4 6.6c-4 1.6-11.2 1.6-15.2 0z" fill="#fff6e6" />
    <path d="M16 33.8v7.6M20.5 33.4v8.4M25 33.4v8.4M29.5 33.8v7.6" stroke="#a3361a" strokeWidth="1.6" />
  </svg>;
}

/** The Maths guide: Bolt, a little workshop robot with a yellow antenna light. */
export function Bolt() {
  return <svg viewBox="0 0 44 44" aria-hidden="true">
    <circle cx="22" cy="22" r="21" fill="#ffce00" />
    <path d="M22 5v6" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" /><circle cx="22" cy="5.5" r="2.6" fill="#fff" stroke="#1a1a1a" strokeWidth="1.4" />
    <rect x="10" y="11" width="24" height="17" rx="5.5" fill="#9fb3c4" stroke="#1a1a1a" strokeWidth="1.4" />
    <circle cx="17" cy="19" r="2.6" fill="#1a1a1a" /><circle cx="27" cy="19" r="2.6" fill="#1a1a1a" />
    <path d="M18 23.4q4 2.6 8 0" stroke="#1a1a1a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <rect x="13" y="29.5" width="18" height="12" rx="3.5" fill="#7f95a8" stroke="#1a1a1a" strokeWidth="1.4" />
    <rect x="19" y="32.5" width="6" height="4.5" rx="1" fill="#ffce00" />
  </svg>;
}

/** Pip the chameleon, the Art & Music guide. Pip can take the colour being painted. */
export function Pip({ colour = '#35a08f' }: { colour?: string }) {
  const line = { stroke: '#2b1420', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const, tail = 'M20 38C6 36 2 50 11 53c8 2 11-8 4-9';
  return <svg viewBox="0 0 72 66" aria-hidden="true"><g fill="none" {...line}>
    <path d="M2 57h68" stroke="#8a5a1c" strokeWidth="7" /><path d={tail} strokeWidth="9" /><path d={tail} stroke={colour} strokeWidth="4.5" />
    <path d="M24 42l-2 13M44 42l3 13" strokeWidth="10" /><path d="M24 42l-2 12M44 42l3 12" stroke={colour} strokeWidth="5" />
    <path d="M14 40c0-18 14-26 28-24L48 3c8 3 14 9 16 17l5 6c-2 7-9 10-17 9-4 9-12 12-22 12-8 0-16-2-16-7z" fill={colour} /><circle cx="52" cy="20" r="8" fill="#fff" /><path d="M52 32c6 1 11-1 15-4" />
  </g><circle cx="54" cy="20" r="3.4" fill="#2b1420" /><g fill="#fff3cf"><circle cx="27" cy="29" r="3" /><circle cx="36" cy="35" r="3" /><circle cx="38" cy="24" r="2.5" /></g></svg>;
}
