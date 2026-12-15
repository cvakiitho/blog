'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const language = document.documentElement.lang;
const strings = {
  cs: {
    owner:'Majitel', estimate:'odhad', time:'Čas nabíjení (min)', charge:'Stav baterie (%)',
    power:'Výkon (kW)', empty:'bez dat', close:'Zavřít zvětšený graf',
    csv:'Série;Čas (min);Stav baterie (%);Výkon (kW);Metoda;Zdroj',
    reading:'Odečet kW z obrázku, nabití odhadnuto integrací', table:'Tabulka testu', file:'ix3-nabijeni.csv',
    batteryHint:'Stav baterie u majitele je odhad podle dodané energie. V testu fDrive.cz jde o hodnoty z tabulky. Znak ≈ označuje přibližné hodnoty.',
    progressHint:'Oranžová křivka je odhad podle dodané energie mezi známými 11 a 80 %. První bod fDrive.cz je v tabulce zaokrouhlen na čas 0 minut při 11 %.',
    pointTitle:'Výkon při 70 %', pointText:'V testu fDrive.cz měl vůz při 70 % výkon 170 kW. Majitel citovaný v pořadu Car Maniac hlásil kolem 65–70 % pokles na 60–70 kW.',
    pointNote:'Srovnáváme dvě různá auta za odlišných podmínek. Šrafování označuje rozsah hlášeného výkonu.',
    report:'Hlášení majitele', powerDiff:'−38 až −42 %', timeDiff:'+13 až 15 min',
    powerText:'O tolik nižší průměrný výkon odpovídá delší zastávce oproti údaji BMW při stejném množství energie.',
    timeText:'O tolik déle čekal řidič v případu popsaném v pořadu Car Maniac oproti času, který uvádí BMW. Zastávka tak trvala o 62–71 % déle.',
    powerNote:'Odhad pro baterii 108,7 kWh. Přírůstek 70 % kapacity (76,09 kWh) dělíme dobou v hodinách. Nezapočítáváme ztráty ani spotřebu vozu. Šrafování ukazuje rozpětí odhadu.',
    timeNote:'Šrafování značí rozmezí hlášených časů. Jde o jednotlivou zkušenost. BMW udává 21 minut za optimálních podmínek, fDrive.cz v jednom testu naměřil 20 minut.',
    capacity:'Kapacita baterie', extra:'navíc', standard:'Podle BMW', trip:'Vaše cesta',
    copied:'Odkaz zkopírován', copy:'Zkopírujte odkaz'
  },
  en: {
    owner:'Owner', estimate:'estimate', time:'Charging time (min)', charge:'State of charge (%)',
    power:'Power (kW)', empty:'no data', close:'Close enlarged chart',
    csv:'Series;Time (min);State of charge (%);Power (kW);Method;Source',
    reading:'Power read from screenshot and charge estimated by integration', table:'Test data table', file:'ix3-charging.csv',
    batteryHint:'The owner’s state of charge is estimated from the energy delivered. The fDrive.cz values come from the test table. The ≈ symbol marks approximate values.',
    progressHint:'The orange curve estimates state of charge from energy delivered between the known levels of 11% and 80%. The first fDrive.cz reading is 11% at a rounded time of 0 minutes.',
    pointTitle:'Power at 70%', pointText:'The fDrive.cz test recorded 170 kW at 70%. The owner quoted by Car Maniac reported a drop to 60–70 kW at around 65–70% charge.',
    pointNote:'The two cars charged under different conditions. Hatching shows the reported power range.',
    report:'Owner report', powerDiff:'38–42% lower', timeDiff:'+13–15 min',
    powerText:'For the same amount of energy, the longer stop translates into this reduction in average power compared with BMW’s figure.',
    timeText:'This is how much longer the driver featured on Car Maniac waited compared with BMW’s published charging time. That made the stop 62–71% longer.',
    powerNote:'For the 108.7 kWh battery, we divide 70% of capacity (76.09 kWh) by the time in hours. We exclude charging losses and the vehicle’s own consumption. Hatching shows the estimated range.',
    timeNote:'Hatching shows the range of times reported by one owner. BMW quotes 21 minutes under ideal conditions. In one test, fDrive.cz measured 20 minutes.',
    capacity:'Battery capacity', extra:'extra', standard:'BMW estimate', trip:'Your trip',
    copied:'Link copied', copy:'Copy this link'
  },
  de: {
    owner:'Fahrer', estimate:'Schätzung', time:'Ladezeit (min)', charge:'Ladestand (%)',
    power:'Ladeleistung (kW)', empty:'keine Daten', close:'Großansicht schließen',
    csv:'Datenreihe;Zeit (min);Ladestand (%);Leistung (kW);Methode;Quelle',
    reading:'Leistung aus dem Bild abgelesen, Ladestand durch Integration geschätzt', table:'Messwerttabelle', file:'ix3-ladekurven.csv',
    batteryHint:'Der Ladestand im Nutzerbericht ist anhand der zugeführten Energie geschätzt. Die Werte von fDrive.cz stammen aus der Testtabelle. Das Zeichen ≈ markiert Näherungswerte.',
    progressHint:'Die orange Kurve zeigt den geschätzten Ladestand anhand der zugeführten Energie zwischen 11 und 80 %. Der erste Messpunkt von fDrive.cz liegt bei 11 % und einer gerundeten Zeit von 0 Minuten.',
    pointTitle:'Leistung bei 70 %', pointText:'Im Test von fDrive.cz lagen bei 70 % noch 170 kW an. Der von Car Maniac zitierte Fahrer meldete bei rund 65–70 % Ladestand einen Rückgang auf 60–70 kW.',
    pointNote:'Die Werte stammen von zwei Fahrzeugen unter verschiedenen Bedingungen. Die Schraffur zeigt die gemeldete Leistungsspanne.',
    report:'Nutzerbericht', powerDiff:'−38 bis −42 %', timeDiff:'+13 bis 15 min',
    powerText:'Um so viel niedriger ist die mittlere Ladeleistung bei der längeren Ladezeit im Vergleich zur BMW-Angabe. Die Energiemenge bleibt gleich.',
    timeText:'So viel länger als von BMW angegeben wartete der Fahrer, dessen Fall Car Maniac schildert. Damit dauerte der Stopp 62–71 % länger.',
    powerNote:'Bei einer Kapazität von 108,7 kWh teilen wir 70 % davon (76,09 kWh) durch die Ladezeit in Stunden. Ladeverluste und Eigenverbrauch bleiben unberücksichtigt. Die Schraffur zeigt die geschätzte Spanne.',
    timeNote:'Die Schraffur zeigt die Spanne der von einem Fahrer gemeldeten Zeiten. BMW gibt 21 Minuten unter optimalen Bedingungen an. In einem Test hat fDrive.cz 20 Minuten gemessen.',
    capacity:'Batteriekapazität', extra:'mehr', standard:'Laut BMW', trip:'Ihre Reise',
    copied:'Link kopiert', copy:'Link kopieren'
  }
}[language];

