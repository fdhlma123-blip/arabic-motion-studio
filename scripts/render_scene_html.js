#!/usr/bin/env node
"use strict";
const adapter=require("../engine/motion/scene-html-adapter.js");
const [input,output]=process.argv.slice(2);
if(!input||!output){console.error("Usage: node scripts/render_scene_html.js <content.json> <index.html>");process.exit(2);}
const result=adapter.compileFile(input,output);
console.log(JSON.stringify({status:"HTML_SCENE_ADAPTER_OK",...result},null,2));
