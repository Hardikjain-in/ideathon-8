/* ===== FIX: always open the page from the very top on reload ===== */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
scrollTo(0, 0);
addEventListener('load', () => scrollTo(0, 0));
addEventListener('pageshow', e => { if (e.persisted) scrollTo(0, 0); });

/* Add image URLs or data URIs here to reveal the gallery and sponsor sections */
const GALLERY=[], SPONSORS=[];
/* Registration link: replace with your Google Form URL */
const REG='https://amity.edu/EventsPg/jaipur/JAIPURIDEATHON2026';
document.querySelectorAll('[data-reg]').forEach(a=>{
  a.href=REG;
  if(!REG.startsWith('mailto'))a.target='_blank'
});
const EV=[
  ["Funding Arena", "Pitch it. Prove it. Fund it.", "Where ideas meet investment. Present your venture: the problem, solution, target market, business model, growth potential and funding ask. Investors judge innovation, market potential, scalability and financial viability."],
  ["Idea Pitching", "Bring your idea. Build your pitch.", "Spot a real-world problem, shape a solution and pitch it to a panel of judges. They score innovation, originality, feasibility, business potential and how well you present."],
  ["Startup Bazaar", "A marketplace where startups are the stars.", "Walk through live exhibits, hands-on demos and prototypes. Meet founders, test their products and talk to investors and experts shaping the startup ecosystem."],
  ["Brand Wars", "Creativity meets campaign.", "Build a marketing campaign that wins a specific audience and a clear goal, from awareness to leads. Judges reward bold ideas that fill the room."],
  ["Game It On", "Think fast. Play smart. Win big.", "Rounds of strategy, speed and presence of mind. Each round brings a new challenge, and teamwork decides who takes the win."],
["E-Connect", "One network of E-Cells.", "Representatives of E-Cells from universities across the region meet to collaborate, co-create ventures and sign MoUs for shared growth."]];
const $=id=>document.getElementById(id), rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const tabs=$('tabs'), panel=$('panel');
function spark(){
  let y=60, p='M0 60';
  for(let i=1;i<=20;i++){
    y=Math.max(8, Math.min(64, y-6+Math.random()*9));
    p+=' L'+i*21+' '+y.toFixed(0)
  }
  return '<svg viewBox="0 0 420 70" aria-hidden="true"><path d="'+p+'"/></svg>'
}
EV.forEach((e, i)=>{
  const b=document.createElement('button');
  b.className='tab';
  b.role='tab';
  b.id='t'+i;
  b.textContent=e[0];
  b.onclick=()=>show(i);
  b.onkeydown=k=>{
    if(/Down|Right/.test(k.key))show((i+1)%6, 1);
    if(/Up|Left/.test(k.key))show((i+5)%6, 1)
  };
  tabs.append(b);
  $('ar').add(new Option(e[0]))
});
function show(i, f){
  [...tabs.children].forEach((b, j)=>b.setAttribute('aria-selected', j===i));
  const e=EV[i];
  panel.setAttribute('aria-labelledby', 't'+i);
  panel.innerHTML='<div class="gh">'+(i+1)+'</div><h3>'+e[0]+'</h3><div class="tag">'+e[1]+'</div><p>'+e[2]+'</p>'+spark()+'<a class="btn ghost" href="#join">Join this arena</a>';
  if(f)tabs.children[i].focus()
}
show(0);
/* hero tape */
const tp=EV.map(e=>'<span>'+e[0].toUpperCase()+'<em class="v"></em></span>').join('');
$('tape').innerHTML=tp+tp;
function tk(){
  document.querySelectorAll('.v').forEach(v=>v.textContent='\u25B2 '+(Math.random()*9+1).toFixed(1)+'%')
}
tk();
setInterval(tk, 2400);
/* countdown */
const T=new Date('2026-11-18T09:00:00+05:30'), ck=$('clock');
function tick(){
  let s=Math.max(0, (T-Date.now())/1e3|0);
  ck.innerHTML=[['days', 86400], ['hours', 3600], ['mins', 60], ['secs', 1]].map(([n, m])=>{
    const x=s/m|0;
    s-=x*m;
    return '<div><strong>'+String(x).padStart(2, '0')+'</strong><span>'+n+'</span></div>'
  }).
  join('')
}
tick();
setInterval(tick, 1000);
/* ===== TEAM =====
   Each person is: [name, role, photo path]. Photos live in  */
