import { mkdirSync, writeFileSync } from "node:fs"; import { join } from "node:path";
const LINE="Tell my charger I loved it, and delete the 4,000 screenshots before my family turns this funeral into a slideshow.";
if(LINE.length>140) throw new Error("too long");
const dir=process.env.MAKEFUN_OUTPUT_DIR?.trim()||"/output"; mkdirSync(dir,{recursive:true}); writeFileSync(join(dir,"entry.txt"),LINE+"\n","utf8"); console.log(LINE);