const percent = language === 'en' ? '%' : ' %';
const hints = [$('#hint').textContent, strings.batteryHint, strings.progressHint];
const expandTitle = $('#expand-chart').title;

const format = value => value.toLocaleString(language, {maximumFractionDigits: 1});
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));
const press = (button, on) => button.setAttribute('aria-pressed', String(on));

function setupSwitch(id, change) {
  const buttons = all(id + ' button');
  buttons.forEach((button, index) => {
    button.onclick = () => {
      buttons.forEach(item => press(item, item === button));
      change(index);
    };
  });
}

// Keep each source URL in one place, including the links in the chart footers.
all('[data-source]').forEach(a => a.href = $('#' + a.dataset.source + ' a').href);
all('a[href^="https:"]').forEach(a => {
  a.target = '_blank';
  a.rel = 'noopener';
  a.classList.add('external');
  a.insertAdjacentHTML('beforeend', '<svg aria-hidden="true"><use href="#out"/></svg>');
});

// fDrive.cz table (minutes since plug-in, battery %, kW). The first time is rounded.
const test = [
  [0,11,379], [1,15,379], [2,20,378], [3,25,378], [3.5,30,376],
  [4.5,35,343], [5.5,40,338], [6.5,45,279], [8.5,50,249], [10,55,236],
  [11.5,60,224], [13.5,65,200], [15,70,170], [17.5,75,136], [20,80,117]
];

// M121, post 75917957. Approximate kW every 30 s from the published screenshot.
// Zero endpoints are for the energy integral only. Omit them from the plot.
const power = [0,390,380,345,330,315,315,310,300,285,295,285,260,255,250,245,
  235,235,225,215,210,215,205,195,185,185,175,165,155,140,135,120,110,100,
  90,90,85,80,75,70,...Array(20).fill(65),0];
