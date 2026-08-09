export function renderMainChart(container, layout, showRowLabels = true, onCellClick = () => {}) {
  container.innerHTML = '';
  container.style.setProperty('--grid-cols', showRowLabels ? '35px repeat(7, 80px)' : 'repeat(7, 80px)');

  for (let r = 1; r <= layout.rows; r++) {
    if (showRowLabels) {
      const label = document.createElement('div');
      label.className = 'row-label-cell';
      if (layout.compactRows.includes(r)) label.classList.add('compact-row');
      if (layout.houseRows.includes(r)) label.classList.add('house-label');
      label.textContent = `R${r}`;
      container.appendChild(label);
    }

    for (let c = 1; c <= layout.columns; c++) {
      const cell = document.createElement('div');
      cell.className = 'chart-cell';
      cell.id = `cell-R${r}-C${c}`;
      cell.dataset.row = String(r);
      cell.dataset.col = String(c);

      if (layout.compactRows.includes(r)) cell.classList.add('compact-row');
      if (layout.houseRows.includes(r)) cell.classList.add('house-row');
      if (layout.numberRows.includes(r)) cell.classList.add('number-row');

      const houseNames = layout.houses[`R${r}`];
      if (houseNames) {
        const title = document.createElement('span');
        title.className = 'cell-title';
        title.id = `title-R${r}-C${c}`;
        title.textContent = houseNames[c - 1];
        cell.appendChild(title);
      } else {
        const value = document.createElement('span');
        value.className = 'cell-value';
        value.id = `val-R${r}-C${c}`;
        value.textContent = '-';
        cell.appendChild(value);
      }

      cell.addEventListener('click', () => onCellClick(r, c));
      container.appendChild(cell);
    }
  }
}

export function renderTaksaPanel(container, taksa, onClick = () => {}) {
  container.innerHTML = '';
  taksa.gridPositions.forEach(num => {
    const cell = document.createElement('div');
    if (num === null) {
      cell.className = 'taksa-cell empty';
    } else {
      cell.className = 'taksa-cell';
      cell.id = `taksa-cell-${num}`;
      cell.innerHTML = `
        <span class="taksa-top" id="taksa-orig-${num}">-</span>
        <span class="taksa-mid">${num}</span>
        <span class="taksa-bottom" id="taksa-trans-${num}">-</span>
      `;
      cell.addEventListener('click', () => onClick(num));
    }
    container.appendChild(cell);
  });
}

export function renderTaksaMeanings(container, items) {
  container.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('div');
    row.className = 'meaning-item';
    const symbol = document.createElement('span');
    symbol.className = `meaning-symbol ${item.name === 'ศรี' ? 'meaning-sri' : ''} ${item.name === 'กาลี' ? 'meaning-kalee' : ''}`;
    symbol.textContent = item.symbol;
    const label = document.createElement('span');
    label.textContent = item.name;
    row.append(symbol, label);
    container.appendChild(row);
  });
}

export function setValue(row, col, value, html = false) {
  const el = document.getElementById(`val-R${row}-C${col}`);
  if (!el) return;
  if (html) el.innerHTML = value;
  else el.textContent = value;
}

export function clearChartValues(layout) {
  for (let r = 1; r <= layout.rows; r++) {
    if (layout.houses[`R${r}`]) continue;
    for (let c = 1; c <= layout.columns; c++) setValue(r, c, '-');
  }
}

export function formatRelationText(text) {
  if (!text) return '';
  let cls = 'relation-default';
  if (text === 'คู่มิตร') cls = 'relation-friend';
  else if (text === 'คู่ศัตรู') cls = 'relation-enemy';
  else if (text.includes('ธาตุ')) cls = 'relation-element';
  return `<span class="relation-text ${cls}">${text}</span>`;
}

export function formatTaksaName(name, isTransit = false) {
  if (!name) return '';
  const raw = name.replace(/จร$/, '');
  const display = isTransit && !name.endsWith('จร') ? `${name}จร` : name;
  let cls = '';
  if (raw === 'กาลี') cls = 'taksa-name-kalee';
  else if (raw === 'ศรี') cls = 'taksa-name-sri';
  return `<span class="${cls}">${display}</span>`;
}
