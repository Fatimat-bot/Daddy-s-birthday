{
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;

/* baobab */
const ends=[[590,268,760,370,700,300],[650,222,770,360,720,280],[790,200,782,360,790,280],[905,214,800,362,860,290],[975,272,806,372,880,320]];
let t='<path d="M700 650C712 560 728 470 738 372C760 352 805 352 826 372C834 470 852 560 866 650Z" fill="#2e0c26"/>';
t+='<path d="M786 362C808 358 826 372 826 372C834 470 852 560 866 650H792C800 560 796 460 786 362Z" fill="#1d0718" opacity=".7"/>';
t+='<path d="M738 380C730 470 714 560 704 646" fill="none" stroke="#ff9a6b" stroke-width="3" opacity=".5"/>';
ends.forEach(([x,y,sx,sy,cx,cy])=>{
t+=`<path d="M${sx} ${sy}Q${cx} ${cy} ${x} ${y}" fill="none" stroke="#2e0c26" stroke-width="18" stroke-linecap="round"/>`;
for(let i=0;i<3;i++){const a=-Math.PI/2+(rnd()-.5)*2.2,l=26+rnd()*22;t+=`<path d="M${x} ${y}l${(Math.cos(a)*l).toFixed(1)} ${(Math.sin(a)*l).toFixed(1)}" stroke="#2e0c26" stroke-width="6" stroke-linecap="round"/>`}
for(let i=0;i<4;i++){t+=`<ellipse cx="${(x+(rnd()-.5)*70).toFixed(0)}" cy="${(y-14-rnd()*26).toFixed(0)}" rx="${(22+rnd()*16).toFixed(0)}" ry="${(9+rnd()*6).toFixed(0)}" fill="${i%2?'#3d1132':'#4f1840'}"/>`}
});
$('#tree').innerHTML=t;

/* string lights */
const wires=[[[592,276],[690,350],[776,312]],[[790,312],[880,356],[972,280]],[[652,232],[780,300],[904,222]]];
const lc=['#ffd56b','#ff8a6b','#fff1c9'];let L='';
wires.forEach(([a,b,c],w)=>{L+=`<path d="M${a} Q${b} ${c}" fill="none" stroke="#2e0c26" stroke-width="2"/>`;
for(let i=1;i<8;i++){const s=i/8,u=1-s,x=u*u*a[0]+2*u*s*b[0]+s*s*c[0],y=u*u*a[1]+2*u*s*b[1]+s*s*c[1]+6;L+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="url(#lamp)" class="tw" style="animation-delay:${((i*.37+w*.5)%3).toFixed(2)}s"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="${lc[(i+w)%3]}" class="tw" style="animation-delay:${((i*.37+w*.5)%3).toFixed(2)}s"/>`}});
$('#lights').innerHTML=L;
let G='';for(let x=4;x<1200;x+=9){const h=8+rnd()*16,y=632-(x>500&&x<1000?6:0)+rnd()*10;G+=`<path d="M${x} ${y.toFixed(0)}l${((rnd()-.5)*8).toFixed(1)} -${h.toFixed(0)}"/>`}
$('#grass').innerHTML=G;

/* lessons */
const ic={
tree:'<path d="M24 44V26M24 30l-9-9M24 28l9-10M24 26l-2-12" /><path d="M8 44h32"/><ellipse cx="13" cy="18" rx="7" ry="4"/><ellipse cx="35" cy="16" rx="7" ry="4"/><ellipse cx="22" cy="10" rx="6" ry="3.5"/>',
home:'<path d="M6 22L24 7l18 15"/><path d="M11 19v22h26V19"/><path d="M20 41V29h8v12"/>',
heart:'<path d="M24 40S7 29 7 17a8.5 8.5 0 0 1 17-2 8.5 8.5 0 0 1 17 2c0 12-17 23-17 23z"/>',
sun:'<circle cx="24" cy="24" r="8"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4.2 4.2M33.3 33.3l4.2 4.2M10.5 37.5l4.2-4.2M33.3 14.7l4.2-4.2"/>',
book:'<path d="M24 12c-5-4-12-4-17-2v28c5-2 12-2 17 2 5-4 12-4 17-2V10c-5-2-12-2-17 2z"/><path d="M24 12v28"/>',
hand:'<circle cx="24" cy="24" r="17"/><path d="M16 24l6 6 11-12"/>'};
const lessons=[['tree','Stand tall','Be steady like the baobab. Storms pass, and strong roots stay.'],['home','Family first','Whatever happens out there, home is where we come back together.'],['hand','Keep your word','A promise is a promise, big or small. People should be able to count on you.'],['heart','Give from the heart','Help others when you can, and never expect anything back.'],['sun','Laugh often','Even on the hardest days, there is always room for a good joke.'],['book','Never stop learning','Read, ask questions, and stay curious for the rest of your life.']];
$('#lessonGrid').innerHTML=lessons.map(([i,h,p])=>`<article class="card"><svg viewBox="0 0 48 48" fill="none" stroke="#f6b93b" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[i]}</svg><h3>${h}</h3><p>${p}</p></article>`).join('');

/* memories */
const scenes={
moto:`<rect width="300" height="240" fill="#ffcf8a"/><circle cx="230" cy="70" r="28" fill="#fff1c9"/><rect y="180" width="300" height="60" fill="#8c6f5a"/><path d="M0 205h300" stroke="#f6f0e0" stroke-width="5" stroke-dasharray="22 16"/><g fill="none" stroke="#3a1430" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><circle cx="95" cy="168" r="24"/><circle cx="205" cy="168" r="24"/><path d="M95 168l30-40h40l40 40M165 128l-8-22h22M125 128h-24"/></g><rect x="118" y="118" width="60" height="12" rx="6" fill="#ff7a59"/><circle cx="140" cy="72" r="12" fill="#3a1430"/><rect x="130" y="84" width="22" height="38" rx="9" fill="#3a1430"/><circle cx="168" cy="88" r="8" fill="#ff7a59"/><rect x="161" y="97" width="14" height="24" rx="6" fill="#ff7a59"/>`,
mat:`<rect width="300" height="240" fill="#ffd3c2"/><rect y="130" width="300" height="110" fill="#e8c9a0"/><path d="M50 215l30-70h140l30 70z" fill="#b23a2c"/><path d="M62 200l24-50h128l24 50z" fill="none" stroke="#f6b93b" stroke-width="3"/><g fill="#3a1430">${[95,135,165,205].map((x,i)=>`<circle cx="${x}" cy="${152+(i%2)*4}" r="11"/><path d="M${x-16} 190q16-40 32 0z"/>`).join('')}</g>`,
village:`<rect width="300" height="240" fill="#ffb36b"/><circle cx="220" cy="90" r="34" fill="#fff1c9"/><path d="M0 170q80-30 160-8t140-12v90H0z" fill="#b8455a"/><rect y="190" width="300" height="50" fill="#7d2547"/><g fill="#3a1430"><rect x="40" y="130" width="60" height="52"/><path d="M30 132l40-40 40 40z"/><rect x="120" y="148" width="44" height="40"/><path d="M112 150l30-30 30 30z"/><circle cx="70" cy="214" r="9"/><path d="M56 236q14-30 28 0z"/><circle cx="105" cy="218" r="7"/><path d="M95 236q10-24 20 0z"/><circle cx="135" cy="218" r="7"/><path d="M125 236q10-24 20 0z"/></g>`,
lunch:`<rect width="300" height="240" fill="#ffe0c7"/><rect x="20" y="110" width="260" height="110" rx="8" fill="#ff7a59"/><g fill="#fff4e4">${[60,120,180,240].map(x=>`<ellipse cx="${x}" cy="150" rx="24" ry="13"/>`).join('')}${[90,150,210].map(x=>`<ellipse cx="${x}" cy="190" rx="24" ry="13"/>`).join('')}</g><ellipse cx="150" cy="150" rx="13" ry="6" fill="#e8a23b"/><ellipse cx="90" cy="190" rx="12" ry="6" fill="#6aa35a"/><circle cx="150" cy="70" r="26" fill="#f6b93b" opacity=".5"/>`,
grad:`<rect width="300" height="240" fill="#4a1238"/><g fill="#f6b93b">${Array.from({length:22},(_,i)=>`<circle cx="${(i*41+13)%300}" cy="${(i*67+20)%230}" r="${2+i%3}"/>`).join('')}</g><path d="M150 70l90 34-90 34-90-34z" fill="#1d0919" stroke="#f6b93b" stroke-width="3"/><path d="M100 122v34c30 22 70 22 100 0v-34l-50 18z" fill="#1d0919"/><path d="M228 108v46" stroke="#f6b93b" stroke-width="4"/><circle cx="228" cy="158" r="7" fill="#f6b93b"/>`};
const mem=[['moto','Every morning you carried us to school on your motorbike, and we held on tight, safe because you were there.','-3deg'],['mat','We gathered around you on the prayer mat in the middle of the courtyard, and in that circle we felt like the most loved children in the world.','2deg'],['village','You told us stories of the village, and of Grandma and Grandpa, so we would never forget where we come from and who we carry in our hearts.','-1.5deg'],['lunch','At every meal you asked if we were full. One small “no” and you set your food aside to give us your share, even while still hungry. Your love fed us when there was almost nothing left.','2.5deg'],['grad','When we were rewarded at school, your eyes shone with pride. That look was the greatest prize we ever received.','-2deg']];
const rail=$('#rail');
const card=(ph,cap,r)=>`<figure class="polaroid" style="--r:${r}"><div class="ph">${ph}</div><figcaption contenteditable="true" spellcheck="false">${cap}</figcaption></figure>`;
rail.innerHTML=mem.map(([k,c,r])=>card(`<svg viewBox="0 0 300 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scenes[k]}</svg>`,c,r)).join('');
const step=d=>{const f=rail.querySelector('.polaroid');rail.scrollBy({left:d*((f?f.offsetWidth:280)+28),behavior:'smooth'})};
$('#prev').addEventListener('click',()=>step(-1));$('#next').addEventListener('click',()=>step(1));
rail.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)});

