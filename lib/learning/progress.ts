// Additive curriculum namespace: never rewrites general-game Journey data.
import { curriculumActivities, detektifBunyi, dengarSebutPilih } from './curriculum';
export const CURRICULUM_STORAGE_KEY = 'zalea-curriculum-progress-v1';
export const CURRICULUM_EVENT = 'zalea-curriculum-progress-changed';
export type CurriculumSession = {
  sessionId: string; activityId: string; countryCode: string; curriculumVersion: string; mode: string;
  listeningAttempted: number; listeningCorrect: number; speakingPractised: number; adultObserved: number;
  completedAt: string;
  listeningMissions?: { id: string; attempted: number; correct: number }[];
};
export type CurriculumProgress = { version: 1; sessions: CurriculumSession[] };
type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export const emptyCurriculumProgress = (): CurriculumProgress => ({ version: 1, sessions: [] });
const isCount = (n: unknown, max: number): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max;
function validSession(value: unknown): value is CurriculumSession {
  if (!value || typeof value !== 'object') return false;
  const v = value as CurriculumSession;
  const activity=curriculumActivities.find(item=>item.activityId===v.activityId);
  if(!activity)return false;
  if(v.activityId===dengarSebutPilih.activityId){
    if(!Array.isArray(v.listeningMissions)||v.listeningMissions.length!==3)return false;
    const ids=['letters','syllables','utterances'];
    if(v.listeningMissions.some((mission,index)=>mission?.id!==ids[index]||mission.attempted!==(index<2?3:v.mode==='beginner'?2:4)||!isCount(mission.correct,mission.attempted)))return false;
    if(v.listeningMissions.reduce((sum,mission)=>sum+mission.correct,0)!==v.listeningCorrect)return false;
  }else if(v.activityId===detektifBunyi.activityId&&v.listeningMissions!==undefined)return false;
  return typeof v.sessionId === 'string' && /^[a-zA-Z0-9-]{1,100}$/.test(v.sessionId) &&
    v.countryCode === activity.countryCode && v.curriculumVersion === activity.curriculumVersion && ['beginner','intermediate','challenge'].includes(v.mode) &&
    isCount(v.listeningAttempted,10) && v.listeningAttempted === (v.mode === 'beginner' ? 8 : 10) &&
    isCount(v.listeningCorrect,v.listeningAttempted) && v.speakingPractised === 4 &&
    isCount(v.adultObserved,v.speakingPractised) && typeof v.completedAt === 'string' && Number.isFinite(Date.parse(v.completedAt));
}
// Strict (the default) is for imported files: one bad record rejects the file so
// the grown-up sees an error. Lenient is for what is already saved on this device:
// a record that no longer passes (say, after a content update changed the counts)
// is skipped, never allowed to hide the rest of the child's history.
export function parseCurriculumProgress(text: string, options: { lenient?: boolean } = {}): CurriculumProgress {
  if (text.length > 256 * 1024) throw Error('Fail terlalu besar.');
  const raw = JSON.parse(text);
  if (raw?.version !== 1 || !Array.isArray(raw.sessions) || raw.sessions.length > 250) throw Error('Fail kemajuan kurikulum tidak sah.');
  if (!options.lenient && !raw.sessions.every(validSession)) throw Error('Fail kemajuan kurikulum tidak sah.');
  const valid = (raw.sessions as unknown[]).filter(validSession);
  // Whitelist fields: do not preserve arbitrary imported personal data.
  const sessions: CurriculumSession[] = valid.map((v: CurriculumSession) => ({
    sessionId:v.sessionId,activityId:v.activityId,countryCode:v.countryCode,curriculumVersion:v.curriculumVersion,mode:v.mode,
    listeningAttempted:v.listeningAttempted,listeningCorrect:v.listeningCorrect,speakingPractised:v.speakingPractised,adultObserved:v.adultObserved,completedAt:new Date(v.completedAt).toISOString(),
    ...(v.listeningMissions?{listeningMissions:v.listeningMissions.map(mission=>({id:mission.id,attempted:mission.attempted,correct:mission.correct}))}:{}),
  }));
  return { version:1, sessions:sessions.filter((v,i) => sessions.findIndex(other=>other.sessionId===v.sessionId)===i) };
}
function storage(target?: StorageLike): StorageLike | null {
  if (target) return target; try { return typeof window !== 'undefined' ? window.localStorage : null; } catch { return null; }
}
export function readCurriculumProgress(target?: StorageLike): CurriculumProgress {
  try { return parseCurriculumProgress(storage(target)?.getItem(CURRICULUM_STORAGE_KEY) ?? '{"version":1,"sessions":[]}', { lenient: true }); } catch { return emptyCurriculumProgress(); }
}
export const CURRICULUM_BACKUP_KEY = `${CURRICULUM_STORAGE_KEY}-unreadable-backup`;
// Every saved record as stored, including ones this version of the site can't
// read. Writes keep them, so a later fix or migration can still recover them.
function storedSessions(target?: StorageLike): unknown[] {
  const area = storage(target);
  let text: string | null = null;
  try { text = area?.getItem(CURRICULUM_STORAGE_KEY) ?? null; } catch { return []; }
  if (text === null) return [];
  try {
    const raw = JSON.parse(text);
    if (raw?.version === 1 && Array.isArray(raw.sessions)) return raw.sessions;
  } catch { /* fall through */ }
  // Unreadable or from a newer format: copy it aside before anything overwrites it.
  try { if (area && area.getItem(CURRICULUM_BACKUP_KEY) === null) area.setItem(CURRICULUM_BACKUP_KEY, text); } catch { /* storage full or blocked */ }
  return [];
}
const sessionIdOf = (value: unknown) => (value && typeof value === 'object' ? (value as { sessionId?: unknown }).sessionId : undefined);
const uniqueById = (list: unknown[]) => list.filter((v, i) => { const id = sessionIdOf(v); return id === undefined || list.findIndex(other => sessionIdOf(other) === id) === i; });
function write(value: { version: 1; sessions: unknown[] }, target?: StorageLike) {
  try {
    const area=storage(target); if(!area)return false; area.setItem(CURRICULUM_STORAGE_KEY,JSON.stringify(value));
    if(typeof window!=='undefined')window.dispatchEvent(new Event(CURRICULUM_EVENT));return true;
  } catch { return false; }
}
export function recordCurriculumSession(session: CurriculumSession,target?: StorageLike) {
  if(!validSession(session))return false;
  const stored=storedSessions(target);
  if(stored.some(old=>sessionIdOf(old)===session.sessionId))return true;
  return write({version:1,sessions:[...stored,session].slice(-250)},target);
}
export function importCurriculumProgress(text: string,target?: StorageLike) {
  const incoming=parseCurriculumProgress(text);const stored=storedSessions(target);
  return write({version:1,sessions:uniqueById([...stored,...incoming.sessions]).slice(-250)},target);
}
export function clearCurriculumProgress(target?: StorageLike) { return write(emptyCurriculumProgress(),target); }
