// WatchKit QA — jsdom. Hand-verified defaults: start +2s, end +38s, 6 days => +6.0 s/day,
// week +42s, 30d +180s (3.0 min), 60/6=10 days to a minute. 28800vph=4Hz/8 ticks.
const fs=require('fs');const{JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m));};const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/watchkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message));w.HTMLElement.prototype.scrollIntoView=function(){};}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>{el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));el.dispatchEvent(new dom.window.Event('change',{bubbles:true}));};
const sleep=ms=>new Promise(r=>setTimeout(r,ms));const txt=id=>$(id).textContent.trim();
(async()=>{await sleep(80);
ok(txt('introTitle')==='WatchKit','intro title');
$('intro').click();ok($('intro').classList.contains('gone'),'intro skip');await sleep(550);
ok($('coach').classList.contains('open'),'coach opens');
$('coachNext').click();ok(txt('coachStep')==='Step 2 of 3','coach2');
$('coachNext').click();ok(txt('coachNext')==='Start measuring','coach final');
$('coachNext').click();ok(!$('coach').classList.contains('open'),'coach closes');
let s=JSON.parse(dom.window.localStorage.getItem('watchkit_v1'));ok(s.seenIntro&&s.onboarded,'flags saved');
// defaults
ok(txt('driftOut')==='+6.0','drift +6 got '+txt('driftOut'));
ok(txt('verdictOut')==='Chronometer-grade','verdict');
ok(txt('weekOut')==='+42 s','week '+txt('weekOut'));
ok(txt('monthOut').includes('+180 s'),'month '+txt('monthOut'));
ok(txt('monthOut').includes('3.0 min'),'month min '+txt('monthOut'));
ok(txt('minuteOut')==='10 days','minute '+txt('minuteOut'));
ok(txt('heroDrift')==='+6.0 s/day','hero drift');
ok($('bphOut').textContent.includes('4 Hz'),'bph Hz '+$('bphOut').textContent);
ok($('bphOut').textContent.includes('8 ticks'),'bph ticks');
ok(/^\d{2}:\d{2}:\d{2}/.test(txt('dialCaption')),'live dial caption '+txt('dialCaption'));
ok(d.querySelectorAll('#ticks line').length===60,'60 ticks');
ok(d.querySelectorAll('#numerals text').length===12,'12 numerals');
// slow drift: end -58 => (-58-2)/6=-10
$('offEnd').value='-58';fire($('offEnd'));
ok(txt('driftOut')==='-10.0','slow drift '+txt('driftOut'));
ok(txt('verdictOut')==='Very healthy','slow verdict '+txt('verdictOut'));
// very fast: end 242 => 240/6=40 magnetism
$('offEnd').value='242';fire($('offEnd'));
ok(txt('driftOut')==='+40.0','fast drift');
ok(txt('verdictOut').includes('magnetism'),'magnetism verdict '+txt('verdictOut'));
// quartz switch: drift 40 -> needs attention; finder text changes
d.querySelector('[data-type="quartz"]').click();
ok(txt('verdictOut')==='Needs attention','quartz verdict '+txt('verdictOut'));
ok(txt('finderOut').includes('quartz'),'finder quartz text');
d.querySelector('[data-worry="water"]').click();
ok(txt('finderOut').includes('battery'),'finder water quartz');
d.querySelector('[data-type="automatic"]').click();
d.querySelector('[data-worry="fast"]').click();
$('offEnd').value='38';fire($('offEnd'));
ok(txt('driftOut')==='+6.0','drift restored');
// days slider: 3 days => 36/3=12
$('days').value='3';fire($('days'));
ok(txt('driftOut')==='+12.0','3day drift '+txt('driftOut'));
ok(txt('daysVal')==='3','days label');
$('days').value='6';fire($('days'));
// bph 21600 => 3Hz 6 ticks
$('bph').value='21600';fire($('bph'));
ok($('bphOut').textContent.includes('3 Hz'),'21600 Hz');
ok($('bphOut').textContent.includes('6 ticks'),'21600 ticks');
$('bph').value='28800';fire($('bph'));
// reserve 0
$('reserve').value='0';fire($('reserve'));
ok(txt('reserveOut').includes('No reserve'),'reserve 0');
$('reserve').value='30';fire($('reserve'));
ok(txt('reserveOut').includes('run until'),'reserve 30');
// movements
ok(d.querySelectorAll('.mcard').length===12,'12 movements got '+d.querySelectorAll('.mcard').length);
d.querySelector('[data-filter="manual"]').click();
ok(d.querySelectorAll('.mcard').length===3,'3 manual got '+d.querySelectorAll('.mcard').length);
d.querySelector('[data-filter="quartz"]').click();
ok(d.querySelectorAll('.mcard').length===3,'3 quartz');
d.querySelector('[data-filter="all"]').click();
d.querySelector('[data-star="0"]').click();
s=JSON.parse(dom.window.localStorage.getItem('watchkit_v1'));ok(s.starred.includes(0),'star saved');
d.querySelector('[data-filter="saved"]').click();
ok(d.querySelectorAll('.mcard').length===1,'1 starred');
d.querySelector('[data-filter="all"]').click();
// checklist
ok(txt('checkCount')==='0 of 8 done','check 0');
let cb=d.querySelector('[data-check="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok(txt('checkCount')==='1 of 8 done','check 1 got '+txt('checkCount'));
// service: last 2021-01-15 +5y = 2026-01-15 overdue (today >=2026)
$('lastService').value='2021-01-15';fire($('lastService'));
ok(txt('dueOut').includes('2026'),'due 2026 '+txt('dueOut'));
ok(txt('dueText').includes('Overdue'),'overdue text '+txt('dueText'));
$('lastService').value='2025-06-01';fire($('lastService'));
ok(txt('dueOut').includes('2030'),'due 2030 '+txt('dueOut'));
// log defaults: 3 samples, avg (14+6+0.2)/3=6.7, best Titan, due: HMT 2020 overdue only (>=5y in 2026? 2026-2020=6 yes; Seiko 2024 no) =>1... in 2027 also? test runs 2026
ok(txt('statCount')==='3','log 3');
ok(txt('statAvg')==='+6.7','avg '+txt('statAvg'));
ok(txt('statBest').includes('Titan'),'best '+txt('statBest'));
ok(txt('statDue')==='1','due count '+txt('statDue'));
// add with XSS name
$('logName').value='<img src=x onerror=alert(1)>';$('logDrift').value='-3';$('logYear').value='2026';
$('addLog').click();
ok(txt('statCount')==='4','log 4');
ok(!$('logList').querySelector('img'),'xss escaped');
ok($('logList').textContent.includes('<img'),'xss shown as text');
// remove samples keeps custom
$('removeSamples').click();
ok(txt('statCount')==='1','samples removed, custom stays got '+txt('statCount'));
$('removeSamples').click();
ok(txt('statCount')==='1','second remove-samples safe');
// delete custom
d.querySelector('[data-del="0"]').click();
ok(txt('statCount')==='0','log empty');
ok(txt('statAvg')==='—','avg dash');
// quiz: answer all correctly (indices 1,1,1,1,1,1)
const answers=[1,1,1,1,1,1];
for(let q=0;q<6;q++){
  ok(txt('quizMeta')===`Question ${q+1} of 6`,'quiz meta '+(q+1));
  d.querySelector(`[data-opt="${answers[q]}"]`).click();
  ok(!$('quizNext').disabled,'quiz next enabled '+(q+1));
  ok(txt('quizWhy').length>10,'quiz why '+(q+1));
  $('quizNext').click();
}
ok(txt('quizMeta')==='Bench test complete','quiz complete');
ok(txt('quizQ').includes('6 of 6'),'quiz score text '+txt('quizQ'));
s=JSON.parse(dom.window.localStorage.getItem('watchkit_v1'));ok(s.best===6,'best saved');
// guides
ok(d.querySelectorAll('#guideList details').length===6,'6 guides');
ok($('guideList').textContent.includes('3 ATM'),'water guide');
// copy (clipboard may be absent -> toast fallback, must not throw)
$('copyPlan').click();await sleep(50);
ok(true,'copy no throw');
// erase two-tap
$('eraseAll').click();
ok(txt('eraseAll').includes('Tap again'),'erase armed');
$('eraseAll').click();
s=JSON.parse(dom.window.localStorage.getItem('watchkit_v1'));
ok(s.log.length===0&&s.best===0&&s.starred.length===0,'erased state');
ok(txt('statCount')==='0','erased log UI');
// no emoji / errors
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no pictographic emoji');
const realErrors=errors.filter(e=>!/scrollIntoView|IntersectionObserver|canvas/i.test(e));
ok(realErrors.length===0,'no uncaught errors: '+realErrors.join('; '));
console.log(`\nWatchKit QA: ${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
})();
