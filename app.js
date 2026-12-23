/* ---------- Data ---------- */
const SAMPLES = [
  { id:'elec', label:'Electricity bill', text:"URGENT: Dear customer, your electricity connection will be disconnected tonight at 9:30 PM due to unpaid bill of Rs 1,842. Call officer immediately on 9876501234 or pay at https://mseb-billpay.xyz/pay. - Electricity Dept" },
  { id:'upi', label:'UPI cashback', text:"Congratulations! You have received a cashback of Rs 5,000 from PhonePe. Approve the collect request from rewards.claim@ybl and enter your UPI PIN to receive the money." },
  { id:'parcel', label:'Parcel link', text:"India Post: Your parcel #IP884213 is held due to an incomplete address. Update within 12 hrs and pay Rs 25 redelivery fee: https://bit.ly/3xIndPost or the parcel will be returned." },
  { id:'invest', label:'Stock tips', text:"Join our VIP stock group on WhatsApp. Guaranteed 300% returns in 30 days, SEBI registered expert. Invest minimum Rs 10,000 to UPI fastprofit.trade@okaxis. Contact +91 98111 22334 now, limited seats!" },
  { id:'job', label:'Job offer', text:"Work from home! Earn Rs 4,000-8,000 daily by liking YouTube videos. No experience needed. Pay Rs 500 registration to jobs.hr2024@paytm and message HR on WhatsApp +91 70123 45678. Email: hr.recruit@gmail-careers.in" },
  { id:'kyc', label:'Bank KYC APK', text:"SBI Alert: Your YONO account will be blocked today. Complete KYC now: http://sbi-kyc-verify.top/login . Download the SBI Rewards APK to avoid suspension. Do not ignore." },
  { id:'police', label:'Fake police', text:"Cyber police notice: a parcel in your name contains drugs. Pay a security deposit of Rs 49,000 to A/c 50100234567890, IFSC HDFC0001234 or face arrest. Install AnyDesk for verification. Call 8800990011." },
  { id:'tax', label:'Tax refund', text:"From: refund-support@incometax-india.in\nSubject: Income Tax Refund Rs 18,420 approved\nVerify your bank details at 185.234.72.19/refund and share the OTP you receive to release the refund." },
  { id:'ok', label:'Clinic reminder', benign:true, text:"Hi Priya, this is a reminder of your dental check-up tomorrow at 5:00 PM at Smile Care Clinic, Sector 21. Reply YES to confirm, or call the clinic desk to reschedule. Thank you!" }
];

/* Past fraud reports. ids are [type, normalized value]. */
const PAST = [
  { id:'R-1041', date:'2026-09-14', kind:'Fake electricity disconnection SMS', ids:[['phone','9876501234'],['domain','mseb-billpay.xyz']] },
  { id:'R-1042', date:'2026-09-29', kind:'UPI cashback collect-request lure', ids:[['upi','rewards.claim@ybl']] },
  { id:'R-1043', date:'2026-10-07', kind:'Parcel redelivery fee link', ids:[['short','bit.ly/3xindpost']] },
  { id:'R-1044', date:'2026-10-19', kind:'Guaranteed-returns stock group', ids:[['upi','fastprofit.trade@okaxis'],['phone','9811122334']] },
  { id:'R-1045', date:'2026-10-26', kind:'Work-from-home task job scam', ids:[['upi','jobs.hr2024@paytm']] },
  { id:'R-1046', date:'2026-11-02', kind:'Bank KYC phishing page with APK', ids:[['domain','sbi-kyc-verify.top']] },
  { id:'R-1047', date:'2026-11-11', kind:'Digital-arrest extortion call', ids:[['account','50100234567890'],['ifsc','HDFC0001234']] },
  { id:'R-1048', date:'2026-11-18', kind:'Income tax refund phishing', ids:[['ip','185.234.72.19']] },
  { id:'R-1049', date:'2026-11-24', kind:'Fake tax refund email sender', ids:[['email','refund-support@incometax-india.in']] },
  { id:'R-1050', date:'2026-12-01', kind:'Remote-access support scam', ids:[['phone','8800990011']] }
];

const SHORTENERS = ['bit.ly','tinyurl.com','t.co','cutt.ly','rb.gy','is.gd','goo.gl','shorturl.at','ow.ly','tiny.cc'];
const BAD_TLDS = ['xyz','top','click','link','vip','tk','ml','ga','cf','gq','site','online','cc','shop','trade','live','store'];

