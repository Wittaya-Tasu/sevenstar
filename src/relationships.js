function normalizePair(a, b) {
  return [Math.min(a, b), Math.max(a, b)];
}

function samePair(pair, candidate) {
  const a = normalizePair(...pair);
  const b = normalizePair(...candidate);
  return a[0] === b[0] && a[1] === b[1];
}

export function getRelationships(baseStar, mappedStar, rules) {
  if (mappedStar === null || mappedStar === undefined) return [];
  if (baseStar === mappedStar) return [rules.sameStarLabel];

  const pair = [baseStar, mappedStar];
  const result = [];

  if (rules.friends.some(item => samePair(pair, item))) {
    result.push(rules.display.friendLabel);
  }
  if (rules.enemies.some(item => samePair(pair, item))) {
    result.push(rules.display.enemyLabel);
  }
  const element = rules.elements.find(item => samePair(pair, item.pair));
  if (element) result.push(element.label);

  return result;
}
