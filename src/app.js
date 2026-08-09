import { APP_CONFIG } from './config.js';
import { loadAppData } from './data-loader.js';
import { calculateBirthCore, calculateChartRows } from './chart-calculator.js';
import { calculateTaksa } from './taksa-calculator.js';
import { getRelationships } from './relationships.js';
import { exportElementToPng } from './export-image.js';
import {
  renderMainChart,
  renderTaksaPanel,
  renderTaksaMeanings,
  setValue,
  clearChartValues,
  formatRelationText,
  formatTaksaName
} from './renderers.js';

const state = {
  data: null,
  selectedPrimaryCells: new Set(),
  selectedR9Cols: new Set(),
  selectedTaksaNumber: null,
  currentTaksaOrig: {},
  currentTaksaTrans: {},
  lastChart: null
};

const $ = id => document.getElementById(id);

function initDateOptions() {
  const { calendar } = state.data;
  $('birthDaySelect').innerHTML = Array.from({ length: 31 }, (_, i) => `<option value="${i + 1}">${i + 1}</option>`).join('');
  $('birthMonthSelect').innerHTML = calendar.monthNames.map((name, i) => `<option value="${i + 1}">${name}</option>`).join('');

  const currentYearBE = new Date().getFullYear() + 543;
  $('birthYearBE').innerHTML = Array.from({ length: 101 }, (_, i) => currentYearBE - i)
    .map(y => `<option value="${y}">${y}</option>`).join('');
  if ([...$('birthYearBE').options].some(o => o.value === '2527')) $('birthYearBE').value = '2527';

  $('astroWeekdaySelect').innerHTML = calendar.weekdayNames
    .map((name, i) => `<option value="${i + 1}">วัน${name}</option>`).join('');
  $('astroZodiacSelect').innerHTML = calendar.zodiac
    .map((z, i) => `<option value="${z.number}" data-index="${i}">ปี${z.name}</option>`).join('');

  autoUpdateBirthDetails();
}

function selectedBirthInput() {
  return {
    day: Number($('birthDaySelect').value),
    month: Number($('birthMonthSelect').value),
    yearBE: Number($('birthYearBE').value)
  };
}

function autoUpdateBirthDetails() {
  try {
    const core = calculateBirthCore(selectedBirthInput(), state.data.calendar);
    $('astroWeekdaySelect').value = String(core.dayNumber);
    $('astroZodiacSelect').selectedIndex = core.zodiac.index;
  } catch (_) {
    // วันที่ที่ไม่มีจริง เช่น 31 ก.พ. จะรอให้ผู้ใช้แก้ก่อนคำนวณ
  }
}

function updateApiStatus() {
  const el = $('apiStatus');
  if (state.data.remote.ok) {
    el.textContent = '🟢 เชื่อมต่อ Google Sheets แล้ว';
    el.classList.add('ready');
    el.title = 'ปัจจุบันกฎคำนวณใช้ไฟล์ JSON ใน Repository เป็น Source of Truth';
  } else {
    el.textContent = '🟡 ใช้ฐานข้อมูลใน Repository';
    el.classList.remove('ready');
    el.title = state.data.remote.reason || '';
  }
}

function resetSelections() {
  state.selectedPrimaryCells.clear();
  state.selectedR9Cols.clear();
  state.selectedTaksaNumber = null;
}

function clearInteractiveClasses() {
  document.querySelectorAll('.chart-cell').forEach(cell => {
    cell.classList.remove(
      'selected-primary-top', 'selected-primary-bottom',
      'selected-related-top', 'selected-related-bottom',
      'r9-active', 'r7-active', 'star-highlight',
      'dynamic-border-bottom-none', 'dynamic-border-top-none',
      'bg-sri', 'bg-kalee'
    );
    cell.style.backgroundColor = '';
  });
  document.querySelectorAll('.taksa-cell').forEach(cell => cell.classList.remove('active-taksa'));
}

function getTaksaNameForNumber(num) {
  const mode = $('chartTaksaSymbolMode').value;
  if (mode === 'orig') return state.currentTaksaOrig[num] || '';
  if (mode === 'trans') return (state.currentTaksaTrans[num] || '').replace(/จร$/, '');
  return '';
}

function getTaksaSymbolHtml(num) {
  const name = getTaksaNameForNumber(num);
  if (!name) return '';
  const symbol = state.data.taksa.symbols[name] || '';
  if (!symbol) return '';
  const cls = name === 'ศรี' ? 'symbol-sri' : name === 'กาลี' ? 'symbol-kalee' : 'mono-emoji';
  return `<span class="house-taksa-symbol ${cls}" title="${name}">${symbol}</span>`;
}

function applyTaksaToHouse(row, col, targetNum, houseName) {
  const title = $(`title-R${row}-C${col}`);
  const cell = $(`cell-R${row}-C${col}`);
  if (!title || !cell) return;

  title.innerHTML = `${getTaksaSymbolHtml(targetNum)}${houseName}`;
  const name = getTaksaNameForNumber(targetNum);
  if (name === 'ศรี') cell.classList.add('bg-sri');
  if (name === 'กาลี') cell.classList.add('bg-kalee');
}

