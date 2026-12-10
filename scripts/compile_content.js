#!/usr/bin/env node
"use strict";
const fs=require("node:fs"),path=require("node:path"),compiler=require("../engine/motion/content-to-scene.js");
const input=process.argv[2],output=process.argv[3];
if(!input||!output){console.error("Usage: node scripts/compile_content.js <content.json> <scene-project.json>");process.exit(2);}
const result=compiler.compile(JSON.parse(fs.readFileSync(input,"utf8")));
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,JSON.stringify(result,null,2)+"\n");
console.log("CONTENT COMPILE: PASSED");console.log(JSON.stringify({id:result.id,durationMs:result.durationMs,scenes:result.scenes.length,transitions:result.transitions.length,captions:result.subtitleCues.length,visuals:result.visualBeats.length},null,2));
