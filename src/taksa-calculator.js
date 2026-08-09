function mod(n, m) {
  return ((n % m) + m) % m;
}

export function calculateOriginalTaksa(dayNumber, taksa) {
  const start = taksa.assignmentPath.indexOf(dayNumber);
  const result = {};
  if (start < 0) return result;

  taksa.names.forEach((name, i) => {
    const pos = taksa.assignmentPath[(start + i) % taksa.assignmentPath.length];
    result[pos] = name;
  });
  return result;
}

export function calculateTransitTaksa(dayNumber, age, taksa) {
  const path = taksa.transitCountingPath;
  let start = path.indexOf(dayNumber);
  // เลข 5 มีสองตำแหน่งในเส้นทางนับทักษาจร ตามกฎที่ผู้ใช้กำหนด
  if (dayNumber === 5) start = path.lastIndexOf(5);
  if (start < 0) return {};

  const finalIndex = mod(start + age - 1, path.length);
  const newBariwan = path[finalIndex];
  const assignmentStart = taksa.assignmentPath.indexOf(newBariwan);
  const result = {};

  taksa.names.forEach((name, i) => {
    const pos = taksa.assignmentPath[(assignmentStart + i) % taksa.assignmentPath.length];
    result[pos] = `${name}จร`;
  });
  return result;
}

export function calculateTaksa(dayNumber, fullAge, runningAge, ageMode, taksa) {
  const age = ageMode === 'full' ? fullAge : runningAge;
  return {
    original: calculateOriginalTaksa(dayNumber, taksa),
    transit: calculateTransitTaksa(dayNumber, age, taksa),
    ageUsed: age
  };
}