const G = [
  ['Chief patrons', [
    ['Dr. Ashok K Chauhan', 'Founder President, Amity Education Group', 'ashok-chauhan.jpg'],
    ['Dr. Aseem Chauhan', 'Chancellor, Amity University Rajasthan', 'aseem-chauhan.jpg']]],
  ['Patrons and advisory', [
    ['Prof. Dr. Amit Jain', 'Vice Chancellor', 'amit-jain.jpg'],
    ['Prof. Dr. G.K. Aseri', 'Pro Vice Chancellor', 'gk-aseri.jpg'],
    ['Mr. Ojasvi Babber', 'CEO, Amity Innovation Incubator', 'ojasvi-babber.jpg'],
    ['Prof. Dr. Manju Kaushik', 'Organising Chair, Director E-Cell', 'manju-kaushik.jpg']]],
  ['Student advisors', [
    ['Mr. Ambar Bansal', '', 'ambar-bansal.jpg'],
    ['Mr. Saurab Bagaria', '', 'saurab-bagaria.jpg'],
    ['Ms. Sanjana Chandwani', '', 'sanjana-chandwani.jpg']]],
  ['Overall heads', [
    ['Mr. Yuvraj Dhanjani', 'General Secretary', 'yuvraj-dhanjani.jpg'],
    ['Ms. Khushi Vishnoi', 'Joint Secretary', 'khushi-vishnoi.jpg'],
    ['Ms. Medha Sarsawat', 'Deputy Secretary', 'medha-sarsawat.jpg']]]
];
$('people').innerHTML = G.map(g =>
  '<h4>' + g[0] + '</h4><div class="people' + (g[0] === 'Chief patrons' ? ' chief' : '') + '">' + g[1].map(p =>
    '<div class="p"><img src="' + p[2] + '" alt="' + p[0] + '" loading="lazy" onerror="this.style.display=\'none\'"><b>' + p[0] + '</b>' +
    (p[1] ? '<span>' + p[1] + '</span>' : '') + '</div>').join('') + '</div>').join('');
