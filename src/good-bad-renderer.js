function relationClass(text) {
  if (text === 'คู่มิตร') return 'relation-friend';
  if (text === 'คู่ศัตรู') return 'relation-enemy';
  if (String(text).includes('ธาตุ')) return 'relation-element';
  return 'relation-default';
}

export function renderGoodBadTable(container, tableData) {
  container.innerHTML = '';
  if (!tableData?.columns?.length) return;

  tableData.columns.forEach(column => {
    const col = document.createElement('section');
    col.className = `good-bad-column${column.isBad ? ' is-bad' : ''}`;
    if (column.reasons.length) col.title = column.reasons.join(' • ');

    column.occurrences.forEach(item => {
      const block = document.createElement('div');
      block.className = `good-bad-occurrence${item.isBadHouse ? ' bad-house' : ''}`;

      const house = document.createElement('div');
      house.className = 'good-bad-house';
      house.textContent = item.house || '-';

      const star = document.createElement('div');
      star.className = 'good-bad-star';
      star.textContent = String(column.star);

      block.append(house, star);
      col.appendChild(block);
    });

    const result = document.createElement('div');
    result.className = 'good-bad-result';

    const sum = document.createElement('div');
    sum.className = 'good-bad-sum';
    sum.textContent = column.sum == null ? 'ผลรวม -' : `ผลรวม ${column.sum}`;
    result.appendChild(sum);

    column.relationships.slice(0, 2).forEach(text => {
      const rel = document.createElement('div');
      rel.className = `good-bad-relation ${relationClass(text)}`;
      rel.textContent = text;
      result.appendChild(rel);
    });

    col.appendChild(result);
    container.appendChild(col);
  });
}
