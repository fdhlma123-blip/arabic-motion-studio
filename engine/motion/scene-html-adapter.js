"use strict";
const fs = require("node:fs");
const path = require("node:path");
const scenes = require("./scene-system.js");
const PROFILE = {
  "editorial-ink": { bg:"#f1eadf", fg:"#201c19", accent:"#bd583c", label:"تحريرية" },
  "signal-blueprint": { bg:"#071d2b", fg:"#effaff", accent:"#44d5ce", label:"مخطط تقني" },
  "warm-product": { bg:"#281d35", fg:"#fff8f0", accent:"#f1b66d", label:"واجهة منتج" }
};
const ACTION_LABELS = {
  "reveal-and-pulse":"إبراز العنصر","tap-link":"نقرة على الرابط","emit-data-packet":"إرسال حزمة بيانات",
  "route-packet":"توجيه الحزمة","light-in-sequence":"تنشيط عقد الشبكة","receive-request-and-pulse":"استقبال الطلب",
  "assemble-page-assets":"تجميع ملفات الصفحة","launch-return-path":"إرسال الاستجابة","travel-to-device":"عودة البيانات",
  "assemble-interface":"بناء واجهة المتصفح","stagger-render":"رسم العناصر بالتتابع","resolve-and-hold":"اكتمال الصفحة",
  "draw-fast-timeline":"إظهار خط الزمن"
};
const esc = value => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function validate(project) {
  const errors=scenes.validate(project);
  for(const [i,v] of (project.visualBeats||[]).entries()) {
    if(!v||typeof v.target!=="string"||!v.target.trim()) errors.push("visualBeats["+i+"] missing target");
    if(!Object.prototype.hasOwnProperty.call(ACTION_LABELS,v.action)) errors.push("visualBeats["+i+"] unsupported action: "+(v&&v.action));
    if(!Number.isInteger(v.startMs)||!Number.isInteger(v.endMs)||v.startMs<0||v.endMs<=v.startMs||v.endMs>project.durationMs) errors.push("visualBeats["+i+"] invalid interval");
  }
  for(const [i,c] of (project.subtitleCues||[]).entries()) if(!c||typeof c.text!=="string"||!c.text.trim()) errors.push("subtitleCues["+i+"] missing text");
  return errors;
}
function renderHtml(project) {
  const errors=validate(project); if(errors.length) throw new TypeError("Cannot render scene project: "+errors.join("; "));
  const sceneMarkup=project.scenes.map(s=>{
    const p=PROFILE[s.profile]||PROFILE["signal-blueprint"];
    return '<section class="scene" data-scene="'+esc(s.id)+'" style="--bg:'+p.bg+';--fg:'+p.fg+';--accent:'+p.accent+'"><div class="profile">'+esc(p.label)+'</div><h1>'+esc(s.id.replace(/-/g," "))+'</h1><div class="visuals"></div></section>';
  }).join("");
  const payload=JSON.stringify({project,visuals:project.visualBeats.map(v=>({...v,label:ACTION_LABELS[v.action]}))}).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=1920,initial-scale=1"><title>Arabic Motion Studio</title><style>*{box-sizing:border-box}html,body{margin:0;width:1920px;height:1080px;overflow:hidden;font-family:Arial,sans-serif}#stage{position:relative;width:1920px;height:1080px;background:#071d2b}.scene{position:absolute;inset:0;padding:130px 150px;background:var(--bg);color:var(--fg);opacity:0;overflow:hidden}.scene h1{font-size:86px;margin:150px 0 0}.profile{font-size:26px;color:var(--accent)}.visuals{display:flex;gap:28px;flex-wrap:wrap;margin-top:90px}.visual{min-width:260px;padding:36px 42px;border:2px solid var(--accent);border-radius:24px;font-size:32px;background:color-mix(in srgb,var(--accent) 12%,transparent)}.caption{position:absolute;bottom:54px;left:220px;right:220px;padding:18px 28px;border-radius:16px;background:#080d16e8;color:#fff;text-align:center;font-size:34px;line-height:1.5;opacity:0;z-index:5}</style></head><body><main id="stage">'+sceneMarkup+'<div class="caption" id="caption"></div></main><script>const DATA='+payload+';const els=[...document.querySelectorAll(".scene")],cap=document.getElementById("caption");const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));window.__setTime=function(ms){const t=clamp(Number(ms)||0,0,DATA.project.durationMs);for(const el of els){const s=DATA.project.scenes.find(x=>x.id===el.dataset.scene),active=t>=s.startMs&&t<s.endMs;el.style.opacity=active?"1":"0";el.style.zIndex=active?"2":"1";const holder=el.querySelector(".visuals");holder.replaceChildren();for(const v of DATA.visuals.filter(x=>x.sceneId===s.id&&t>=x.startMs&&t<x.endMs)){const n=document.createElement("div");n.className="visual";n.textContent=v.label+" · "+v.target;holder.appendChild(n)}}const cue=DATA.project.subtitleCues.find(x=>t>=x.startMs&&t<x.endMs);cap.textContent=cue?cue.text:"";cap.style.opacity=cue?"1":"0";return {timeMs:t,activeScenes:els.filter(e=>e.style.opacity==="1").map(e=>e.dataset.scene),caption:cue?cue.text:""}};window.__setTime(0);</script></body></html>';
}
function compileFile(input,output){const project=JSON.parse(fs.readFileSync(input,"utf8")),html=renderHtml(project);fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,html+"\n");return {output,bytes:Buffer.byteLength(html),scenes:project.scenes.length,visuals:project.visualBeats.length,captions:project.subtitleCues.length};}
if(require.main===module){const [input,output]=process.argv.slice(2);if(!input||!output){console.error("Usage: node scripts/render_scene_html.js <scene-project.json> <index.html>");process.exit(2);}console.log(JSON.stringify(compileFile(input,output),null,2));}
module.exports={validate,renderHtml,compileFile,ACTION_LABELS};