function renderTaksaValues() {
  const mode = $('taksaDisplayMode').value;
  for (const num of state.data.taksa.assignmentPath) {
    const orig = $(`taksa-orig-${num}`);
    const trans = $(`taksa-trans-${num}`);
    if (orig) orig.innerHTML = mode === 'transOnly' ? '' : formatTaksaName(state.currentTaksaOrig[num], false);
    if (trans) trans.innerHTML = mode === 'origOnly' ? '' : formatTaksaName(state.currentTaksaTrans[num], true);
  }
}

function calculateChart() {
  let core;
  try {
    core = calculateBirthCore(selectedBirthInput(), state.data.calendar);
  } catch (error) {
    alert('กรุณาเลือกวัน เดือน และปีเกิดที่ถูกต้อง');
    return;
  }

  resetSelections();
  const dayNumber = Number($('astroWeekdaySelect').value) || core.dayNumber;
  const zodiacIndex = $('astroZodiacSelect').selectedIndex;
  const selectedZodiac = state.data.calendar.zodiac[zodiacIndex] || core.zodiac;
  const yearNumber = selectedZodiac.number;
  const monthNumber = core.monthNumber;

  $('fullAge').textContent = `${core.age.fullYears} ปี ${core.age.fullMonths} เดือน`;
  $('runningAge').textContent = String(core.age.runningAge);

  const taksaResult = calculateTaksa(
    dayNumber,
    core.age.fullYears,
    core.age.runningAge,
    $('ageMode').value,
    state.data.taksa
  );
  state.currentTaksaOrig = taksaResult.original;
  state.currentTaksaTrans = taksaResult.transit;
  renderTaksaValues();

  const chart = calculateChartRows(dayNumber, monthNumber, yearNumber, state.data.starPower, state.data.calendar);
  state.lastChart = { core, dayNumber, yearNumber, chart };

  chart.columns.forEach(item => {
    const c = item.col;
    setValue(2, c, item.R2);
    setValue(4, c, item.R4);
    setValue(6, c, item.R6);
    setValue(7, c, `<span class="muted-text">${item.R7}</span>`, true);
    setValue(8, c, item.R8);

    const rahuSymbol = item.R8 === 12 ? getTaksaSymbolHtml(8) : '';
    setValue(9, c, `<span class="muted-text">${rahuSymbol}${item.R9}</span>`, true);

    const r7Cell = $(`cell-R7-C${c}`);
    const r9Cell = $(`cell-R9-C${c}`);
    if (r7Cell) r7Cell.dataset.starname = item.R7;
    if (r9Cell) r9Cell.dataset.starname = item.R9;

    const rels = getRelationships(item.R6, item.mappedStar, state.data.relationships);
    setValue(10, c, rels[0] ? formatRelationText(rels[0]) : '', true);
    setValue(11, c, rels[1] ? formatRelationText(rels[1]) : '', true);

    applyTaksaToHouse(1, c, item.R2, state.data.chartLayout.houses.R1[c - 1]);
    applyTaksaToHouse(3, c, item.R4, state.data.chartLayout.houses.R3[c - 1]);
    applyTaksaToHouse(5, c, item.R6, state.data.chartLayout.houses.R5[c - 1]);
  });

  updateInteractiveHighlights();
}

function onCellClick(row, col) {
  if (![2, 4, 6, 9].includes(row)) return;

  if (row === 9) {
    state.selectedR9Cols.has(col) ? state.selectedR9Cols.delete(col) : state.selectedR9Cols.add(col);
  } else {
    const key = `R${row}-C${col}`;
    state.selectedPrimaryCells.has(key) ? state.selectedPrimaryCells.delete(key) : state.selectedPrimaryCells.add(key);
  }
  state.selectedTaksaNumber = null;
  updateInteractiveHighlights();
}

function onTaksaClick(num) {
  if (state.selectedTaksaNumber === num) state.selectedTaksaNumber = null;
  else {
    state.selectedTaksaNumber = num;
    state.selectedPrimaryCells.clear();
    state.selectedR9Cols.clear();
  }
  updateInteractiveHighlights();
}

function highlightSumCell(col) {
  const cell = $(`cell-R8-C${col}`);
  const relText = $(`val-R10-C${col}`)?.innerText.trim() || '';
  if (!cell) return;
  if (relText === 'คู่มิตร') cell.style.backgroundColor = '#e8f8f5';
  else if (relText === 'คู่ศัตรู') cell.style.backgroundColor = '#fadbd8';
  else if (relText.includes('ธาตุ')) cell.style.backgroundColor = '#ebf5fb';
  else cell.style.backgroundColor = '#f2f4f4';
}