[[GALLERY, 'gal', 'galg'], [SPONSORS, 'spn', 'spg']].forEach(([a, s, g])=>{
  if(a.length){
    $(s).hidden=false;
    $(g).innerHTML=a.map(u=>'<img loading="lazy" alt="" src="'+u+'">').join('')
  }
});
const co=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  co.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(n=>{
    const N=+n.dataset.n, t0=performance.now();
    (function f(t){
      const k=rm?1:Math.min(1, (t-t0)/1200);
      n.textContent=Math.round(N*(1-Math.pow(1-k, 3)));
      if(k<1)requestAnimationFrame(f)
    })
    (t0)
  })
}),
{threshold:.4});
document.querySelectorAll('.stats').forEach(x=>co.observe(x));
/* listing ticket */
const cv=$('ch'), cx=cv.getContext('2d');
let raf;
function sym(n){
  const w=n.toUpperCase().replace(/[^A-Z ]/g, '').trim();
  if(!w)return 'IDEA';
  const a=w.replace(/ /g, '');
  let s=a[0]+a.slice(1).replace(/[AEIOU]/g, '');
  return (s+a).slice(0, 4)
}
function list(){
  const n=$('nm').value.trim()||'Your Startup';
  $('sym').textContent='$'+sym(n);
  $('nmo').textContent=n;
  $('aro').textContent=$('ar').value;
  const end=(Math.random()*40+12)|0;
  $('val').textContent='\u20B9'+end+' Cr';
  $('wa').href='https://wa.me/?text='+encodeURIComponent('My startup '+n+' just listed as '+$('sym').textContent+' on the Ideathon 8.0 exchange. List yours: '+location.href.split('#')[0]);
  const pts=[];
  let y=.85;
  for(let i=0;i<40;i++){
    y=Math.max(.08, Math.min(.9, y-.014-Math.random()*.03+(Math.random()<.2?.03:0)));
    pts.push(y)
  }
  let t0=null;
  cancelAnimationFrame(raf);
  (function d(ts){
    t0=t0||ts;
    const k=rm?1:Math.min(1, (ts-t0)/1500), m=Math.max(2, k*pts.length|0);
    cx.clearRect(0, 0, 600, 240);
    const g=cx.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, 'rgba(95,227,161,.35)');
    g.addColorStop(1, 'rgba(95,227,161,0)');
    cx.beginPath();
    pts.slice(0, m).forEach((p, i)=>cx[i?'lineTo':'moveTo'](i*600/39, p*240));
    cx.strokeStyle='#5fe3a1';
    cx.lineWidth=4;
    cx.lineJoin='round';
    cx.stroke();
    cx.lineTo((m-1)*600/39, 240);
    cx.lineTo(0, 240);
    cx.fillStyle=g;
    cx.fill();
    if(k<1)raf=requestAnimationFrame(d)
  })
  (performance.now())
}
$('go').onclick=()=>{
  list();
  bell()
};
$('nm').oninput=()=>{
  $('sym').textContent='$'+sym($('nm').value)
};
list();
const card=$('card');
card.onpointermove=e=>{
  if(rm)return;
  const r=card.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
  card.style.transform='perspective(800px) rotateY('+x*10+'deg) rotateX('+-y*10+'deg)'
};
card.onpointerleave=()=>card.style.transform='';
/* confetti */
const cf=$('cf'), fx=cf.getContext('2d');
function bell(){
  if(rm)return;
  cf.width=innerWidth;
  cf.height=innerHeight;
  const r=card.getBoundingClientRect(), C=['#8d8cff', '#5b5ad3', '#f4f5ff', '#5fe3a1'];
  const P=Array.from({length:140}, ()=>({x:r.left+r.width/2, y:r.top+r.height/3, vx:(Math.random()-.5)*14, vy:-Math.random()*14-3, s:Math.random()*7+3, c:C[Math.random()*4|0], a:Math.random()*6}));
  (function f(){
    fx.clearRect(0, 0, cf.width, cf.height);
    let live=0;
    P.forEach(p=>{
      p.vy+=.35;
      p.x+=p.vx;
      p.y+=p.vy;
      p.a+=.2;
      if(p.y<cf.height+20){
        live++;
        fx.save();
        fx.translate(p.x, p.y);
        fx.rotate(p.a);
        fx.fillStyle=p.c;
        fx.fillRect(-p.s/2, -p.s/4, p.s, p.s/2);
        fx.restore()
      }
    });
    if(live)requestAnimationFrame(f);
    else fx.clearRect(0, 0, cf.width, cf.height)
  })
  ()
}
/* reveal, progress, hero spotlight */
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){
    e.target.classList.add('on');
    io.unobserve(e.target)
  }
}),
{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
addEventListener('scroll', ()=>$('bar').style.transform='scaleX('+scrollY/(document.documentElement.scrollHeight-innerHeight)+')', {passive:true});
const hero=$('hero');
/* particle network */
(()=>{
  const c=$('net'), x=c.getContext('2d');
  let W, H, P=[], m={x:-999, y:-999};
  function size(){
    const r=Math.min(devicePixelRatio||1,2);
    W=c.clientWidth;
    H=c.clientHeight;
    c.width=W*r;
    c.height=H*r;
    x.setTransform(r, 0, 0, r, 0, 0);
    P=Array.from({length:Math.min(90, W*H/14000|0)}, ()=>({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.35, vy:(Math.random()-.5)*.35}))
  }
  addEventListener('resize', size);
  size();
  addEventListener('pointermove', e=>{
    const r=c.getBoundingClientRect();
    m.x=e.clientX-r.left;
    m.y=e.clientY-r.top;
    hero.style.setProperty('--mx', m.x+'px');
    hero.style.setProperty('--my', m.y+'px')
  });
  let heroOn = true;
  new IntersectionObserver(e => heroOn = e[0].isIntersecting).observe($('hero'));
  function f(){
    if(document.hidden || !heroOn){ if(!rm) requestAnimationFrame(f); return }
    x.clearRect(0, 0, W, H);
    for(const p of P){
      p.x+=p.vx;
      p.y+=p.vy;
      if(p.x<0||p.x>W)p.vx*=-1;
      if(p.y<0||p.y>H)p.vy*=-1;
      const dx=p.x-m.x, dy=p.y-m.y, d=Math.hypot(dx, dy);
      if(d<140){
        p.x+=dx/d*1.6;
        p.y+=dy/d*1.6
      }
      x.fillStyle='rgba(141,140,255,.9)';
      x.beginPath();
      x.arc(p.x, p.y, 1.6, 0, 7);
      x.fill()
    }
    for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){
      const d=Math.hypot(P[i].x-P[j].x, P[i].y-P[j].y);
      if(d<130){
        x.strokeStyle='rgba(91,90,211,'+(1-d/130)*.55+')';
        x.beginPath();
        x.moveTo(P[i].x, P[i].y);
        x.lineTo(P[j].x, P[j].y);
        x.stroke()
      }
    }
    if(!rm)requestAnimationFrame(f)
  }
  f()
})
();
/* =====================================================================
   EVENT ROADMAP (hour by hour)
   To change the programme, edit the ROADMAP list below.
   Each session is: [start time in 24h, text to show, title, description, tag]
   ===================================================================== */
