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

// Manual Override ตัวอย่าง: วัน=1 เดือน=1 ปี=7
const chart = calculateChartRows(1, 1, 7, starPower, calendar);
assert(chart.columns[0].R2 === 1 && chart.columns[0].R4 === 1 && chart.columns[0].R6 === 7, 'Manual Override bases create first column 1/1/7');
assert(JSON.stringify(chart.monthSeq) === JSON.stringify([1,2,3,4,5,6,7]), 'Month Override 1 regenerates the full month row');

const taksaResult = calculateTaksa(1, 42, 43, 'running', taksa);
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
assert(tableOrig.columns.every(col => col.occurrences.length === 3), 'Each star column contains exactly 3 house/star occurrences');

const star2 = tableOrig.columns.find(col => col.star === 2);
assert(star2.badHouseNames.includes('หินะ'), 'Star 2 is bad when its grouped houses include หินะ');
assert(star2.isBad === true, 'Bad house makes the star column bad');

const star6 = tableOrig.columns.find(col => col.star === 6);
assert(star6.isKalee === true, 'Original Taksa for day 1 marks star 6 as กาลี');
assert(star6.isBad === true, 'กาลี makes the star column bad');

// ผลรวม/ความสัมพันธ์ต้องมาจากคอลัมน์ R6 ของดาวนั้น
for (const col of tableOrig.columns) {
  const yearItem = chart.columns.find(item => item.R6 === col.star);
  assert(col.resultColumn === yearItem.col && col.sum === yearItem.R8, `Star ${col.star} result follows its R6 column`);
}

// เมื่อ Override เลขวัน ทักษาต้องเปลี่ยนตามเลขวันใหม่
const taksaDay3 = calculateTaksa(3, 42, 43, 'running', taksa);
assert(taksaDay3.original[3] === 'บริวาร', 'Day Override 3 recalculates original Taksa from star 3');

console.log('\nAll logic checks passed.');
