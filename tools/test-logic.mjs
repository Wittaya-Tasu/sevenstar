import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { calculateChartRows } from '../src/chart-calculator.js';
import { calculateTaksa } from '../src/taksa-calculator.js';
import { buildGoodBadTable } from '../src/good-bad-calculator.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));
const calendar = read('data/calendar-mapping.json');
const starPower = read('data/star-power.json');
const relationships = read('data/relationships.json');
const taksa = read('data/taksa.json');
const chartLayout = read('data/chart-layout.json');
const rules = read('data/good-bad-rules.json');

const assert = (condition, message) => {
  if (!condition) throw new Error(`FAIL: ${message}`);
  console.log(`PASS: ${message}`);
};

// ชุดเดียวกับภาพทดสอบโดยประมาณ: วัน 7 / เดือน 5 / ปี 1
const chart = calculateChartRows(7, 5, 1, starPower, calendar);
const taksaResult = calculateTaksa(7, 42, 43, 'running', taksa);
const tableOrig = buildGoodBadTable({
  chart,
  chartLayout,
  relationships,
  taksaOriginal: taksaResult.original,
  taksaTransit: taksaResult.transit,
  taksaMode: 'orig',
  rules
});

assert(tableOrig.columns.length === 7, 'Good/Bad table has 7 star columns');
assert(tableOrig.columns.every(col => col.occurrences.length === 3), 'Each star column has exactly 3 occurrences');

const star1 = tableOrig.columns.find(col => col.star === 1);
const badStar1Positions = star1.occurrences.filter(x => x.isBadHouse).map(x => x.house);
assert(badStar1Positions.includes('หินะ') && badStar1Positions.includes('มรณะ'), 'Star 1 bad positions are individually identified as หินะ and มรณะ');
assert(star1.occurrences.some(x => !x.isBadHouse), 'Star 1 also has a non-bad occurrence that must remain normal color');

// ผลรวม/ความสัมพันธ์ต้องมาจาก R6 ของดาวนั้น
for (const col of tableOrig.columns) {
  const yearItem = chart.columns.find(item => item.R6 === col.star);
  assert(col.resultColumn === yearItem.col && col.sum === yearItem.R8, `Star ${col.star} result follows its R6 column`);
}

const summaryFlat = tableOrig.summaryColumns.flat();
for (const name of ['หินะ','อริ','มรณะ','พยายะ','กาลี']) {
  assert(summaryFlat.some(item => item.name === name), `Summary contains ${name}`);
}

const kaleeItem = summaryFlat.find(item => item.name === 'กาลี');
const kaleeColumn = tableOrig.columns.find(col => col.star === kaleeItem.star);
assert(kaleeColumn.isKalee === true, 'Summary กาลี points to the active Kalee star');


// v1.3: ปิดทักษา = ไม่มีกาลีในคอลัมน์และ Summary แต่ภพเสียยังคงอยู่
const tableNone = buildGoodBadTable({
  chart, chartLayout, relationships,
  taksaOriginal: taksaResult.original,
  taksaTransit: taksaResult.transit,
  taksaMode: 'none',
  rules
});
assert(tableNone.columns.every(col => col.isKalee === false), 'Taksa OFF disables Kalee status on all star columns');
assert(!tableNone.summaryColumns.flat().some(item => item.name === 'กาลี'), 'Taksa OFF removes Kalee from bad-position summary');
assert(tableNone.summaryColumns.flat().some(item => item.name === 'หินะ'), 'Taksa OFF keeps bad-house summary active');

// v1.3: gray highlight rule is set intersection across whole R7/R9 rows, not same-column matching
const r7Names = chart.columns.map(item => item.R7);
const r9Names = chart.columns.map(item => item.R9);
const shared = new Set(r7Names.filter(name => r9Names.includes(name)));
assert(shared.size >= 1, 'R7/R9 cross-row intersection finds shared star names');
const crossColumnShared = [...shared].some(name => r7Names.indexOf(name) !== r9Names.indexOf(name));
assert(crossColumnShared, 'R7/R9 shared-name rule works even when the matching name is in different columns');

console.log('\nAll logic checks passed.');
