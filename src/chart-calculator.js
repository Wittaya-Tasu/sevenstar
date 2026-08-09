function mod(n, m) {
  return ((n % m) + m) % m;
}

export function getSequence(base) {
  return Array.from({ length: 7 }, (_, i) => ((base - 1 + i) % 7) + 1);
}

export function calculateAge(year, monthIndex, day, today = new Date()) {
  let years = today.getFullYear() - year;
  let months = today.getMonth() - monthIndex;
  if (today.getDate() < day) months -= 1;
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return {
    fullYears: Math.max(0, years),
    fullMonths: Math.max(0, months),
    runningAge: Math.max(0, years) + 1
  };
}

export function getZodiacForDate(year, monthIndex, day, calendar) {
  const rule = calendar.zodiacRule;
  const month = monthIndex + 1;
  const afterChange = month > rule.changeMonth || (month === rule.changeMonth && day >= rule.changeDay);
  const astroYear = afterChange ? year : year - 1;
  const diff = astroYear - rule.baseGregorianYear;
  const index = mod(rule.baseZodiacIndex + (rule.direction ?? -1) * diff, calendar.zodiac.length);
  return { ...calendar.zodiac[index], index, astroYear };
}

export function calculateBirthCore({ yearBE, month, day }, calendar, today = new Date()) {
  const year = yearBE - 543;
  const monthIndex = month - 1;
  const date = new Date(year, monthIndex, day);
  if (date.getFullYear() !== year || date.getMonth() !== monthIndex || date.getDate() !== day) {
    throw new Error('วันที่ไม่ถูกต้อง');
  }

  const jsWeekday = date.getDay();
  const dayNumber = calendar.weekdayNumbers[String(jsWeekday)];
  const monthNumber = calendar.monthNumbers[monthIndex];
  const zodiac = getZodiacForDate(year, monthIndex, day, calendar);
  const age = calculateAge(year, monthIndex, day, today);

  return { year, monthIndex, date, dayNumber, monthNumber, zodiac, age };
}

export function calculateChartRows(dayNumber, monthNumber, yearNumber, starPower, calendar) {
  const daySeq = getSequence(dayNumber);
  const monthSeq = getSequence(monthNumber);
  const yearSeq = getSequence(yearNumber);

  const columns = Array.from({ length: 7 }, (_, i) => {
    const r2 = daySeq[i];
    const r4 = monthSeq[i];
    const r6 = yearSeq[i];
    const sum = r2 + r4 + r6;
    const power = starPower.powers[String(sum)] || { name: '-', star: null };
    return {
      col: i + 1,
      R2: r2,
      R4: r4,
      R6: r6,
      R7: calendar.basicStarNames[r6] || '-',
      R8: sum,
      R9: power.name,
      mappedStar: power.star
    };
  });

  return { daySeq, monthSeq, yearSeq, columns };
}
