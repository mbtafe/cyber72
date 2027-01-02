// Original decorative artwork, drawn for this site. Inline SVG: colours and motion come from guide.css.
const svg = (body, box='0 0 200 200', cls='art') =>
  `<svg class="${cls}" viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`
const halo = '<circle class="halo" cx="100" cy="100" r="92"/><circle class="orbit" cx="100" cy="100" r="80" pathLength="360"/>'

const scenes = {
  record: `<rect class="o" x="52" y="40" width="96" height="128" rx="12"/><rect class="k" x="78" y="30" width="44" height="22" rx="8"/>
    <path class="n draw" pathLength="1" d="M70 78h60"/><path class="n draw d2" pathLength="1" d="M70 100h60"/><path class="n draw d3" pathLength="1" d="M70 122h34"/>
    <g class="pop"><circle class="k" cx="146" cy="146" r="28"/><path class="n" d="M146 131v15l11 7"/></g>`,
  unplug: `<rect class="o" x="34" y="44" width="104" height="74" rx="10"/><path class="n" d="M74 140h24M86 118v22M62 140h48"/>
    <path class="n" d="M71 70l30 22M101 70l-30 22"/><path class="n" d="M138 82h12"/>
    <g class="pull"><rect class="k" x="150" y="68" width="24" height="28" rx="7"/><path class="n" d="M174 82c16 0 14 52-10 68s-40 16-58 16"/></g>
    <path class="n spark" d="M144 56l-6-12M158 52l2-14"/>`,
  evidence: `<path class="o" d="M38 58a10 10 0 0 1 10-10h34l14 16h56a10 10 0 0 1 10 10v70a10 10 0 0 1-10 10H48a10 10 0 0 1-10-10z"/>
    <path class="n" d="M58 92h52M58 110h40M58 128h46"/>
    <g class="scan"><circle class="glass" cx="128" cy="112" r="30"/><path class="n thick" d="M150 134l24 24"/><path class="n" d="M114 112l10 10 18-20"/></g>`,
  notify: `<g class="fly"><path class="o" d="M92 66l80-30-28 80-20-30z"/><path class="k" d="M124 86l48-50-64 40z"/></g>
    <path class="n trail" d="M132 112c-6 12-10 18-18 22M150 104c-2 16-8 28-18 36"/>
    <path class="n" d="M52 122v-14a20 20 0 0 1 40 0v14"/><rect class="k" x="40" y="120" width="64" height="48" rx="10"/><path class="n" d="M72 138v12"/>`,
  restore: `<g class="rise"><rect class="o" x="48" y="118" width="104" height="30" rx="9"/><circle class="k" cx="70" cy="133" r="5"/><path class="n" d="M88 133h46"/></g>
    <g class="rise d2"><rect class="o" x="48" y="82" width="104" height="30" rx="9"/><circle class="k" cx="70" cy="97" r="5"/><path class="n" d="M88 97h46"/></g>
    <g class="spin"><path class="n thick" d="M76 52a34 22 0 0 1 52 4"/><path class="k" d="M136 44l-4 24-20-10z"/></g><path class="n" d="M60 166h80"/>`,
  test: `<rect class="n dash" x="34" y="34" width="132" height="132" rx="22"/>
    <path class="o" d="M100 52l42 15v30c0 27-18 45-42 54-24-9-42-27-42-54V67z"/><path class="n thick draw" pathLength="1" d="M80 100l15 15 27-31"/>
    <circle class="k pop" cx="162" cy="44" r="13"/>`,
  people: `<g class="pop"><circle class="o" cx="56" cy="88" r="18"/><path class="o" d="M30 148a26 30 0 0 1 52 0z"/></g>
    <g class="pop d3"><circle class="o" cx="144" cy="88" r="18"/><path class="o" d="M118 148a26 30 0 0 1 52 0z"/></g>
    <g class="pop d2"><circle class="k" cx="100" cy="74" r="23"/><path class="k" d="M66 158a34 40 0 0 1 68 0z"/></g>
    <path class="n" d="M38 170h124"/>`,
  reports: `<rect class="o tilt" x="62" y="32" width="92" height="120" rx="10"/><rect class="o" x="44" y="48" width="92" height="120" rx="10"/>
    <path class="n draw" pathLength="1" d="M60 80l7 7 13-14"/><path class="n" d="M90 80h30"/>
    <path class="n draw d2" pathLength="1" d="M60 110l7 7 13-14"/><path class="n" d="M90 110h30"/>
    <path class="n draw d3" pathLength="1" d="M60 140l7 7 13-14"/><path class="n" d="M90 140h30"/>
    <circle class="k pop" cx="150" cy="150" r="22"/><path class="n" d="M150 138v14M150 162v1"/>`,
  review: `<g class="spin"><path class="n thick" d="M46 100a54 54 0 0 1 92-38"/><path class="k" d="M148 44l2 32-30-8z"/>
    <path class="n thick" d="M154 100a54 54 0 0 1-92 38"/><path class="k" d="M52 156l-2-32 30 8z"/></g>
    <path class="k pop" d="M100 70l9 19 21 3-15 15 4 21-19-10-19 10 4-21-15-15 21-3z"/>`
}
export const art = name => {
  if (!scenes[name]) throw Error('No art: '+name)
  return svg(halo+scenes[name])
}

// Background of the start screen: ribbons of thin lines flowing across it. Every line repeats
// after 1440 units and is drawn twice as long, so CSS can slide it by one period without a seam.
const PERIOD = 1440, K = 2*Math.PI/PERIOD
function line(y) {
  const h = PERIOD/8, n = v=>Math.round(v*10)/10, slope = x=>(y(x+1)-y(x-1))/2
  return 'M0 '+n(y(0))+Array.from({length:16}, (_,i)=>{
    const a = i*h, b = a+h
    return 'C'+[a+h/3, y(a)+slope(a)*h/3, b-h/3, y(b)-slope(b)*h/3, b, y(b)].map(n)
  }).join('')
}
function ribbon(name, {lines, mid, height, twist, spread, turn}) {
  const paths = Array.from({length:lines}, (_,i)=>{
    const s = i/(lines-1)
    return '<path d="'+line(x=> mid + height*Math.sin(K*x+turn+s*twist) + height*.4*Math.sin(2*K*x-s*twist*1.6)
      + (s-.5)*spread*(1+.75*Math.cos(K*x+turn*2)))+'"/>'
  }).join('')
  return svg(`<defs><linearGradient id="${name}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${PERIOD}" y2="0" spreadMethod="repeat">`+
    '<stop offset="0" stop-color="#fff"/><stop offset=".33" stop-color="#e06ad8"/><stop offset=".66" stop-color="#d5ff62"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>'+
    `<g stroke="url(#${name})">${paths}</g>`, `0 0 ${2*PERIOD} 400`, 'ribbon '+name).replace('<svg ','<svg preserveAspectRatio="none" ')
}
export const backdrop = () => '<div class="backdrop visual" aria-hidden="true">'+
  ribbon('high', {lines:10, mid:200, height:62, twist:2.4, spread:130, turn:0})+
  ribbon('middle', {lines:8, mid:200, height:80, twist:1.8, spread:190, turn:2.1})+
  ribbon('low', {lines:12, mid:210, height:70, twist:2.8, spread:150, turn:4})+'</div>'
export const wave = () => '<svg class="wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 12C220 12 330 78 640 78S1120 6 1440 40V90H0z"/></svg>'