function updateInteractiveHighlights() {
  // เก็บสีศรี/กาลีไว้โดยคำนวณใหม่หลังล้าง class
  clearInteractiveClasses();
  if (state.lastChart) {
    state.lastChart.chart.columns.forEach(item => {
      const c = item.col;
      applyTaksaToHouse(1, c, item.R2, state.data.chartLayout.houses.R1[c - 1]);
      applyTaksaToHouse(3, c, item.R4, state.data.chartLayout.houses.R3[c - 1]);
      applyTaksaToHouse(5, c, item.R6, state.data.chartLayout.houses.R5[c - 1]);
    });
  }

  // ไฮไลท์เทาเมื่อชื่อดาว R7 และชื่อกำลังดาว R9 ตรงกัน
  for (let c = 1; c <= 7; c++) {
    const r7 = $(`cell-R7-C${c}`);
    const r9 = $(`cell-R9-C${c}`);
    if (r7?.dataset.starname && r7.dataset.starname === r9?.dataset.starname) {
      r7.classList.add('star-highlight');
      r9.classList.add('star-highlight');
    }
  }

  const targetNums = new Set();
  let highlightRahu = false;

  if (state.selectedTaksaNumber !== null) {
    $(`taksa-cell-${state.selectedTaksaNumber}`)?.classList.add('active-taksa');
    if (state.selectedTaksaNumber <= 7) targetNums.add(String(state.selectedTaksaNumber));
    else if (state.selectedTaksaNumber === 8) highlightRahu = true;
  }

  state.selectedPrimaryCells.forEach(key => {
    const value = $(`val-${key}`)?.innerText.trim();
    if (value && value !== '-') targetNums.add(value);
  });

  state.selectedR9Cols.forEach(col => {
    const r9 = $(`cell-R9-C${col}`);
    if (!r9) return;
    r9.classList.add('r9-active');
    const starName = r9.dataset.starname;
    if (!starName) return;

    for (let c = 1; c <= 7; c++) {
      const r7 = $(`cell-R7-C${c}`);
      if (r7?.dataset.starname === starName) r7.classList.add('r7-active');
    }
    const starNum = state.data.calendar.basicStarNames.indexOf(starName);
    if (starNum > 0) targetNums.add(String(starNum));
  });

  [2, 4, 6].forEach(r => {
    for (let c = 1; c <= 7; c++) {
      const value = $(`val-R${r}-C${c}`)?.innerText.trim();
      if (!targetNums.has(value)) continue;
      const numberCell = $(`cell-R${r}-C${c}`);
      const houseCell = $(`cell-R${r - 1}-C${c}`);
      const selectedHere = state.selectedTaksaNumber !== null || state.selectedPrimaryCells.has(`R${r}-C${c}`);
      numberCell?.classList.add(selectedHere ? 'selected-primary-bottom' : 'selected-related-bottom');
      houseCell?.classList.add(selectedHere ? 'selected-primary-top' : 'selected-related-top');
    }
  });

  for (let c = 1; c <= 7; c++) {
    const value = $(`val-R6-C${c}`)?.innerText.trim();
    if (targetNums.has(value)) highlightSumCell(c);
  }

  if (highlightRahu) {
    for (let c = 1; c <= 7; c++) {
      if ($(`val-R8-C${c}`)?.innerText.trim() !== '12') continue;
      $(`cell-R8-C${c}`)?.classList.add('selected-primary-top', 'dynamic-border-bottom-none');
      $(`cell-R9-C${c}`)?.classList.add('selected-primary-bottom', 'dynamic-border-top-none');
    }
  }
}

function resetData() {
  resetSelections();
  state.lastChart = null;
  state.currentTaksaOrig = {};
  state.currentTaksaTrans = {};
  $('fullAge').textContent = '-';
  $('runningAge').textContent = '-';
  clearChartValues(state.data.chartLayout);
  renderMainChart($('mainChart'), state.data.chartLayout, APP_CONFIG.showRowLabels, onCellClick);
  renderTaksaPanel($('taksaPanel'), state.data.taksa, onTaksaClick);
  clearInteractiveClasses();
}

function bindEvents() {
  ['birthDaySelect', 'birthMonthSelect', 'birthYearBE'].forEach(id => $(id).addEventListener('change', autoUpdateBirthDetails));
  $('calculateBtn').addEventListener('click', calculateChart);
  $('resetBtn').addEventListener('click', resetData);
  $('ageMode').addEventListener('change', () => state.lastChart && calculateChart());
  $('taksaDisplayMode').addEventListener('change', () => state.lastChart && calculateChart());
  $('chartTaksaSymbolMode').addEventListener('change', () => state.lastChart && calculateChart());
  $('exportBtn').addEventListener('click', async () => {
    try {
      await exportElementToPng($('export-area'));
    } catch (error) {
      console.error(error);
      alert('ไม่สามารถบันทึกภาพได้ กรุณาลองใหม่อีกครั้ง');
    }
  });
}

async function boot() {
  try {
    state.data = await loadAppData();
    initDateOptions();
    renderMainChart($('mainChart'), state.data.chartLayout, APP_CONFIG.showRowLabels, onCellClick);
    renderTaksaPanel($('taksaPanel'), state.data.taksa, onTaksaClick);
    renderTaksaMeanings($('taksaMeaningsPanel'), state.data.taksaMeanings.items);
    updateApiStatus();
    bindEvents();
  } catch (error) {
    console.error(error);
    document.body.innerHTML = `<div class="fatal-error"><strong>ไม่สามารถเริ่มระบบได้</strong><br>${error.message}</div>`;
  }
}

boot();