const STEP_BANK = "Open your bank's own app, or call the number printed on the back of your card.";
const STEP_UTIL = "Check your bill using the phone number or website printed on your paper bill, or visit the office in person.";
const STEP_COURIER = "Type the courier's official website yourself using the tracking number on your receipt, or ask at the local post office.";
const STEP_AUTH = "Real police, customs or tax officers never demand money over a call or video call. Hang up and call your local police station.";
const STEP_GOV = "Visit the official government website by typing its address yourself, or go to the department's office.";

const ENTITIES = [
  { name:'State Bank of India', cat:'Bank / Payments', re:/\b(sbi|state bank of india|yono)\b/i, kw:['sbi','yono'], official:['sbi.co.in','onlinesbi.sbi','sbi.bank.in'], step:STEP_BANK },
  { name:'HDFC Bank', cat:'Bank / Payments', re:/\bhdfc\b/i, kw:['hdfc'], official:['hdfcbank.com'], step:STEP_BANK },
  { name:'ICICI Bank', cat:'Bank / Payments', re:/\bicici\b/i, kw:['icici'], official:['icicibank.com'], step:STEP_BANK },
  { name:'Axis Bank', cat:'Bank / Payments', re:/\baxis bank\b/i, kw:['axisbank'], official:['axisbank.com'], step:STEP_BANK },
  { name:'Punjab National Bank', cat:'Bank / Payments', re:/\b(pnb|punjab national bank)\b/i, kw:['pnbindia'], official:['pnbindia.in'], step:STEP_BANK },
  { name:'Kotak Mahindra Bank', cat:'Bank / Payments', re:/\bkotak\b/i, kw:['kotak'], official:['kotak.com'], step:STEP_BANK },
  { name:'Paytm', cat:'Bank / Payments', re:/\bpaytm\b/i, kw:['paytm'], official:['paytm.com'], step:STEP_BANK },
  { name:'PhonePe', cat:'Bank / Payments', re:/\bphonepe\b/i, kw:['phonepe'], official:['phonepe.com'], step:STEP_BANK },
  { name:'Electricity department', cat:'Government / Utility', re:/\b(electricity|discom|mseb|msedcl|bses|tpddl|power bill)\b/i, kw:['mseb','msedcl','bses','tpddl','electric','discom'], official:['mahadiscom.in','bsesdelhi.com','tatapower-ddl.com'], step:STEP_UTIL },
  { name:'Income Tax Department', cat:'Government / Utility', re:/\bincome[\s-]?tax\b/i, kw:['incometax'], official:['incometax.gov.in','incometaxindia.gov.in'], step:STEP_GOV },
  { name:'UIDAI (Aadhaar)', cat:'Government / Utility', re:/\b(uidai|aadhaar)\b/i, kw:['uidai','aadhaar'], official:['uidai.gov.in'], step:STEP_GOV },
  { name:'Police / Customs / CBI', cat:'Government / Law enforcement', re:/\b(police|cbi|customs|narcotics|cyber cell|enforcement directorate)\b/i, kw:[], official:[], step:STEP_AUTH },
  { name:'India Post', cat:'Courier / Delivery', re:/\bindia post\b/i, kw:['indiapost'], official:['indiapost.gov.in'], step:STEP_COURIER },
  { name:'DHL', cat:'Courier / Delivery', re:/\bdhl\b/i, kw:['dhl'], official:['dhl.com'], step:STEP_COURIER },
  { name:'FedEx', cat:'Courier / Delivery', re:/\bfedex\b/i, kw:['fedex'], official:['fedex.com'], step:STEP_COURIER },
  { name:'Blue Dart', cat:'Courier / Delivery', re:/\bblue ?dart\b/i, kw:['bluedart'], official:['bluedart.com'], step:STEP_COURIER },
  { name:'Delhivery', cat:'Courier / Delivery', re:/\bdelhivery\b/i, kw:['delhivery'], official:['delhivery.com'], step:STEP_COURIER },
  { name:'Amazon', cat:'Courier / Delivery', re:/\bamazon\b/i, kw:['amazon'], official:['amazon.in','amazon.com'], step:STEP_COURIER }
];

