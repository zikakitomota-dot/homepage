// The monster and its food, used in Secret Rule and on its piece in the Logic puzzle box.
import type { Food } from '@/lib/games/secret-rule';

const fill = { red: '#e0402c', blue: '#2f6fd0', yellow: '#ffc727' };
const shapes = {
  circle: 'M24 4a20 20 0 1 0 0 40a20 20 0 1 0 0-40z', square: 'M6 6h36v36H6z', triangle: 'M24 4 45 42H3z',
  star: 'M24 3l6.300 13.200 14.500 1.900-10.600 10 2.700 14.400L24 35.500 11.100 42.500l2.700-14.400-10.600-10 14.500-1.900z',
};

export function FoodArt({ food }: { food: Food }) {
  const scale = food.size === 'big' ? 1 : 0.52;
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path d={shapes[food.shape]} fill={fill[food.colour]} stroke="#22173a" strokeWidth={2.5 / scale} strokeLinejoin="round" transform={`translate(24 24) scale(${scale}) translate(-24 -24)`} /></svg>;
}

const furs = ['#7ac65a', '#f29b4b', '#6cc3d5'];
export function MonsterArt({ n = 1, mood = 'calm' }: { n?: number; mood?: 'calm' | 'happy' | 'yuck' }) {
  const line = { stroke: '#22173a', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  return <svg viewBox="0 0 160 150" aria-hidden="true">
    <g {...line}>
      <path d="M44 34 30 8l28 16zM116 34l14-26-28 16z" fill="#ffe39a" />
      <path d="M80 20c40 0 60 26 60 62 0 40-22 60-60 60S20 122 20 82c0-36 20-62 60-62z" fill={furs[(n - 1) % furs.length]} />
      <circle cx="58" cy="62" r="16" fill="#fff" /><circle cx="102" cy="62" r="16" fill="#fff" />
      <g fill="#22173a" stroke="none">{mood === 'yuck' ? <><circle cx="50" cy="66" r="6" /><circle cx="94" cy="66" r="6" /></> : <><circle cx="60" cy="65" r="7" /><circle cx="100" cy="65" r="7" /></>}</g>
      {mood === 'happy' ? <><path d="M44 92h72c0 44-72 44-72 0z" fill="#7a2036" /><path d="M54 93l7 11 7-11zM92 93l7 11 7-11z" fill="#fff" strokeWidth="2.5" /></>
        : mood === 'yuck' ? <><path d="M46 112c10-14 20 4 34-8s24 6 34-6" fill="none" /><path d="M72 110c0 26 24 26 22 0" fill="#f28fae" /></>
          : <path d="M54 104c14 10 38 10 52 0" fill="none" />}
    </g>
  </svg>;
}
