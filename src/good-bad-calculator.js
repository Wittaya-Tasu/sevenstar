import { getRelationships } from './relationships.js';

function normalizeTaksaName(name = '') {
  return String(name).replace(/จร$/, '');
}

function findColumnByRowValue(chart, rowKey, star) {
  return chart.columns.find(item => Number(item[rowKey]) === Number(star)) || null;
}

function starNameFromChart(chart, star) {
  return findColumnByRowValue(chart, 'R6', star)?.R7 || '';
}

function findKaleeStar(activeTaksa, badTaksaName) {
  const entry = Object.entries(activeTaksa || {}).find(([, name]) => normalizeTaksaName(name) === badTaksaName);
  return entry ? Number(entry[0]) : null;
}

export function buildGoodBadTable({
  chart,
  chartLayout,
  relationships,
  taksaOriginal,
  taksaTransit,
  taksaMode,
  rules
}) {
  if (!chart?.columns?.length) return { columns: [], summaryColumns: [] };

  const activeTaksa = taksaMode === 'none' ? {} : (taksaMode === 'trans' ? taksaTransit : taksaOriginal);
  const badHouses = new Set(rules.badHouses || []);
  const badTaksaName = rules.badTaksaName || 'กาลี';

  const columns = (rules.stars || [1, 2, 3, 4, 5, 6, 7]).map(star => {
    const occurrences = (rules.sourceRows || []).map(source => {
      const numberKey = source.numberRow;
      const item = findColumnByRowValue(chart, numberKey, star);
      const col = item?.col || null;
      const house = col ? chartLayout.houses[source.houseRow]?.[col - 1] || '' : '';
      return {
        sourceKey: source.key,
        sourceLabel: source.label,
        houseRow: source.houseRow,
        numberRow: source.numberRow,
        col,
        house,
        star,
        isBadHouse: badHouses.has(house)
      };
    });

    // ผลรวมและความสัมพันธ์ยึดคอลัมน์ที่เลขดาวนั้นอยู่ใน R6 เท่านั้น
    const yearItem = findColumnByRowValue(chart, rules.resultSource?.numberRow || 'R6', star);
    const relationList = yearItem
      ? (yearItem.relationships || getRelationships(yearItem.R6, yearItem.mappedStar, relationships))
      : [];

    const taksaName = normalizeTaksaName(activeTaksa?.[star] || '');
    const isKalee = taksaName === badTaksaName;
    const badHouseNames = occurrences.filter(item => item.isBadHouse).map(item => item.house);
    const isBad = badHouseNames.length > 0 || isKalee;

    return {
      star,
      starName: starNameFromChart(chart, star),
      occurrences,
      resultColumn: yearItem?.col || null,
      sum: yearItem?.R8 ?? null,
      relationships: relationList,
      taksaMode,
      taksaName,
      isKalee,
      badHouseNames,
      isBad,
      reasons: [
        ...badHouseNames.map(name => `ภพเสีย: ${name}`),
        ...(isKalee ? [`ทักษา${taksaMode === 'trans' ? 'จร' : 'เดิม'}: ${badTaksaName}`] : [])
      ]
    };
  });

  // สรุปตำแหน่งเสีย 4 ภพ + กาลี จากข้อมูลล่าสุดใน Main Chart
  const summaryByName = {};
  for (const badHouse of rules.badHouses || []) {
    let found = null;
    for (const column of columns) {
      const occurrence = column.occurrences.find(item => item.house === badHouse);
      if (occurrence) {
        found = {
          name: badHouse,
          star: column.star,
          starName: column.starName,
          type: 'house'
        };
        break;
      }
    }
    if (found) summaryByName[badHouse] = found;
  }

  const kaleeStar = findKaleeStar(activeTaksa, badTaksaName);
  if (kaleeStar != null) {
    summaryByName[badTaksaName] = {
      name: badTaksaName,
      star: kaleeStar,
      starName: starNameFromChart(chart, kaleeStar),
      type: 'taksa',
      taksaMode
    };
  }

  const summaryLayout = rules.summaryColumns || [
    ['หินะ', 'อริ', 'กาลี'],
    ['มรณะ', 'พยายะ']
  ];
  const summaryColumns = summaryLayout.map(names => names.map(name => summaryByName[name]).filter(Boolean));

  return { columns, summaryColumns };
}
