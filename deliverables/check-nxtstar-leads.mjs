import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { randomUUID } from 'node:crypto';
const root='C:/Users/Lopty/Desktop/App/Nxtstar-Website/';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)};};
let requests=[], online=false;
const location=new URL('https://www.nxtstar.ae/contact');
const window={SITE_LEADS:{endpoint:'https://script.google.com/macros/s/test/exec',site:'nxtstar'},sessionStorage:store(),localStorage:store(),crypto:{randomUUID},addEventListener(){}};
runInNewContext(readFileSync(root+'public/leads/leads.js','utf8'),{window,location,crypto:window.crypto,document:{title:'Contact',referrer:'',addEventListener(){}},URL,URLSearchParams,AbortController,setTimeout,clearTimeout,fetch:async (_,opts)=>{
 requests.push(JSON.parse(opts.body).lead);
 if(!online) throw Error('Network down');
 return {ok:true,type:'cors',json:async()=>({ok:true})};
}});
const payload={name:'Example Tester',phone:'+971500000000',subject:'Business setup'};
for(const source of ['Contact form','Home cost calculator','Refer & Earn','WhatsApp enquiry']){
 online=false;
 assert.equal(await window.SiteLeads.capture(payload,{source,openWhatsApp:false}),false);
 const ref=requests.at(-1).client_ref;
 online=true;
 const start=requests.length;
 const opts={source,openWhatsApp:false};
 assert.deepEqual(await Promise.all([window.SiteLeads.capture(payload,opts),window.SiteLeads.capture(payload,opts)]),[true,true]);
 assert.equal(requests.length-start,1);
 assert.equal(requests.at(-1).client_ref,ref);
}
assert.deepEqual(JSON.parse(window.localStorage.getItem('site-leads-queue')),[]);
const rows=[];let attempts=0, brokenMail=false;
const spreadsheet={getSheetByName:()=>sheet,getUrl:()=> 'https://docs.google.com/spreadsheets/d/test'};
const sheet={getParent:()=>spreadsheet,getSheetId:()=>1,getLastRow:()=>rows.length+1,appendRow:r=>rows.push(r),getRange:()=>({createTextFinder:ref=>({matchEntireCell:()=>({findNext:()=>rows.some(r=>r.at(-1)===ref)})})})};
const gs={PropertiesService:{getScriptProperties:()=>({getProperty:key=>key==='LEAD_NOTIFICATION_EMAIL'?'test@example.test':'test-sheet'})},SpreadsheetApp:{openById:()=>spreadsheet,flush(){}},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},Utilities:{getUuid:randomUUID},MailApp:{sendEmail:()=>{attempts++;if(brokenMail) throw Error('Mail quota');}},console:{error(){}}};
runInNewContext(readFileSync(root+'docs/leads-apps-script.gs','utf8'),gs);
assert.equal(gs.addLead({...payload,site:'nxtstar',client_ref:'ref-1'}).ok,true);
assert.equal(gs.addLead({...payload,site:'nxtstar',client_ref:'ref-1'}).duplicate,true);
assert.equal(rows.length,1);assert.equal(attempts,1);
brokenMail=true;
assert.equal(gs.addLead({...payload,site:'nxtstar',client_ref:'ref-2'}).ok,true);
assert.equal(rows.length,2);assert.equal(attempts,2);
console.log('Verified four form sources, retries, concurrent submission, one alert per saved row, and mail failure isolation.');