const energy = [0];
for (let i = 1; i < power.length; i++) {
  energy.push(energy[i-1] + (power[i-1] + power[i]) / 2 / 120);
}
const owner = power.map((kw,i) => [i / 2, 11 + 69 * energy[i] / energy.at(-1), kw]).slice(1,-1);
const series = [
  {points:test, color:'#47a4ff', name:'fDrive.cz', style:'normal', source:$('#test a').href},
  {points:owner, color:'#ff9952', name:strings.owner, style:'limited', source:$('#forum a').href}
];

$('#tables').innerHTML = series.map(({points,name}, i) =>
  '<table><caption>' + name + (i ? ' (' + strings.estimate + ')' : '') +
  '</caption><thead><tr><th>min</th><th>%</th><th>kW</th></tr></thead><tbody>' +
  points.map(row => '<tr>' + row.map(n => '<td>' + format(n) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table>').join('');
$('#csv').onclick = () => {
  const delimiter = language === 'en' ? ',' : ';';
  const lines = [strings.csv.split(';').join(delimiter)];
  series.forEach(({points,name,source}, i) => points.forEach(row => {
    lines.push([name,...row.map(format),i ? strings.reading : strings.table,source].join(delimiter));
  }));
  const file = new Blob(['\ufeff' + lines.join('\r\n')], {type:'text/csv;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = strings.file;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
$('#method').onclick = () => {
  const text = $('#method-text');
  text.hidden = !text.hidden;
  $('#method').setAttribute('aria-expanded', String(!text.hidden));
};

const plot = $('#plot');
const chart = $('#chart');
const tip = $('#tip');
const legends = all('.legend button');
const enabled = [true, true];
let axis = 0, mode = 0;
const progressPoints = [[0,11], ...owner, [30,80]];
const visiblePoints = i => mode === 2 && i === 1 ? progressPoints : series[i].points;
const vertical = p => mode === 2 ? p[1] : p[2];
const axes = [
  {min:0,max:30,step:.5,tick:5,label:strings.time,unit:' min',value:15},
  {min:10,max:80,step:1,tick:10,label:strings.charge,unit:percent,value:60}
];
let layout;

function draw() {
  const w = plot.clientWidth, h = plot.clientHeight;
  if (!w || !h) return;
  const small = w < 535;
  const left = small ? 30 : 43, right = w - (small ? 10 : 18);
  const top = 29, base = h - 52;
  const {min,max,tick,label} = axes[axis];
  const x = value => left + (value - min) / (max - min) * (right - left);
  const maxY = mode === 2 ? 80 : 400;
  const y = number => base - number / maxY * (base - top);
  layout = {w,h,left,right,top,base,x,y,small};
  const parts = [];
  function text(px, py, value, anchor='middle') {
    parts.push('<text x="'+px+'" y="'+py+'" text-anchor="'+anchor+'">'+value+'</text>');
  }
  text(left,12,mode === 2 ? strings.charge : strings.power,'start');
  for (let kw = 0; kw <= maxY; kw += maxY/4) {
    const row = y(kw);
    text(left - 9, row + 4, kw,'end');
    parts.push('<path d="M'+left+' '+row+'H'+right+'" stroke="#314052" stroke-width="1" ' +
      (kw ? 'stroke-dasharray="3 5"' : '') + '/>');
  }
  for (let v = min; v <= max; v += tick) text(x(v), base+22, v);
  text((left+right)/2,h-3,label);

  series.forEach(({color}, i) => {
    const points = visiblePoints(i);
    if (!enabled[i]) return;
    const path = points.map(p => x(p[axis]) + ',' + y(vertical(p))).join(' L');
    const start = x(points[0][axis]), end = x(points.at(-1)[axis]);
    parts.push('<defs><linearGradient id="fill'+i+'" x1="0" x2="0" y1="0" y2="1">' +
      '<stop stop-color="'+color+'" stop-opacity=".19"/><stop offset="1" stop-color="'+color+'" stop-opacity=".01"/></linearGradient></defs>',
      '<path d="M'+path+' V'+base+' H'+start+' Z" fill="url(#fill'+i+')"/>',
      '<path d="M'+path+'" stroke-linejoin="round" stroke="'+color+'" stroke-width="'+(small ? 2.4 : 3)+'"/>',
      '<circle cx="'+end+'" cy="'+y(vertical(points.at(-1)))+'" r="3.5" fill="'+color+'"/>');
  });
  chart.setAttribute('viewBox','0 0 '+w+' '+h);
  chart.innerHTML = parts.join('') + '<g id="cursor"></g>';
  plot.setAttribute('aria-valuemin',min);
  plot.setAttribute('aria-valuemax',max);
  selectValue(axes[axis].value);
}

function interpolate(points, value) {
  const index = points.findIndex(p => p[axis] >= value);
  if (index < 0 || value < points[0][axis]) return null;
  const b = points[index];
  if (b[axis] === value) return {value:vertical(b), exact:true};
  const a = points[index-1];
  return {value:vertical(a)+(vertical(b)-vertical(a))*(value-a[axis])/(b[axis]-a[axis]), exact:false};
}

function selectValue(value) {
  if (!layout) return;
  const {x,y,w,top,base,small,left,right} = layout;
  const scale = axes[axis];
  value = clamp(Math.round(value / scale.step) * scale.step,scale.min,scale.max);
  scale.value = value;
  const px = x(value);
  let markup = '<path d="M'+px+' '+top+'V'+base+'" stroke="#738198" stroke-width="1" stroke-dasharray="4 4"/>';
  let info = '<strong>' + format(value) + scale.unit + '</strong>';
  const heights = [];
  series.forEach(({color,name,style},i) => {
    const points = visiblePoints(i);
    if (!enabled[i]) return;
    const point = interpolate(points,value);
    let reading = strings.empty;
    if (point) {
      const cy = y(point.value);
      heights.push(cy);
      markup += '<circle cx="'+px+'" cy="'+cy+'" r="11" fill="'+color+'" fill-opacity=".2"/>' +
        '<circle cx="'+px+'" cy="'+cy+'" r="5" stroke="#101823" stroke-width="2" fill="'+color+'"/>';
      const estimate = !point.exact || (i && !(mode === 2 && (value === 0 || value === 30)));
      reading = (estimate ? '≈ ' : '') + Math.round(point.value) + (mode === 2 ? percent : ' kW');
    }
    info += '<div class="'+style+'"><span>'+name+'</span> <b>'+reading+'</b></div>';
  });
  $('#cursor').innerHTML = markup;
  tip.innerHTML = info;
  const space = tip.offsetWidth + (small ? 10 : 17);
  let tx = px + space < w ? px + (small ? 10 : 17) : px-space;
  let ty = top + 8;
  if (heights.length && Math.min(...heights) < ty+tip.offsetHeight+12) {
    ty = base-tip.offsetHeight-8;
  }
  tip.style.left = clamp(tx,0,w-tip.offsetWidth) + 'px';
  tip.style.top = ty + 'px';
  plot.setAttribute('aria-valuenow',value);
  plot.setAttribute('aria-valuetext',Array.from(tip.children, item => item.textContent).join(', '));
}

function pointAt(event) {
  const {left,right} = layout;
  const {min,max} = axes[axis];
  selectValue(min+(event.clientX-plot.getBoundingClientRect().left-left)/(right-left)*(max-min));
}
plot.onpointermove = pointAt;
plot.onpointerdown = event => {
  plot.setPointerCapture(event.pointerId);
  pointAt(event);
};
plot.onkeydown = event => {
  const {min,max,value,step} = axes[axis];
  const next = {Home:min, End:max, ArrowLeft:value-step, ArrowRight:value+step,
    ArrowDown:value-step, ArrowUp:value+step, PageUp:value+5, PageDown:value-5};
  if (Object.hasOwn(next,event.key)) {
    event.preventDefault();
    selectValue(next[event.key]);
  }
};
legends.forEach((item, i) => item.onclick = () => {
  enabled[i] = !enabled[i];
  if (!enabled.some(Boolean)) enabled[1-i] = true;
  legends.forEach((b,j) => press(b, enabled[j]));
  draw();
});
setupSwitch('#axis', index => {
  mode = index;
  axis = mode === 1 ? 1 : 0;
  $('#hint').textContent = hints[mode];
  draw();
});
new ResizeObserver(draw).observe(plot);
draw();

const dialog = $('#large');
const expand = $('#expand-chart');
let previousY;
function expandLabel(open) {
  expand.title = open ? strings.close : expandTitle;
  expand.setAttribute('aria-label',expand.title);
  expand.querySelector('use').setAttribute('href',open ? '#close' : '#expand');
}
expand.onclick = () => {
  if (dialog.open) return dialog.close();
  previousY = window.scrollY;
  dialog.append($('#curves'));
  expandLabel(true);
  dialog.showModal();
  expand.focus();
  draw();
};
dialog.onclose = () => {
  $('#grafy').prepend($('#curves'));
  expandLabel(false);
  draw();
  expand.focus({preventScroll:true});
  window.scrollTo({top:previousY,behavior:'instant'});
};
dialog.onclick = e => { if (e.target === dialog) dialog.close(); };

// Time and average power refer to 10–80%. Instantaneous power is shown separately.
const reference = 21;
const report = [34,36];
const capacity = 108.7;
const nominalEnergy = capacity * .70;
const mean = minutes => nominalEnergy * 60 / minutes;
function bar(label, reading, value, cap, color, high=value) {
  return '<div class="bar-label"><span>'+label+'</span><b>'+reading+'</b></div>' +
    '<div class="track" aria-hidden="true"><i style="--color:'+color+';width:'+value/cap*100+'%"></i>' +
    '<i class="range" style="width:'+(high-value)/cap*100+'%"></i></div>';
}
const metricTitle = $('.compare h2').lastChild;
const intervalTitle = metricTitle.textContent;
let metric = 0;
function comparison(index) {
  metric = index;
  const average = index === 2;
  metricTitle.textContent = index === 1 ? strings.pointTitle : intervalTitle;
  $('#capacity-link').hidden = !average;
  if (index === 1) {
    const testPower = test.find(row => row[1] === 70)[2];
    $('#comparison').innerHTML = bar($('.legend .normal').textContent,testPower+' kW',testPower,200,'var(--blue)') +
      bar(strings.report,'60–70 kW',60,200,'var(--orange)',70);
    $('#difference').textContent = '−100–110 kW';
    $('#interpretation').textContent = strings.pointText;
    $('#compare-note').textContent = strings.pointNote;
    return;
  }
  const items = [['BMW',[reference],'#95a8c1'],[$('.legend .normal').textContent,[20],'var(--blue)'],
    [strings.report,report,'var(--orange)']];
  $('#comparison').innerHTML = items.map(([name,times,color]) => {
    const values = average ? times.map(mean).reverse() : times;
    const reading = (average ? '≈ ' : '') + values.map(Math.round).join('–') + (average ? ' kW' : ' min');
    return bar(name,reading,values[0],average ? 250 : 40,color,values.at(-1));
  }).join('');
  $('#difference').textContent = average ? strings.powerDiff : strings.timeDiff;
  $('#interpretation').textContent = average ? strings.powerText : strings.timeText;
  $('#compare-note').textContent = average ? strings.powerNote : strings.timeNote;
}
const capacityLink = $('#capacity a').cloneNode(true);
capacityLink.id = 'capacity-link';
capacityLink.firstChild.nodeValue = strings.capacity;
$('.compare .foot>div').append(capacityLink);
setupSwitch('#metric',comparison);
comparison(0);

// Energy accumulated over identical stops. This chart models energy only.
const sessions = $('#sessions');
const columns = $('.columns');
const stopLimit = +sessions.max;
const shortEnergy = capacity * .45;
const energyScale = stopLimit * nominalEnergy;
for (let n = 1; n <= stopLimit; n++) {
  const column = document.createElement('div');
  column.innerHTML = '<i style="height:'+100*n*nominalEnergy/energyScale+'%"></i>' +
    '<i style="height:'+100*n*shortEnergy/energyScale+'%"></i><span>'+n+'</span>';
  columns.append(column);
}
function showEnergy() {
  const n = sessions.valueAsNumber;
  $('#session-count').value = n;
  $('#long-charge').textContent = format(n * nominalEnergy) + ' kWh';
  $('#short-charge').textContent = format(n * shortEnergy) + ' kWh';
  Array.from(columns.children).forEach((col,i) => col.classList.toggle('selected', i+1 === n));
}
columns.onclick = event => {
  const bounds = columns.getBoundingClientRect();
  sessions.value = 1 + Math.floor(stopLimit * (event.clientX - bounds.left) / bounds.width);
  showEnergy();
  sessions.focus({preventScroll:true});
};
sessions.oninput = showEnergy;
showEnergy();

// The iX5 trip is separate from the iX3 reports and both calculators.
// The downloadable CSV is also the chart data. All fields are comma-free.
const ix5Stop = $('#ix5-stop');
let ix5Metric = 0;
async function loadIx5() {
  const response = await fetch($('#ix5-csv').href);
  if (!response.ok) throw new Error('iX5 CSV '+response.status);
  const rows = (await response.text()).trim().split(/\r?\n/);
  const headers = rows.shift().split(',');
  const stops = rows.map(line => {
    const cells = line.split(',');
    return Object.fromEntries(headers.map((key,i) => [key,cells[i]]));
  }).filter(row => row.dc_ordinal_after_41);
  if (stops.length !== +ix5Stop.max) throw new Error('Incomplete iX5 data');

  const bars = $('#ix5-bars');
  const metrics = all('#ix5-metric button');
  const values = all('.ix5-values strong');
  const fields = ['peak_measured_kw','avg_calc_kw','taper_onset_soc_pct'];
  const display = (value,unit='') => value ? format(+value)+unit : '–';
  const unit = index => index === 2 ? percent : ' kW';
  const range = row => row.soc_start_pct+'–'+row.soc_end_pct;
  const body = $('#ix5 tbody');
  for (const row of stops) {
    const tr = body.insertRow();
    const date = new Date(row.date+'T'+row.time_as_logged);
    const cells = [row.dc_ordinal_after_41, date.toLocaleDateString(language,{day:'numeric',month:'short'})+' '+row.time_as_logged,
      display(row.dc_kwh_before_since_41), range(row), row.energy_bmw_kwh, row.minutes,
      ...fields.map(key => display(row[key]))];
    for (const value of cells) tr.insertCell().textContent = value;
    const source = document.createElement('a');
    source.href = row.video_url;
    source.target = '_blank';
    source.rel = 'noopener';
    source.textContent = '#'+row.session+' ↗';
    tr.insertCell().append(source);
  }

  function selectStop() {
    const n = ix5Stop.valueAsNumber;
    const row = stops[n-1];
    $('#ix5-index').value = n+' / '+stops.length;
    const data = [display(row.dc_kwh_before_since_41,' kWh'),
      ...fields.map((key,i) => display(row[key],unit(i))),
      range(row)+percent, row.energy_bmw_kwh+' kWh · '+row.minutes+' min'];
    values.forEach((element,i) => element.textContent = data[i]);
    ix5Stop.setAttribute('aria-valuetext','DC '+n+' / '+stops.length+', '+metrics[ix5Metric].textContent+' '+data[ix5Metric+1]+', '+values[0].firstChild.textContent+' '+data[0]);
    stops.forEach((stop,i) => {
      bars.children[i].classList.toggle('selected',i === n-1);
      body.rows[i].classList.toggle('selected',i === n-1);
    });
  }

  function drawStops(index) {
    ix5Metric = index;
    const max = index === 2 ? 40 : 400;
    bars.replaceChildren();
    stops.forEach((stop,i) => {
      const col = document.createElement('div');
      const value = stop[fields[index]];
      const fill = document.createElement('i');
      fill.hidden = !value;
      const label = document.createElement('b');
      const number = document.createElement('span');
      col.className = i === 5 ? 'uncertain' : i >= 6 ? 'limited' : 'normal';
      col.style.setProperty('--level',100*Number(value)/max+'%');
      label.textContent = value ? Math.round(+value) : '–';
      number.textContent = i+1;
      col.append(fill,label,number);
      bars.append(col);
    });
    const scale = document.createElement('div');
    scale.className = 'ix5-scale';
    for (let i=4; i>=0; i--) {
      const label = document.createElement('span');
      label.textContent = i === 4 ? max+unit(index) : max*i/4;
      scale.append(label);
    }
    bars.append(scale);
    selectStop();
  }
  bars.onclick = event => {
    const rect = bars.getBoundingClientRect();
    ix5Stop.value = 1+Math.floor(stops.length*(event.clientX-rect.left)/rect.width);
    selectStop();
    ix5Stop.focus({preventScroll:true});
  };
  ix5Stop.oninput = selectStop;
  setupSwitch('#ix5-metric',drawStops);
  metrics[ix5Metric].click();
  $('#ix5-panel').hidden = false;
}

function time(min) {
  return min < 60 ? min+' min' : Math.floor(min/60)+' h'+(min%60 ? ' '+min%60+' min' : '');
}
const stops = $('#stops'), slow = $('#slow'), duration = $('#duration');
function trip() {
  const n = +stops.value;
  slow.max = n;
  const limited = +slow.value;
  const minutes = +duration.value;
  const standard = n * reference;
  const extra = limited * (minutes - reference);
  const total = standard + extra;
  $('#count').value = n;
  $('#limited-count').value = limited;
  $('#minutes').value = minutes + ' min';
  $('#extra').textContent = time(extra)+' '+strings.extra;
  $('#totals').innerHTML = bar(strings.standard,time(standard),standard,total,'var(--blue)') +
    bar(strings.trip,time(total),total,total,extra ? 'var(--orange)' : 'var(--blue)');
}
all('.inputs input').forEach(slider => slider.oninput = trip);
$('#reset').onclick = () => {
  stops.value = stops.defaultValue;
  slow.max = stops.value;
  slow.value = slow.defaultValue;
  duration.value = duration.defaultValue;
  trip();
};
trip();

function menu(open) {
  $('#nav').classList.toggle('open',open);
  $('#open-nav').setAttribute('aria-expanded',String(open));
  $('#open-nav use').setAttribute('href',open ? '#close' : '#menu');
}
$('#open-nav').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e => { if (!e.target.closest('#open-nav')) menu(false); });
document.addEventListener('keydown',e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) {
    menu(false);
    $('#open-nav').focus();
  }
});
const links = all('nav a');
function trackSection() {
  if (dialog.open) return;
  const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight-4;
  const current = atEnd ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top <= 130).at(-1);
  links.forEach(a => {
    if (current === a) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',trackSection,{passive:true});
trackSection();
let timer;
$('#copy').onclick = async () => {
  const shared = new URL(location.href);
  if (language === 'cs') shared.searchParams.set('lang', 'cs');
  const url = shared.href;
  try {
    if (navigator.share) await navigator.share({title:document.title,url});
    else {
      await navigator.clipboard.writeText(url);
      $('#status').textContent = strings.copied;
      clearTimeout(timer);
      timer = setTimeout(() => $('#status').textContent='',2500);
    }
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt(strings.copy,url);
  }
};

// Native links keep each language directly shareable. Carry the current view
// across a language change in this tab, without embedding it in shared URLs.
const languageLinks = all('.languages a');
const stateKey = 'ix3.switch';
const fields = [stops,slow,duration,sessions,ix5Stop];
function syncLanguageLinks() {
  for (const link of languageLinks) link.hash = location.hash;
}
syncLanguageLinks();
window.addEventListener('hashchange',syncLanguageLinks);
try {
  localStorage.setItem('ix3.language',language);
  const state = JSON.parse(sessionStorage.getItem(stateKey));
  sessionStorage.removeItem(stateKey);
  if (state && state.target === language && Date.now() - state.saved < 30000) {
    fields.forEach((field,i) => {
      if (field === slow) slow.max = stops.value;
      field.value = state.values[i] ?? field.defaultValue;
    });
    trip();
    showEnergy();
    axes.forEach((scale,i) => scale.value = state.positions[i]);
    enabled.forEach((on,i) => {
      if (!state.lines[i]) legends[i].click();
    });
    all('#axis button')[state.mode].click();
    all('#metric button')[state.metric ?? 0].click();
    ix5Metric = state.ix5Metric ?? 0;
    if (state.method) $('#method').click();
    all('details').forEach((item,i) => item.open = !!state.details[i]);
    if (state.section) {
      const section = document.getElementById(state.section);
      if (section) section.scrollIntoView({behavior:'instant'});
    }
  }
} catch {} // Language links also work with browser storage disabled.
languageLinks.forEach(link => link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (language === link.lang) {
    event.preventDefault();
    return;
  }
  trackSection();
  const ix5Bounds = $('#ix5').getBoundingClientRect();
  const inIx5 = ix5Bounds.top <= 130 && ix5Bounds.bottom > 130;
  const section = inIx5 ? 'ix5' : window.scrollY < 120 ? null : $('nav a[aria-current]')?.hash.slice(1);
  if (section) link.hash = section;
  else link.hash = '';
  try {
    sessionStorage.setItem(stateKey, JSON.stringify({
      target:link.lang, saved:Date.now(), section, values:fields.map(field => field.value),
      mode, positions:axes.map(scale => scale.value), lines:enabled,
      metric, ix5Metric,
      method:!$('#method-text').hidden, details:all('details').map(item => item.open)
    }));
  } catch {}
}));

loadIx5().catch(() => {
  $('#ix5-error').hidden = false;
});
