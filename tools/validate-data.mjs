import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const read = p => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'));

const layout = read('data/chart-layout.json');
const calendar = read('data/calendar-mapping.json');
const power = read('data/star-power.json');
const rel = read('data/relationships.json');
const taksa = read('data/taksa.json');
const goodBad = read('data/good-bad-rules.json');

const assert = (condition, message) => {
  if (!condition) throw new Error(`FAIL: ${message}`);
  console.log(`PASS: ${message}`);
};

assert(layout.columns === 7 && layout.rows === 11, 'Main Chart = 7 columns × 11 rows');
assert(layout.houses.R1.length === 7 && layout.houses.R3.length === 7 && layout.houses.R5.length === 7, 'House rows each have 7 names');
assert(calendar.monthNumbers.length === 12, 'Month mapping has 12 months');
assert(calendar.zodiac.length === 12, 'Zodiac mapping has 12 entries');
assert(Object.keys(power.powers).length === 19, 'Star power mapping covers 3 through 21');
assert(power.powers['12'].name === 'ราหู' && power.powers['12'].star === 8, '12 maps to Rahu/star 8');
assert([9,11,13,14,16,18].every(n => power.powers[String(n)].star === null), 'Special powers are non-convertible');
assert(rel.sameStarLabel === 'กำลังตัวเอง', 'Same star label is กำลังตัวเอง');
assert(JSON.stringify(taksa.gridPositions) === JSON.stringify([1,2,3,6,null,4,8,5,7]), 'Taksa grid positions are correct');
assert(JSON.stringify(taksa.transitCountingPath) === JSON.stringify([1,5,2,3,4,7,5,8,6]), 'Taksa transit path is correct');
assert(JSON.stringify(goodBad.stars) === JSON.stringify([1,2,3,4,5,6,7]), 'Good/Bad table stars are 1 through 7');
assert(['หินะ','อริ','มรณะ','พยายะ'].every(name => goodBad.badHouses.includes(name)), 'Good/Bad rules contain all confirmed bad houses');
assert(goodBad.badTaksaName === 'กาลี', 'Good/Bad Taksa rule uses กาลี');
assert(goodBad.resultSource.numberRow === 'R6' && goodBad.resultSource.sumRow === 'R8', 'Good/Bad result follows R6 -> R8');
assert(JSON.stringify(goodBad.summaryColumns) === JSON.stringify([['หินะ','อริ','กาลี'],['มรณะ','พยายะ']]), 'Good/Bad summary layout is configured');

console.log('\nAll data checks passed.');