/* Text-pattern signals. plain / dont / doI are written for non-technical readers. */
const TEXT_SIGNALS = [
  { id:'urgency', w:20, re:/(urgent|immediately|tonight|today|within \d+\s*(?:hrs?|hours?|minutes?|mins?)|last warning|final notice|blocked|suspen|disconnect|expire|act now|limited seats|hurry)/i,
    label:'Pressure to act right now', detail:'Deadlines and threats of blocking or disconnection are used to stop you from thinking.',
    plain:'The message tries to rush you with a deadline or a threat.', dont:'Do not hurry. A countdown is a trick.', doI:'Stop, take a breath, and talk to someone you trust first.' },
  { id:'authority', w:20, re:/(arrest|police|cbi|customs|narcotics|warrant|court|legal action|drugs)/i,
    label:'Threat of arrest or legal action', detail:'Scammers pose as officials and claim you are in legal trouble to frighten you into paying.',
    plain:'It pretends to be an officer and says you are in trouble.', dont:'Do not pay anyone who threatens you with arrest.', doI:'Hang up or ignore it. Real officers do not collect money by phone.' },
  { id:'payment', w:15, re:/(\bpay\b|payment|\bfee\b|deposit|collect request|approve|cashback|refund|registration|transfer|settlement|invest|recharge)/i,
    label:'Asks for money or a payment approval', detail:'Payment lures include fees, deposits, collect requests, refunds and cashback that require you to approve a transfer.',
    plain:'It wants you to send money or approve a payment.', dont:'Do not send money or approve any payment request.', doI:'Remember: you never need to pay to receive money.' },
  { id:'credential', w:25, re:/(\botp\b|upi pin|\bpin\b|\bcvv\b|password|card number|aadhaar number|share the|share your)/i,
    label:'Asks for a code, PIN or password', detail:'OTPs, UPI PINs and passwords give a scammer direct control over your money.',
    plain:'It asks for a secret code or PIN.', dont:'Never tell anyone an OTP, PIN, CVV or password. Not even the bank.', doI:'Keep your codes private, always.' },
  { id:'apk', w:25, re:/(\bapk\b|download\b.{0,30}\bapp\b|install\b.{0,20}\b(app|apk)\b)/i,
    label:'Pushes an app or APK install', detail:'Installing apps from messages can give attackers access to your SMS, banking apps and screen.',
    plain:'It asks you to install an app from the message.', dont:'Do not install any app because a message told you to.', doI:'Only install apps from the official Play Store or App Store.' },
  { id:'remote', w:25, re:/(anydesk|teamviewer|quicksupport|rustdesk|screen shar)/i,
    label:'Requests remote access to your phone', detail:'Remote-control apps let a stranger see your screen and move money from your accounts.',
    plain:'It asks to take control of your phone or computer.', dont:'Do not install remote-control apps for anyone who calls you.', doI:'If one is already installed, uninstall it and call your bank.' },
  { id:'reward', w:20, re:/(guaranteed|\d{3,}% |earn rs|daily income|work from home|lottery|prize|winner|congratulations|no experience)/i,
    label:'Too-good-to-be-true offer', detail:'Guaranteed returns, easy daily income and surprise prizes are classic bait.',
    plain:'It promises easy money or a prize.', dont:'Do not trust offers of guaranteed profit or surprise prizes.', doI:'Ask a family member before putting any money anywhere.' }
];