const ROADMAP = [
  {
    date: '2026-11-18', label: 'Day 1', short: '18 Nov',
    items: [
      ['09:15', '9:15 AM',  'Registration and check-in', 'Collect passes and welcome kits, meet your team and find your arena.', 'Arrival'],
      ['10:15', '10:15 AM', 'Inauguration and keynote', 'Opening address by E-Cell leadership and a keynote from a special guest.', 'Ceremony'],
      ['11:00', '11:00 AM', 'Idea Pitching, round 1', 'Teams pitch the problem, solution and impact to the judging panel.', 'Idea Pitching'],
      ['13:00', '1:00 PM',  'Lunch and networking', 'Meet investors, mentors and fellow founders.', 'Break'],
      ['14:00', '2:00 PM',  'Startup Bazaar opens', 'Walk the exhibits, try live demos and meet the founders.', 'Startup Bazaar'],
      ['15:30', '3:30 PM',  'Funding Arena, round 1', 'Shortlisted ventures pitch their funding ask to the investors.', 'Funding Arena'],
      ['17:30', '5:30 PM',  'Day 1 wrap-up', 'Shortlists are announced and Day 2 is previewed.', 'Wrap-up']
    ]
  },
  {
    date: '2026-11-19', label: 'Day 2', short: '19 Nov',
    items: [
      ['09:30', '9:30 AM',  'Brand Wars', 'Teams launch campaigns aimed at a clear audience and goal.', 'Brand Wars'],
      ['11:00', '11:00 AM', 'Game It On', 'Fast rounds of strategy, speed and teamwork.', 'Game It On'],
      ['12:30', '12:30 PM', 'E-Connect', 'E-Cell representatives from other universities meet and sign MoUs.', 'E-Connect'],
      ['13:30', '1:30 PM',  'Lunch and networking', 'Refuel and keep the conversations going.', 'Break'],
      ['14:30', '2:30 PM',  'Funding Arena finals', 'The top ventures pitch for investment in front of every investor.', 'Funding Arena'],
      ['16:30', '4:30 PM',  'Prizes and closing ceremony', 'Winners are announced. Prizes and certificates are handed out.', 'Ceremony'],
      ['17:30', '5:30 PM',  'Group photo and farewell', 'One last photo of everyone who made 8.0 happen.', 'Farewell']
    ]
  }
];

const dayTabs = $('dayTabs'), rlist = $('rlist'), rfill = $('rfill');

// Draw the sessions of one day
function renderDay(d) {
  const day = ROADMAP[d];
  const now = Date.now();
  // exact start time of each session (India time)
  const starts = day.items.map(it => new Date(day.date + 'T' + it[0] + ':00+05:30').getTime());
  [...dayTabs.children].forEach((b, i) => b.setAttribute('aria-selected', i === d));
  rlist.innerHTML = day.items.map((it, i) => {
    const end = starts[i + 1] || starts[i] + 3600000;   // session ends when the next one starts
    const live = now >= starts[i] && now < end;
    return '<article class="rm-item' + (live ? ' live' : '') + '">' +
      '<span class="rm-node"></span>' +
      '<div class="rm-card">' +
        '<div class="rm-time">' + it[1] + (live ? '<span class="live-badge">Happening now</span>' : '') + '</div>' +
        '<b>' + it[2] + '</b><p>' + it[3] + '</p>' +
        '<span class="rm-tag">' + it[4] + '</span>' +
      '</div></article>';
  }).join('');
  updateRoadmap();
}

