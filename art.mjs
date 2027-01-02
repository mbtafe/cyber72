// Original decorative artwork, drawn for this site. Inline SVG: colours and motion come from guide.css.
const svg = (body, box='0 0 200 200', cls) =>
  `<svg class="${cls}" viewBox="${box}" aria-hidden="true" focusable="false">${body}</svg>`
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
