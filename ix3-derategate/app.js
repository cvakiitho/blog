'use strict';

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const format = value => value.toLocaleString('cs-CZ', {maximumFractionDigits: 1});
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
  {points:owner, color:'#ff9952', name:'Majitel', style:'limited', source:$('#forum a').href}
];

$('#tables').innerHTML = series.map(({points,name}, i) =>
  '<table><caption>' + name + (i ? ' (odhad)' : '') +
  '</caption><thead><tr><th>min</th><th>%</th><th>kW</th></tr></thead><tbody>' +
  points.map(row => '<tr>' + row.map(n => '<td>' + format(n) + '</td>').join('') + '</tr>').join('') +
  '</tbody></table>').join('');
$('#csv').onclick = () => {
  const lines = ['Série;Čas (min);Stav baterie (%);Výkon (kW);Metoda;Zdroj'];
  series.forEach(({points,name,source}, i) => points.forEach(row => {
    lines.push([name,...row.map(format),i ? 'Odečet kW z obrázku, nabití odhadnuto integrací' : 'Tabulka testu',source].join(';'));
  }));
  const file = new Blob(['\ufeff' + lines.join('\r\n')], {type:'text/csv;charset=utf-8'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'ix3-nabijeni.csv';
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
  {min:0,max:30,step:.5,tick:5,label:'Čas nabíjení (min)',unit:' min',value:15},
  {min:10,max:80,step:1,tick:10,label:'Stav baterie (%)',unit:' %',value:60}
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
  text(left,12,mode === 2 ? 'Stav baterie (%)' : 'Výkon (kW)','start');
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
    let reading = 'bez dat';
    if (point) {
      const cy = y(point.value);
      heights.push(cy);
      markup += '<circle cx="'+px+'" cy="'+cy+'" r="11" fill="'+color+'" fill-opacity=".2"/>' +
        '<circle cx="'+px+'" cy="'+cy+'" r="5" stroke="#101823" stroke-width="2" fill="'+color+'"/>';
      const estimate = !point.exact || (i && !(mode === 2 && (value === 0 || value === 30)));
      reading = (estimate ? '≈ ' : '') + Math.round(point.value) + (mode === 2 ? ' %' : ' kW');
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
  $('#hint').textContent = mode === 2
    ? 'Oranžová křivka je odhad podle dodané energie mezi známými 11 a 80 %. První bod fDrive.cz je v tabulce zaokrouhlen na čas 0 minut při 11 %.'
    : axis
    ? 'Stav baterie u majitele je odhad podle dodané energie. V testu fDrive.cz jde o hodnoty z tabulky. Znak ≈ označuje přibližné hodnoty.'
    : 'Vyberte bod myší, dotykem nebo šipkami. Modrá křivka zachycuje test z 10 na 80 %, oranžová záznam z 11 na 80 % odečtený z obrázku.';
  draw();
});
new ResizeObserver(draw).observe(plot);
draw();

const dialog = $('#large');
const expand = $('#expand-chart');
let previousY;
function expandLabel(open) {
  expand.title = open ? 'Zavřít zvětšený graf' : 'Zvětšit graf';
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

// The comparison uses the same 10–80 % window for all three sources.
const reference = 21;
const report = [34,36];
const nominalEnergy = 108.7 * .70;
const mean = minutes => nominalEnergy * 60 / minutes;
function bar(label, reading, value, cap, color, high=value) {
  return '<div class="bar-label"><span>'+label+'</span><b>'+reading+'</b></div>' +
    '<div class="track" aria-hidden="true"><i style="--color:'+color+';width:'+value/cap*100+'%"></i>' +
    '<i class="range" style="width:'+(high-value)/cap*100+'%"></i></div>';
}
function comparison(average) {
  const items = [['BMW',[reference],'#95a8c1'],['Test fDrive.cz',[20],'var(--blue)'],
    ['Hlášení majitele',report,'var(--orange)']];
  $('#comparison').innerHTML = items.map(([name,times,color]) => {
    const values = average ? times.map(mean).reverse() : times;
    const reading = (average ? '≈ ' : '') + values.map(Math.round).join('–') + (average ? ' kW' : ' min');
    return bar(name,reading,values[0],average ? 250 : 40,color,values.at(-1));
  }).join('');
  $('#difference').textContent = average ? '−38 až −42 %' : '+13 až 15 min';
  $('#interpretation').textContent = average
    ? 'O tolik nižší průměrný výkon odpovídá delší zastávce oproti údaji BMW při stejném množství energie.'
    : 'O tolik déle čekal řidič v případu popsaném v pořadu Car Maniac oproti času, který uvádí BMW.';
  $('#compare-note').textContent = average
    ? 'Odhad pro baterii 108,7 kWh. Přírůstek 70 % kapacity (76,09 kWh) dělíme dobou v hodinách. Nezapočítáváme ztráty ani spotřebu vozu. Šrafování ukazuje rozpětí odhadu.'
    : 'Šrafování značí rozmezí hlášených časů. Jde o jednotlivou zkušenost. BMW udává 21 minut za optimálních podmínek, fDrive.cz v jednom testu naměřil 20 minut.';
  $('#capacity-link').hidden = !average;
}
const capacityLink = $('#capacity a').cloneNode(true);
capacityLink.id = 'capacity-link';
capacityLink.firstChild.nodeValue = 'Kapacita baterie';
$('.compare .foot>div').append(capacityLink);
setupSwitch('#metric',comparison);
comparison(false);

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
  $('#extra').textContent = time(extra)+' navíc';
  $('#totals').innerHTML = bar('Podle BMW',time(standard),standard,total,'var(--blue)') +
    bar('Vaše cesta',time(total),total,total,extra ? 'var(--orange)' : 'var(--blue)');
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
  const url = location.href;
  try {
    if (navigator.share) await navigator.share({title:document.title,url});
    else {
      await navigator.clipboard.writeText(url);
      $('#status').textContent = 'Odkaz zkopírován';
      clearTimeout(timer);
      timer = setTimeout(() => $('#status').textContent='',2500);
    }
  } catch (error) {
    if (error.name !== 'AbortError') window.prompt('Zkopírujte odkaz',url);
  }
};