// Light up the line and the sessions you have scrolled past
function updateRoadmap() {
  const box = rlist.getBoundingClientRect();
  const mark = innerHeight * 0.65;                        // the "reading line" on screen
  const pct = Math.max(0, Math.min(1, (mark - box.top) / box.height));
  rfill.style.height = (pct * 100) + '%';
  rlist.querySelectorAll('.rm-item').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight * 0.85) el.classList.add('seen');
  });
}

// Build the day tabs
ROADMAP.forEach((day, i) => {
  const b = document.createElement('button');
  b.className = 'dtab'; b.role = 'tab';
  b.textContent = day.label + ' · ' + day.short;
  b.onclick = () => renderDay(i);
  dayTabs.append(b);
});

// Open on Day 2 once the event has reached it, otherwise Day 1
renderDay(Date.now() >= new Date(ROADMAP[1].date + 'T00:00:00+05:30') ? 1 : 0);
addEventListener('scroll', updateRoadmap, { passive: true });
addEventListener('resize', updateRoadmap);
// Keep the "Happening now" badge correct without redrawing (no flicker)
function markLive() {
  const d = [...dayTabs.children].findIndex(b => b.getAttribute('aria-selected') === 'true');
  const day = ROADMAP[d], now = Date.now();
  const starts = day.items.map(it => new Date(day.date + 'T' + it[0] + ':00+05:30').getTime());
  rlist.querySelectorAll('.rm-item').forEach((el, i) => {
    const end = starts[i + 1] || starts[i] + 3600000, live = now >= starts[i] && now < end;
    el.classList.toggle('live', live);
    const t = el.querySelector('.rm-time'), badge = t.querySelector('.live-badge');
    if (live && !badge) t.insertAdjacentHTML('beforeend', '<span class="live-badge">Happening now</span>');
    if (!live && badge) badge.remove();
  });
}
setInterval(markLive, 60000);


/* =====================================================================
   EXTRAS: cursor orb, magnetic buttons, 3D tilt, text scramble
   ===================================================================== */
const orb = $('orb');
let ox = 0, oy = 0, tx = 0, ty = 0;
addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
(function followCursor() {
  ox += (tx - ox) * 0.18; oy += (ty - oy) * 0.18;           // smooth follow
  orb.style.transform = 'translate(' + ox + 'px,' + oy + 'px)';
  requestAnimationFrame(followCursor);
})();
document.addEventListener('pointerover', e => orb.classList.toggle('big', !!e.target.closest('a,button,select,input,summary')));

// Magnetic buttons: they lean towards the cursor
document.querySelectorAll('.btn').forEach(b => {
  b.addEventListener('pointermove', e => {
    if (rm) return;
    const r = b.getBoundingClientRect();
    b.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.2 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.3 + 'px)';
  });
  b.addEventListener('pointerleave', () => b.style.transform = '');
});

// 3D tilt for every element marked data-tilt
document.querySelectorAll('[data-tilt]').forEach(el => {
  el.addEventListener('pointermove', e => {
    if (rm) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = 'rotateY(' + x * 8 + 'deg) rotateX(' + -y * 8 + 'deg)';
  });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});

// Hero line "decodes" itself when the page opens
(function scramble() {
  const el = document.querySelector('.hero h1');
  if (rm) return;
  const text = el.textContent, chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let f = 0;
  const id = setInterval(() => {
    el.textContent = text.split('').map((c, i) => c === ' ' || i < f / 2 ? c : chars[Math.random() * chars.length | 0]).join('');
    if (++f > text.length * 2) { el.textContent = text; clearInterval(id); }
  }, 30);
})();

/* =====================================================================
   PAYMENT BUTTONS: a button only works once a real https:// link is pasted
   ===================================================================== */
document.querySelectorAll('a.pay').forEach(a => {
  if (!/^https?:\/\//.test(a.getAttribute('href'))) {
    a.classList.add('soon');
    a.textContent = 'Payment link coming soon';
    a.removeAttribute('target');
    a.addEventListener('click', e => e.preventDefault());
  }
});

