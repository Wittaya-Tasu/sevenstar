import { APP_CONFIG } from './config.js';

const DATA_FILES = {
  chartLayout: './data/chart-layout.json',
  calendar: './data/calendar-mapping.json',
  starPower: './data/star-power.json',
  relationships: './data/relationships.json',
  taksa: './data/taksa.json',
  taksaMeanings: './data/interpretations/taksa-meanings.json',
  goodBadRules: './data/good-bad-rules.json'
};

async function loadJSON(path) {
  const response = await fetch(path, { cache: 'no-store' });
  if (!response.ok) throw new Error(`โหลด ${path} ไม่สำเร็จ (${response.status})`);
  return response.json();
}

async function tryLoadRemoteDatabase() {
  if (!APP_CONFIG.remoteDatabase.enabled || !APP_CONFIG.remoteDatabase.url) {
    return { ok: false, data: null, reason: 'disabled' };
  }
  try {
    const response = await fetch(APP_CONFIG.remoteDatabase.url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    return { ok: true, data, reason: null };
  } catch (error) {
    return { ok: false, data: null, reason: error.message };
  }
}

export async function loadAppData() {
  const entries = await Promise.all(
    Object.entries(DATA_FILES).map(async ([key, path]) => [key, await loadJSON(path)])
  );
  const local = Object.fromEntries(entries);
  const remote = await tryLoadRemoteDatabase();

  // ยังไม่ merge remote เข้ากับกฎคำนวณโดยอัตโนมัติ เพื่อป้องกัน schema ที่ไม่ตรงกัน
  return { ...local, remote };
}
