(function(root,factory){const api=factory();if(typeof module!=="undefined"&&module.exports)module.exports=api;if(root)root.ArabicMotionAtlas=api;})(typeof window!=="undefined"?window:null,function(){"use strict";
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const easings={
linear:t=>t,sineIn:t=>1-Math.cos(t*Math.PI/2),sineOut:t=>Math.sin(t*Math.PI/2),sineInOut:t=>(1-Math.cos(Math.PI*t))/2,
quadIn:t=>t*t,quadOut:t=>1-(1-t)*(1-t),quadInOut:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,
cubicIn:t=>t*t*t,cubicOut:t=>1-Math.pow(1-t,3),cubicInOut:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,
quartIn:t=>t**4,quartOut:t=>1-Math.pow(1-t,4),quintIn:t=>t**5,quintOut:t=>1-Math.pow(1-t,5),
expoIn:t=>t===0?0:Math.pow(2,10*t-10),expoOut:t=>t===1?1:1-Math.pow(2,-10*t),
circOut:t=>Math.sqrt(1-Math.pow(t-1,2)),backOut:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);},
elasticOut:t=>t===0||t===1?t:Math.pow(2,-10*t)*Math.sin((t*10-.75)*(2*Math.PI/3))+1,
bounceOut:t=>{const n=7.5625,d=2.75;if(t<1/d)return n*t*t;if(t<2/d){t-=1.5/d;return n*t*t+.75;}if(t<2.5/d){t-=2.25/d;return n*t*t+.9375;}t-=2.625/d;return n*t*t+.984375;}
};
const catalog={
entrances:["fade","slide","bounce","spin","zoom","pop","type-on","mask-reveal","circular-reveal","stretch","unfold","assemble","float","stroke-draw","stagger","wave-cascade","blur-focus","parallax","particle-reveal","liquid-morph"],
exits:["fade","slide","shrink","zoom-fade","scatter","fold","flip","mask-wipe","blur","spin","glitch","evaporate"],
transitions:["cut","crossfade","dip-black","wipe","diagonal-wipe","radial-reveal","iris","push","zoom","whip-pan","spin","match-cut","shape-morph","particle-dissolve","glitch","blur"],
loops:["pulse","shake","float","rotation","wave","breath","blink","shimmer","wobble","swing","heartbeat","orbit","bob","glow","flicker","parallax-drift"],
impacts:["pop","shockwave","flash","snap","particle-burst","elastic-snap","freeze","punch-zoom","camera-shake","slam","stamp","squash","ripple-ring","speed-lines","sparks","glow-hit","whip","confetti","screen-tear","bass-hit"],
typography:["word-by-word","letter-by-letter","line-slide","cascade","elastic","typewriter","word-pop","mask-reveal","wave","scramble","glitch","karaoke-highlight","slot-roll","flip-letters","tracking-expand","underline-draw","box-highlight","counter-roll","subtitle-pop"]
};
const semanticRules=[
{when:["sequence","journey","process","route","network","flow","رحلة","الشبكة","الشبكات","مسار","تدفق","خطوات"],template:"process-route",entrance:"stagger",accent:"packet-travel"},
{when:["interface","app","website","click","button","login","screen","واجهة","تطبيق","موقع","نقر","زر","تسجيل الدخول","شاشة"],template:"interface-demo",entrance:"mask-reveal",accent:"cursor-path"},
{when:["data","number","statistics","compare","growth","percentage","بيانات","أرقام","إحصائيات","مقارنة","نمو","نسبة"],template:"data-visualization",entrance:"stroke-draw",accent:"counter-roll"},
{when:["abstract","idea","concept","imagination","invisible","مجرد","فكرة","مفهوم","غير مرئي"],template:"concept-metaphor",entrance:"assemble",accent:"parallax"},
{when:["title","opening","hook","conclusion","key","عنوان","افتتاح","خلاصة","نتيجة"],template:"hero-statement",entrance:"word-pop",accent:"stagger"}
];
function progress(startMs,endMs,timeMs){if(![startMs,endMs,timeMs].every(Number.isFinite)||endMs<=startMs)return 0;return clamp((timeMs-startMs)/(endMs-startMs));}
function ease(name,p){const fn=easings[name||"cubicOut"];if(!fn)throw new TypeError("Unknown easing: "+name);return fn(clamp(p));}
function interpolate(from,to,p,easing="cubicOut"){return from+(to-from)*ease(easing,p);}
function chooseDirection(kind){return ({entrance:"easeOut",exit:"easeIn",transition:"easeInOut",impact:"expoOut",playful:"elasticOut",mechanical:"linear"})[kind]||"cubicOut";}
function selectForScene(scene){const words=[scene&&scene.template,scene&&scene.purpose,scene&&scene.narration,scene&&scene.title, ...(scene&&scene.tags||[])].filter(Boolean).join(" ").toLowerCase();const rule=semanticRules.find(r=>r.when.some(w=>words.includes(w)))||{template:scene&&scene.template||"hero-statement",entrance:"fade",accent:"stagger"};return {...rule,easing:chooseDirection(rule.entrance==="word-pop"?"playful":"entrance")};}
function stableIndex(seed,length){if(!length)return 0;let h=2166136261;for(const c of String(seed||"default")){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0)%length;}
function selectVariation(kind,seed){const list=catalog[kind];if(!list)throw new TypeError("Unknown motion category: "+kind);return list[stableIndex(seed,list.length)];}
function validateEvent(e,durationMs){const errors=[];if(!e||typeof e!=="object")return ["event must be an object"];if(!Number.isInteger(e.startMs)||!Number.isInteger(e.endMs)||e.startMs<0||e.endMs<=e.startMs||e.endMs>durationMs)errors.push("event interval is outside the project timeline");if(e.easing&&!Object.prototype.hasOwnProperty.call(easings,e.easing))errors.push("unsupported easing: "+e.easing);if(e.category&&!Object.prototype.hasOwnProperty.call(catalog,e.category))errors.push("unsupported category: "+e.category);if(e.motion&&e.category&&!catalog[e.category].includes(e.motion))errors.push("motion is not in category: "+e.category);return errors;}
function evaluateEvent(e,timeMs){const p=progress(e.startMs,e.endMs,timeMs);const value=ease(e.easing||"cubicOut",p);return {id:e.id||null,active:timeMs>=e.startMs&&timeMs<e.endMs,progress:p,value,opacity:e.fromOpacity===undefined?value:interpolate(e.fromOpacity,e.toOpacity===undefined?1:e.toOpacity,p,e.easing||"cubicOut"),translateY:interpolate(e.fromY===undefined?24:e.fromY,e.toY===undefined?0:e.toY,p,e.easing||"cubicOut"),scale:interpolate(e.fromScale===undefined?.92:e.fromScale,e.toScale===undefined?1:e.toScale,p,e.easing||"cubicOut")};}
return {clamp,easings,catalog,semanticRules,progress,ease,interpolate,chooseDirection,selectForScene,selectVariation,validateEvent,evaluateEvent};
});