/* wishes */
const wishes=[['Happy birthday to the best dad in the world. Everything we know about courage, we learned by watching you.','Your daughters','#ffd3c2'],['Thank you for every sacrifice you made so we could dream bigger. Enjoy your day, you have earned it.','Your sons','#f6b93b'],['Another year by your side, and I would choose you all over again. Happy birthday, my love.','Your wife','#ff9f80'],['Happy birthday from all of us! You are the heart of our family, and we are so grateful to have you. We love you more than words can say.','Your whole family','#fff1c9']];
$('#wishGrid').innerHTML=wishes.map(([p,n,c])=>`<blockquote class="wish" style="--c:${c};margin:0"><p>${p}</p><span>${n}</span></blockquote>`).join('');

/* cake */
const N=5,xs=[130,165,200,235,270],cols=['#f6b93b','#fff4e4','#ff7a59','#fff4e4','#f6b93b'];
$('#candles').innerHTML=xs.map((x,i)=>`<g class="candle" data-i="${i}" tabindex="0" role="button" aria-label="Candle ${i+1}">
<rect x="${x-12}" y="60" width="24" height="100" fill="transparent"/>
<rect x="${x-6}" y="98" width="12" height="58" rx="3" fill="${cols[i]}"/>
<path d="M${x-6} 110l12-6M${x-6} 126l12-6M${x-6} 142l12-6" stroke="#b23a2c" stroke-width="3" opacity=".55"/>
<path d="M${x} 98v-6" stroke="#3a1430" stroke-width="2"/>
<g class="flame"><ellipse cx="${x}" cy="80" rx="13" ry="18" fill="#ffd56b" opacity=".35"/><path d="M${x} 64c7 9 9 15 9 20a9 9 0 0 1-18 0c0-5 2-11 9-20z" fill="#ffb12e"/><path d="M${x} 74c3 5 4 8 4 11a4 4 0 0 1-8 0c0-3 1-6 4-11z" fill="#fff1c9"/></g>
<path class="smoke" d="M${x} 90c-6-8 6-12 0-20s6-12 0-20" fill="none" stroke="#e9cfc6" stroke-width="3" stroke-linecap="round"/></g>`).join('');
const cs=[...document.querySelectorAll('.candle')],msg=$('#msg');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const confetti=()=>{if(reduced)return;const band=$('#cake'),c=['#f6b93b','#ff7a59','#fff4e4','#ffd3c2','#2f8fa8'];for(let i=0;i<90;i++){const d=document.createElement('span');d.className='conf';d.style.left=(Math.random()*100)+'%';d.style.background=c[i%c.length];d.style.animationDuration=(2.2+Math.random()*2)+'s';d.style.animationDelay=(Math.random()*.6)+'s';band.appendChild(d);setTimeout(()=>d.remove(),5000)}};
const update=()=>{const lit=cs.filter(c=>!c.classList.contains('out')).length;if(lit===0){msg.textContent='Your wish is on its way. Happy birthday, Dad!';confetti();birthday()}else msg.textContent=lit===1?'Just 1 candle left. Big breath!':`${lit} candles are still burning.`};
cs.forEach(c=>{const blow=()=>{if(c.classList.contains('out'))return;c.classList.add('out');update()};c.addEventListener('click',blow);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow()}})});
$('#blowAll').addEventListener('click',()=>{if(cs.every(c=>c.classList.contains('out')))return;cs.forEach(c=>c.classList.add('out'));update()});
$('#relight').addEventListener('click',()=>{cs.forEach(c=>c.classList.remove('out'));update()});

