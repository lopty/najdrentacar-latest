import { readFileSync, writeFileSync } from 'node:fs';
const root='C:/Users/Lopty/Desktop/App/Nxtstar-Website/';
const files=new Map();
function edit(file,old,revised){
 const s=files.get(file)??readFileSync(root+file,'utf8').replaceAll('\r\n','\n');
 if(!s.includes(old)) throw Error(file+': missing '+old.slice(0,80));
 files.set(file,s.replace(old,revised));
}
const lead='public/leads/leads.js';
edit(lead,"  var SENT_KEY = 'site-leads-sent';","  var inFlight = Object.create(null);");
edit(lead,"    return fetch(C.endpoint, {","    var controller = new AbortController();\n    var timer = setTimeout(function () { controller.abort(); }, 12000);\n    return fetch(C.endpoint, {\n      signal: controller.signal,");
edit(lead,"      if (!result || result.ok !== true) throw new Error('Lead could not be saved');\n    });","      if (!result || result.ok !== true) throw new Error('Lead could not be saved');\n    }).finally(function () { clearTimeout(timer); });");
{
 const s=files.get(lead);
 const start=s.indexOf('  function saveLead('),end=s.indexOf('  function buildRecord(',start);
 const ref=s.slice(s.indexOf('  function makeRef()',start),s.indexOf('  // Skip saving',start));
 files.set(lead,s.slice(0,start)+`  function sameSubmission(a, b) {
    return ['site','name','phone','email','subject','source','interest','timeframe','travellers','budget','notes'].every(function (key) {
      return (a[key] || '') === (b[key] || '');
    });
  }

  function saveLead(record) {
    if (!configured) return Promise.resolve(false);
    var queue = readJson('localStorage', QUEUE_KEY, []);
    var pending = queue.find(function (r) { return sameSubmission(r, record); });
    if (pending) record = pending;
    else writeJson('localStorage', QUEUE_KEY, queue.concat([record]).slice(-20));
    var ref = record.client_ref;
    if (!inFlight[ref]) inFlight[ref] = sendLead(record).then(function () {
      var q = readJson('localStorage', QUEUE_KEY, []).filter(function (r) { return r.client_ref !== ref; });
      writeJson('localStorage', QUEUE_KEY, q);
      return true;
    }).catch(function () { return false; }).finally(function () { delete inFlight[ref]; });
    return inFlight[ref];
  }

  function flushQueue() {
    if (configured) readJson('localStorage', QUEUE_KEY, []).forEach(saveLead);
  }

`+ref+s.slice(end));
}
edit(lead,"(or it was a repeat within 30 minutes), false otherwise.","false otherwise.");
edit(lead,"isDuplicate(f.phone, clean(f.subject, 300)) ? Promise.resolve(true) : saveLead(buildRecord(f, opts.source || 'contact-form'))","saveLead(buildRecord(f, opts.source || 'contact-form'))");
const gs='docs/leads-apps-script.gs';
edit(gs,"  var ss = SpreadsheetApp.getActiveSpreadsheet();",`  var id = PropertiesService.getScriptProperties().getProperty('LEADS_SPREADSHEET_ID');
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Lead spreadsheet is not configured');`);
edit(gs,`  var cache = CacheService.getScriptCache();
  if (ref && cache.get('ref:' + ref)) return { ok: true, duplicate: true };

`,'');
edit(gs,`  try {
    var row = COLUMNS.map`,`  var sh;
  var id = Utilities.getUuid();
  try {
    sh = sheet(site);
    var last = sh.getLastRow();
    if (ref && last > 1 && sh.getRange(2, COLUMNS.indexOf('client_ref') + 1, last - 1, 1)
        .createTextFinder(ref).matchEntireCell(true).findNext()) return { ok: true, duplicate: true };
    var row = COLUMNS.map`);
edit(gs,"if (c === 'id') return Utilities.getUuid();","if (c === 'id') return id;");
edit(gs,`    sheet(site).appendRow(row);
    if (ref) cache.put('ref:' + ref, '1', 21600);`,`    sh.appendRow(row);
    SpreadsheetApp.flush();`);