/* ---------- Extraction ---------- */
const RE = {
  email: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g,
  upi: /([A-Za-z0-9._-]{2,})@([A-Za-z]{2,})(?![A-Za-z0-9]|\.[A-Za-z0-9])/g,
  ifsc: /\b[A-Z]{4}0[A-Z0-9]{6}\b/g,
  acct: /(?:a\/c|acc(?:oun)?t|acct)\b[^\d\n]{0,25}?(\d{9,18})\b/gi,
  url: /(?:https?:\/\/|www\.)[^\s<>"']+/gi,
  ip: /\b(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?(?:\/[^\s]*)?/g,
  bare: /\b(?:[a-z0-9-]+\.)+(?:com|in|net|org|xyz|top|info|co|link|click|online|site|app|vip|cc|me|ly|gl|to|ru|cn|tk|ml|ga|cf|gq|shop|store|live|trade)\b(?:\/[^\s]*)?/gi,
  phone: /(^|[^\d])((?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5})(?!\d)/g
};
const IPV4 = /^(?:\d{1,3}\.){3}\d{1,3}$/;
const cleanTail = s => s.replace(/[).,;!?'"]+$/, '');

function extract(raw) {
  let work = raw;
  const out = { contact: [], financial: [], web: [], entities: [] };
  const seen = new Set();
  const add = (grp, item) => {
    item.k = item.type + ':' + item.key;
    if (seen.has(item.k)) return;
    seen.add(item.k); out[grp].push(item);
  };
  const take = (re, fn) => { work = work.replace(re, (...a) => { fn(a); return ' '.repeat(a[0].length); }); };
  const addUrl = (u) => {
    if (!u) return;
    const noScheme = u.replace(/^https?:\/\//i, '');
    const hostPart = noScheme.split(/[\/?#]/)[0].replace(/^.*@/, '').replace(/:\d+$/, '').toLowerCase();
    const host = hostPart.replace(/^www\./, '');
    const pathPart = noScheme.slice(hostPart.length).replace(/[?#].*$/, '').replace(/\/+$/, '').toLowerCase();
    const http = /^http:\/\//i.test(u);
    if (IPV4.test(host)) add('web', { type:'ip', label:'IP address', key:host, show:u, host, http });
    else if (SHORTENERS.includes(host)) add('web', { type:'short', label:'Shortened URL', key:host + pathPart, show:u, host, http });
    else add('web', { type:'domain', label:'Domain', key:host, show:u, host, http });
  };

  take(RE.email, a => add('contact', { type:'email', label:'Email', key:a[0].toLowerCase(), show:a[0] }));
  take(RE.upi, a => { const v = a[1] + '@' + a[2]; add('financial', { type:'upi', label:'UPI ID', key:v.toLowerCase(), show:v }); });
  take(RE.ifsc, a => add('financial', { type:'ifsc', label:'IFSC code', key:a[0], show:a[0] }));
  take(RE.acct, a => add('financial', { type:'account', label:'Bank account', key:a[1], show:a[1] }));
  take(RE.url, a => addUrl(cleanTail(a[0])));
  take(RE.ip, a => addUrl(cleanTail(a[0])));
  take(RE.bare, a => addUrl(cleanTail(a[0])));
  work = work.replace(RE.phone, (m, pre, num) => {
    const d = num.replace(/\D/g, '');
    const ten = d.slice(-10);
    add('contact', { type:'phone', label:'Phone', key:ten, show:'+91 ' + ten.slice(0, 5) + ' ' + ten.slice(5) });
    return pre + ' '.repeat(num.length);
  });
  ENTITIES.forEach(e => { if (e.re.test(raw)) out.entities.push({ type:'entity', label:e.cat, key:e.name, show:e.name, k:'entity:' + e.name, ent:e }); });
  return out;
}

/* ---------- Scoring ---------- */
function analyze(raw) {
  const ex = extract(raw);
  const signals = [];
  TEXT_SIGNALS.forEach(s => { if (s.re.test(raw)) signals.push({ id:s.id, w:s.w, label:s.label, detail:s.detail, plain:s.plain, dont:s.dont, doI:s.doI }); });

  if (ex.entities.length) {
    const names = ex.entities.map(e => e.show).join(', ');
    signals.push({ id:'impersonation', w:10, label:'Claims to be from ' + names,
      detail:'Scams borrow the name of trusted banks, utilities, officers and couriers to look real.',
      plain:'It uses the name of a well-known organisation.', dont:'Do not trust a message just because it names a bank or office.', doI:'' });
  }
  const lookalikes = [];
  ex.web.forEach(w => {
    if (w.type === 'ip') return;
    ex.entities.forEach(e => {
      const en = e.ent;
      const hit = en.kw.some(k => w.host.includes(k));
      const official = en.official.some(o => w.host === o || w.host.endsWith('.' + o)) || w.host.endsWith('.gov.in');
      if (hit && !official) lookalikes.push(w.host + ' (not an official ' + en.name + ' address)');
    });
  });
  if (lookalikes.length) signals.push({ id:'lookalike', w:20, label:'Look-alike web address',
    detail:'The link imitates a real brand but is not on its official domain: ' + lookalikes.join('; ') + '.',
    plain:'The website address copies a real name but is not the real site.', dont:'Do not open the link or type anything on that website.', doI:'' });
  if (ex.web.some(w => w.type === 'short')) signals.push({ id:'short', w:15, label:'Shortened link hides the destination',
    detail:'Shorteners like bit.ly conceal where a link really leads.', plain:'The link is shortened so you cannot see where it goes.', dont:'Do not tap shortened links from unknown senders.', doI:'' });
  if (ex.web.some(w => w.type === 'ip')) signals.push({ id:'ip', w:25, label:'Link points to a raw IP address',
    detail:'Legitimate organisations use names, not numeric addresses, for customer pages.', plain:'The link is a string of numbers instead of a normal website name.', dont:'Do not open links made of numbers.', doI:'' });
  const bad = ex.web.filter(w => w.type === 'domain' && BAD_TLDS.includes(w.host.split('.').pop()));
  if (bad.length) signals.push({ id:'tld', w:15, label:'Cheap or risky domain ending',
    detail:'Domains ending in .' + bad.map(b => b.host.split('.').pop()).join(', .') + ' are cheap and heavily abused by scammers.', plain:'The website ending is one that scammers often use.', dont:'', doI:'' });
  if (ex.web.some(w => w.http)) signals.push({ id:'http', w:5, label:'Link is not encrypted (http)', detail:'The page does not use HTTPS, so anything typed can be intercepted.', plain:'', dont:'', doI:'' });
  if (ex.contact.some(c => c.type === 'phone') && /(call|whatsapp|contact|message)/i.test(raw))
    signals.push({ id:'callnum', w:8, label:'Pushes you to contact an unknown number', detail:'Scammers move victims onto calls or WhatsApp where they can pressure them.', plain:'It asks you to call or message a number you do not know.', dont:'Do not call numbers given in a suspicious message.', doI:'' });

  /* cross-incident match */
  const keys = new Set([...ex.contact, ...ex.financial, ...ex.web].map(i => i.k));
  const matches = PAST.map(r => ({ r, hits: r.ids.filter(([t, v]) => keys.has(t + ':' + v)) })).filter(m => m.hits.length);
  const matchedKeys = new Map();
  matches.forEach(m => m.hits.forEach(([t, v]) => { const k = t + ':' + v; matchedKeys.set(k, (matchedKeys.get(k) || []).concat(m.r.id)); }));
  if (matches.length) signals.push({ id:'repeat', w:Math.min(30, 15 * matches.length),
    label:'Seen before in ' + matches.length + ' past fraud report' + (matches.length > 1 ? 's' : ''),
    detail:'Identifiers in this message match earlier reports: ' + matches.map(m => m.r.id).join(', ') + '.',
    plain:'Other people have already reported the same details.', dont:'', doI:'' });

  const score = Math.min(100, signals.reduce((s, x) => s + x.w, 0));
  let level = score >= 55 ? 'High' : score >= 25 ? 'Medium' : 'Low';
  if (matches.length && level === 'Low') level = 'Medium';
  signals.sort((a, b) => b.w - a.w);
  const total = ex.contact.length + ex.financial.length + ex.web.length + ex.entities.length;
  return { raw, ex, signals, score, level, matches, matchedKeys, total };
}

/* ---------- Elder explainer ---------- */
function elderAdvice(a) {
  const textSigs = a.signals.filter(s => s.id !== 'repeat');
  const lead = a.level === 'High' ? "This message is very likely a scam. You are safe as long as you do not reply or pay."
    : a.level === 'Medium' ? "This message has warning signs. Please pause before you do anything."
    : textSigs.length ? "Only minor warning signs. Stay careful and check with the sender." : "This looks like a normal message. Nothing here asks for money, codes or clicks.";
  const what = textSigs.filter(s => s.plain).slice(0, 3).map(s => s.plain);
  if (a.matches.length) what.push("Other people have already reported the same " + [...new Set(a.matches.flatMap(m => m.hits.map(h => ({phone:'phone number',email:'email',upi:'UPI ID',account:'bank account',ifsc:'bank code',domain:'website',short:'link',ip:'link'}[h[0]]))))].join(' / ') + ' as a scam.');
  if (!what.length) what.push("It does not ask you to pay, click or share any secret code.");
  const dont = [...new Set(a.signals.map(s => s.dont).filter(Boolean))];
  if (a.ex.web.length) dont.unshift("Do not tap or open any link in the message.");
  if (a.level !== 'Low' && !a.ex.web.length) dont.unshift("Do not reply to this message.");
  const doI = [];
  const steps = [...new Set(a.ex.entities.map(e => e.ent.step))];
  steps.forEach(s => doI.push(s));
  if (a.level !== 'Low' && !steps.length) doI.push("If you think it might be real, contact the company using the number on its official website or your own records.");
  if (a.level === 'Low') doI.push("If you were not expecting it, check with the sender using a number you already have.");
  else { doI.push("Show this message to a family member you trust."); doI.push("Block the sender and delete the message afterwards."); }
  return { lead, what, dont: dont.slice(0, 5), doI: doI.slice(0, 5), help: a.level !== 'Low' };
}

/* ---------- Rendering ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const li = arr => arr.map(x => '<li>' + esc(x) + '</li>').join('');
const GROUPS = [['contact', 'Contact handles'], ['financial', 'Financial handles'], ['web', 'Web targets'], ['entities', 'Impersonated entities']];

function renderIdent(a) {
  return GROUPS.map(([g, title]) => {
    const items = a.ex[g];
    const body = items.length ? '<div class="badges">' + items.map(i => {
      const rep = a.matchedKeys.get(i.k);
      const web = g === 'web';
      return '<div class="badge"><span class="tag">' + esc(i.label) + '</span><code class="c' + (rep ? ' rep' : '') + '">' + esc(i.show) + '</code>'
        + (web ? '<span class="tag lock">text only</span>' : '') + (rep ? '<span class="tag rep">Seen in ' + esc(rep.join(', ')) + '</span>' : '') + '</div>';
    }).join('') + '</div>' : '<p class="none">None found</p>';
    return '<div class="idbox"><h3>' + title + '<em>' + items.length + '</em></h3>' + body + '</div>';
  }).join('');
}

function renderResult(a) {
  const e = elderAdvice(a);
  const msgMatches = a.matches.length ? a.matches.map(m =>
    '<div class="match"><div class="row"><span class="id">' + esc(m.r.id) + '</span><strong>' + esc(m.r.kind) + '</strong><span class="sub">reported ' + esc(m.r.date) + '</span></div>'
    + '<div class="hits">' + m.hits.map(h => '<code class="c rep">' + esc(h[1]) + '</code><span class="tag rep">' + esc(h[0]) + ' match</span>').join('') + '</div></div>').join('')
    : '<div class="ok">No overlap with the 10 past reports. That does not make it safe; it only means these details are new.</div>';
  const inds = a.signals.length ? '<ul class="ind">' + a.signals.map(s =>
    '<li><span class="w' + (s.w >= 20 ? ' hi' : '') + '">+' + s.w + '</span><div><strong>' + esc(s.label) + '</strong><span class="d">' + esc(s.detail) + '</span></div></li>').join('') + '</ul>'
    : '<div class="ok" style="margin-top:12px">No scam indicators were triggered.</div>';
  const headline = a.level === 'High' ? 'Treat this as a scam' : a.level === 'Medium' ? 'Suspicious. Verify before acting' : 'Low risk';
  return ''
  + '<div class="card"><div class="verdict"><div class="sev ' + a.level + '"><span>Threat severity</span><b>' + a.level + '</b></div>'
  + '<div><h2>' + headline + '</h2><div class="meter" role="img" aria-label="Threat score ' + a.score + ' out of 100"><i class="' + a.level + '" style="width:' + a.score + '%"></i></div>'
  + '<div class="stats"><span>Score <b>' + a.score + '/100</b></span><span>Indicators <b>' + a.signals.length + '</b></span><span>Identifiers <b>' + a.total + '</b></span><span>Repeat matches <b>' + a.matches.length + '</b></span></div></div></div></div>'

  + '<div class="card ai" id="ai-card">' + aiLoading() + '</div>'

  + '<div class="card"><h2>Why this score</h2><p class="sub">Each indicator adds to the score.</p>' + inds + '</div>'

  + '<div class="card"><h2>Extracted identifiers</h2><p class="sub">Normalized from the message. Links are shown as plain text and cannot be clicked.</p><div class="idgrid">' + renderIdent(a) + '</div></div>'

  + '<div class="card"><h2>Cross-incident match</h2><p class="sub">Compared against 10 past fraud reports.</p>' + msgMatches + '</div>'

  + '<div class="card elder" id="elder"><div class="head"><div><div class="eyebrow">Elder-friendly explainer</div><h2>What this means, in plain words</h2></div>'
  + '<div class="tools"><button class="btn" type="button" id="big" aria-pressed="false">Larger text</button><button class="btn" type="button" id="copy">Copy to share</button></div></div>'
  + '<p class="lead">' + esc(e.lead) + '</p>'
  + '<div class="cols"><div class="panel what"><h3>What is going on</h3><ul>' + li(e.what) + '</ul></div>'
  + '<div class="panel no"><h3>Please do not</h3><ul>' + (e.dont.length ? li(e.dont) : '<li>Nothing special. Just stay careful with unexpected requests.</li>') + '</ul></div></div>'
  + '<div class="panel yes" style="margin-top:12px"><h3>Please do this instead</h3><ul>' + li(e.doI) + '</ul></div>'
  + (e.help ? '<div class="help"><b>Already paid or shared a code?</b> Call your bank straight away and ask them to block the transaction. Then call the National Cyber Crime Helpline on <b>1930</b> or report at cybercrime.gov.in. Acting within the first hour helps most.</div>' : '')
  + '<p class="note" id="copied" role="status"></p></div>'

  + '<details class="card"><summary>Analyzed message</summary><pre class="msg">' + esc(a.raw) + '</pre></details>'
  + '<details class="card"><summary>Reference: 10 past fraud reports used for matching</summary><div class="reports"><table><thead><tr><th>ID</th><th>Date</th><th>Type</th><th>Identifiers</th></tr></thead><tbody>'
  + PAST.map(r => '<tr><td>' + r.id + '</td><td>' + r.date + '</td><td>' + esc(r.kind) + '</td><td>' + r.ids.map(i => '<code>' + esc(i[1]) + '</code>').join('<br>') + '</td></tr>').join('')
  + '</tbody></table></div></details>';
}

const ICON_EMPTY = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>';
const ICON_ERR = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z"/></svg>';

/* ---------- AI second opinion (calls the /api/analyze serverless function) ---------- */
let aiToken = 0;
const VERDICTS = ['Low', 'Medium', 'High'];

function aiClean(d) {
  const s = (v, n) => String(v == null ? '' : v).slice(0, n);
  const arr = (v, n, m) => Array.isArray(v) ? v.slice(0, n).map(x => s(x, m)).filter(Boolean) : [];
  const c = Math.round(Number(d && d.confidence));
  return {
    verdict: VERDICTS.includes(d && d.verdict) ? d.verdict : 'Medium',
    confidence: isNaN(c) ? 50 : Math.max(0, Math.min(100, c)),
    scam_type: s(d && d.scam_type, 80) || 'Analysis',
    explanation: s(d && d.explanation, 600),
    red_flags: arr(d && d.red_flags, 4, 160),
    safe_steps: arr(d && d.safe_steps, 3, 200),
    family_message: s(d && d.family_message, 300),
    provider: s(d && d.provider, 20)
  };
}

function aiLoading() {
  return '<div class="eyebrow">AI second opinion</div><div class="ai-wait"><span class="spin" aria-hidden="true"></span><span>AI is reading the message…</span></div><div class="skel" style="width:80%"></div><div class="skel" style="width:55%"></div>';
}

function aiRender(r, a) {
  const agree = r.verdict === a.level;
  return '<div class="ai-head"><div><div class="eyebrow">AI second opinion' + (r.provider ? ' · ' + esc(r.provider) : '') + '</div><h2>' + esc(r.scam_type) + '</h2></div>'
    + '<span class="vbadge ' + r.verdict + '">AI: ' + r.verdict + ' · ' + r.confidence + '% sure</span></div>'
    + '<p class="ai-text">' + esc(r.explanation) + '</p>'
    + (r.red_flags.length ? '<h3 class="mini">Red flags the AI noticed</h3><ul class="plain">' + li(r.red_flags) + '</ul>' : '')
    + (r.safe_steps.length ? '<h3 class="mini">Safe next steps</h3><ul class="plain">' + li(r.safe_steps) + '</ul>' : '')
    + (r.family_message ? '<div class="say"><b>Simple message for family:</b> ' + esc(r.family_message) + '</div>' : '')
    + '<p class="agree ' + (agree ? 'yes' : 'diff') + '">' + (agree
      ? 'The AI and the rule engine agree: ' + a.level + '.'
      : 'The AI says ' + r.verdict + ' but the rule engine says ' + a.level + '. When they differ, verify through official channels before acting.') + '</p>';
}

function aiFail(status, attempts) {
  const why = status === 503 ? 'The AI is not set up on this server yet. Add GROQ_API_KEY or GEMINI_API_KEY in the Vercel settings and redeploy.'
    : status === 429 ? 'Too many requests in a short time. Wait a minute and try again.'
    : 'The AI could not be reached right now.';
  const list = Array.isArray(attempts) ? attempts : [];
  const detail = list.length
    ? '<details class="aidetail"><summary>Technical details</summary><ul class="plain">' + list.map(x =>
        '<li><b>' + esc(x.provider) + '</b>: status ' + esc(x.status) + (x.model ? ' (' + esc(x.model) + ')' : '') + ' ' + esc(x.detail) + '</li>').join('') + '</ul></details>'
    : '';
  return '<div class="eyebrow">AI second opinion</div><p class="ai-text">' + esc(why) + ' The rule-based analysis below is complete without it.</p>'
    + detail + '<div class="actions"><button class="btn" type="button" id="ai-retry">Try AI again</button></div>';
}

async function runAI(a, language) {
  const card = document.getElementById('ai-card');
  if (!card) return;
  const my = ++aiToken;
  card.innerHTML = aiLoading();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 12000);
  try {
    const resp = await fetch('/api/analyze', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, signal: ctrl.signal,
      body: JSON.stringify({
        message: a.raw, language,
        heuristic: {
          level: a.level, score: a.score,
          indicators: a.signals.map(x => x.label),
          identifiers: [...a.ex.contact, ...a.ex.financial, ...a.ex.web].map(i => i.show)
        }
      })
    });
    if (!resp.ok) {
      const e = new Error('http'); e.status = resp.status;
      try { const b = await resp.json(); e.attempts = b && b.attempts; } catch (x) { /* no body */ }
      throw e;
    }
    const data = await resp.json();
    if (my !== aiToken) return;
    card.innerHTML = aiRender(aiClean(data), a);
  } catch (e) {
    if (my !== aiToken) return;
    card.innerHTML = aiFail(e && e.status, e && e.attempts);
    const b = card.querySelector('#ai-retry');
    if (b) b.addEventListener('click', () => runAI(a, document.getElementById('lang').value));
  } finally { clearTimeout(timer); }
}

function init() {
  const $ = id => document.getElementById(id);
  const ta = $('evidence'), res = $('results'), err = $('err'), go = $('go');
  let busy = false;
  let lastA = null;

  const empty = () => { res.innerHTML = '<div class="card state"><div class="ico">' + ICON_EMPTY + '</div><h2>No analysis yet</h2><p>Paste a suspicious message or choose a sample, then press Analyze Evidence. You will get a severity level, the identifiers found, matches with past reports and a plain-language explanation.</p></div>'; };
  const setErr = msg => { err.textContent = msg; err.hidden = false; ta.setAttribute('aria-invalid', 'true'); };
  const clearErr = () => { err.hidden = true; ta.removeAttribute('aria-invalid'); };
  const sync = () => { $('count').textContent = ta.value.length + ' / 6000'; };

  $('samples').innerHTML = SAMPLES.map(s => '<button type="button" class="chip' + (s.benign ? ' benign' : '') + '" data-id="' + s.id + '" aria-pressed="false">' + esc(s.label) + '</button>').join('');
  $('samples').addEventListener('click', ev => {
    const b = ev.target.closest('.chip'); if (!b) return;
    const s = SAMPLES.find(x => x.id === b.dataset.id);
    ta.value = s.text; sync(); clearErr();
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c === b)));
  });
  ta.addEventListener('input', () => {
    sync(); clearErr();
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
  });
  $('clear').addEventListener('click', () => {
    ta.value = ''; sync(); clearErr(); empty(); lastA = null; aiToken++;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
    ta.focus();
  });

  $('lang').addEventListener('change', () => { if (lastA && document.getElementById('ai-card') && !busy) runAI(lastA, $('lang').value); });

  go.addEventListener('click', () => {
    if (busy) return;
    const raw = ta.value;
    if (!raw.trim()) {
      setErr('There is nothing to analyze. Paste a message or pick a sample first.');
      res.innerHTML = '<div class="card state error"><div class="ico">' + ICON_ERR + '</div><h2>The evidence box is empty</h2><p>Paste a suspicious SMS, WhatsApp message, email or transaction alert, or tap one of the sample chips.</p></div>';
      ta.focus(); return;
    }
    clearErr(); busy = true; go.disabled = true; res.setAttribute('aria-busy', 'true');
    $('go-t').textContent = 'Analyzing…'; go.insertAdjacentHTML('afterbegin', '<span class="spin" aria-hidden="true"></span>');
    res.innerHTML = '<div class="card"><div class="eyebrow">Scanning evidence</div><div class="skel" style="width:60%"></div><div class="skel"></div><div class="skel" style="width:85%"></div><div class="skel" style="width:40%"></div></div>';
    setTimeout(() => {
      try { const a = analyze(raw); lastA = a; res.innerHTML = renderResult(a); wire(); runAI(a, $('lang').value); }
      catch (e) { res.innerHTML = '<div class="card state error"><div class="ico">' + ICON_ERR + '</div><h2>Something went wrong</h2><p>The analysis could not finish. Try again, or paste a shorter message.</p></div>'; }
      busy = false; go.disabled = false; res.setAttribute('aria-busy', 'false');
      go.querySelector('.spin')?.remove(); $('go-t').textContent = 'Analyze Evidence';
    }, 600 + Math.round(Math.random() * 300));
  });

  function wire() {
    const el = $('elder');
    $('big').addEventListener('click', ev => { const on = el.classList.toggle('big'); ev.currentTarget.setAttribute('aria-pressed', String(on)); });
    $('copy').addEventListener('click', async () => {
      const t = el.innerText.replace(/Larger text\s*|Copy to share\s*/g, '').trim();
      const done = m => { $('copied').textContent = m; };
      try { await navigator.clipboard.writeText(t); done('Copied. You can paste it into a message to family.'); }
      catch (e) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done('Text selected. Copy it with your device menu.'); }
    });
  }
  empty(); sync();
}

if (typeof document !== 'undefined' && document.getElementById) init();
else globalThis.__t = { analyze, extract, SAMPLES, PAST, elderAdvice, aiClean, aiRender, aiFail };
