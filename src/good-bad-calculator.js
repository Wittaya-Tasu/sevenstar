import { getRelationships } from './relationships.js';

function normalizeTaksaName(name = '') {
  return String(name).replace(/จร$/, '');
}

function findColumnByRowValue(chart, rowKey, star) {
  return chart.columns.find(item => Number(item[rowKey]) === Number(star)) || null;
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
  if (!chart?.columns?.length) return { columns: [] };

  const activeTaksa = taksaMode === 'trans' ? taksaTransit : taksaOriginal;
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

    // ผลรวมและความสัมพันธ์ต้องยึดคอลัมน์ที่เลขดาวนั้นอยู่ใน R6 เท่านั้น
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

  return { columns };
}
