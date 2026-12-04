import fs from 'node:fs';
const page=(v)=>{const med=v.k==='med';return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${v.title}</title><meta name="description" content="${v.d}">
<link rel="stylesheet" href="assistant.css"><link rel="stylesheet" href="desk.css">
<script type="module" src="quick-ui.js" data-mode="${v.k}"></script><script type="module" src="site.js"></script></head>
<body><header class="hero"><p class="eyebrow">Open Agentic Web · ${med?'Medicaid':'SNAP'} · one of two Skeleton Key specialist sites</p>
<h1>${v.h1}</h1><p class="lead">${v.lead}</p>
<p class="links"><a href="agent-manifest.json">agent-manifest.json</a> · <a href="${v.net}.network.json">${v.net}.network.json</a> · <a href="https://github.com/Dream-no24/skeleton-key-agent">code (MIT)</a> · <a href="https://skeleton-key-agent.pages.dev/">full Skeleton Key site</a> · <a href="https://community-helpdesk-demo.pages.dev/">help desk that calls both</a></p>
<p class="warn">Public demo: fictional sample facts only. Not an official decision, not legal advice.</p></header>
<main><section aria-labelledby="q-h"><h2 id="q-h">Try it <small>no AI key needed</small></h2>${v.form}<div id="q-out" aria-live="polite"></div></section>
<section id="assistant" class="assistant" aria-labelledby="assistant-heading"><h2 id="assistant-heading">Or ask the agents</h2>
<p>Agents run in your browser on the model you choose and call the same rules engine. The site pays for no model calls and cannot send anything to a state.</p>
<p id="assistant-status" role="status">Connecting the assistant…</p>
<div id="agent-app"><div data-ns-slot="header"></div><div class="assistant-panels"><div data-ns-slot="chat"></div><div data-ns-slot="agents"></div></div><div data-ns-slot="settings"></div></div></section></main>
<footer><p>Same engine as <a href="https://skeleton-key-agent.pages.dev/">Skeleton Key</a> (first built for Kiroween 2026), split so each program is its own agentic site that other sites can call.</p></footer></body></html>`;};
const V=[{k:'med',dir:'/tmp/oaw/sk-med',net:'skeleton_key_medicaid',title:'Skeleton Key Medicaid: does the month meet the work requirement?',d:'Medicaid work-requirement rules engine as an open agentic website.',h1:'Does this month meet the Medicaid work requirement?',lead:'The 80-hour rule, decided by tested code with the exact clause for every reason. The AI only reads and explains.',
 form:'<p><button type="button" id="b1">Use two sample pay stubs (44 h + 38 h)</button> <button type="button" id="b2">Use one sample pay stub (44 h)</button></p>'},
 {k:'snap',dir:'/tmp/oaw/sk-snap',net:'skeleton_key_snap',title:'Skeleton Key SNAP: where does a person stand under the time limit?',d:'SNAP time-limit rules engine as an open agentic website.',h1:'Where does a person stand under the SNAP time limit?',lead:'Adults without dependents can receive SNAP for only 3 countable months in 36 unless they work 80 hours or qualify for an exemption. Decided by tested code with the exact clause for every reason.',
 form:'<form id="sf"><p><label for="h">Hours worked this month</label> <input id="h" type="number" min="0" max="400" value="82"> <label for="u">Countable months already used in the last 36</label> <select id="u"><option>0</option><option>1</option><option>2</option><option>3</option></select> <button type="submit">Check</button></p></form>'}];
for(const v of V){ fs.writeFileSync(v.dir+'/index.html',page(v)); }
const ui=`import { SkCore } from "./core.js";
const esc=(s)=>{const d=document.createElement("div");d.textContent=String(s);return d.innerHTML;};
const mode=document.currentScript?.dataset.mode||new URL(import.meta.url).searchParams.get("m");
const out=()=>document.querySelector("#q-out");
const rows=(d)=>d.reasons.filter((r)=>d.status!=="NEEDS_MORE"?r.status!=="NEEDS_MORE":true).map((r)=>\`<tr><td>\${esc(r.status)}</td><td>\${esc(r.reason)}</td><td><code>\${esc(r.source)}</code></td></tr>\`).join("");
const show=(d,extra="")=>{out().innerHTML=\`<p class="verdict v-\${d.status}">\${esc(d.status.replace("_"," "))}</p>\${extra}<table><thead><tr><th>Result</th><th>Why</th><th>Law</th></tr></thead><tbody>\${rows(d)}</tbody></table><p class="note">Decided by the rules engine (code with tests), not by a model.</p>\`;};
async function med(ids){const parts=[];for(const id of ids){parts.push((await SkCore.getSample({id})).facts);}const {combined}=SkCore.combineFacts({parts});show(await SkCore.checkMedicaid({facts:combined}),\`<p>Facts: \${esc(Object.entries(combined).filter(([k])=>k!=="memberName").map(([k,v])=>k+" "+v).join(", "))}.</p>\`);}
async function snap(h,u){const months=[];for(let i=0;i<u;i++){months.push({month:\`2026-0\${i+1}\`,entry:"countable"});}const d=await SkCore.checkSnap({facts:{workHoursThisMonth:h},endMonth:"2026-11",months});const t=d.time_limit;show(d,\`<p><b>\${t.remaining}</b> of 3 countable months left (\${t.countable} used, window of 36 months ending 2026-11).</p>\`);}
if(mode==="med"){document.querySelector("#b1").addEventListener("click",()=>med(["paystub-1","paystub-2"]));document.querySelector("#b2").addEventListener("click",()=>med(["paystub-1"]));}
else{document.querySelector("#sf").addEventListener("submit",(e)=>{e.preventDefault();snap(Number(document.querySelector("#h").value),Number(document.querySelector("#u").value));});}
`;
for(const v of V) fs.writeFileSync(v.dir+'/quick-ui.js',ui);
