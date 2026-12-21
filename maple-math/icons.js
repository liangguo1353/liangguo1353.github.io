'use strict';
const paths={
 map:'<path d="m2 5 6-2 8 3 6-2v15l-6 2-8-3-6 2zM8 3v15m8-12v15"/>',
 book:'<path d="M12 6q-4-4-10-2v15q6-2 10 2 4-4 10-2V4q-6-2-10 2v15"/>',
 cup:'<path d="M6 3h12v5c0 12-12 12-12 0ZM6 5H2q0 8 5 8m11-8h4q0 8-5 8m-5 4v4m-5 0h10"/>',
 sound:'<path d="M3 9h4l5-5v16l-5-5H3zm13-1q4 4 0 8m3-11q6 7 0 14"/>',
 mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 1 6 6m0-6-6 6"/>',
 globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 play:'<path d="M6 4v16l14-8z" fill="currentColor"/>',
 flag:'<path d="M5 21V4c4-4 10 4 15 0v10c-5 4-11-4-15 0"/>',
 repeat:'<path d="M4 5v6h6M4.5 10A8 8 0 1 1 6 18"/>',
 lock:'<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v1"/>',
 scissors:'<circle cx="6" cy="6" r="3.5"/><circle cx="6" cy="18" r="3.5"/><path d="M8.4 8.4 21 21M8.4 15.6 21 3"/>',
 bulb:'<path d="M9 21h6m-6-4c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 pencil:'<path d="M3 21l5-1L21 7l-4-4L4 16zm11-15 4 4M5 15l4 4"/>',
 save:'<path d="M6 17a5 5 0 0 1 0-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8M9 16l2.5 2.5L16 13"/>'
}
function icon(n,s=22){return `<svg aria-hidden="true" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round">${paths[n]||''}</svg>`}
const star=`<svg class="star" viewBox="0 0 32 32" aria-hidden="true"><path fill="#eca30f" stroke="#dc8200" stroke-width="1.7" d="M14 3Q16 0 18 3L22 10 30 12Q32 13 30 16L24 22 25 29Q25 31 22 30L16 27 9 30Q6 31 6 28L7 21 2 15Q0 12 3 11L11 10Z"/><path fill="#ffcf26" d="m16 2 5 9 9 2-7 7 1 8-8-4-9 4 2-8-7-7 10-2z"/><path fill="none" d="m6.5 14 6.4-1.4 3-6" stroke="#fff9ba" stroke-width="2.4" stroke-linecap="round"/></svg>`
const logo=`<svg class="logo" viewBox="0 0 58 55" aria-hidden="true"><g transform="rotate(-9 26 27)" stroke-linejoin="round"><path d="M4 17 20 13 37 18 52 14 54 46 36 51 20 46 4 50Z" fill="#1a8aba" stroke="#145e93" stroke-width="3"/><path d="M4 16 20 12 37 17 52 13 54 43 36 48 20 43 4 47Z" fill="#81ead1" stroke="#225a7f" stroke-width="2"/><path d="M20 13 37 18 36 47 20 42Z" fill="#11bfd1"/><path d="m6 21 13-4v10L8 32Zm32 12 13-9 1 17-14 4Z" fill="#fff792"/><path d="M9 40C19 27 27 44 43 33" stroke="#126897" stroke-dasharray="3.6 4" stroke-linecap="round" stroke-width="2.7" fill="none"/></g><path d="M31 36S17 25 17 15a14 14 0 1 1 28 0c0 10-14 21-14 21Z" fill="#f95c47" stroke="#b93c32" stroke-width="2"/><circle cx="31" cy="15" r="6.5" fill="white"/></svg>`
const emblems=[
 '<path d="M11 3 7 29M24 3l-4 26M4 11h25M3 21h25"/>',
 '<path d="M5 9C14 1 15 27 21 25q4 0 5-3M27 7q-4-4-9 4L12 21Q8 28 4 24"/>',
 '<g fill="white" stroke="none"><rect x="3" y="15" width="6.6" height="13" rx="2"/><rect x="13" y="4" width="6.6" height="24" rx="2"/><rect x="23" y="10" width="6.6" height="18" rx="2"/></g>',
 '<path d="m16 2 13 7v14l-13 7-13-7V9zm0 14L3 9m13 7 13-7M16 16v14" stroke-width="2.9"/>',
 '<path d="M24 9c-2-5-16-5-16 1s16 4 16 11c0 6-14 7-17 1m9-19v26"/>'
]
function badge(i){return `<span class="badge badge${i}"><svg viewBox="0 0 32 32" width="60%" height="60%" stroke="white" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${emblems[i]}</svg></span>`}
const pin=`<svg viewBox="0 0 52 62" aria-hidden="true" class="pin"><path d="M26 59Q3 39 3 25a23 23 0 1 1 46 0q0 14-23 34Z" fill="#ff6d43" stroke="white" stroke-width="4"/><path d="m26 11 4.2 9 10 1.5-7.2 7.1 1.6 10-8.6-4.8-9 4.8 2-10-7.2-7.1L22 20Z" fill="#fffce5"/></svg>`
const compass=`<svg aria-hidden="true" class="compass" viewBox="0 0 120 120" fill="#f5ffff"><g transform="translate(60,64)"><circle r="40" stroke="#fff" fill="#218aaa" fill-opacity=".22" stroke-width="2.5"/><circle r="35" stroke="#fff" fill="none" stroke-dasharray="1.5 6.354" stroke-width="4"/>${[0,90,180,270].map((a)=>`<g transform="rotate(${a})"><path d="M0 0 24-24 10 0" fill="#d4f6f7"/><path d="m0-48 9 39-9 9-9-9Z" fill="${a?'#f8f8ec':'#ff624b'}"/><path d="m0-48 9 39-9 9Z" fill="${a?'#5aa5bc':'#d24128'}"/></g>`).join('')}<circle r="6" fill="#ffcb53" stroke="#fff" stroke-width="2"/></g><text x="60" y="12" text-anchor="middle" font-size="14" font-weight="1000">N</text></svg>`
