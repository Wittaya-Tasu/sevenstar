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
    col.className = 'good-bad-column';
    if (column.reasons.length) col.title = column.reasons.join(' • ');

    column.occurrences.forEach(item => {
      const block = document.createElement('div');
      block.className = `good-bad-occurrence${item.isBadHouse ? ' bad-house' : ''}${column.isKalee ? ' kalee-star' : ''}`;

      // กาลี: ทำเลขทั้ง 3 ตำแหน่งเป็นแดง และใส่สามเหลี่ยมแดงมุมบนซ้ายทุกช่อง
      if (column.isKalee) {
        const marker = document.createElement('span');
        marker.className = 'good-bad-kalee-marker';
        marker.textContent = '▲';
        marker.title = `กาลี (${column.taksaMode === 'trans' ? 'ทักษาจร' : 'ทักษาเดิม'})`;
        block.appendChild(marker);
      }

      const house = document.createElement('div');
      house.className = 'good-bad-house';
      house.textContent = item.house || '-';

      const star = document.createElement('div');
      star.className = `good-bad-star${item.isBadHouse || column.isKalee ? ' is-bad-number' : ''}`;
      star.textContent = String(column.star);

      block.append(house, star);
      col.appendChild(block);
    });

    const result = document.createElement('div');
    result.className = 'good-bad-result';

    const sum = document.createElement('div');
    sum.className = 'good-bad-sum';
    sum.textContent = column.sum == null ? '-' : String(column.sum);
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

export function renderGoodBadSummary(container, tableData) {
  container.innerHTML = '';
  if (!tableData?.summaryColumns?.length) return;

  tableData.summaryColumns.forEach(items => {
    const column = document.createElement('div');
    column.className = 'bad-summary-column';

    items.forEach(item => {
      const card = document.createElement('div');
      card.className = `bad-summary-card ${item.type === 'taksa' ? 'is-kalee-summary' : ''}`;

      const label = document.createElement('div');
      label.className = 'bad-summary-label';
      label.textContent = item.name;

      const number = document.createElement('div');
      number.className = 'bad-summary-number';
      number.textContent = String(item.star);

      const starName = document.createElement('div');
      starName.className = 'bad-summary-star-name';
      starName.textContent = item.starName ? `พระ${item.starName}` : '-';

      card.append(label, number, starName);
      column.appendChild(card);
    });

    container.appendChild(column);
  });
}
