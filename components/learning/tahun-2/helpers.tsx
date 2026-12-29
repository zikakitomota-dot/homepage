// The two animals who run the language worlds. Our own art, 48 x 48.
import { at, c, eye, g, ink, l, o, p, r } from './draw';

/** Cico the house gecko, librarian of Perpustakaan Ajaib. */
export function Cico() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">{g(p('M11 48q1-14 13-14t13 14z', '#8a2f3f'), p('M20 35h8l-4 6z', '#fff'), l('M9 47q-6-1-6-7M39 47q6-1 6-7', '#d9b27a', 4), p('M5 21Q7 5 24 5t19 16q0 9-8 13-6 4-11 4t-11-4Q5 30 5 21z', '#e8c48f'), c(13, 13, 7.5, '#e8c48f'), c(35, 13, 7.5, '#e8c48f'), c(13, 15, 6, '#fff'), c(35, 15, 6, '#fff'), c(14, 15, 3.4, ink), c(34, 15, 3.4, ink), c(15, 14, 1, '#fff'), c(35, 14, 1, '#fff'), <g fill="none" stroke="#8a2f3f" strokeWidth="2.2"><circle cx="13" cy="15" r="7.5" /><circle cx="35" cy="15" r="7.5" /><path d="M20.5 14q3.5-2 7 0" /></g>, l('M13 28q11 8 22 0', ink, 2.2), c(22, 24, 0.9, ink), c(26, 24, 0.9, ink), o(9, 26, 3, 2, '#f2a58f'), o(39, 26, 3, 2, '#f2a58f'), c(24, 9, 1.4, '#c98f55'), c(20, 7, 1, '#c98f55'), c(28, 7, 1, '#c98f55'))}</svg>;
}

/** Hugo the hornbill, ringmaster of The Big Top. */
export function Hugo() {
  return <svg viewBox="0 0 48 48" aria-hidden="true">{g(p('M8 48q0-15 15-15t15 15z', '#d8412f'), p('M18 34h10l-5 10z', '#fff'), l('M23 40l-4-2v4zM23 40l4-2v4z', '#26333a', 2), c(22, 24, 13, '#2b3236'), p('M14 26q4 10 14 8-2 5-7 5-6-1-7-13z', '#f6f1e4'), p('M27 20q14-4 20 8-10-3-20 2z', '#ffc531'), p('M27 28q11-2 17 2-8 2-17 1z', '#e89a1a'), p('M27 19q2-8 13-7 3 4-3 7z', '#e8602f'), c(24, 21, 4.6, '#fff'), eye(25, 21, 2.2), at(6, -3, 0.6, g(r(10, 4, 28, 20, '#26333a', 2), r(10, 17, 28, 5, '#d8412f'), r(3, 23, 42, 5, '#26333a', 2.5))))}</svg>;
}
