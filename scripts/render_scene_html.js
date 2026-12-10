#!/usr/bin/env node
"use strict";
const compiler=require("../engine/motion/content-to-scene.js"),adapter=require("../engine/motion/scene-html-adapter.js");
const fs=require("node:fs"),path=require("node:path");
const [input,output]=process.argv.slice(2);
if(!input||!output){console.error("Usage: node scripts/render_scene_html.js <content.json> <index.html>");process.exit(2);}
const project=compiler.compile(JSON.parse(fs.readFileSync(input,"utf8")));
fs.mkdirSync(path.dirname(output),{recursive:true});fs.writeFileSync(output,adapter.renderHtml(project)+"\n");
console.log(JSON.stringify({status:"HTML_SCENE_ADAPTER_OK",output,scenes:project.scenes.length,visuals:project.visualBeats.length,captions:project.subtitleCues.length},null,2));
