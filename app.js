const $ = selector => document.querySelector(selector);
let current = 'repair';
let step = 0;
const groceries = [['Rice', 120], ['Milk', 80], ['Coffee', 300]];
const owners = ['Shared', 'Maya', 'Dev'];
let assignment = [0, 0, 0];
let early = false;

const instructions = [
  ['Fit the shell', 'Put the two short 4 mm screws into the front pair of holes.'],
  ['Secure the back', 'Use the two long 7 mm screws beside the battery bay.'],
  ['Close the cover', 'Slide the battery cover into the grooves until it clicks.'],
  ['All back together', 'Four screws and one cover accounted for. No pieces left over.']
];

function diagram() {
  const holes = [[88,68],[192,68],[75,191],[205,191]].map(([x,y],i) => {
    const group = Math.floor(i / 2);
    const active = group === step;
    return `<g transform="translate(${x},${y})">
      ${active ? '<circle r="19" fill="#ffdcba" stroke="#f25325" stroke-width="2"/>' : ''}
      <circle r="10" fill="${active ? '#f25325' : group < step ? '#166245' : '#262f2d'}"/>
      ${group <= step ? '<path d="M-5 0H5M0 -5V5" stroke="white" stroke-width="2.5"/>' : ''}
    </g>`;
  }).join('');
  return `<svg viewBox="0 0 280 280" role="img" aria-label="Illustrated underside of a mouse. ${instructions[step][1]}">
    <path d="M64 81 Q70 20 140 20Q210 20 216 81L228 190Q234 271 140 271Q46 271 52 190Z" fill="#d6d9c9" transform="translate(5 6)"/>
    <path d="M64 74 Q70 12 140 12Q210 12 216 74L228 183Q234 264 140 264Q46 264 52 183Z" fill="#333c39" stroke="#202721" stroke-width="3"/>
    <path d="M70 74Q78 18 140 18Q202 18 210 74L221 180Q226 252 140 252Q54 252 59 180Z" fill="#54625c" stroke="#718078" stroke-width="2"/>
    <path d="M104 38Q140 26 176 38M95 230Q140 247 185 230" stroke="#c7d1c4" stroke-width="10" fill="none" stroke-linecap="round"/>
    <rect x="119" y="73" width="42" height="56" rx="18" fill="#25302b"/>
    <rect x="130" y="87" width="20" height="26" rx="8" fill="#121714"/>
    <circle cx="140" cy="100" r="6" fill="#e0f59d"/>
    <rect x="95" y="144" width="90" height="73" rx="9" fill="#2a332f" stroke="#87918a" stroke-width="2"/>
    ${step < 3 ? '<path d="M104 169H176M104 192H176" stroke="#727e77" stroke-width="2"/>' : ''}
    ${step >= 2 ? `<rect x="94" y="143" width="92" height="75" rx="10" fill="${step === 2 ? '#ffdec1' : '#67776d'}" stroke="${step === 2 ? '#f25325' : '#29342c'}" stroke-width="3"/><path d="M129 162H151M129 168H151" stroke="#38433b" stroke-width="3" stroke-linecap="round"/>` : ''}
    ${holes}
  </svg>`;
}

function repair() {
  $('#context').textContent = 'MOUSE  /  REASSEMBLY';
  const [title, detail] = instructions[step];
  const progress = [0,1,2].map(i => `<i class="${i < step ? 'done' : i === step ? 'active' : ''}"></i>`).join('');
  return `<div class="stage repair">${diagram()}<div>
    <small class="tag">${step === 3 ? 'COMPLETE' : 'STEP 0' + (step + 1) + ' OF 03'}</small>
    <h2>${title}</h2><p>${detail}</p><div class="steps">${progress}</div>
    </div></div><div class="action">
    <button id="back" class="secondary" ${step ? '' : 'disabled'}>← &nbsp; Back</button>
    <button id="next" class="primary">${step === 3 ? 'Start again' : 'Done &nbsp; →'}</button></div>`;
}

function cart() {
  $('#context').textContent = 'RECEIPT  /  ₹500';
  // Each shared item contributes half to Maya. Allocate the last paise to Dev.
  let mayaGross = 0;
  const rows = groceries.map(([name, value], i) => {
    const owner = assignment[i];
    mayaGross += value * [50,100,0][owner];
    return `<div class="row"><span>${name}</span>
      <button class="switch" id="item${i}" data-item="${i}" data-solo="${owner > 0}" aria-label="${name}, ${owners[owner]}. Change owner">${owners[owner]} ↻</button>
      <b>₹${value}</b></div>`;
  }).join('');
  const maya = Math.round(mayaGross * 450 / 500);
  const rupees = paise => '₹' + (paise / 100).toFixed(paise % 100 ? 2 : 0);
  return `<div class="stage cart"><h2>Tap to change who pays</h2>${rows}
    <div class="row"><span>10% off, split proportionally</span><b>−₹50</b></div></div>
    <div class="action"><div class="result"><div><small>MAYA</small><b>${rupees(maya)}</b></div>
    <div><small>DEV</small><b>${rupees(45000 - maya)}</b></div></div><div class="result"><div><small>TOTAL</small><b>₹450</b></div></div></div>`;
}

function leave() {
  $('#context').textContent = 'MORNING  /  LAUNDRY';
  const end = 8 * 60 + (early ? 10 : 30);
  const clock = minutes => [Math.floor(minutes/60), minutes%60].map(x=>String(x).padStart(2,'0')).join(':');
  const tasks = [[45,'Start washer','35 min'],[40,'Pack during wash','15 min'],[10,'Hang laundry','10 min'],[0,'Leave home','']];
  return `<div class="stage leave"><h2>Leave by ${clock(end)}</h2>
    ${tasks.map(([offset,label,duration])=>`<div class="row"><b>${clock(end-offset)}</b><span>${label}</span><em>${duration}</em></div>`).join('')}</div>
    <div class="action"><div class="result"><div><small>START BY</small><b>${clock(end-45)}</b></div></div>
    <button class="primary" id="shift">${early ? 'Leave 20 min later' : 'Leave 20 min earlier'} →</button></div>`;
}

function render() {
  const focused = document.activeElement.id;
  $('#sample').innerHTML = {repair, cart, leave}[current]();
  $('#status').textContent = $('#sample').innerText;
  if (focused) document.getElementById(focused)?.focus({preventScroll:true});
}

document.querySelectorAll('nav button').forEach(button => button.onclick = () => {
  current = button.dataset.id;
  document.querySelectorAll('nav button').forEach(b => b.setAttribute('aria-pressed', b === button));
  render();
});
$('#reset').onclick = () => {
  if (current === 'repair') step = 0;
  if (current === 'cart') assignment.fill(0);
  if (current === 'leave') early = false;
  render();
};
$('#sample').onclick = event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.id === 'back') step--;
  if (button.id === 'next') step = (step + 1) % instructions.length;
  if (button.id === 'shift') early = !early;
  if (button.dataset.item !== undefined) {
    const i = Number(button.dataset.item);
    assignment[i] = (assignment[i] + 1) % 3;
  }
  render();
};
render();