/* animations */
document.documentElement.classList.add('js');
const targets=document.querySelectorAll('.head,.dear,.cols p,.card,.polaroid,.wish,.cake-wrap>*,footer');
const grp=new Map();
targets.forEach(el=>{el.classList.add('rv');const p=el.parentElement,n=grp.get(p)||0;grp.set(p,n+1);el.style.setProperty('--d',Math.min(n,6)*.14+'s')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');io.unobserve(el);setTimeout(()=>el.style.setProperty('--d','0s'),2000)}),{threshold:.15});
targets.forEach(el=>io.observe(el));
const hero=$('#top');
for(let i=0;i<28;i++){const f=document.createElement('span');f.className='fly';f.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;--x:${(Math.random()*120-60).toFixed(0)}px;--t:${(7+Math.random()*8).toFixed(1)}s;animation-delay:${(-Math.random()*12).toFixed(1)}s`;hero.appendChild(f)}
const bar=document.createElement('div');bar.className='progress';document.body.appendChild(bar);
const prog=()=>{const m=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${m>0?scrollY/m:0})`};
addEventListener('scroll',prog,{passive:true});prog();

/* envelope */
const env=$('#envelope'),paper=$('#paper'),stage=$('#envStage'),hint=$('#envHint');
env.addEventListener('click',()=>{
if(env.classList.contains('open'))return;
env.classList.add('open');env.setAttribute('aria-expanded','true');hint.classList.add('off');
for(let i=0;i<16;i++){const s=document.createElement('span');s.className='hrt';s.textContent='\u2665';s.style.cssText=`left:${40+Math.random()*20}%;--x:${(Math.random()*260-130)|0}px;font-size:${14+Math.random()*18|0}px;animation-delay:${(Math.random()*.6).toFixed(2)}s`;stage.appendChild(s);setTimeout(()=>s.remove(),4000)}
setTimeout(()=>env.classList.add('gone'),1700);
setTimeout(()=>{env.hidden=true;hint.hidden=true;paper.hidden=false;paper.classList.add('unfold');paper.focus({preventScroll:true})},2300)});

/* gift */
const gift=$('#gift'),verse=$('#verse'),recit=$('#recit'),abtn=$('#audioBtn'),gstage=$('#giftStage'),ghint=$('#giftHint');
gift.addEventListener('click',()=>{
if(gift.classList.contains('open'))return;
gift.classList.add('open');gift.setAttribute('aria-expanded','true');ghint.classList.add('off');
for(let i=0;i<22;i++){const s=document.createElement('span');s.className='hrt';s.textContent=i%2?'\u2726':'\u2665';s.style.cssText=`left:${42+Math.random()*16}%;top:40%;color:${i%2?'#f6b93b':'#ff7a59'};--x:${(Math.random()*300-150)|0}px;font-size:${14+Math.random()*20|0}px;animation-delay:${(Math.random()*.7).toFixed(2)}s`;gstage.appendChild(s);setTimeout(()=>s.remove(),4200)}
recit.play().catch(()=>{abtn.textContent='Play'});
setTimeout(()=>{ghint.hidden=true;verse.hidden=false;verse.classList.add('unfold')},1200)});
const note=$('#audioNote'),duas=$('#duas');let duasShown=false;
const showDuas=()=>{if(duasShown)return;duasShown=true;$('#afterHint').hidden=true;duas.hidden=false;duas.classList.add('show');showDua(0);setTimeout(()=>duas.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'}),400)};
abtn.addEventListener('click',()=>{if(recit.paused){note.textContent='';recit.play().catch(()=>{})}else recit.pause()});
recit.addEventListener('error',()=>{abtn.textContent='Play';note.textContent='The recitation could not be loaded ('+tracks[k]+'). Please check that the audio folder is online.';showDuas()});
const tracks=['audio/verset23.mp3','audio/verset24.mp3'];let k=0;recit.src=tracks[0];
recit.addEventListener('play',()=>abtn.textContent='Pause');
recit.addEventListener('pause',()=>{if(!recit.ended)abtn.textContent='Play'});
recit.addEventListener('ended',()=>{if(k<tracks.length-1){k++;recit.src=tracks[k];recit.play().catch(()=>{})}else{k=0;recit.src=tracks[0];abtn.textContent='Listen again';showDuas()}});

/* duas pas à pas */
const dl=[...document.querySelectorAll('.dua')],dprev=$('#duaPrev'),dnext=$('#duaNext'),dcount=$('#duaCount'),dbar=$('#duaBar'),dstage=$('#duaStage'),dnav=$('#duaNav'),dfin=$('#duaFinale');
let di=0;
function showDua(i){di=i;dl.forEach((el,n)=>el.classList.toggle('current',n===i));dcount.textContent=`${i+1} / ${dl.length}`;dbar.style.width=((i+1)/dl.length*100)+'%';dprev.disabled=i===0;dnext.textContent=i===dl.length-1?'Ameen':'Next'}
dnext.addEventListener('click',()=>{if(di<dl.length-1){showDua(di+1)}else{dstage.hidden=true;dnav.hidden=true;dfin.hidden=false;dfin.classList.remove('go');void dfin.offsetWidth;dfin.classList.add('go')}});
dprev.addEventListener('click',()=>{if(di>0)showDua(di-1)});
$('#duaAgain').addEventListener('click',()=>{dfin.hidden=true;dstage.hidden=false;dnav.hidden=false;showDua(0);duas.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'})});

/* progression de la lecture */
const fill=$('#trackFill'),ttime=$('#trackTime'),dur=[0,0];let fin=false;
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function upd(){if(fin)return;const total=dur[0]+dur[1],done=(k?dur[0]:0)+(recit.currentTime||0);let p;if(total>0){p=done/total;ttime.textContent=fmt(done)+' / '+fmt(total)}else{p=(k+(recit.currentTime/(recit.duration||1)))/tracks.length;ttime.textContent=fmt(done)}fill.style.width=Math.min(100,p*100)+'%'}
tracks.forEach((t,n)=>{const a=new Audio();a.preload='metadata';a.addEventListener('loadedmetadata',()=>{dur[n]=a.duration;upd()});a.src=t});
recit.addEventListener('timeupdate',upd);
recit.addEventListener('play',()=>{fin=false});
recit.addEventListener('ended',()=>{if(k===0){fin=true;const t=dur[0]+dur[1];fill.style.width='100%';if(t>0)ttime.textContent=fmt(t)+' / '+fmt(t)}});

/* musique de fond (nasheed) : se coupe pendant la récitation et la mélodie d'anniversaire */
const bgm=$('#bgm'),sbtn=$('#soundBtn'),VOL=.35;
let musicOn=true,recitBusy=false,birthdayBusy=false,started=false,fadeT;
bgm.volume=0;
const fadeTo=(v,done)=>{clearInterval(fadeT);fadeT=setInterval(()=>{const d=v-bgm.volume;if(Math.abs(d)<.03){bgm.volume=v;clearInterval(fadeT);done&&done()}else bgm.volume=Math.min(1,Math.max(0,bgm.volume+Math.sign(d)*.05))},60)};
const wantMusic=()=>musicOn&&!recitBusy&&!birthdayBusy;
function syncMusic(){if(!started)return;if(wantMusic()){if(bgm.paused)bgm.play().then(()=>{wantMusic()?fadeTo(VOL):syncMusic()}).catch(()=>{});else fadeTo(VOL)}else if(!bgm.paused)fadeTo(0,()=>{if(!wantMusic())bgm.pause()})}
bgm.addEventListener('loadedmetadata',()=>{sbtn.hidden=false});
if(bgm.readyState>=1)sbtn.hidden=false;
['click','touchend','keydown'].forEach(ev=>addEventListener(ev,()=>{if(started)return;started=true;syncMusic()}));
sbtn.addEventListener('click',()=>{musicOn=!musicOn;started=true;sbtn.classList.toggle('off',!musicOn);sbtn.setAttribute('aria-pressed',musicOn);sbtn.setAttribute('aria-label',musicOn?'Turn the music off':'Turn the music on');syncMusic()});
gift.addEventListener('click',()=>{recitBusy=true},true);
recit.addEventListener('play',()=>{recitBusy=true;syncMusic()});
recit.addEventListener('ended',()=>{if(k===0){recitBusy=false;setTimeout(syncMusic,1200)}});
recit.addEventListener('error',()=>{recitBusy=false;syncMusic()});

/* mélodie d'anniversaire (boîte à musique synthétisée) */
let actx;
function birthday(){
if(birthdayBusy)return;
try{actx=actx||new(window.AudioContext||window.webkitAudioContext)();actx.resume()}catch(e){return}
const F={G:392,A:440,B:493.88,C2:523.25,D2:587.33,E2:659.25,F2:698.46,G2:783.99};
const m=[['G',.75],['G',.25],['A',1],['G',1],['C2',1],['B',2],['G',.75],['G',.25],['A',1],['G',1],['D2',1],['C2',2],['G',.75],['G',.25],['G2',1],['E2',1],['C2',1],['B',1],['A',1],['F2',.75],['F2',.25],['E2',1],['C2',1],['D2',1],['C2',3]];
const beat=.55;let t=actx.currentTime+.4;const master=actx.createGain();master.gain.value=.28;master.connect(actx.destination);
m.forEach(([n,b])=>{[[1,1],[2,.3],[3,.12]].forEach(([mul,g])=>{const o=actx.createOscillator(),e=actx.createGain();o.type='sine';o.frequency.value=F[n]*mul;e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(g,t+.01);e.gain.exponentialRampToValueAtTime(.001,t+1.4);o.connect(e);e.connect(master);o.start(t);o.stop(t+1.5)});t+=b*beat});
const total=(t-actx.currentTime)*1000+1500;
birthdayBusy=true;syncMusic();
setTimeout(()=>{birthdayBusy=false;syncMusic()},total+1000);
}

/* page d'introduction : le clic ouvre le site et lance la musique en même temps */
const intro=$('#intro'),ibtn=$('#introBtn');
for(let i=0;i<22;i++){const f=document.createElement('span');f.className='fly';f.style.cssText=`left:${(Math.random()*100).toFixed(1)}%;bottom:-10px;--x:${(Math.random()*120-60).toFixed(0)}px;--t:${(7+Math.random()*8).toFixed(1)}s;animation-delay:${(-Math.random()*12).toFixed(1)}s`;intro.appendChild(f)}
started=true;syncMusic(); /* tentative de lecture automatique dès l'ouverture : si le navigateur la refuse, le bouton lance la musique */
let introReady=false;
const enableIntro=()=>{if(introReady)return;introReady=true;ibtn.disabled=false;ibtn.textContent='Open the surprise'};
if(bgm.readyState>=3)enableIntro();
bgm.addEventListener('canplay',enableIntro);bgm.addEventListener('error',enableIntro);setTimeout(enableIntro,6000);
ibtn.addEventListener('click',()=>{
started=true;syncMusic();
document.documentElement.classList.remove('intro-open');
scrollTo({top:0,behavior:'instant'});
intro.classList.add('leave');
setTimeout(()=>{intro.hidden=true},1100)});
}