/* =====================================================================
   PHOTO WALL: edit the captions. Photos are images/photo1.jpg ... photo8.jpg
   ===================================================================== */
const PHOTO_FILES = [1, 2, 3, 4, 5, 6, 7, 8].map(n => 'photo' + n + '.jpg');
const PHOTO_CAPTIONS = ['Lamp lighting', 'Packed auditorium', 'Guests of honour', 'Funding Arena', 'Brand Wars', 'Startup Bazaar', 'Teams at work', 'Closing group photo'];
const tilts = [-4, 3, -2, 5, -5, 2, -3, 4];
$('wall').innerHTML = PHOTO_CAPTIONS.map((cap, i) =>
  '<figure class="pol" style="--r:' + tilts[i] + 'deg"><div class="pic">Add photo ' + (i + 1) +
  '<img src="' + PHOTO_FILES[i] + '" alt="' + cap + '" loading="lazy"></div><figcaption>' + cap + '</figcaption></figure>').join('');
document.querySelectorAll('.pol img').forEach(img => {
  img.addEventListener('error', () => img.closest('.pol').classList.add('empty'));
});

/* =====================================================================
   QUIZ: which arena is yours? Each answer votes for an arena (0 to 3)
   ===================================================================== */
const QUIZ = [
  { q: 'Where is your idea right now?', o: [['Ready, with numbers and a plan', 0], ['Still a spark in my notebook', 1], ['A product people can touch', 2], ['A brand with a story', 3], ['Up for any challenge', 4]] },
  { q: 'What energises you most?', o: [['Closing a deal', 0], ['Explaining a big idea', 1], ['Showing a live demo', 2], ['Making people talk', 3], ['Beating the clock', 4]] },
  { q: 'Your friends call you...', o: [['The negotiator', 0], ['The dreamer', 1], ['The builder', 2], ['The storyteller', 3], ['The competitor', 4]] }
];
const RESULT = [
  ['Funding Arena', 'You think in valuations. Go and pitch to the investors.'],
  ['Idea Pitching', 'You spot problems others miss. Pitch your spark to the panel.'],
  ['Startup Bazaar', 'You build things. Show them off on the bazaar floor.'],
  ['Brand Wars', 'You sell a story. Win the crowd in Brand Wars.'],
  ['Game It On', 'You think fast and love a challenge. Game It On was made for you.']
];
let step = 0, votes = [0, 0, 0, 0, 0];
function drawQuiz() {
  const card = $('qcard');
  if (step < QUIZ.length) {
    const s = QUIZ[step];
    card.innerHTML = '<small>Question ' + (step + 1) + ' of ' + QUIZ.length + '</small><h3>' + s.q + '</h3><div class="qopts">' +
      s.o.map(o => '<button class="qopt" data-v="' + o[1] + '">' + o[0] + '</button>').join('') + '</div>';
    card.querySelectorAll('.qopt').forEach(b => b.onclick = () => { votes[b.dataset.v]++; step++; drawQuiz(); });
  } else {
    const w = votes.indexOf(Math.max(...votes));
    card.innerHTML = '<div class="qres"><small>Your arena is</small><div class="gh2">' + RESULT[w][0] + '</div><p class="lead">' + RESULT[w][1] +
      '</p><div style="display:flex;gap:.7rem;flex-wrap:wrap;margin-top:1.4rem"><a class="btn" href="#pay" id="qgo">Book my pass</a><button class="btn ghost" id="qre">Play again</button></div></div>';
    $('qgo').onclick = () => { document.querySelectorAll('.pass').forEach((p, i) => p.classList.toggle('glow', i === w)); };
    $('qre').onclick = () => { step = 0; votes = [0, 0, 0, 0, 0]; drawQuiz(); };
  }
}
drawQuiz();


/* =====================================================================
   MOBILE MENU (hamburger)
   ===================================================================== */
const navEl = document.querySelector('nav'), burger = $('burger');
burger.addEventListener('click', () => {
  const open = navEl.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navEl.querySelectorAll('div a').forEach(a => a.addEventListener('click', () => {
  navEl.classList.remove('open');
  burger.setAttribute('aria-expanded', false);
}));