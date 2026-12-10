"use strict";
const ICONS={
 phone:'<rect x="28" y="8" width="44" height="84" rx="9"/><path d="M42 18h16M44 79h12"/>',
 router:'<rect x="10" y="45" width="80" height="34" rx="8"/><path d="M25 45V28m50 17V28M25 28q25-30 50 0M27 62h2m14 0h2m14 0h2m14 0h2"/>',
 "server-rack":'<rect x="15" y="8" width="70" height="84" rx="7"/><path d="M15 36h70M15 64h70M27 22h4m10 0h30M27 50h4m10 0h30M27 78h4m10 0h30"/>',
 "browser-window":'<rect x="8" y="12" width="84" height="76" rx="8"/><path d="M8 31h84M22 22h2m10 0h2m10 0h2M20 46h60M20 58h38M20 70h52"/>',
 cursor:'<path d="M20 8l58 49-27 4-12 24z"/>',
 "data-packet":'<path d="M50 8l35 21v42L50 92 15 71V29z"/><path d="M15 29l35 21 35-21M50 50v42"/>',
 "network-nodes":'<circle cx="50" cy="50" r="10"/><circle cx="18" cy="20" r="8"/><circle cx="82" cy="20" r="8"/><circle cx="18" cy="80" r="8"/><circle cx="82" cy="80" r="8"/><path d="M25 26l18 18m32-18L57 44M25 74l18-18m32 18L57 56"/>',
 "document-stack":'<path d="M25 12h43l12 12v60H25zM68 12v14h12M17 24v64h53M35 42h34M35 55h34M35 68h24"/>',
 "link-card":'<rect x="12" y="24" width="76" height="52" rx="9"/><path d="M28 42h44M28 57h28"/>',
 "image-and-text":'<rect x="12" y="14" width="76" height="72" rx="6"/><rect x="21" y="24" width="28" height="24" rx="3"/><path d="M57 28h21M57 38h21M21 59h57M21 70h42"/>',
 "latency-line":'<path d="M10 72h80M16 60l18-22 17 12 18-32 15 8"/>',
 "full-page":'<rect x="15" y="8" width="70" height="84" rx="7"/><path d="M15 28h70M27 20h3m10 0h3m10 0h3M27 42h46M27 55h46M27 68h30M27 80h40"/>'
};
function iconSvg(target,label="") {
 const key=ICONS[target]?target:target==="phone"?"phone":target.includes("server")?"server-rack":target.includes("router")?"router":target.includes("browser")?"browser-window":target.includes("packet")?"data-packet":target.includes("network")?"network-nodes":target.includes("document")?"document-stack":target.includes("cursor")?"cursor":target.includes("link")?"link-card":target.includes("image")?"image-and-text":target.includes("latency")?"latency-line":null;
 if(!key)return '<svg class="semantic-icon unknown" viewBox="0 0 100 100" role="img" aria-label="'+String(label).replace(/[&<>"]/g,"")+'" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="50" r="35"/><path d="M50 30v25m0 12v3"/></svg>';
 return '<svg class="semantic-icon" viewBox="0 0 100 100" role="img" aria-label="'+String(label||key).replace(/[&<>"]/g,"")+'" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">'+ICONS[key]+'</svg>';
}
module.exports={iconSvg,ICONS};