edit(gs,`  return { ok: true };
}

function checkPassword`,`  notifyNewLead(sh, id);
  return { ok: true };
}

// Run once from the spreadsheet's Apps Script editor before redeployment.
function bindLeadSpreadsheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Open Apps Script from the NXTSTAR spreadsheet');
  PropertiesService.getScriptProperties().setProperty('LEADS_SPREADSHEET_ID', ss.getId());
  MailApp.getRemainingDailyQuota(); // Requests mail permission without sending an email.
}

function notifyNewLead(sh, id) {
  try {
    var to = PropertiesService.getScriptProperties().getProperty('LEAD_NOTIFICATION_EMAIL');
    if (!to) return;
    var url = sh.getParent().getUrl() + '#gid=' + sh.getSheetId();
    MailApp.sendEmail(to, 'New NXTSTAR website enquiry', 'A new enquiry was saved to NXTSTAR Leads.\u005cnLead ID: ' + id + '\u005cnOpen the sheet: ' + url);
  } catch (err) {
    console.error('Lead saved but email notification failed', err.message);
  }
}

function checkPassword`);
const home='src/pages/HomePage.jsx';
edit(home,"import AnimatedBackground from '../components/ui/AnimatedBackground';\n",'');
edit(home,"import '../styles/HeroThemeTransition.css';","import '../styles/HeroThemeTransition.css';\nimport '../styles/ModernHome.css';");
edit(home,"    const [isLoading, setIsLoading] = useState(false);","    const [isLoading, setIsLoading] = useState(false);\n    const [formError, setFormError] = useState('');");
edit(home,"        // console.log('Form submitted');\n        // console.log('Form data:', formData);","        if (isLoading) return;\n        setFormError('');");
for (const message of ['Please enter your name.','Please enter your email address.','Please enter a valid email address.','Please enter a valid phone number.','Please select a business type.']) edit(home,`alert('${message}')`,`setFormError('${message}')`);
edit(home,"formData.phone.length < 6","formData.phone.replace(/\\D/g, '').length < 7");
edit(home,'alert(LEADS_FALLBACK_MESSAGE);','setFormError(LEADS_FALLBACK_MESSAGE);');
{
 const s=files.get(home);
 const start=s.indexOf('            {/* Hero Section with Dark Theme */}'),end=s.indexOf('                            <div className="hero-calculator">',start);
 files.set(home,s.slice(0,start)+`            <div className="modern-nxt-home">
                <section className="nxt-hero" aria-labelledby="hero-heading">
                    <div className="nxt-hero-grid">
                        <div className="nxt-hero-copy">
                            <p className="nxt-eyebrow">UAE BUSINESS SETUP</p>
                            <h1 id="hero-heading">Set up your business in the UAE.</h1>
                            <p className="nxt-intro">Choose a licence and company structure that fits what you do. Get practical help with mainland, free zone and offshore setup.</p>
                            <div className="nxt-hero-actions"><a href="#setup-estimate">Request a setup estimate</a><Link to="/business">Compare setup options</Link></div>
                            <nav className="nxt-quick-links" aria-label="Company setup options"><Link to="/business/mainland">Mainland</Link><Link to="/business/freezone">Free zone</Link><Link to="/business/offshore">Offshore</Link></nav>
                        </div>
`+s.slice(end));
}
edit(home,'<div className="hero-calculator">','<div className="hero-calculator" id="setup-estimate">');
edit(home,'<h3>Business Setup Cost Calculator</h3>','<h2>Request a setup estimate</h2>');
edit(home,'<FaTags className="btn-icon" /> Calculate Your Business Setup Cost','<FaTags className="btn-icon" /> Request my estimate');
edit(home,'                                    </form>','                                        {formError && <p className="nxt-form-error" role="alert">{formError} <Link to="/contact">Contact options</Link></p>}\n                                    </form>');
edit(home,`                        </PopUpBounce>
                    </div>
                </section>
                {/* Add a transition div between dark and light sections */}
                <div className="theme-transition"></div>
            </div>

            {/* Regular Light Theme Content Starts Here */}
            <div className="light-content">`,`                    </div>
                </section>`);
files.set('src/styles/ModernHome.css',`.modern-nxt-home{background:#f8faf9;color:#172b26}
.modern-nxt-home .nxt-hero{background:#eaf5ee;padding:clamp(3rem,7vw,7rem) max(1.25rem,calc((100vw - 1170px)/2));}
.nxt-hero-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:center;gap:clamp(2rem,7vw,6rem)}
.nxt-eyebrow{color:#366252;font-size:.82rem;font-weight:750;letter-spacing:.12em;margin-bottom:.8rem}
.nxt-hero h1{font-size:clamp(2.75rem,6vw,5.4rem);font-weight:750;line-height:1.04;letter-spacing:-.055em;color:#112f25;margin:0 0 1.3rem}
.nxt-intro{max-width:35rem;color:#354d45;font-size:clamp(1rem,1.7vw,1.22rem);line-height:1.7}
.nxt-hero-actions,.nxt-quick-links{display:flex;flex-wrap:wrap;gap:.65rem;margin-top:1.7rem}
.nxt-hero-actions a,.nxt-quick-links a{padding:.75rem 1rem;border-radius:.55rem;border:1px solid #92afa1;color:#163e2f;font-weight:650}
.nxt-hero-actions a:first-child{background:#174a37;color:white;border-color:#174a37}
.nxt-quick-links{margin-top:1rem}.nxt-quick-links a{background:#f6fbf7;font-size:.88rem}
.modern-nxt-home .hero-calculator{width:100%;max-width:none;margin:0;background:white;color:#172b26;border:1px solid #d2e4d8;border-radius:1.25rem;box-shadow:0 16px 40px #163e2f12;transform:none;scroll-margin-top:6rem}
.modern-nxt-home .hero-calculator:before{display:none}.modern-nxt-home .calculator-header h2{margin:.5rem 0;font-size:1.5rem;color:#172b26;font-weight:750}
.modern-nxt-home .section-header{max-width:45rem;margin-inline:auto}.modern-nxt-home a:focus-visible{outline:3px solid #347e61;outline-offset:3px}
.nxt-form-error{margin-top:1rem;color:#872724;font-size:.93rem}.nxt-form-error a{text-decoration:underline}
@media(max-width:820px){.nxt-hero-grid{grid-template-columns:1fr}.modern-nxt-home .hero-calculator{max-width:37rem}}
`);
edit('docs/leads-setup.md','Later script changes:',`To turn on email alerts, set \`LEAD_NOTIFICATION_EMAIL\` to the team's approved inbox in Script properties. Run \`bindLeadSpreadsheet\` from the bound project once and approve the Sheets and Mail permissions. Redeploy a new version using the existing URL. A saved lead sends an email with its ID and a link to the sheet. Duplicate delivery attempts and admin edits do not send another email. A failed email is logged separately from the saved lead.

Later script changes:`);
for(const [file,content] of files){
 if(process.argv.includes('--apply')) writeFileSync(root+file,content,'utf8');
 console.log(file);
}
