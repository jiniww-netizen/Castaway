{
let LANG='en';try{LANG=localStorage.getItem('nanpa_lang')||'en'}catch(e){}
const NM_EN={plank:'Plank',wood:'Firewood',leaf:'Palm frond',fiber:'Fiber',coconut:'Coconut',husk:'Tinder',shell:'Coconut bowl',stone:'Stone',rope:'Rope',cloth:'Cloth',nail:'Nail',can:'Tin can',bottle:'Bottle',fish:'Raw fish',clam:'Raw clam',cooked:'Cooked food',rawW:'Raw water',cleanW:'Clean water',saltW:'Salt water',knife:'Stone knife',steel:'Steel knife',bowdrill:'Bow drill',spear:'Spear',clay:'Clay',bamboo:'Bamboo',banana:'Banana',egg:'Egg',match:'Match',hook:'Fishhook',axe:'Axe',rod:'Fishing rod',tube:'Bamboo canteen',jar:'Clay jar',tarp:'Tarp',spyglass:'Spyglass',gold:'Gold coin',lure:'Gold lure',log:'Log',hrope:'Heavy rope',thread:'Thread',fabric:'Fabric',loom:'Backstrap loom',float:'Float',sail:'Sail',oar:'Oar & rudder',hbow:'Hunting bow',cfilter:'Charcoal filter',soap:'Soap',mnet:'Mosquito net',oil:'Coconut oil',bandage:'Bandage',herb:'Aloe',net:'Net',shovel:'Shovel',pot:'Pot',flint:'Flint',honey:'Honey',rum:'Rum',ration:'Canned food',meat:'Raw meat',rawhide:'Boar rawhide',rhide:'Rabbit rawhide',rleather:'Boar leather',leather:'Leather',bone:'Bone',needle:'Bone needle',bspear:'Boar spear',skin:'Waterskin',moc:'Rabbit-hide shoes',vest:'Boar-hide coat',broth:'Bone broth',boots:'Sailor boots',backpack:'Sailor backpack',basket:'Palm basket',hat:'Palm hat',filter:'Cloth filter',tea:'Rehydration drink',sweet:'Honey banana',mat:'Palm mat',hammock:'Hammock',torch:'Torch',sandal:'Palm sandals',hammer:'Stone hammer',wshovel:'Wooden shovel',ladder:'Rope ladder',sling:'Sling',still:'Solar still',salt:'Salt',jerky:'Jerky'};
Object.assign(NM_EN,{bird:'Raw bird',cbird:'Roast bird',fchick:'Fried chicken',bjam:'Banana preserve',dfish:'Salt-grilled fish',dmeat:'Salt-grilled meat',dbmeat:'Salt-grilled boar',smoked:'Smoked fish & meat',rattrap:'Rat trap',weed:'Wild grass',root:'Medicinal root',salve:'Wound salve',ointment:'All-purpose ointment',bmeat:'Boar meat',cfish:'Grilled fish',cclam:'Grilled clams',cmeat:'Grilled meat',cbmeat:'Grilled boar',cegg:'Cooked egg'});
const ZN_EN={beach:'Beach',grove:'Palm Grove',dune:'Dunes',rocks:'Rocky Shore',jungle:'Jungle',hill:'Hilltop',stream:'Stream',cave:'Cave',lagoon:'Lagoon'};
const COND_EN={sunburn:'Sunburn',cut:'Cut',infect:'Infection',venom:'Centipede venom',sting:'Bee sting',jelly:'Jellyfish sting',urchin:'Urchin spines',sprain:'Sprain',snake:'Snakebite'};
const WX_EN={clear:'Clear',hot:'Scorching',rain:'Rain',storm:'Storm'};
function _nm(k){return LANG==='en'&&NM_EN[k]||NM[k]}function _zn(k){return LANG==='en'&&ZN_EN[k]||ZN[k]}function _cd(k){return LANG==='en'&&COND_EN[k]||COND[k]}function _wx(k){return LANG==='en'&&WX_EN[k]||WX[k]}
const CAUSE_EN={"게에게 물림": "crab bite", "고열": "high fever", "굶주림": "starvation", "낙석": "falling rocks", "독나무 수액": "poison tree sap", "독충 독": "bug venom", "들짐승": "wild animals", "멧돼지 엄니": "boar tusk", "바닷물": "seawater", "발목 삠": "sprained ankle", "배탈과 열": "stomach sickness and fever", "뱀": "snakebite", "벌": "bee stings", "벌 쏘임": "bee stings", "베인 상처": "cut", "비에 젖은 밤": "a night soaked by rain", "비탈에서 추락": "fall from a slope", "상처": "wound", "설사": "diarrhea", "성게 가시": "urchin spines", "식중독": "food poisoning", "왕도마뱀에게 물림": "monitor lizard bite", "일사병": "heatstroke", "저체온": "hypothermia", "짠물": "salt water", "추락": "fall", "탈수": "dehydration", "탈진": "exhaustion", "태풍": "typhoon", "해파리 독": "jellyfish venom", "햇볕 화상": "sunburn", "왕도마뱀 꼬리": "monitor lizard tail", "말벌": "wasp stings", "상처 감염": "wound infection", "뱀 독": "snake venom", "?": "?"};function causeL(c){return LANG==='en'&&CAUSE_EN[c]||c}

const $=id=>document.getElementById(id);
/* ---------- 소리: 전부 코드로 합성 ---------- */
let AC=null,master=null,NB=null,muted=false,rainNode=null;
function initAudio(){
  try{
    AC=new (window.AudioContext||window.webkitAudioContext)();
    master=AC.createGain();cgApplyGain();master.connect(AC.destination);
    NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);
    const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    waves();
  }catch(e){AC=null}
}
function nz(t,dur,o={}){
  if(!AC)return;const{type='bandpass',f=1000,f2,q=1,g=.4,a=.005}=o;
  const s=AC.createBufferSource();s.buffer=NB;s.loop=true;
  const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;
  const gn=AC.createGain();gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(fl).connect(gn).connect(master);s.start(t,Math.random()*1.5);s.stop(t+dur+.05);
}
function tn(t,dur,o={}){
  if(!AC)return;const{type='sine',f=200,f2,g=.3,a=.005}=o;
  const os=AC.createOscillator();os.type=type;os.frequency.setValueAtTime(f,t);if(f2)os.frequency.exponentialRampToValueAtTime(f2,t+dur);
  const gn=AC.createGain();gn.gain.setValueAtTime(.0001,t);gn.gain.exponentialRampToValueAtTime(g,t+a);gn.gain.exponentialRampToValueAtTime(.0001,t+dur);
  os.connect(gn).connect(master);os.start(t);os.stop(t+dur+.05);
}
const R=Math.random;
function waves(){
  const s=AC.createBufferSource();s.buffer=NB;s.loop=true;
  const fl=AC.createBiquadFilter();fl.type='lowpass';fl.frequency.value=420;
  const g=AC.createGain();g.gain.value=.07;
  const lfo=AC.createOscillator();lfo.frequency.value=.13;const lg=AC.createGain();lg.gain.value=.055;
  lfo.connect(lg).connect(g.gain);s.connect(fl).connect(g).connect(master);s.start();lfo.start();
}
function setRain(on){
  if(!AC)return;
  if(on&&!rainNode){const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const fl=AC.createBiquadFilter();fl.type='highpass';fl.frequency.value=1800;const g=AC.createGain();g.gain.value=.045;s.connect(fl).connect(g).connect(master);s.start();rainNode=s}
  if(!on&&rainNode){rainNode.stop();rainNode=null}
}
/* 다른 앱에 다녀오면 폰이 소리를 멈춘다. 다음 터치 때 살리고, 안 되면 새로 만든다 */
let audioAway=false;
function wakeAudio(){if(!AC)return;if(AC.state==='running'&&!audioAway)return;
  if(audioAway&&AC.state!=='running'){try{const p=AC.close();if(p&&p.catch)p.catch(()=>{})}catch(e){}AC=null;rainNode=null;initAudio();if(AC&&master)cgApplyGain();try{if(S&&S.started)setRain(rainy())}catch(e){}}
  audioAway=false;if(AC&&AC.state!=='running'){const c=AC;c.resume().catch(()=>{});setTimeout(()=>{if(AC===c&&c.state!=='running')audioAway=true},500)}}
/* ---------- 배경음악 (수노 곡) ---------- */
const MUS={el:{},g:{},cur:{},want:{},mg:null,unlocked:false,last:'',ctx:null,out:null,on:true,vol:.7};
try{const o=localStorage.getItem('nanpa_mus');if(o!==null)MUS.on=o!=='0';const v=localStorage.getItem('nanpa_musvol');if(v!==null)MUS.vol=Math.max(0,Math.min(1,+v));if(localStorage.getItem('nanpa_sfx')==='0')muted=true}catch(e){}
const MUS_BASE=((document.currentScript&&document.currentScript.src)||location.href).replace(/[?#].*$/,'').replace(/[^/]*$/,'');
const MUS_SRC={day:[MUS_BASE+'day.mp3',.55],danger:[MUS_BASE+'danger.mp3',.5]};
function musCtx(){if(MUS.ctx)return MUS.ctx;try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createGain();o.gain.value=MUS.vol;o.connect(c.destination);MUS.ctx=c;MUS.out=o}catch(e){MUS.ctx=null}return MUS.ctx}
function musEl(k){if(!MUS.el[k]){const a=new Audio();a.crossOrigin='anonymous';a.loop=true;a.preload='auto';a.src=MUS_SRC[k][0];MUS.el[k]=a;MUS.cur[k]=0;const c=musCtx();
    if(c){try{const src=c.createMediaElementSource(a),g=c.createGain();g.gain.value=0;src.connect(g).connect(MUS.out);MUS.g[k]=g}catch(e){a.volume=0}}else a.volume=0}
  return MUS.el[k]}
function musSetVol(v){MUS.vol=v;if(MUS.out)MUS.out.gain.value=cgMutedNow()?0:v;try{localStorage.setItem('nanpa_musvol',String(v))}catch(e){}}
function musSetOn(on){MUS.on=on;try{localStorage.setItem('nanpa_mus',on?'1':'0')}catch(e){}musicTick()}
function musicWhich(){try{if(!S||!S.started||S.over)return '';if(S.weather==='storm'||MUS.mg==='boar'||S.health<=25)return 'danger';return 'day'}catch(e){return ''}}
function musicTick(){if(!MUS.unlocked)return;const w=!MUS.on||MUS.vol<=0||document.hidden||cgMutedNow()?'':musicWhich();MUS.last=w;
  const night=(()=>{try{return S.hour>=20||S.hour<5}catch(e){return false}})();
  for(const k in MUS_SRC){let t=0;if(k===w)t=MUS_SRC[k][1]*(k==='day'&&night?.6:1);MUS.want[k]=t;
    if(t>0){const a=musEl(k);if(MUS.ctx&&MUS.ctx.state!=='running')MUS.ctx.resume().catch(()=>{});if(a.paused){const p=a.play();if(p&&p.catch)p.catch(()=>{})}}}}
setInterval(()=>{for(const k in MUS.el){const a=MUS.el[k],t=MUS.want[k]||0;let c=MUS.cur[k];c+=Math.max(-.04,Math.min(.04,t-c));if(Math.abs(t-c)<.005)c=t;MUS.cur[k]=c;
  try{if(MUS.g[k])MUS.g[k].gain.value=c;else a.volume=Math.max(0,Math.min(1,c*MUS.vol))}catch(e){}if(t===0&&c===0&&!a.paused)a.pause()}},100);
setInterval(musicTick,1000);
/* 다른 앱에 다녀와서 음악 소리가 안 살아나면 처음부터 새로 만든다 */
function musWake(){const c=MUS.ctx;if(!c||c.state==='running')return;c.resume().catch(()=>{});setTimeout(()=>{if(MUS.ctx!==c||c.state==='running')return;
  for(const k in MUS.el){try{MUS.el[k].pause();MUS.el[k].src=''}catch(e){}}MUS.el={};MUS.g={};MUS.cur={};try{c.close()}catch(e){}MUS.ctx=null;MUS.out=null;musicTick()},500)}
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,()=>{MUS.unlocked=true;musWake();musicTick()},{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const k in MUS.el){MUS.want[k]=0;MUS.cur[k]=0;if(MUS.g[k])MUS.g[k].gain.value=0;MUS.el[k].pause()}}else musicTick()});
document.addEventListener('visibilitychange',()=>{if(document.hidden){audioAway=true}else if(AC){AC.resume().then(()=>{if(AC&&AC.state==='running')audioAway=false}).catch(()=>{})}});
['pointerdown','touchend','keydown'].forEach(ev=>document.addEventListener(ev,wakeAudio,true));
const SFX={
  step(){const t=AC.currentTime;nz(t,.07,{f:900+R()*300,q:.8,g:.12})},
  pickup(){const t=AC.currentTime;tn(t,.08,{f:330,type:'triangle',g:.25});nz(t,.06,{f:2400,g:.15});tn(t+.09,.1,{f:520,type:'triangle',g:.18})},
  search(){const t=AC.currentTime;for(let i=0;i<4;i++)nz(t+i*.25,.18,{type:'lowpass',f:1400,f2:400,g:.18});tn(t+1,.09,{f:260,type:'triangle',g:.3});tn(t+1.08,.12,{f:180,type:'triangle',g:.25})},
  chop(){const t=AC.currentTime;for(let i=0;i<3;i++){const s=t+i*.45;tn(s,.2,{f:150,f2:55,g:.7});nz(s,.06,{f:2600,q:1.2,g:.4});nz(s+.01,.25,{type:'lowpass',f:700,g:.25})}
    nz(t+1.4,.12,{type:'highpass',f:2500,g:.35});nz(t+1.5,.7,{type:'highpass',f:3500,g:.12});tn(t+1.75,.25,{f:100,f2:45,g:.5})},
  snap(){const t=AC.currentTime;for(let i=0;i<4;i++){const s=t+.2+i*.28+R()*.1;nz(s,.05,{type:'highpass',f:2200,g:.45});nz(s,.12,{f:900,q:2,g:.12})}},
  rustle(){const t=AC.currentTime;for(let i=0;i<7;i++)nz(t+i*.17,.2,{type:'highpass',f:2800+R()*2000,g:.12})},
  climb(){const t=AC.currentTime;for(let i=0;i<4;i++)tn(t+i*.2,.08,{f:200+R()*40,type:'triangle',g:.15});nz(t+.8,.4,{type:'highpass',f:3000,g:.15});tn(t+1.1,.22,{f:120,f2:50,g:.6});tn(t+1.35,.22,{f:110,f2:48,g:.5})},
  crack(){const t=AC.currentTime;tn(t,.06,{f:330,type:'triangle',g:.4});tn(t+.22,.06,{f:310,type:'triangle',g:.45});nz(t+.45,.12,{f:1700,q:.7,g:.45});nz(t+.55,.35,{type:'lowpass',f:2000,f2:400,g:.2})},
  gulp(){const t=AC.currentTime;for(let i=0;i<3;i++){tn(t+i*.33,.16,{f:190,f2:85,g:.35});nz(t+i*.33,.08,{type:'lowpass',f:600,g:.1})}tn(t+1.1,.12,{f:500,f2:300,type:'triangle',g:.06})},
  eat(){const t=AC.currentTime;for(let i=0;i<4;i++)nz(t+i*.2,.07,{f:1400+R()*600,q:.6,g:.25})},
  knap(){const t=AC.currentTime;for(let i=0;i<7;i++){const s=t+i*.2+R()*.05;tn(s,.04,{f:2000+R()*1200,type:'square',g:.07});nz(s,.03,{type:'highpass',f:3000,g:.3})}},
  clack(){const t=AC.currentTime;for(let i=0;i<3;i++){const s=t+i*.35;tn(s,.05,{f:900+R()*400,type:'triangle',g:.35});nz(s,.04,{f:3000,g:.2})}},
  dig(){const t=AC.currentTime;for(let i=0;i<5;i++){const s=t+i*.38;nz(s,.3,{f:600,f2:220,q:1.2,g:.45});tn(s+.02,.1,{f:95,f2:50,g:.3})}},
  scoop(){const t=AC.currentTime;nz(t,.45,{type:'lowpass',f:2600,f2:300,g:.4});for(let i=0;i<6;i++)tn(t+.1+i*.08,.06,{f:400+R()*500,f2:900+R()*700,g:.07});nz(t+.7,.3,{type:'lowpass',f:1200,f2:400,g:.2})},
  rope(){const t=AC.currentTime;for(let i=0;i<6;i++){tn(t+i*.24,.2,{f:140+R()*50,f2:110,type:'sawtooth',g:.025});nz(t+i*.24,.15,{type:'highpass',f:3500,g:.06})}},
  rub(){const t=AC.currentTime;for(let i=0;i<11;i++){const s=t+i*.22;nz(s,.2,{f:600+i*70,f2:1000+i*90,q:4,g:.22+i*.01});tn(s+.04,.12,{f:850+i*45,type:'triangle',g:.035})}nz(t+1.8,.6,{type:'lowpass',f:500,g:.05})},
  ignite(){const t=AC.currentTime;nz(t,.9,{type:'lowpass',f:200,f2:3200,g:.35,a:.2});for(let i=0;i<14;i++)nz(t+.3+R()*1.3,.03,{type:'highpass',f:2400+R()*2500,g:.1+R()*.25})},
  fizz(){const t=AC.currentTime;nz(t,.7,{type:'highpass',f:6000,f2:1500,g:.12});tn(t+.1,.5,{f:240,f2:110,type:'triangle',g:.08})},
  boil(){const t=AC.currentTime;nz(t,1.8,{type:'lowpass',f:300,g:.08,a:.4});for(let i=0;i<26;i++){const s=t+.3+R()*1.6;tn(s,.05,{f:300+R()*400,f2:700+R()*600,g:.06})}},
  sizzle(){const t=AC.currentTime;nz(t,1.6,{type:'highpass',f:4000,g:.12,a:.1});for(let i=0;i<10;i++)nz(t+R()*1.5,.03,{type:'highpass',f:2500,g:.18})},
  build(){const t=AC.currentTime;for(let i=0;i<5;i++){tn(t+i*.4,.15,{f:170,f2:70,g:.5});nz(t+i*.4,.05,{f:2200,g:.25})}for(let i=0;i<6;i++)nz(t+.2+i*.32,.2,{type:'highpass',f:3200,g:.08})},
  rest(){const t=AC.currentTime;tn(t,.8,{f:440,f2:330,type:'triangle',g:.05,a:.2})},
  hurt(){const t=AC.currentTime;tn(t,.45,{f:220,f2:110,type:'triangle',g:.2});nz(t,.15,{f:500,g:.2})},
  splash(){const t=AC.currentTime;nz(t,.6,{type:'lowpass',f:3000,f2:250,g:.35});for(let i=0;i<4;i++)tn(t+.15+i*.1,.07,{f:500+R()*400,f2:1000,g:.06})},
  sleep(){const t=AC.currentTime;for(let i=0;i<9;i++){const s=t+.2+i*.3;for(let k=0;k<3;k++)tn(s+k*.05,.03,{f:4300,type:'sine',g:.03})}tn(t,1.6,{f:330,f2:220,type:'triangle',g:.05,a:.3})},
  fanfare(){const t=AC.currentTime;[[523,0],[659,.16],[784,.32],[1047,.5]].forEach(([f,d])=>{tn(t+d,.35,{type:'triangle',f,g:.22});tn(t+d,.35,{type:'sine',f:f*2,g:.05})});[523,659,784,1047].forEach(f=>{tn(t+.8,1.8,{type:'triangle',f,g:.14,a:.02})});for(let i=0;i<10;i++){const s2=t+1+i*.12+R()*.05;tn(s2,.1,{f:2600+R()*1200,g:.04})}},
  morning(){const t=AC.currentTime;for(let i=0;i<5;i++){const s=t+i*.25+R()*.1;tn(s,.12,{f:2200+R()*600,f2:3400+R()*500,g:.06})}},
  win(){const t=AC.currentTime;[523,659,784,1046].forEach((f,i)=>tn(t+i*.18,.35,{f,type:'triangle',g:.18}))},
  die(){const t=AC.currentTime;[330,277,220,165].forEach((f,i)=>tn(t+i*.35,.5,{f,type:'triangle',g:.15}))},
  pop(){const t=AC.currentTime;tn(t,.07,{f:880,type:'triangle',g:.18});tn(t+.06,.1,{f:1320,type:'triangle',g:.14});nz(t,.05,{type:'highpass',f:4000,g:.12})},
  jingle(){const t=AC.currentTime;[784,988,1175,1568].forEach((f,i)=>tn(t+i*.07,.25,{f,type:'triangle',g:.16}));for(let i=0;i<8;i++)tn(t+.3+i*.05+R()*.03,.08,{f:2400+R()*1600,g:.05});nz(t,.4,{type:'highpass',f:5000,g:.08})},
  crackle(){const t=AC.currentTime;nz(t,.02+R()*.03,{type:'highpass',f:2000+R()*3000,g:.04+R()*.09})}
};
function cgMutedNow(){return !!(window.NanpaCG&&window.NanpaCG.muteAudio)}
function cgApplyGain(){const m=cgMutedNow();if(master)master.gain.value=(muted||m)?0:.8;try{if(MUS.out)MUS.out.gain.value=m?0:MUS.vol}catch(e){}}
function sfx(n){if(AC&&!muted&&!cgMutedNow()&&SFX[n]){try{SFX[n]()}catch(e){}}}

/* ---------- 게임 상태 ---------- */
const rnd=(a,b)=>a+Math.floor(R()*(b-a+1)),chance=p=>R()<p,cl=v=>Math.max(0,Math.min(100,v));
const pickOne=a=>a[Math.floor(R()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const SLOTS=[(LANG==='en'?'Morning':'아침'),(LANG==='en'?'Midday':'한낮'),(LANG==='en'?'Afternoon':'오후'),(LANG==='en'?'Evening':'저녁')];
const NM={plank:'판자',wood:'장작',leaf:'야자잎',fiber:'섬유',coconut:'코코넛',husk:'부싯깃',shell:'코코넛 그릇',stone:'돌',rope:'밧줄',cloth:'천 조각',nail:'못',can:'깡통',bottle:'유리병',fish:'날생선',clam:'날조개',cooked:'구운 음식',rawW:'생수',cleanW:'끓인 물',saltW:'짠물',knife:'돌칼',steel:'쇠칼',bowdrill:'활비비',spear:'작살',
  clay:'진흙',bamboo:'대나무',banana:'바나나',egg:'알',match:'성냥',hook:'낚싯바늘',axe:'손도끼',rod:'낚싯대',tube:'대나무 통',jar:'진흙 항아리',tarp:'방수포',spyglass:'망원경',gold:'금화',lure:'금화 루어',log:'통나무',hrope:'굵은 밧줄',thread:'실',fabric:'천',loom:'허리 베틀',float:'부력통',sail:'돛',oar:'노와 키',hbow:'사냥 활',cfilter:'숯·모래 거름통',soap:'비누',mnet:'모기장',oil:'코코넛 기름',bandage:'붕대',herb:'알로에',net:'어망',shovel:'삽',pot:'쇠냄비',flint:'부싯돌',honey:'꿀',rum:'럼주',ration:'통조림',meat:'날고기',rawhide:'멧돼지 생가죽',leather:'멧돼지 가죽',rhide:'토끼 생가죽',rleather:'토끼 가죽',bone:'뼈',needle:'뼈 바늘',bspear:'멧돼지 창',skin:'가죽 물주머니',moc:'토끼 가죽신',vest:'멧돼지 가죽옷',broth:'뼈 국물',boots:'선원 장화',backpack:'선원 배낭',mat:'야자잎 깔개',hammock:'해먹',torch:'횃불',sandal:'야자 샌들',hammer:'돌망치',wshovel:'나무 삽',ladder:'밧줄 사다리',sling:'투석구',still:'태양열 증류기',salt:'소금',jerky:'염장 생선·육포',basket:'야자 바구니',hat:'야자잎 모자',filter:'천 거름망',tea:'수분 보충액',sweet:'꿀 바나나'};
Object.assign(NM,{smoked:'훈제 생선·고기',rattrap:'쥐덫',weed:'이름 모를 풀',root:'약초 뿌리',salve:'상처약',ointment:'만능 연고',bmeat:'멧돼지고기',cfish:'구운 생선',cclam:'구운 조개',cmeat:'구운 고기',cbmeat:'구운 멧돼지고기',cegg:'구운 알'});
const WX={clear:'맑음',hot:'무더위',rain:'비',storm:'폭풍우'};
const ZN={beach:'해변',grove:'야자숲',dune:'모래언덕',rocks:'바위 해안',jungle:'정글',hill:'언덕 꼭대기',stream:'개울',cave:'동굴',lagoon:'석호'};
const START=['beach','grove','dune','rocks'];
const OPEN_MSG={
  jungle:(LANG==='en'?'You push through the brush beyond the palm grove and a sky-blotting <b>jungle</b> opens up. The birds are deafening.':'야자숲 너머 덤불을 헤치고 들어가자 하늘을 가리는 <b>정글</b>이 나타났다. 새소리가 요란하다.'),
  hill:(LANG==='en'?'You scramble up a steep slope and stand on the <b>hilltop</b>. The island is much bigger than you thought.':'가파른 비탈을 기어올라 <b>언덕 꼭대기</b>에 섰다. 섬이 생각보다 훨씬 크다.'),
  stream:(LANG==='en'?'You follow the sound of water and find a trickling <b>stream</b>! The banks are thick with sticky clay.':'물소리를 따라가자 졸졸 흐르는 <b>개울</b>이 있다! 물가엔 끈적한 진흙이 많다.'),
  cave:(LANG==='en'?'A black mouth gapes in the rocky slope. A <b>cave</b>. It is cool inside.':'바위 비탈에 시커먼 입구가 입을 벌리고 있다. <b>동굴</b>이다. 안은 서늘하다.'),
  lagoon:(LANG==='en'?'Around the back of the island a calm <b>lagoon</b> spreads out. Fish shadows flicker under the surface.':'섬 뒤편으로 돌아가자 잔잔한 <b>석호</b>가 펼쳐졌다. 물속에 물고기 그림자가 어른거린다.')};
let G=null; // 이번 판의 섬 모양
const islandR=a=>G.R0+G.a1*Math.sin(2*a+G.p1)+G.a2*Math.sin(3*a+G.p2)+G.a3*Math.cos(5*a+G.p3);
const polar=(a,dr)=>{const r=islandR(a)+dr;return [Math.cos(a)*r,Math.sin(a)*r]};
const segD=(x,z,A,B)=>{const dx=B[0]-A[0],dz=B[1]-A[1];let t=((x-A[0])*dx+(z-A[1])*dz)/(dx*dx+dz*dz);t=Math.max(0,Math.min(1,t));return [Math.hypot(x-A[0]-dx*t,z-A[1]-dz*t),t]};
function hgt(x,z){
  const d=Math.hypot(x,z),r=islandR(Math.atan2(z,x));let h=(r-d)*.3;h=h>0?Math.min(h,1)+(h>1?(h-1)*.08:0):Math.max(h*1.2,-5);
  const gs=(p,s,w)=>s*Math.exp(-((x-p[0])**2+(z-p[1])**2)/w);
  h+=gs(G.hillC,6,48)+gs(G.jungleC,1.1,70)+gs(G.duneC,2.1,10)+gs(G.dune2,1.5,7)+gs(G.groveC,.5,40)+.1*Math.sin(x*1.3)*Math.cos(z*1.1);
  if(G.stream){const[s,t]=segD(x,z,G.sA,G.sB);if(s<2.4){const bed=.9-t*1.35;if(h>bed){const k=(s/2.4)**2;h=bed+(h-bed)*k}}}
  if(G.lagoon){const dl=Math.hypot(x-G.lagC[0],z-G.lagC[1]);if(dl<5.5)h=Math.min(h,-.7+(dl/5.5)**2*1.1)}
  return h;
}
function streamBed(t){return .9-t*1.35}
function genIsland(){
  const f=chance(.5)?1:-1;
  G={f,R0:24,a1:1+R()*2,a2:1+R()*1.5,a3:.5+R(),p1:R()*6,p2:R()*6,p3:R()*6};
  G.stream=chance(.6);G.cave=true;G.lagoon=chance(.6);
  const P={};
  P.camp=polar(Math.PI/2,-7);P.beach=polar(Math.PI/2+.12*f,-2);
  G.groveC=polar(Math.PI/2+.75*f,-8);P.grove=polar(Math.PI/2+.75*f,-6);
  G.rocksC=polar(Math.PI/2-.85*f,-.5);P.rocks=polar(Math.PI/2-.85*f,-4);
  G.duneC=polar(Math.PI/2-.3*f,-9);G.dune2=polar(Math.PI/2-.48*f,-8);P.dune=polar(Math.PI/2-.42*f,-12);
  G.jungleC=[-f*7,-2];P.jungle=[-f*5,0];
  G.hillC=[f*3,-11];P.hill=[f*3,-11];
  if(G.cave){G.caveC=[f*9,-13];P.cave=[f*7.5,-10.5]}
  if(G.lagoon){const a=-Math.PI/2-.6*f;G.lagC=polar(a,1);P.lagoon=polar(a,-5.5)}
  if(G.stream){const a=f>0?Math.PI+.35:-.35;G.sA=[G.hillC[0]-f*2.5,G.hillC[1]+1];G.sB=polar(a,2);
    const mx=G.sA[0]+(G.sB[0]-G.sA[0])*.55,mz=G.sA[1]+(G.sB[1]-G.sA[1])*.55;const dx=G.sB[0]-G.sA[0],dz=G.sB[1]-G.sA[1],L=Math.hypot(dx,dz);P.stream=[mx-dz/L*2.6,mz+dx/L*2.6]}
  P.trap=polar(Math.PI/2+.35*f,1.8);P.wreck=polar(Math.PI/2-.2*f,14);
  G.P=P;
  // 땅을 파면 무엇이 나올지 (판마다 다름)
  const roll=o=>{let r=R();for(const k in o){if((r-=o[k])<0)return k}return 'dry'};
  const dig={beach:'salt',grove:roll({fresh:.4,brackish:.3,dry:.3}),dune:roll({fresh:.45,brackish:.3,dry:.25}),jungle:roll({fresh:.7,brackish:.05,dry:.25}),hill:roll({fresh:.12,dry:.88})};
  if(![dig.grove,dig.dune,dig.jungle,dig.hill].includes('fresh')&&!G.stream)dig.jungle='fresh';
  const zones={};
  for(const z of Object.keys(ZN)){const exists=!(z==='stream'&&!G.stream)&&!(z==='cave'&&!G.cave)&&!(z==='lagoon'&&!G.lagoon);
    if(exists)zones[z]={open:START.includes(z),finds:[],searched:0,dig:dig[z]||null,dug:false}}
  // 숨겨진 보너스 배치
  let pool=shuffle(Object.keys(BONUS)).filter(k=>BONUS[k].z.some(z=>zones[z]));
  pool=pool.slice(0,rnd(8,10));for(let i=rnd(1,2);i>0;i--)pool.push('stash');
  if(!pool.includes('match')&&!pool.includes('steel'))pool.push(chance(.5)?'match':'steel');
  const life=pool.find(k=>k==='match'||k==='steel');
  for(const k of pool){const zs=BONUS[k].z.filter(z=>zones[z]);zones[k===life?'beach':pickOne(zs)].finds.push(k)}
  for(const z in zones)zones[z].finds=shuffle(zones[z].finds);zones.beach.finds.sort((a,b)=>(b===life)-(a===life));
  return zones;
}
const BONUS={
  axe:{n:(LANG==='en'?'Wooden crate':'나무 상자'),z:['beach','grove','jungle','rocks'],get(){give('axe');return (LANG==='en'?'You dig out a half-buried <b>wooden crate</b>. Twisting the nails loose, you find a rusty but sound <b>hand axe</b>! Felling trees just got much easier.':'반쯤 묻힌 <b>나무 상자</b>를 캐냈다. 못을 비틀어 여니 녹슬었지만 멀쩡한 <b>손도끼</b>가 나왔다! 나무 베기가 훨씬 수월해진다.')}},
  match:{n:(LANG==='en'?'Matchbox':'성냥갑'),z:['beach','rocks','dune','lagoon'],get(){give('match',3);return (LANG==='en'?'<b>3 waterproof matches</b> wrapped in oilpaper! You can light a fire in one strike.':'기름종이에 싸인 <b>방수 성냥 3개</b>! 불을 단번에 붙일 수 있다.')}},
  bag:{n:(LANG==='en'?'Sailor\'s bag':'선원 가방'),z:['beach','lagoon','rocks','dune'],get(){gain({cloth:2,rope:2,hook:1});return (LANG==='en'?'A <b>sailor\'s bag</b> stuck in the sand. Inside: 2 cloth, 2 rope, and a <b>fishhook</b>.':'모래에 박힌 <b>선원 가방</b>. 천 2, 밧줄 2, 그리고 <b>낚싯바늘</b>이 들어 있었다.')}},
  map:{n:(LANG==='en'?'Message in a bottle':'병 속 쪽지'),z:['beach','lagoon','rocks'],get(){S.scouted=true;S.morale=cl(S.morale+10);return (LANG==='en'?'A soggy note inside a glass bottle shows a map of this island, with <b>an X on every hidden spot</b>! (Search the places that sparkle.)':'유리병 속 젖은 쪽지에 이 섬이 그려져 있다. <b>뭔가 숨겨진 곳마다 X 표시</b>가 있다! (반짝이는 곳을 뒤져보자)')}},
  eggs:{n:(LANG==='en'?'Turtle nest':'거북이 둥지'),z:['beach','lagoon','dune'],get(){give('egg',6);return (LANG==='en'?'You find 6 eggs in a <b>turtle nest</b> in the sand. Roasted, they will fill you up.':'모래 속 <b>거북이 둥지</b>에서 알 6개를 찾았다. 구우면 든든하겠다.')}},
  spring:{n:'샘물',z:['cave','hill','rocks'],get(){S.wells[S._z]={q:'spring',sal:0,drawn:0};S.morale=cl(S.morale+12);return (LANG==='en'?'Cold water trickles from a crack in the rock. A <b>spring</b>! It has filtered through stone, so it needs no boiling.':'바위틈에서 차가운 물이 졸졸 솟는다. <b>샘물</b>이다! 바위를 거쳐 나온 물이라 끓이지 않아도 된다.')}},
  steel:{n:(LANG==='en'?'Steel knife':'쇠칼'),z:['beach','rocks','cave','jungle'],get(){give('steel');return (LANG==='en'?'A <b>rusty sailor\'s knife</b> wedged between rocks. It cuts far better than any stone blade.':'바위 사이에 끼어 있던 <b>녹슨 선원 칼</b>. 돌칼과는 비교도 안 되게 잘 든다.')}},
  tarp:{n:(LANG==='en'?'Tarp':'방수포'),z:['beach','grove','lagoon'],get(){give('tarp');return (LANG==='en'?'A huge <b>tarp</b> snagged in the branches. Perfect for a shelter roof or a rain catcher.':'나뭇가지에 걸린 커다란 <b>방수포</b>. 움막 지붕이나 빗물받이로 쓰면 딱이다.')}},
  chest:{n:(LANG==='en'?'Captain\'s chest':'선장의 궤짝'),z:['cave','hill','jungle'],get(){give('spyglass');give('gold',12);S.morale=cl(S.morale+25);let m=(LANG==='en'?'The <b>captain\'s chest</b>, its lock rotted away! Inside: a <b>spyglass</b> and 12 gold coins. You can\'t eat gold, but hung on a line it would flash underwater.':'자물쇠가 삭아 떨어진 <b>선장의 궤짝</b>! 안에는 <b>망원경</b>과 금화 12닢. 금화는 먹을 수도 없지만, 줄에 매달면 물속에서 번쩍이겠다.');
    const h=Object.keys(S.zones).filter(z=>!S.zones[z].open);if(h.length){h.forEach(z=>S.zones[z].open=true);m+=(LANG==='en'?' Through the spyglass you spot':' 망원경으로 둘러보니 ')+h.map(z=>`<b>${_zn(z)}</b>`).join(', ')+(LANG==='en'?'.':'이(가) 보인다.')}return m}},
  bamboo:{n:(LANG==='en'?'Bamboo grove':'대나무 숲'),z:['jungle','stream'],get(){S.bamboo=S._z;return (LANG==='en'?'A <b>bamboo grove</b> hidden behind the brush. Good for canteens and gutters.':'덤불 뒤에 <b>대나무 숲</b>이 숨어 있었다. 물통이나 홈통을 만들 수 있다.')}},
  medkit:{n:(LANG==='en'?'First aid kit':'구급상자'),z:['beach','rocks','cave','dune'],get(){give('bandage',3);return (LANG==='en'?'<b>3 bandages</b> and antiseptic in a waterproof box! Use them when you\'re hurt and you\'ll heal fast.':'방수 상자 안에 <b>붕대 3개</b>와 소독약! 아플 때 쓰면 금방 낫는다.')}},
  herbs:{n:(LANG==='en'?'Aloe patch':'알로에 군락'),z:['jungle','hill','rocks','grove','dune'],get(){give('herb',4);S.herbs=S._z;return (LANG==='en'?'You find a patch of thick-leaved <b>aloe</b>. The gel inside soothes sunburned skin. (You can cut more here later.)':'두툼한 잎의 <b>알로에</b> 군락을 찾았다. 잎을 갈라 나오는 젤은 햇볕에 덴 피부를 달래 준다. (같은 곳에서 또 자를 수 있다)')}},
  net:{n:(LANG==='en'?'Torn fishing net':'찢어진 어망'),z:['beach','lagoon','rocks'],get(){give('net');return (LANG==='en'?'You haul in a <b>fishing net</b> caught on the rocks. Mended, it will put far more fish in your traps and on your line.':'바위에 걸린 <b>어망</b>을 건졌다. 손보면 덫과 낚시에 물고기가 훨씬 많이 걸린다.')}},
  shovel:{n:(LANG==='en'?'Broken shovel':'부러진 삽'),z:['beach','dune','grove','rocks'],get(){give('shovel');return (LANG==='en'?'A <b>shovel</b> with a half-broken handle! Digging pits will be much faster and easier.':'자루가 반쯤 부러진 <b>삽</b>! 구덩이를 훨씬 빠르고 덜 힘들게 팔 수 있다.')}},
  pot:{n:(LANG==='en'?'Iron pot':'쇠냄비'),z:['beach','rocks','lagoon','cave'],get(){give('pot');return (LANG==='en'?'A dented but sound <b>iron pot</b>. You can boil and store much more water at once.':'찌그러졌지만 멀쩡한 <b>쇠냄비</b>. 물을 한 번에 훨씬 많이 끓이고 담아 둘 수 있다.')}},
  flint:{n:(LANG==='en'?'Flint':'부싯돌'),z:['rocks','stream','hill','cave'],get(){give('flint');return (LANG==='en'?'You find a smooth black <b>flint</b>. Strike it on a knife spine and sparks fly. Lighting fires just got much easier.':'까맣고 매끈한 <b>부싯돌</b>을 찾았다. 칼등에 치면 불꽃이 튄다. 불 피우기가 훨씬 쉬워진다.')}},
  honey:{n:(LANG==='en'?'Beehive':'벌집'),z:['jungle','grove','hill'],get(){give('honey',3);if(has('torch')){take('torch');return (LANG==='en'?'A <b>beehive</b> in a hollow tree! You smoke the bees out with your torch and take 3 chunks of honey.':'나무 구멍에 <b>벌집</b>! 횃불 연기로 벌을 쫓고 꿀 3덩이를 얻었다.')}S.cond.sting=4;hurt(4,'벌 쏘임');return (LANG==='en'?'A <b>beehive</b> in a hollow tree! You get 3 chunks of honey, but ⚠ <b>the swarm stings you</b>. Your face swells up. <b>Scrape out the stingers fast and cool the stings with cold water.</b> (If only you\'d had a smoking torch...)':'나무 구멍에 <b>벌집</b>! 꿀 3덩이를 얻었지만 ⚠ <b>벌떼에 쏘였다</b>. 얼굴이 퉁퉁 붓는다. <b>박힌 벌침을 빨리 긁어내고 찬물로 찜질하자.</b> (횃불 연기가 있었다면...)')}},
  coil:{n:(LANG==='en'?'Bundle of rope':'밧줄 뭉치'),z:['beach','lagoon','dune','rocks'],get(){give('rope',4);return (LANG==='en'?'A wet <b>bundle of rope</b>. Unwound, it\'s enough for 4 ropes.':'젖은 <b>밧줄 뭉치</b>. 풀어 보니 밧줄 4개 분량이다.')}},
  rum:{n:(LANG==='en'?'Bottle of rum':'럼주 병'),z:['beach','cave','lagoon','dune'],get(){give('rum');return (LANG==='en'?'A <b>bottle of rum</b>, corked tight. A swig would make you forget your troubles for a while.':'코르크로 꽉 막힌 <b>럼주 병</b>. 마시면 시름은 잠깐 잊을 수 있겠다.')}},
  boots:{n:(LANG==='en'?'Sailor\'s boots':'선원 장화'),z:['beach','rocks','lagoon','dune'],get(){give('boots');return (LANG==='en'?'A pair of <b>leather boots</b> half buried in the sand! You shake them out and they fit perfectly. The ground feels less scary now.':'모래에 반쯤 묻힌 <b>가죽 장화</b> 한 켤레! 털어 신어 보니 꼭 맞는다. 이제 발밑이 덜 무섭다.')}},
  backpack:{n:(LANG==='en'?'Sailor\'s backpack':'선원 배낭'),z:['beach','cave','dune','grove'],get(){give('backpack');return (LANG==='en'?'A <b>sailor\'s backpack</b> snagged in the bushes, a rolled bedroll still strapped on. Now you can carry more in one trip.':'덤불에 걸린 <b>선원 배낭</b>을 찾았다. 둘둘 만 침낭까지 매달려 있다. 이제 한 번에 더 많이 챙겨 올 수 있다.')}},
  stash:{n:(LANG==='en'?'Supply crate':'보급 상자'),z:['beach','grove','dune','rocks','jungle','hill','stream','cave','lagoon'],many:true,get(){const o=pickOne([{cloth:1,nail:3,plank:2},{can:1,bottle:1},{rope:2,cloth:1},{match:1,husk:2},{plank:3,nail:2},{bottle:2,fiber:3}]);return (LANG==='en'?`You find a broken <b>supply crate</b>: ${gain(o)}.`:`부서진 <b>보급 상자</b>를 찾았다: ${gain(o)}.`)}},
  banana:{n:(LANG==='en'?'Banana tree':'바나나 나무'),z:['jungle'],get(){S.banana=6;return (LANG==='en'?'Deep in the jungle, a tree hung heavy with <b>bananas</b>!':'정글 깊은 곳에 <b>바나나</b>가 주렁주렁 달린 나무가 있다!')}}
};
let S,busy=false;
function newGame(){
  const zones=genIsland();
  S={day:1,slot:0,thirst:70,hunger:72,energy:80,health:100,morale:60,weather:'hot',inv:{},fire:0,skill:0,zones,
    wells:{},debris:rnd(6,9),coconuts:rnd(10,16),birdEggs:rnd(0,4),banana:0,bamboo:null,trap:false,shelter:false,catcher:false,
    cond:{},broken:false,caveOwned:false,hour:6,temp:36.8,boarKills:0,boarCD:0,boarFound:false,boarPit:false,boarBait:false,camp:null,known:['knife','rope','bow'],hearth:false,smoker:false,wellUp:false,gutter:false,scouted:false,sick:0,coco:0,searches:0,foundCan:false,
    cause:'',over:false,log:[],pos:[0,6],zone:'beach',face:0,anim:null,dark:0};
  const KIT=[[(LANG==='en'?'Sailor\'s knife':'선원 칼'),()=>give('steel')],[(LANG==='en'?'Ration box (4 cans)':'비상식량 상자 (통조림 4개)'),()=>give('ration',4)],[(LANG==='en'?'2 bottles of water':'물이 든 페트병 2개'),()=>{give('bottle',2);give('cleanW',2)}],[(LANG==='en'?'Tarp':'방수포'),()=>give('tarp')],[(LANG==='en'?'Dented pot':'찌그러진 냄비'),()=>give('pot')],
    [(LANG==='en'?'3 waterproof matches':'방수 성냥 3개'),()=>give('match',3)],[(LANG==='en'?'Bundle of rope':'밧줄 뭉치'),()=>give('rope',3)],[(LANG==='en'?'First aid pouch (2 bandages)':'구급 주머니 (붕대 2)'),()=>give('bandage',2)],[(LANG==='en'?'Fishhook':'낚싯바늘'),()=>give('hook')],[(LANG==='en'?'2 tin cans':'깡통 2개'),()=>{give('can',2);S.foundCan=true}]];
  const core=shuffle(KIT.filter(k=>/선원 칼|성냥|페트병|Sailor's knife|matches|bottles of water/.test(k[0])))[0];const kit=[core,shuffle(KIT.filter(k=>k!==core))[0]];kit.forEach(k=>k[1]());
  addLog((LANG==='en'?'You come to on the sand. The ship is gone, and shattered planks are washing in with the waves. The sun is blazing. <b>You can\'t drink seawater.</b> The island\'s interior is hidden in thick mist.':'정신을 차려보니 모래 위다. 배는 사라졌고, 파도에 부서진 나무 조각들이 밀려오고 있다. 햇볕이 뜨겁다. <b>바닷물은 마실 수 없다.</b> 섬 안쪽은 짙은 안개에 가려 보이지 않는다.'));
  addLog((LANG==='en'?`A few things washed up beside you: <b>${kit.map(k=>k[0]).join(', ')}</b>. First, pick a place to stay: your <b>camp</b>.`:`옆에 함께 떠밀려 온 것들이 있다: <b>${kit.map(k=>k[0]).join(', ')}</b>. 우선 지낼 곳, <b>야영지</b>부터 정하자.`));
  setRain(false);if(typeof buildWorld==='function')buildWorld();
}
/* ---- 상하는 식재료: 얻은 날짜를 묶음별로 기억한다 ---- */
let GOT=null;
const PER=['fish','clam','meat','egg','bmeat','bird'];let STALE=0;
function emberLeft(){if(S.outAt==null)return 0;const e=S.day*24+S.hour-S.outAt;return e<=12?Math.max(0,12-e):0}
function syncAge(){S.age=S.age||{};for(const k of PER){const b=S.age[k]=S.age[k]||[];let sum=b.reduce((a,x)=>a+x.n,0),hv=S.inv[k]||0;if(hv>sum)b.push({n:hv-sum,d:S.day});while(sum>hv&&b.length){const m=Math.min(b[0].n,sum-hv);b[0].n-=m;sum-=m;if(!b[0].n)b.shift()}}}
function ageTick(){syncAge();const out=[],warn=[];for(const k of PER){const b=S.age[k];let gone=0;while(b.length&&S.day-b[0].d>=3){gone+=b[0].n;b.shift()}if(gone){S.inv[k]=Math.max(0,(S.inv[k]||0)-gone);out.push(_nm(k)+' '+gone)}const st=b.filter(x=>S.day-x.d>=2).reduce((a,x)=>a+x.n,0);if(st)warn.push(_nm(k)+' '+st)}
  S.taint=Math.min(S.taint||0,['cooked',...Object.values(CK),'dfish','dmeat','dbmeat','fchick'].reduce((a,k)=>a+(S.inv[k]||0),0));let m='';if(out.length)m+=(LANG==='en'?` ⚠ Three days old, ${out.join(', ')} <b>rotted and had to be thrown out</b>.`:` ⚠ 사흘이 지난 ${out.join(', ')}이(가) <b>썩어서 버렸다</b>.`);if(warn.length)m+=(LANG==='en'?` ⚠ ${warn.join(', ')} <b>starting to smell</b>. Salt or smoke it today. Eaten as is, it could give you food poisoning.`:` ⚠ ${warn.join(', ')}에서 <b>상한 냄새</b>가 나기 시작한다. 오늘 안에 염장하거나 훈연하자. 그냥 먹으면 식중독에 걸릴 수 있다.`);return m}
function ageNote(k){if(!PER.includes(k))return '';syncAge();const b=S.age[k];if(!b.length)return '';const a=S.day-b[0].d;return (LANG==='en'?` · Oldest: got ${a===0?'today':a+(a===1?' day ago':' days ago')}${a>=2?' ⚠ starting to spoil':''}`:` · 가장 오래된 것: ${a===0?'오늘':a+'일 전'} 얻음${a>=2?' ⚠ 상하기 시작했다':''}`)}
function poison(w){S.sick=Math.max(S.sick,10);S.cause='식중독';S.morale=cl(S.morale-5);sfx('hurt');return (LANG==='en'?`⚠ A few hours after eating ${w}, your gut twists and you break into a cold sweat. <b>Food poisoning!</b> Drink often and rest. Rehydration drink helps.`:`⚠ ${w}을(를) 먹고 몇 시간 뒤, 배가 뒤틀리고 식은땀이 흐른다. <b>식중독</b>이다! 물을 자주 마시고 푹 쉬자. 수분 보충액이 있으면 좋다.`)}
const has=(k,n=1)=>(S.inv[k]||0)>=n;
const give=(k,n=1)=>{if(GOT&&n>0)GOT[k]=(GOT[k]||0)+n;if(PER.includes(k)&&n>0){syncAge();S.age[k].push({n,d:S.day})}S.inv[k]=(S.inv[k]||0)+n};
const take=(k,n=1)=>{if(PER.includes(k)&&n>0){syncAge();const b=S.age[k];let r=n;while(r>0&&b.length){const m=Math.min(r,b[0].n);if(S.day-b[0].d>=2)STALE+=m;b[0].n-=m;r-=m;if(!b[0].n)b.shift()}}S.inv[k]=(S.inv[k]||0)-n};
const cont=()=>(S.furn&&S.furn.jars?10:0)+(S.inv.can||0)+(S.inv.bottle||0)+(S.inv.shell||0)+(S.inv.tube||0)+(S.inv.jar||0)*4+(S.inv.pot||0)*3+(S.inv.skin||0)*3;
const space=()=>cont()-(S.inv.rawW||0)-(S.inv.cleanW||0)-(S.inv.saltW||0);
const scoop=()=>has('plank')||has('shell')||has('can')||has('shovel');
const blade=()=>has('knife')||has('steel');
const shoes=()=>has('sandal')||has('boots')||has('moc');const guard=()=>has('boots')||has('moc');const carry=()=>has('basket')||has('backpack');
const rainy=()=>S.weather==='rain'||S.weather==='storm';const lensOK=()=>has('spyglass')&&(S.weather==='clear'||S.weather==='hot')&&S.hour>=9&&S.hour<16;
const roof=()=>(S.shelter&&!S.broken)||S.house||S.camp==='cave';
const shade=()=>(S.shelter&&!S.broken)||S.camp==='grove'||S.camp==='jungle'||S.camp==='cave';
const zOpen=z=>S.zones[z]&&S.zones[z].open;
function hurt(n,c){S.health=cl(S.health-n);if(n>0)S.cause=c}
function list(o){return Object.entries(o).filter(e=>e[1]>0).map(([k,v])=>`<b>${_nm(k)} ${v}</b>`).join(', ')}
function gain(o){for(const k in o)if(o[k]>0)give(k,o[k]);return list(o)}
const SCRAP={beach:()=>chance(.5)?{plank:1}:{fiber:2},grove:()=>({wood:rnd(1,2),husk:1}),dune:()=>({husk:1,fiber:1}),rocks:()=>({stone:rnd(1,2)}),
  jungle:()=>chance(.5)?{rope:1}:{wood:2},hill:()=>({stone:1,husk:1}),stream:()=>({clay:1}),cave:()=>({stone:2}),lagoon:()=>({clam:rnd(1,2)})};
const CAMPPERK={beach:(LANG==='en'?'More debris washes up every day':'매일 잔해가 더 밀려온다'),grove:(LANG==='en'?'Shade: less thirst':'그늘이라 덜 목마르다'),jungle:(LANG==='en'?'Shade: less thirst':'그늘이라 덜 목마르다'),cave:(LANG==='en'?'Keeps off rain and heat, deep sleep, no rats':'비·더위를 막고, 잠이 깊고, 쥐가 없다'),hill:(LANG==='en'?'The whole island is in view':'섬이 한눈에 보인다')};
let TAB_CAMP=()=>{};
const DIGHINT={fresh:(LANG==='en'?'The grass is unusually green':'풀이 유난히 푸르다'),brackish:(LANG==='en'?'It smells of the sea':'바다 냄새가 난다'),dry:(LANG==='en'?'The ground is bone dry':'땅이 바싹 말랐다'),salt:(LANG==='en'?'Right by the sea':'바다 바로 옆')};

/* ---------- 행동 ---------- */
const A=[];
// 지역마다 공통: 구덩이 파기, 물 뜨기, 샅샅이 뒤지기
function zoneCommon(z){
  if(['beach','grove','dune','jungle','hill'].includes(z))A.push({id:'dig_'+z,g:z,at:z,l:'구덩이 파기',sub:()=>S.scouted&&!S.zones[z].dug?DIGHINT[S.zones[z].dig]:'',t:()=>scoop()||has('wshovel')?1:2,e:()=>has('shovel')?10:has('wshovel')?14:22,fx:'dig',an:'dig',
    req:()=>S.zones[z].dug?(S.wells[z]?(LANG==='en'?'Already dug':'이미 팠다'):(LANG==='en'?'No water came up':'물이 안 나왔다')):'',
    run(){const q=S.zones[z].dig;S.zones[z].dug=true;const slow=scoop()?'':(LANG==='en'?' (bare hands: twice as long)':' (맨손으로 파느라 시간이 두 배)');
      if(q==='dry')return (LANG==='en'?'You dig a long way down and hit only hard bedrock. <b>No water.</b>':'한참 파 내려갔지만 단단한 바위층만 나왔다. <b>물이 없다.</b>')+slow;
      S.wells[z]={q,sal:q==='fresh'?.05:1,drawn:0};
      if(q==='fresh'){S.morale=cl(S.morale+10);return (LANG==='en'?'Water seeps up through the sand. A careful taste... <b>not salty!</b> Groundwater.':'모래 사이로 물이 스며 나왔다. 살짝 맛보니... <b>짜지 않다!</b> 지하수다.')+slow}
      return (q==='salt'?(LANG==='en'?'Water pools, but it\'s salty. Too close to the sea.':'물이 고였지만 짜다. 바다와 너무 가깝다.'):(LANG==='en'?'Water seeps in, but it\'s <b>brackish</b>. Seawater is mixing in.':'물이 스며 나오지만 <b>찝찔하다.</b> 바닷물이 섞여 있다.'))+slow}});
  A.push({id:'draw_'+z,g:z,at:z,l:'물 뜨기',t:1,e:5,fx:'scoop',an:'dig',hide:()=>!S.wells[z],
    req:()=>!S.wells[z]?'':cont()===0?(LANG==='en'?'Nothing to hold water':'담을 그릇이 없다'):space()<=0?(LANG==='en'?'All your containers are full':'그릇이 다 찼다'):'',
    run(){const w=S.wells[z],cap=S.wellUp?6:3,n=Math.min(space(),cap);
      if(w.q==='spring'){give('cleanW',n);return (LANG==='en'?`You fill <b>${n}</b> bowls from the rock spring. Cold and clear.`:`바위틈 샘물을 <b>${n}</b>그릇 받았다. 차고 맑다.`)}
      if(w.q!=='fresh'){give('saltW',n);return (LANG==='en'?`You scoop <b>${n} bowls of salt water</b>. Not for drinking.`:`<b>짠물 ${n}</b>그릇을 떴다. 이건 마실 물이 아니다.`)}
      w.drawn+=n;if(w.drawn>(S.wellUp?12:4))w.sal=Math.min(1,w.sal+.25);
      if(w.sal>.5){give('saltW',n);return (LANG==='en'?`The water turns brackish. You drew too much and seawater is seeping up. <b>${n} bowls of salt water</b>.`:`물맛이 찝찔해졌다. 너무 많이 퍼냈더니 바닷물이 섞여 올라온다. <b>짠물 ${n}</b>그릇.`)}
      give('rawW',n);return (LANG==='en'?`You scoop <b>${n}</b> bowls of clear-looking water. Safe to drink as is... or should you boil it?`:`맑아 보이는 물 <b>${n}</b>그릇을 떴다. 그냥 마셔도 될까... 아니면 끓여야 할까.`)}});
  A.push({id:'camp_'+z,g:z,at:z,l:'여기에 야영지 만들기',sub:()=>CAMPPERK[z]||'',t:1,e:0,fx:'build',an:'craft',hide:()=>!!S.camp,req:()=>'',
    run(){S.camp=z;const c=G.P[z],L=Math.hypot(c[0],c[1])||1;G.P.camp=z==='hill'?[c[0]+2.5,c[1]+2.5]:[c[0]-c[0]/L*3.2,c[1]-c[1]/L*3.2];if(typeof placeCamp3D==='function')placeCamp3D();
      if(z==='hill')S.scouted=true;S.morale=cl(S.morale+10);TAB_CAMP();
      return (LANG==='en'?`You ring stones for a fire on the <b>${znL(z)}</b> and flatten a sleeping spot. This is your <b>camp</b> now.`:`<b>${_zn(z)}</b>에 돌을 둥글게 놓아 불 자리를 만들고, 잠자리를 다졌다. 이제 여기가 <b>야영지</b>다.`)+(CAMPPERK[z]?` (${CAMPPERK[z]})`:'')}});
  A.push({id:'seek_'+z,g:z,at:z,l:'샅샅이 뒤지기',sub:()=>S.scouted&&S.zones[z].finds.length?(LANG==='en'?'Something glints':'반짝이는 게 보인다'):'',t:1,e:()=>shoes()?5:8,fx:'search',an:'search',
    req:()=>!S.zones[z].finds.length&&S.zones[z].searched>=2?(LANG==='en'?'Nothing more to find here':'더 찾을 게 없어 보인다'):'',
    run(){const Z=S.zones[z];Z.searched++;
      if(Z.finds.length&&chance(S.scouted?.9:.65)){const k=Z.finds.shift();S._z=z;sfx('pickup');return BONUS[k].get()}
      const g=chance(.4)?gain(SCRAP[z]()):'';
      return (Z.finds.length?(LANG==='en'?'You found nothing hidden. Still, you can\'t shake the feeling something is here.':'숨은 건 못 찾았다. 그래도 뭔가 있을 것만 같은 느낌이다.'):(LANG==='en'?'Nothing special.':'특별한 건 없었다.'))+(g?(LANG==='en'?` But you picked up something useful: ${g}.`:` 대신 쓸 만한 걸 주웠다: ${g}.`):'')}});
}
A.push(
 {id:'search',g:'beach',at:'beach',l:'밀려온 잔해 뒤지기',t:1,e:8,fx:'search',an:'search',
  req:()=>S.debris>0?'':(LANG==='en'?'Nothing new has washed up. Try tomorrow':'더 밀려온 게 없다. 내일 다시'),
  run(){const got={};const n=rnd(1,2);const pool=[['plank',34],['rope',8],['cloth',12],['nail',8],['can',7],['bottle',9],['',22]];
    for(let i=0;i<n&&S.debris>0;i++){S.debris--;S.searches++;let it='';
      if(!S.foundCan&&S.searches>=3)it='can';else{let r=R()*100;for(const[k,w]of pool){if((r-=w)<0){it=k;break}}}
      if(it==='can')S.foundCan=true;if(it)got[it]=(got[it]||0)+(it==='plank'?rnd(1,2):1)}
    const s=gain(got);return s?(LANG==='en'?`You dig through the broken hull and salvage: ${s}.`:`부서진 배 조각 사이를 뒤져 건졌다: ${s}.`)+(got.can?(LANG==='en'?' A tin can! You can boil water in it.':' 깡통이다! 물을 끓일 수 있겠다.'):''):(LANG==='en'?'Nothing useful. Just soggy wood scraps.':'쓸 만한 건 없었다. 젖은 나무 부스러기뿐.')}},
 {id:'clam',g:'beach',at:'beach',l:'조개 캐기',t:1,e:10,fx:'dig',an:'dig',req:()=>'',
  run(){const n=rnd(2,4)+(carry()?2:0);give('clam',n);return (LANG==='en'?`You dig the wet sand and find <b>${n} raw clams</b>.`:`젖은 모래를 파서 <b>날조개 ${n}</b>개를 캤다.`)}},
 {id:'fish',g:'beach',at:'trap',l:'바다 낚시',t:1,e:14,fx:'splash',an:'fish',req:()=>has('rod')||(has('spear')||has('bspear'))?'':(LANG==='en'?'You need a spear or a fishing rod':'작살이나 낚싯대가 필요하다'),
  run(){const p=(has('rod')?.65:.4)+(has('net')?.15:0)+(has('lure')&&has('rod')?.12:0)+(S.raft?.15:0);if(mg(p)){const n=(has('rod')&&chance(.4)?2:1)+(S.raft&&chance(.5)?1:0)+(S._mgQ>.6?1:0);give('fish',n);S.morale=cl(S.morale+3);return (LANG==='en'?`You catch <b>${n} raw fish</b> in the surf!`:`파도 사이에서 <b>날생선 ${n}</b>마리를 잡았다!`)}return (LANG==='en'?'The fish keep slipping away.':'물고기가 번번이 빠져나갔다.')}},
 {id:'trap',g:'beach',at:'trap',l:'물고기 덫 놓기',sub:(LANG==='en'?'2 rope · 4 firewood':'밧줄 2 · 장작 4'),t:1,e:12,fx:'build',an:'craft',
  req:()=>S.trap?(LANG==='en'?'Already have one':'이미 있다'):(!has('rope',2)||!has('wood',4))?(LANG==='en'?'Needs 2 rope, 4 firewood':'밧줄 2, 장작 4 필요'):'',
  run(){take('rope',2);take('wood',4);S.trap=true;S.morale=cl(S.morale+6);return (LANG==='en'?'You drive stakes into the shallows and lash them with rope into a <b>fish trap</b>. Check it every morning.':'물가에 막대를 박고 밧줄로 엮어 <b>물고기 덫</b>을 놓았다. 아침마다 확인하자.')}},
 {id:'climb',g:'grove',at:'grove',l:'코코넛 따기',t:1,e:14,fx:'climb',an:'climb',req:()=>S.coconuts>0?'':(LANG==='en'?'No coconuts worth picking':'딸 만한 코코넛이 없다'),
  run(){const n=Math.min(S.coconuts,rnd(2,3)+(carry()?1:0)+(has('ladder')?1:0));S.coconuts-=n;give('coconut',n);
    if(!has('ladder')&&chance(.07)){hurt(10,'추락');sfx('hurt');return (LANG==='en'?`You knocked down <b>${n}</b> coconuts, but slipped and fell on the way down.`:`코코넛 <b>${n}</b>개를 땄지만, 내려오다 미끄러져 떨어졌다.`)}return (LANG==='en'?`You hug the rough trunk, climb up and knock down <b>${n} coconuts</b>.`:`거친 줄기를 끌어안고 올라가 <b>코코넛 ${n}</b>개를 떨어뜨렸다.`)+(!blade()&&!has('hammer')&&!S.hCoco?(S.hCoco=1,(LANG==='en'?' <i>Note to self: crack them with a knife or stone and the shell becomes a water bowl. If it can wait, eat them after you\'ve made a knife.</i>':' <i>수첩 생각: 칼이나 돌망치로 깨면 껍데기가 물그릇이 된다. 급하지 않으면 칼을 만든 뒤에 먹자.</i>')):'')}},
 {id:'twig',g:'grove',at:'grove',l:'마른 가지 줍기',t:1,e:8,fx:'snap',an:'search',req:()=>'',
  run(){return (LANG==='en'?`You snap up fallen dry branches. ${gain({wood:rnd(2,3),husk:chance(.35)?1:0})}`:`떨어진 마른 가지를 꺾어 모았다. ${gain({wood:rnd(2,3),husk:chance(.35)?1:0})}`)}},
 {id:'chop',g:'grove',at:'grove',l:'나무 베기',t:1,e:()=>has('axe')?10:18,fx:'chop',an:'chop',req:()=>has('axe')||blade()?'':(LANG==='en'?'You need a stone knife or an axe':'돌칼이나 도끼가 필요하다'),
  run(){const o=has('axe')?{wood:rnd(6,8),leaf:3}:{wood:rnd(3,5),leaf:2};return (LANG==='en'?`You chop the tree down ${has('axe')?'with the hand axe':'with your knife'}. ${gain(o)}`:`${has('axe')?'손도끼로':'칼로'} 나무를 찍어 넘겼다. ${gain(o)}`)}},
 {id:'leaf',g:'grove',at:'grove',l:'야자잎·섬유 모으기',t:1,e:8,fx:'rustle',an:'search',req:()=>'',
  run(){const o={leaf:3,fiber:has('steel')?5:blade()?rnd(3,4):rnd(1,2),husk:1};return (LANG==='en'?`You tear off palm fronds and strip fiber from the stems. ${gain(o)}`:`야자잎을 뜯고 줄기 섬유를 벗겨냈다. ${gain(o)}`)}},
 {id:'stone',g:'rocks',at:'rocks',l:'돌 줍기',t:1,e:8,fx:'clack',an:'search',req:()=>'',
  run(){const n=rnd(2,4);give('stone',n);return (LANG==='en'?`You pick out stones that could take an edge: <b>${n} stones</b>.`:`날이 설 만한 돌을 골라 <b>돌 ${n}</b>개를 주웠다.`)}},
 {id:'knife',g:'rocks',at:'rocks',l:'돌칼 만들기',sub:(LANG==='en'?'2 stones':'돌 2'),t:1,e:3,fx:'knap',an:'craft',req:()=>blade()?(LANG==='en'?'Already have one':'이미 있다'):has('stone',2)?'':(LANG==='en'?'Needs 2 stones':'돌 2개 필요'),
  run(){take('stone',2);give('knife');S.morale=cl(S.morale+6);if(chance(.3)){hurt(4,'베인 상처');return (LANG==='en'?'You knap stone against stone to raise an edge. <b>Stone knife</b> done! You nicked a finger.':'돌끼리 내리쳐 날을 세웠다. <b>돌칼</b> 완성! 손가락을 조금 베였다.')}return (LANG==='en'?'You knap stone against stone to raise an edge. <b>Stone knife</b> done!':'돌끼리 내리쳐 날을 세웠다. <b>돌칼</b> 완성!')}},
 {id:'crab',g:'rocks',at:'rocks',l:'바위틈 게 잡기',t:1,e:12,fx:'clack',an:'search',req:()=>'',
  run(){if(chance(has('hammer')?.8:.55)){const n=rnd(1,2);give('clam',n*2);return (LANG==='en'?`You reach into the rocks and grab <b>${n}</b> crabs. (Roast them like clams.)`:`바위틈에 손을 넣어 게 <b>${n}</b>마리를 잡았다. (날조개처럼 구워 먹자)`)}hurt(3,'게에게 물림');return (LANG==='en'?'A crab clamps onto your finger and scuttles off. Ouch!':'게가 손가락을 꽉 물고 도망갔다. 아야!')}},
 {id:'vine',g:'jungle',at:'jungle',l:'덩굴 걷기',t:1,e:12,fx:'rustle',an:'search',req:()=>'',
  run(){const n=rnd(1,2);give('rope',n);return (LANG==='en'?`You strip tough vines off the trees: <b>${n} rope</b>, ready to use without twisting.`:`나무를 감은 질긴 덩굴을 걷어냈다. 꼬지 않아도 바로 쓸 수 있는 <b>밧줄 ${n}</b>.`)}},
 {id:'chopJ',g:'jungle',at:'jungle',l:'단단한 나무 베기',t:1,e:()=>has('axe')?12:20,fx:'chop',an:'chop',req:()=>has('axe')||blade()?'':(LANG==='en'?'You need a knife or an axe':'칼이나 도끼가 필요하다'),
  run(){return (LANG==='en'?`You fell hard jungle wood. ${gain(has('axe')?{wood:rnd(7,9)}:{wood:rnd(4,6)})}`:`정글의 단단한 나무를 베었다. ${gain(has('axe')?{wood:rnd(7,9)}:{wood:rnd(4,6)})}`)}},
 {id:'banana',g:'jungle',at:'jungle',l:'바나나 따기',t:1,e:8,fx:'rustle',an:'climb',hide:()=>!S.banana&&!S.bananaFound,req:()=>S.banana>0?'':(LANG==='en'?'Wait until they ripen':'다 익을 때까지 기다리자'),
  run(){S.bananaFound=true;const n=Math.min(S.banana,rnd(2,3)+(carry()?1:0));S.banana-=n;give('banana',n);return (LANG==='en'?`You pick <b>${n} bunches of ripe bananas</b>.`:`노랗게 익은 <b>바나나 ${n}</b>송이를 땄다.`)}},
 {id:'bambooJ',g:'jungle',at:'jungle',l:'대나무 베기',t:1,e:10,fx:'chop',an:'chop',hide:()=>S.bamboo!=='jungle',req:()=>blade()||has('axe')?'':(LANG==='en'?'You need a knife':'칼이 필요하다'),
  run(){give('bamboo',3);return (LANG==='en'?'You cut <b>3 hollow bamboo</b> stalks.':'속이 빈 <b>대나무 3</b>대를 베었다.')}},
 {id:'drawS',g:'stream',at:'stream',l:'개울물 뜨기',t:1,e:5,fx:'scoop',an:'dig',req:()=>cont()===0?(LANG==='en'?'Nothing to hold water':'담을 그릇이 없다'):space()<=0?(LANG==='en'?'All your containers are full':'그릇이 다 찼다'):'',
  run(){const n=Math.min(space(),S.wellUp?6:4);give('rawW',n);return (LANG==='en'?`You scoop <b>${n}</b> bowls of running stream water. Animals drink here too, so boil it to be safe.`:`흐르는 개울물 <b>${n}</b>그릇을 떴다. 짐승도 마시는 물이니 끓여야 안전하다.`)}},
 {id:'clay',g:'stream',at:'stream',l:'진흙 캐기',t:1,e:12,fx:'dig',an:'dig',req:()=>'',
  run(){const n=rnd(2,3);give('clay',n);return (LANG==='en'?`You scoop up <b>${n} lumps of sticky clay</b> from the bank.`:`물가의 끈적한 <b>진흙 ${n}</b>덩이를 퍼 담았다.`)}},
 {id:'bambooS',g:'stream',at:'stream',l:'대나무 베기',t:1,e:10,fx:'chop',an:'chop',hide:()=>S.bamboo!=='stream',req:()=>blade()||has('axe')?'':(LANG==='en'?'You need a knife':'칼이 필요하다'),
  run(){give('bamboo',3);return (LANG==='en'?'You cut <b>3 bamboo</b> stalks by the stream.':'개울가에서 <b>대나무 3</b>대를 베었다.')}},
 {id:'scout',g:'hill',at:'hill',l:'섬 둘러보기',t:1,e:6,fx:'rest',an:'rest',req:()=>S.scouted?(LANG==='en'?'Already surveyed':'이미 둘러봤다'):'',
  run(){S.scouted=true;S.morale=cl(S.morale+8);return (LANG==='en'?'From the hilltop you look out over the whole island. Lush green patches, dry patches, and <b>a few spots that glint</b>. (Now you can see hints for digging and searching.)':'언덕 꼭대기에서 섬 전체를 내려다봤다. 풀빛이 짙은 곳, 메마른 곳, 그리고 <b>무언가 반짝이는 곳들</b>이 눈에 들어온다. (구덩이 파기·뒤지기에 힌트가 보인다)')}},
 {id:'herbs',g:'grove',at:()=>S.herbs||'grove',l:'알로에 자르기',t:1,e:6,fx:'rustle',an:'search',hide:()=>!S.herbs,grp:()=>S.herbs,req:()=>'',run(){give('herb',2);return (LANG==='en'?`You cut 2 <b>aloe</b> leaves at the ${znL(S.herbs)}.`:`${_zn(S.herbs)}에서 <b>알로에</b> 잎 2장을 잘랐다.`)}},
 {id:'bird',g:'hill',at:'hill',l:'새알 줍기',t:1,e:10,fx:'climb',an:'climb',req:()=>S.birdEggs>0?'':(LANG==='en'?'The nest is empty':'둥지가 비었다'),
  run(){const n=Math.min(S.birdEggs,rnd(1,2));S.birdEggs-=n;give('egg',n);return (LANG==='en'?`You take <b>${n} eggs</b> from a nest in the rocks. The mother bird circles overhead.`:`바위 틈 둥지에서 <b>알 ${n}</b>개를 꺼냈다. 어미 새가 머리 위에서 빙빙 돈다.`)}},
 {id:'caveRest',g:'cave',at:'cave',l:'동굴에서 쉬기',t:1,e:0,fx:'rest',an:'rest',req:()=>'',
  run(){S.energy=cl(S.energy+32);if(S.temp>37.3)S.temp-=1;if(S.sick>0)S.sick=Math.max(0,S.sick-3);return (LANG==='en'?'You lie down in the cool cave and your sweat dries. A good rest.':'서늘한 동굴 안에 누우니 땀이 식는다. 푹 쉬었다.')}},
 {id:'fishL',g:'lagoon',at:'lagoon',l:'석호 낚시',t:1,e:12,fx:'splash',an:'fish',req:()=>'',
  run(){const p=Math.min(.95,(has('rod')?.85:(has('spear')||has('bspear'))?.65:.3)+(has('net')?.15:0)+(has('lure')&&has('rod')?.1:0));if(mg(p)){const n=(chance(.45)?2:1)+(S._mgQ>.6?1:0);give('fish',n);S.morale=cl(S.morale+3);return (LANG==='en'?`<b>${n} raw fish</b> from the calm lagoon!`:`잔잔한 석호에서 <b>날생선 ${n}</b>마리!`)+((has('spear')||has('bspear'))||has('rod')?'':(LANG==='en'?' You herded them in with your bare hands.':' 맨손으로 몰아 잡았다.'))}return (has('spear')||has('bspear'))||has('rod')?(LANG==='en'?'So close. It got away.':'아깝게 놓쳤다.'):(LANG==='en'?'Bare hands just don\'t work. If only you had a spear or a rod...':'맨손으로는 역시 어렵다. 작살이나 낚싯대가 있으면...')}},
 {id:'clamL',g:'lagoon',at:'lagoon',l:'조개 줍기',t:1,e:8,fx:'dig',an:'dig',req:()=>'',
  run(){const n=rnd(3,6)+(carry()?2:0);give('clam',n);return (LANG==='en'?`You gather <b>${n} raw clams</b> from the shallow lagoon floor.`:`얕은 석호 바닥에서 <b>날조개 ${n}</b>개를 주웠다.`)}},
 // 야영지
 {id:'rope',g:'camp',at:'camp',l:'밧줄 꼬기',sub:(LANG==='en'?'3 fiber':'섬유 3'),t:1,e:2,fx:'rope',an:'craft',req:()=>has('fiber',3)?'':(LANG==='en'?'Needs 3 fiber':'섬유 3 필요'),
  run(){take('fiber',3);give('rope');return (LANG==='en'?'You roll the fiber on your thigh into a twist. <b>1 rope</b>.':'섬유를 허벅지에 대고 비벼 꼬았다. <b>밧줄 1</b>.')}},
 {id:'bow',g:'camp',at:'camp',l:'활비비 만들기',sub:(LANG==='en'?'Knife · 1 rope · 2 firewood':'칼 · 밧줄 1 · 장작 2'),t:1,e:3,fx:'knap',an:'craft',
  req:()=>has('bowdrill')?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):(!has('rope')||!has('wood',2))?(LANG==='en'?'Needs 1 rope, 2 firewood':'밧줄 1, 장작 2 필요'):'',
  run(){take('rope');take('wood',2);give('bowdrill');S.morale=cl(S.morale+5);return (LANG==='en'?'You string rope on a bent branch for a bow, then carve a spindle and a fireboard. <b>Bow drill</b> done.':'휘어진 가지에 밧줄을 걸어 활을 만들고, 막대와 받침판을 깎았다. <b>활비비</b> 완성.')}},
 {id:'fire',g:'camp',at:'camp',l:'불 피우기',sub:()=>has('match')?(LANG==='en'?`${S.inv.match} matches`:`성냥 ${S.inv.match}개`):lensOK()?(LANG==='en'?'Spyglass lens · 1 tinder · 2 firewood':'망원경 렌즈 · 부싯깃 1 · 장작 2'):(LANG==='en'?'Bow drill · 1 tinder · 2 firewood':'활비비 · 부싯깃 1 · 장작 2'),t:1,e:()=>has('match')?2:lensOK()?4:14,fx:()=>has('match')||lensOK()?'':'rub',an:()=>has('match')||lensOK()?'craft':'rub',
  req:()=>S.fire>0?(LANG==='en'?'The fire is burning':'불이 타고 있다'):has('match')?(has('wood',2)?'':(LANG==='en'?'Needs 2 firewood':'장작 2 필요')):!has('bowdrill')&&!lensOK()?(has('spyglass')?(LANG==='en'?'The spyglass lens only lights a fire in bright sun (9 AM to 4 PM). Right now you need a bow drill or a match':'망원경 렌즈는 해가 쨍한 낮(9~16시)에만 불을 붙인다. 지금은 활비비나 성냥 필요'):(LANG==='en'?'Needs a bow drill or a match':'활비비나 성냥 필요')):!has('husk')?(LANG==='en'?'Needs tinder (coconut husk, dry branches)':'부싯깃 필요 (코코넛 껍질, 마른 가지)'):!has('wood',2)?(LANG==='en'?'Needs 2 firewood':'장작 2 필요'):'',
  run(){if(has('match')){take('match');take('wood',2);S.fire=8;S.fireEver=true;this.after='ignite';return (LANG==='en'?'You strike a match. A hiss, and the fire catches at once. <b>The power of civilization!</b>':'성냥을 긋자 "칙" 소리와 함께 단번에 불이 붙었다. <b>문명의 힘!</b>')}
    if(lensOK()){take('husk');if(chance(.85)){take('wood',2);S.fire=8;S.fireEver=true;S.morale=cl(S.morale+10);this.after='ignite';return (LANG==='en'?'You take out the spyglass\'s front lens and focus the sunlight on one point of tinder. White smoke rises, then <b>a flame blooms!</b> With sun, a convex lens is a match.':'망원경 앞쪽 렌즈를 빼 햇빛을 부싯깃 한 점에 모았다. 하얀 연기가 오르더니 <b>불꽃이 피어났다!</b> 볼록렌즈는 해만 있으면 성냥이다.')}return (LANG==='en'?'While you focus the lens, a cloud covers the sun. The tinder only scorches.':'렌즈 초점을 맞추는 사이 구름이 해를 가렸다. 부싯깃만 그을렸다.')}
    take('husk');let p=Math.min(.95,.3+S.skill*.1+(has('flint')&&blade()?.35:0));if(rainy()&&!roof())p*=.25;if(S.energy<30)p*=.6;S.skill++;
    if(chance(p)){take('wood',2);S.fire=8;S.fireEver=true;S.morale=cl(S.morale+10);this.after='ignite';return (LANG==='en'?'You spin until your palms burn and a red ember forms in the black dust. You blow gently... <b>Fire!</b>':'손바닥이 화끈거릴 만큼 문지르자 검은 가루 속에 빨간 불씨가 생겼다. 살살 불자... <b>불이 붙었다!</b>')}
    this.after='fizz';S.morale=cl(S.morale-3);return pickOne([(LANG==='en'?'Only smoke, and then it dies.':'연기만 피어오르다 사그라들었다.'),(LANG==='en'?'An ember formed, but the tinder was damp and it went out.':'불씨가 생겼지만 부싯깃이 눅눅해 꺼져버렸다.'),(LANG==='en'?'The bowstring snapped loose. Try again.':'활줄이 튕겨 나갔다. 다시 해보자.')])+(rainy()&&!roof()?(LANG==='en'?' The rain makes it harder.':' 비 때문에 더 어렵다.'):(LANG==='en'?` (getting the knack: ${S.skill})`:` (손에 익는 중: ${S.skill})`))}},
 {id:'boil',g:'camp',at:'camp',l:'물 끓이기',sub:()=>(LANG==='en'?`${3+(S.inv.jar||0)*3+(has('pot')?3:0)} bowls at a time`:`한 번에 ${3+(S.inv.jar||0)*3+(has('pot')?3:0)}그릇`),t:1,e:4,fx:'boil',an:'craft',
  req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('can')&&!has('jar')&&!has('pot')?(LANG==='en'?'Needs a tin can or jar to boil in':'끓일 깡통이나 항아리가 필요하다'):!has('rawW')?(has('saltW')?(LANG==='en'?'Salt water is still salty boiled (distilling is separate)':'짠물은 끓여도 짜다 (증류는 따로)'):(LANG==='en'?'No water to boil':'끓일 물이 없다')):'',
  run(){const n=Math.min(3+(S.inv.jar||0)*3+(has('pot')?3:0),S.inv.rawW);take('rawW',n);give('cleanW',n);return (LANG==='en'?`You pour water into the ${has('jar')?'jar':'can'} and bring it to a rolling boil. <b>${n} bowls of boiled water</b>.`:`${has('jar')?'항아리':'깡통'}에 물을 붓고 보글보글 끓였다. <b>끓인 물 ${n}</b>그릇.`)}},
 {id:'cook',g:'camp',at:'camp',l:'음식 굽기',t:1,e:3,fx:'sizzle',an:'craft',
  req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):(!has('fish')&&!has('clam')&&!has('egg')&&!has('meat')&&!has('bmeat')&&!has('bird'))?(LANG==='en'?'Nothing to roast':'구울 게 없다'):'',
  run(){const got={};STALE=0;for(const k in CK){const v=S.inv[k]||0;if(v>0){take(k,v);got[CK[k]]=v}}const bad=STALE;if(bad)S.taint=(S.taint||0)+bad;const gl=gain(got);
    return (LANG==='en'?`You set it over the fire and it sizzles. ${gl}.`:`불 위에 올려 지글지글 구웠다. ${gl}.`)+(bad?(LANG==='en'?' ⚠ Some of it smelled off. Cooking does not remove the poison in spoiled food.':' ⚠ 상한 냄새가 나는 것도 섞여 있었다. 익혀도 상한 음식의 독은 남는다.'):'')+(S.smoker?(LANG==='en'?' On the smoking rack it won\'t spoil overnight.':' 훈제대 위에 올려 두니 밤새 상하지 않는다.'):'')}},
 {id:'spear',g:'camp',at:'camp',l:'작살 만들기',sub:(LANG==='en'?'Knife · 1 firewood':'칼 · 장작 1'),t:1,e:2,fx:'knap',an:'craft',req:()=>(has('spear')||has('bspear'))?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):!has('wood')?(LANG==='en'?'Needs 1 firewood':'장작 1 필요'):'',
  run(){take('wood');give('spear');return (LANG==='en'?'You whittle the end of a long pole to a sharp point. <b>Spear</b> done.':'긴 막대 끝을 날카롭게 깎았다. <b>작살</b> 완성.')}},
 {id:'rod',g:'camp',at:'camp',l:'낚싯대 만들기',sub:(LANG==='en'?'Fishhook · 1 rope · 1 bamboo or firewood':'낚싯바늘 · 밧줄 1 · 대나무나 장작 1'),t:1,e:2,fx:'rope',an:'craft',hide:()=>!has('hook')&&!has('rod'),
  req:()=>has('rod')?(LANG==='en'?'Already have one':'이미 있다'):!has('rope')?(LANG==='en'?'Needs rope':'밧줄 필요'):!has('bamboo')&&!has('wood')?(LANG==='en'?'Needs bamboo or firewood':'대나무나 장작 필요'):'',
  run(){take('hook');take('rope');has('bamboo')?take('bamboo'):take('wood');give('rod');S.morale=cl(S.morale+6);return (LANG==='en'?'You tie line to the fishhook and make a <b>fishing rod</b>. Now the fish will bite.':'낚싯바늘에 줄을 묶어 <b>낚싯대</b>를 만들었다. 이제 고기가 잘 잡히겠다.')}},
 {id:'axeC',g:'camp',at:'camp',l:'돌도끼 만들기',sub:(LANG==='en'?'Knife · 2 stones · 1 firewood · 1 rope':'칼 · 돌 2 · 장작 1 · 밧줄 1'),t:1,e:10,fx:'knap',an:'craft',
  req:()=>has('axe')?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):(!has('stone',2)||!has('wood')||!has('rope'))?(LANG==='en'?'Needs 2 stones, 1 firewood, 1 rope':'돌 2, 장작 1, 밧줄 1 필요'):'',
  run(){take('stone',2);take('wood');take('rope');give('axe');return (LANG==='en'?'You grind a flat stone and lash it tight to a handle. <b>Stone axe</b> done. Felling trees gets easier.':'넓적한 돌을 갈아 자루에 꽁꽁 묶었다. <b>돌도끼</b> 완성. 나무 베기가 수월해진다.')}},
 {id:'hearth',g:'camp',at:'camp',l:'화덕 쌓기',sub:(LANG==='en'?'6 stones · sturdier with clay':'돌 6 · 진흙 있으면 더 튼튼'),t:1,e:16,fx:'build',an:'craft',
  req:()=>S.hearth?(LANG==='en'?'Already have one':'이미 있다'):!has('stone',6)?(LANG==='en'?'Needs 6 stones':'돌 6 필요'):'',
  run(){take('stone',6);if(has('clay',2))take('clay',2);S.hearth=true;S.morale=cl(S.morale+8);return (LANG==='en'?'You stack stones in a ring to build a <b>hearth</b>. The fire burns slowly and embers stay alive all night. No more lighting a new fire every day! Even if it goes out, within half a day you can revive the embers with just tinder.':'돌을 둥글게 쌓아 <b>화덕</b>을 만들었다. 불이 천천히 타고, 밤새 잿불이 살아 있다. 매일 불을 새로 피울 필요가 없다! 불이 꺼져도 반나절 안이면 부싯깃만으로 잿불을 살릴 수 있다.')}},
 {id:'jar',g:'camp',at:'camp',l:'진흙 항아리 굽기',sub:()=>(LANG==='en'?`3 clay · fire (have ${S.inv.jar||0})`:`진흙 3 · 불 (지금 ${S.inv.jar||0}개)`),t:1,e:10,fx:'build',an:'craft',hide:()=>!has('clay')&&!has('jar'),
  req:()=>(S.inv.jar||0)>=3?(LANG==='en'?'You have enough':'충분하다'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('clay',3)?(LANG==='en'?'Needs 3 clay':'진흙 3 필요'):'',
  run(){take('clay',3);give('jar');return (LANG==='en'?'You shape clay and fire it hard beside the flames. A <b>clay jar</b>! It holds four bowls of water and lets you boil more at once.':'진흙을 빚어 불 옆에서 단단하게 구웠다. <b>진흙 항아리</b>! 물을 네 그릇이나 담고, 한 번에 더 많이 끓일 수 있다.')}},
 {id:'tube',g:'camp',at:'camp',l:'대나무 물통 만들기',sub:(LANG==='en'?'1 bamboo → 2 canteens':'대나무 1 → 통 2'),t:1,e:2,fx:'knap',an:'craft',hide:()=>!has('bamboo')&&!has('tube'),
  req:()=>!has('bamboo')?(LANG==='en'?'Needs bamboo':'대나무 필요'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):'',run(){take('bamboo');give('tube',2);return (LANG==='en'?'You cut between the joints to make <b>2 bamboo canteens</b>.':'마디를 살려 잘라 <b>대나무 물통 2</b>개를 만들었다.')}},
 {id:'smoker',g:'camp',at:'camp',l:'훈제대 만들기',sub:(LANG==='en'?'4 firewood · 1 rope':'장작 4 · 밧줄 1'),t:1,e:12,fx:'build',an:'craft',
  req:()=>S.smoker?(LANG==='en'?'Already have one':'이미 있다'):(!has('wood',4)||!has('rope'))?(LANG==='en'?'Needs 4 firewood, 1 rope':'장작 4, 밧줄 1 필요'):'',
  run(){take('wood',4);take('rope');S.smoker=true;return (LANG==='en'?'You weave a rack over the fire: a <b>smoking rack</b>. You cook more at once, and it won\'t spoil overnight.':'불 위에 선반을 엮어 <b>훈제대</b>를 세웠다. 구운 음식이 더 많아지고, 하룻밤 새 상하지 않는다.')}},
 {id:'catch',g:'camp',at:'camp',l:'빗물받이 만들기',sub:(LANG==='en'?'Cloth or tarp · 2 firewood':'천이나 방수포 · 장작 2'),t:1,e:8,fx:'build',an:'craft',
  req:()=>S.catcher?(LANG==='en'?'Already have one':'이미 있다'):(!(has('cloth')||has('tarp'))||!has('wood',2))?(LANG==='en'?'Needs 1 cloth (or tarp), 2 firewood':'천(또는 방수포) 1, 장작 2 필요'):'',
  run(){if(has('tarp')){take('tarp');S.bigCatch=true}else take('cloth');take('wood',2);S.catcher=true;return (LANG==='en'?'You stretch cloth between four poles and tie it down. <b>Rain catcher</b> done. When it rains, clean water collects.':'막대 네 개에 천을 펼쳐 묶었다. <b>빗물받이</b> 완성. 비가 오면 깨끗한 물이 모인다.')}},
 {id:'gutter',g:'camp',at:'camp',l:'대나무 홈통 잇기',sub:(LANG==='en'?'2 bamboo · rain catcher':'대나무 2 · 빗물받이'),t:1,e:10,fx:'build',an:'craft',hide:()=>!has('bamboo')&&!S.gutter,
  req:()=>S.gutter?(LANG==='en'?'Already have one':'이미 있다'):!S.catcher?(LANG==='en'?'Build a rain catcher first':'빗물받이 먼저'):!has('bamboo',2)?(LANG==='en'?'Needs 2 bamboo':'대나무 2 필요'):'',
  run(){take('bamboo',2);S.gutter=true;return (LANG==='en'?'You join split bamboo into a <b>gutter</b>. When it rains, you collect several times more water.':'반으로 쪼갠 대나무를 이어 <b>홈통</b>을 달았다. 비가 오면 물이 몇 배로 모인다.')}},
 {id:'wellUp',g:'camp',at:'camp',l:'우물 돌로 다지기',sub:(LANG==='en'?'2 planks · 3 stones · freshwater pit':'판자 2 · 돌 3 · 민물 구덩이'),t:2,e:20,fx:'dig',an:'dig',
  req:()=>S.wellUp?(LANG==='en'?'Already done':'이미 했다'):!Object.values(S.wells).some(w=>w.q==='fresh')?(LANG==='en'?'You need a freshwater pit first':'민물 구덩이가 있어야 한다'):(!has('plank',2)||!has('stone',3))?(LANG==='en'?'Needs 2 planks, 3 stones':'판자 2, 돌 3 필요'):'',
  run(){take('plank',2);take('stone',3);S.wellUp=true;S.morale=cl(S.morale+8);return (LANG==='en'?'You line the pit with stones and lay a plank cover on top. A <b>stone well</b>! You can draw more at once without it turning salty.':'구덩이 벽을 돌로 쌓고 판자 덮개를 얹었다. <b>돌우물</b>! 한 번에 더 많이 떠도 물이 짜지지 않는다.')}},
 {id:'hut',g:'camp',at:'camp',hide:()=>S.camp==='cave',l:'움막 짓기',sub:()=>(has('tarp')?(LANG==='en'?'3 firewood · tarp · 1 rope (quick build)':'장작 3 · 방수포 · 밧줄 1 (빨리 짓는다)'):(LANG==='en'?'6 firewood · 8 fronds · 1 rope':'장작 6 · 야자잎 8 · 밧줄 1'))+(has('nail',4)?(LANG==='en'?' · 4 nails (sturdy)':' · 못 4 (튼튼하게)'):''),t:2,e:()=>has('tarp')?18:30,fx:'build',an:'chop',
  req:()=>S.shelter?(LANG==='en'?'Already have one':'이미 있다'):(!has('wood',has('tarp')?3:6)||!has('rope')||!(has('tarp')||has('leaf',8)))?(has('tarp')?(LANG==='en'?'Needs 3 firewood, 1 rope':'장작 3, 밧줄 1 필요'):(LANG==='en'?'Needs 6 firewood, 8 fronds, 1 rope':'장작 6, 야자잎 8, 밧줄 1 필요')):'',
  run(){take('wood',has('tarp')?3:6);take('rope');if(has('tarp')){take('tarp');S.tarpRoof=true}else{take('leaf',8);S.tarpRoof=false}S.shelter=true;S.morale=cl(S.morale+15);if(has('nail',4)){take('nail',4);S.nailed=true;return (LANG==='en'?'You raise posts, roof them over, and drive a <b>nail</b> into every joint. A sturdy <b>shelter</b>! It will hold up even in a storm.':'기둥을 세우고 지붕을 덮은 뒤, 이음매마다 <b>못</b>을 박았다. 튼튼한 <b>움막</b> 완성! 폭풍에도 잘 버틸 것이다.')}return (LANG==='en'?'You raise posts and roof them over. <b>Shelter</b> done! Now you have somewhere out of the sun and rain.':'기둥을 세우고 지붕을 덮었다. <b>움막</b> 완성! 햇볕과 비를 피할 곳이 생겼다.')}},
 {id:'fixhut',g:'camp',at:'camp',l:'무너진 움막 고치기',sub:(LANG==='en'?'2 firewood · 3 fronds':'장작 2 · 야자잎 3'),t:1,e:12,fx:'build',an:'chop',hide:()=>!S.broken,req:()=>(!has('wood',2)||!(has('leaf',3)||has('tarp')))?(LANG==='en'?'Needs 2 firewood, 3 fronds':'장작 2, 야자잎 3 필요'):'',run(){take('wood',2);if(has('tarp')){take('tarp');S.tarpRoof=true}else{take('leaf',3);S.tarpRoof=false}S.broken=false;if(!S.nailed&&has('nail',4)){take('nail',4);S.nailed=true}return (LANG==='en'?'You rethatch the roof and lash it down tight. Your <b>shelter</b> is back.':'지붕을 다시 엮어 올리고 밧줄로 단단히 묶었다. <b>움막</b>이 되살아났다.')}},
 {id:'peek',g:'cave',at:'cave',l:'입구 살펴보기',t:0,e:0,fx:'rustle',an:'search',hide:()=>S.caveOwned,req:()=>'',
  run(){return (LANG==='en'?'You hide behind a rock and peek at the entrance. A <b>monitor lizard</b> as long as a man stands its ground, tongue flicking. Its bites fester easily. Charging in without a spear would be madness. Animals hate <b>fire and smoke</b>. Come back with plenty of torches and the gear to protect yourself.':'바위 뒤에 숨어 입구를 엿봤다. 사람 키만 한 <b>왕도마뱀</b>이 혀를 날름거리며 버티고 있다. 물리면 상처가 쉽게 곪는다. 창 없이 덤비는 건 미친 짓이다. 짐승들은 <b>불과 연기</b>를 싫어한다. 횃불을 넉넉히 들고, 몸을 지킬 채비를 갖춰서 오자.')}},
 {id:'drive',g:'cave',at:'cave',l:'왕도마뱀 몰아내기',sub:()=>(LANG==='en'?`Gear: ${caveGear().join(', ')||'none'} · Success ${Math.round(caveP()*100)}%`:`채비 ${caveGear().join(', ')||'없음'} · 성공 ${Math.round(caveP()*100)}%`),t:1,e:25,fx:'ignite',an:'chop',hide:()=>S.caveOwned,
  req:()=>!(has('spear')||has('bspear'))?(LANG==='en'?'You must have a spear':'작살이나 창이 꼭 있어야 한다'):!has('torch')?(LANG==='en'?'You must have a torch (it hates fire and smoke)':'횃불이 꼭 있어야 한다 (불과 연기를 싫어한다)'):S.energy<50?(LANG==='en'?'You need at least 50 energy':'기력이 50은 있어야 한다'):Object.keys(S.cond).length?(LANG==='en'?'Do this while you\'re healthy':'몸이 성할 때 하자'):'',
  run(){take('torch',Math.min(2,S.inv.torch));if(mg(caveP())){S.caveOwned=true;S.morale=cl(S.morale+25);S.zones.cave.finds.push('stash');if(!S.zones.cave.finds.includes('chest')&&!has('spyglass'))S.zones.cave.finds.push('chest');
      return (LANG==='en'?'You swing the torch and drive smoke inside. The <b>monitor lizard</b> hisses and backs away. You press it with the spear tip until it finally flees into a crack in the rocks! <b>The cave is yours now.</b> Cool, dry, and it feels like there is more deeper inside.':'횃불을 휘두르며 연기를 피워 넣자 <b>왕도마뱀</b>이 쉭쉭거리며 뒷걸음질 쳤다. 창끝으로 몰아붙이자 결국 바위틈으로 달아났다! <b>동굴은 이제 당신의 것이다.</b> 서늘하고, 비가 들이치지 않고, 안쪽에 뭔가 더 있을 것 같다.')}
    if(!S._mgPlayed&&chance(.55)){const d=has('vest')?9:18;hurt(d,'왕도마뱀에게 물림');S.cond.cut=99;S.cutAge=4;S.morale=cl(S.morale-5);sfx('hurt');return (LANG==='en'?`⚠ The monitor lizard dodges the torch, lunges and bites your calf! (Health -${d}) The tooth marks are deep. <b>It could fester soon, so wash it and bandage it fast.</b>`:`⚠ 왕도마뱀이 횃불을 피해 달려들어 종아리를 물었다! (건강 -${d}) 이빨 자국이 깊다. <b>곧 곪을 수 있으니 서둘러 씻고 붕대를 감자.</b>`)}
    S.morale=cl(S.morale-3);return (LANG==='en'?'The monitor lizard won\'t budge. Your torches just burned out. Come back better prepared.':'왕도마뱀이 꿈쩍도 하지 않는다. 횃불만 다 타 버렸다. 채비를 더 갖춰서 다시 오자.')}},
 {id:'tan',g:'camp',at:'camp',l:'멧돼지 생가죽 손질하기',sub:(LANG==='en'?'Knife · 1 raw boar hide':'칼 · 멧돼지 생가죽 1'),t:1,e:10,fx:'knap',an:'craft',hide:()=>!has('rawhide'),req:()=>!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):'',run(){take('rawhide');give('leather');return (LANG==='en'?'You scrape the fat and flesh off the thick raw hide and stretch it tight on a wooden frame to dry':'칼로 두꺼운 생가죽 안쪽의 기름과 살을 긁어내고, 나무틀에 팽팽히 펴서 말렸다')+(has('salt')?(LANG==='en'?' (salted so it won\'t rot)':' (소금을 뿌려 썩지 않게 했다)'):'')+(LANG==='en'?'. It becomes tough, thick <b>boar leather</b>.':'. 질기고 두툼한 <b>멧돼지 가죽</b>이 됐다.')}},
 {id:'tanR',g:'camp',at:'camp',l:'토끼 생가죽 손질하기',sub:(LANG==='en'?'Knife · 1 raw rabbit hide':'칼 · 토끼 생가죽 1'),t:1,e:6,fx:'knap',an:'craft',hide:()=>!has('rhide'),req:()=>!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):'',run(){take('rhide');give('rleather');return (LANG==='en'?'You carefully scrape the inside of the thin rabbit hide and dry it with the fur on':'얇은 토끼 가죽 안쪽을 조심스레 긁어내고 털째 펴서 말렸다')+(has('salt')?(LANG==='en'?' (salted so it won\'t rot)':' (소금을 뿌려 썩지 않게 했다)'):'')+(LANG==='en'?'. Soft, warm <b>rabbit leather</b>.':'. 보드랍고 따뜻한 <b>토끼 가죽</b>.')}},
 {id:'rest',g:'camp',at:'camp',l:()=>S.hour>=17?(LANG==='en'?'Sleep':'잠자기'):!S.camp?(LANG==='en'?'Rest':'쉬기'):S.house?(LANG==='en'?'Rest at home':'집에서 쉬기'):S.shelter&&!S.broken?(LANG==='en'?'Rest in the shelter':'움막에서 쉬기'):(LANG==='en'?'Rest in bed':'잠자리에서 쉬기'),sub:()=>S.hour>=17?(LANG==='en'?'Sleep soundly until morning':'아침까지 푹 잔다'):(LANG==='en'?'Nap for two hours':'두 시간 눈을 붙인다'),t:1,e:0,fx:'rest',an:'rest',req:()=>'',
  run(){if(S.hour>=17)return (S.house?(LANG==='en'?'Inside the mud house':'흙벽 집 안'):S.shelter&&!S.broken?(LANG==='en'?'Inside the shelter':'움막 안'):S.camp==='cave'?(LANG==='en'?'Deep in the cave':'동굴 안쪽'):'잠자리')+(LANG==='en'?', you lie down and close your eyes. The sound of the waves fades away.':'에 누워 눈을 감았다. 파도 소리가 점점 멀어진다.');const r=Math.round((S.shelter?35:25)*hpF());S.energy=cl(S.energy+r);capE();if(!Object.keys(S.cond).length&&!S.sick&&S.hunger>25&&S.thirst>25)S.health=cl(S.health+(S.health<50?1:2));if(S.temp>37.3)S.temp-=.8;if(S.cond.sprain)S.cond.sprain=Math.max(0,S.cond.sprain-4)||delete S.cond.sprain;if(S.cond.snake&&S.snakeB)S.cond.snake=Math.max(0,S.cond.snake-2)||delete S.cond.snake;if(S.sick>0)S.sick=Math.max(0,S.sick-(S.shelter?3:2));S.morale=cl(S.morale+2);return S.shelter?(LANG==='en'?'You lie down in the shelter and catch your breath.':'움막에 누워 숨을 돌렸다.'):(S.weather==='hot'&&S.hour>=10&&S.hour<17?(LANG==='en'?'You sit in the shade and rest. It\'s still hot.':'그늘에 앉아 쉬었다. 그래도 덥다.'):(LANG==='en'?'You find a comfortable spot and catch your breath.':'편한 자리를 찾아 앉아 한숨 돌렸다.'))}},
 {id:'explore',g:'explore',at:()=>{const h=Object.keys(S.zones).filter(z=>!S.zones[z].open);const z=h[0]||'jungle';const p=G.P[z]||G.P.camp,c=G.P.camp;return [(p[0]+c[0])/2,(p[1]+c[1])/2]},
  l:()=>fogLeft()?(LANG==='en'?'Explore inland':'섬 안쪽 탐험하기'):(LANG==='en'?'Explore deep in the mist':'안개 깊은 곳 탐사'),sub:()=>(fogLeft()?(LANG==='en'?'Beyond the mist':'안개 너머로'):(LANG==='en'?'Half a day · treasure and danger together':'반나절 · 귀한 것과 위험이 함께'))+(has('torch')?(LANG==='en'?' · with a torch':' · 횃불을 들고'):''),t:1,e:()=>fogLeft()?(shoes()?14:20):(shoes()?18:24),fx:'rustle',an:'search',
  req:()=>'',
  run(){const tch=has('torch');if(tch)take('torch');
    if(fogLeft()){const h=shuffle(Object.keys(S.zones).filter(z=>!S.zones[z].open));const z=h[0];S.zones[z].open=true;S.lastOpened=z;S.morale=cl(S.morale+6);
      let m=OPEN_MSG[z];if(tch)m+=(LANG==='en'?' The torch lit up the dim path.':' 횃불이 어둑한 길을 밝혀 주었다.');if(tch||chance(.6)){const g=gain(pickOne([{wood:2},{fiber:2},{stone:2},{husk:1,wood:1}]));m+=(LANG==='en'?` On the way you picked up ${g}.`:` 가는 길에 ${g}을(를) 챙겼다.`)}
      return m+fogRisk(.35,tch)}
    S.lastOpened=null;S.deep=(S.deep||0)+1;return deepFind(tch)+fogRisk(.55,tch)}}
);
/* ---- 작업대 제작 (추가) ---- */
const potOK=()=>has('pot')||has('can')||has('jar');
A.push(
 {id:'hbow',g:'camp',at:'camp',l:'사냥 활과 화살',sub:(LANG==='en'?'2 firewood · 2 rope · 2 stones · knife':'장작 2 · 밧줄 2 · 돌 2 · 칼'),t:1,e:8,fx:'knap',an:'craft',req:()=>has('hbow')?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):(!has('wood',2)||!has('rope',2)||!has('stone',2))?(LANG==='en'?'Needs 2 firewood, 2 rope, 2 stones':'장작 2, 밧줄 2, 돌 2 필요'):'',
  run(){take('wood',2);take('rope',2);take('stone',2);give('hbow');return (LANG==='en'?'You carve a bow stave from a springy green branch and string it with twisted rope. You chip stones into arrowheads. A <b>hunting bow</b>! Now you can take rabbits and birds from a distance.':'휘청이는 생나무를 깎아 활대를 만들고 밧줄을 꼬아 시위를 걸었다. 돌을 깨 화살촉을 붙였다. <b>사냥 활</b>! 토끼와 새를 멀리서 잡을 수 있다.')}},
 {id:'netC',g:'camp',at:'camp',l:'그물 뜨기',sub:(LANG==='en'?'3 rope · 4 fiber':'밧줄 3 · 섬유 4'),t:1,e:8,fx:'rope',an:'craft',req:()=>has('net')?(LANG==='en'?'Already have one':'이미 있다'):(!has('rope',3)||!has('fiber',4))?(LANG==='en'?'Needs 3 rope, 4 fiber':'밧줄 3, 섬유 4 필요'):'',
  run(){take('rope',3);take('fiber',4);give('net');return (LANG==='en'?'You knot fiber cord, mesh by palm-sized mesh. <b>Net</b> done. Traps and fishing will catch far more fish.':'섬유 줄로 손바닥만 한 그물코를 하나하나 매듭지었다. <b>그물</b> 완성. 덫과 낚시에 물고기가 훨씬 많이 걸린다.')}},
 {id:'cfilter',g:'camp',at:'camp',l:'숯·모래 거름통',sub:(LANG==='en'?'Bottle or bamboo canteen · 1 cloth · 1 firewood · fire':'병이나 대나무 통 · 천 1 · 장작 1 · 불'),t:1,e:5,fx:'scoop',an:'craft',req:()=>has('cfilter')?(LANG==='en'?'Already have one':'이미 있다'):S.fire<=0?(LANG==='en'?'Needs a fire (to make charcoal)':'불이 필요하다 (숯을 만든다)'):!(has('bottle')||has('tube'))?(LANG==='en'?'Needs a bottle or bamboo canteen':'병이나 대나무 통 필요'):(!has('cloth')||!has('wood'))?(LANG==='en'?'Needs 1 cloth, 1 firewood':'천 1, 장작 1 필요'):'',
  run(){take('wood');take('cloth');has('bottle')?take('bottle'):take('tube');give('cfilter');return (LANG==='en'?'You bury wood in the fire to make charcoal, then fill a container with a hole in the bottom with cloth, charcoal, fine sand and gravel in layers. A <b>charcoal-sand filter</b>. It strains out mud and smell well but can\'t catch every germ. Still much safer than drinking it straight.':'장작을 불에 묻어 숯을 만들고, 바닥을 뚫은 통에 천·숯·고운 모래·자갈을 차례로 채웠다. <b>숯·모래 거름통</b>. 흙탕과 냄새는 잘 거르지만 세균까지 다 잡지는 못한다. 그래도 그냥 마시는 것보다 훨씬 안전하다.')}},
 {id:'soap',g:'camp',at:'camp',l:'잿물 비누',sub:(LANG==='en'?'1 raw meat (fat) · 1 firewood · pot · fire':'날고기 1(기름) · 장작 1 · 그릇 · 불'),t:1,e:6,fx:'boil',an:'craft',req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!potOK()?(LANG==='en'?'You need a pot to boil in':'끓일 그릇이 필요하다'):(!(has('meat')||has('bmeat'))||!has('wood'))?(LANG==='en'?'Needs 1 raw meat (fat), 1 firewood':'날고기 1(기름), 장작 1 필요'):'',
  run(){take(has('bmeat')?'bmeat':'meat');take('wood');give('soap',3);return (LANG==='en'?'You steep ashes in water for lye, melt down meat fat and boil them together. It sets thick: <b>3 bars of soap</b>. Wash wounds with it and they won\'t fester.':'재를 물에 우려 잿물을 받고, 고기 기름을 녹여 함께 끓였다. 걸쭉하게 굳은 <b>비누 3</b>개. 상처를 씻을 때 쓰면 곪지 않는다.')}},
 {id:'house',g:'camp',at:'camp',l:'흙벽 집 짓기',sub:(LANG==='en'?'Shelter · 6 clay · 8 firewood · 6 fronds':'움막 · 진흙 6 · 장작 8 · 야자잎 6'),t:2,e:40,fx:'build',an:'chop',hide:()=>!S.shelter||S.house,req:()=>(!has('clay',6)||!has('wood',8)||!has('leaf',6))?(LANG==='en'?'Needs 6 clay, 8 firewood, 6 fronds':'진흙 6, 장작 8, 야자잎 6 필요'):'',
  run(){take('clay',6);take('wood',8);take('leaf',6);S.house=true;S.broken=false;S.morale=cl(S.morale+20);return (LANG==='en'?'You plaster thick clay over woven branch walls and roof it with layer on layer of palm fronds. A <b>mud house</b>! It stands firm in storms and stays warm at night.':'나뭇가지를 엮은 벽에 진흙을 두껍게 바르고, 야자잎을 겹겹이 이어 지붕을 올렸다. <b>흙벽 집</b>! 폭풍에도 끄떡없고 밤에도 따뜻하다.')}},
 {id:'mnet',g:'camp',at:'camp',l:'모기장',sub:(LANG==='en'?'2 cloth · 1 rope':'천 2 · 밧줄 1'),t:1,e:4,fx:'rope',an:'craft',req:()=>has('mnet')?(LANG==='en'?'Already have one':'이미 있다'):(!has('fabric',2)||!has('rope'))?(LANG==='en'?'Needs 2 cloth, 1 rope':'천 2, 밧줄 1 필요'):'',
  run(){take('fabric',2);take('rope');give('mnet');return (LANG==='en'?'You stitch cloth together and hang it over your bed. A <b>mosquito net</b>. No more bites all night, even by water or in the jungle.':'천을 이어 붙여 잠자리 위에 매달았다. <b>모기장</b>. 물가나 정글에서도 밤새 모기에 뜯기지 않는다.')}},
 {id:'btrap',g:'camp',at:'camp',l:'새 덫 놓기',sub:(LANG==='en'?'1 rope · 2 fiber · 1 firewood':'밧줄 1 · 섬유 2 · 장작 1'),t:1,e:5,fx:'rope',an:'craft',hide:()=>S.btrap,req:()=>(!has('rope')||!has('fiber',2)||!has('wood'))?(LANG==='en'?'Needs 1 rope, 2 fiber, 1 firewood':'밧줄 1, 섬유 2, 장작 1 필요'):'',
  run(){take('rope');take('fiber',2);take('wood');S.btrap=true;return (LANG==='en'?'You hang a snare from a springy branch in the bushes where birds perch. A <b>bird trap</b>. Check it every morning.':'휘어지는 가지에 올가미를 매달아 새가 앉는 덤불에 걸었다. <b>새 덫</b>. 아침마다 확인하자.')}},
 {id:'saltpan',g:'camp',at:'camp',l:'소금밭 만들기',sub:(LANG==='en'?'4 stones · 2 clay':'돌 4 · 진흙 2'),t:1,e:12,fx:'dig',an:'dig',hide:()=>S.saltpan,req:()=>(!has('stone',4)||!has('clay',2))?(LANG==='en'?'Needs 4 stones, 2 clay':'돌 4, 진흙 2 필요'):'',
  run(){take('stone',4);take('clay',2);S.saltpan=true;return (LANG==='en'?'You ring a shallow basin with clay on a rock and fill it with seawater. A <b>salt pan</b>. On sunny days the seawater dries and leaves salt behind.':'바위 위에 진흙으로 얕은 웅덩이를 둘러 바닷물을 부어 두었다. <b>소금밭</b>. 해가 쨍한 날이면 바닷물이 마르고 소금이 남는다.')}},
 {id:'cache',g:'camp',at:'camp',l:'높은 식량 저장대',sub:(LANG==='en'?'4 firewood · 4 fronds · 2 rope':'장작 4 · 야자잎 4 · 밧줄 2'),t:1,e:10,fx:'build',an:'chop',hide:()=>S.cache,req:()=>(!has('wood',4)||!has('leaf',4)||!has('rope',2))?(LANG==='en'?'Needs 4 firewood, 4 fronds, 2 rope':'장작 4, 야자잎 4, 밧줄 2 필요'):'',
  run(){take('wood',4);take('leaf',4);take('rope',2);S.cache=true;return (LANG==='en'?'You set a platform high on four posts and cover it with palm fronds. A <b>raised food cache</b>. Rats can\'t steal your food now.':'기둥 네 개 위에 바닥을 높이 얹고 야자잎으로 덮었다. <b>높은 식량 저장대</b>. 들쥐가 먹을 걸 훔쳐 가지 못한다.')}},
 {id:'ember',g:'camp',at:'camp',l:'잿불 살리기',sub:()=>(LANG==='en'?`1 tinder · 1 firewood · embers: ${Math.ceil(emberLeft())} h left`:`부싯깃 1 · 장작 1 · 불씨 ${Math.ceil(emberLeft())}시간 남음`),t:1,e:3,fx:'ignite',an:'craft',hide:()=>!S.hearth||S.fire>0||!emberLeft(),
  req:()=>!has('husk')?(LANG==='en'?'Needs 1 tinder':'부싯깃 1 필요'):!has('wood')?(LANG==='en'?'Needs 1 firewood':'장작 1 필요'):'',
  run(){take('husk');const p=rainy()&&!roof()?.6:.9;if(chance(p)){take('wood');S.fire=6;S.fireEver=true;S.outAt=null;S.morale=cl(S.morale+4);return (LANG==='en'?'You rake the hearth ashes and find a red ember hiding there. You lay tinder on it and blow gently; smoke rises and... <b>the fire is back!</b>':'화덕의 재를 헤치자 빨간 불씨가 숨어 있었다. 부싯깃을 얹고 살살 불자 연기가 피어오르더니... <b>불이 되살아났다!</b>')}return (LANG==='en'?'You lay tinder on the ember and blow, but it only smokes and dies. There are still embers in the ashes.':'불씨에 부싯깃을 얹고 불었지만 연기만 나다 사그라들었다. 아직 재 속에 불씨는 남아 있다.')+(rainy()&&!roof()?(LANG==='en'?' The rain makes it harder.':' 비 때문에 더 어렵다.'):'')}},
 {id:'rattrap',g:'camp',at:'camp',l:'쥐덫 만들기',sub:(LANG==='en'?'2 firewood · 1 stone · 1 rope':'장작 2 · 돌 1 · 밧줄 1'),t:1,e:6,fx:'knap',an:'craft',req:()=>has('rattrap')?(LANG==='en'?'Already have one':'이미 있다'):(!has('wood',2)||!has('stone')||!has('rope'))?(LANG==='en'?'Needs 2 firewood, 1 stone, 1 rope':'장작 2, 돌 1, 밧줄 1 필요'):'',
  run(){take('wood',2);take('stone');take('rope');give('rattrap');return (LANG==='en'?'You prop a flat stone on three sticks, balanced just so, and rig a bait hook with rope. Touch it and the stone drops: a <b>rat trap</b>. Rats won\'t get into your food at night now.':'납작한 돌을 막대 세 개로 아슬아슬하게 받쳐 세우고, 밧줄로 미끼 걸이를 달았다. 건드리면 돌이 덮치는 <b>쥐덫</b>. 이제 밤에 쥐떼가 음식에 손대지 못한다.')}},
 {id:'smokeF',g:'camp',at:'camp',l:'생선·고기 훈연하기',sub:(LANG==='en'?'Smoking rack · fire · 2 firewood · raw fish or meat':'훈제대 · 불 · 장작 2 · 날생선이나 날고기'),t:1,e:4,fx:'sizzle',an:'craft',
  req:()=>!S.smoker?(LANG==='en'?'You need a smoking rack (from the workbench)':'훈제대가 있어야 한다 (작업대에서)'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('wood',2)?(LANG==='en'?'Needs 2 firewood':'장작 2 필요'):!(has('fish')||has('meat')||has('bmeat'))?(LANG==='en'?'No raw fish or meat to smoke':'훈연할 날생선이나 날고기가 없다'):'',
  run(){take('wood',2);const n=(S.inv.fish||0)+(S.inv.meat||0)+(S.inv.bmeat||0);take('fish',S.inv.fish||0);take('meat',S.inv.meat||0);take('bmeat',S.inv.bmeat||0);give('smoked',n);return (LANG==='en'?`You slice fish and meat thin, hang them on the rack and smoke them over damp wood all day. <b>${n} smoked fish & meat</b>. Dry and smoky, it keeps a long time without spoiling.`:`생선과 고기를 얇게 저며 훈제대에 걸고, 젖은 장작으로 연기를 피워 낮 내내 그을렸다. <b>훈제 생선·고기 ${n}</b>. 바싹 마르고 연기가 배어 오래 두어도 상하지 않는다.`)}},
 {id:'oil',g:'camp',at:'camp',l:'코코넛 기름 짜기',sub:(LANG==='en'?'3 coconuts · pot · fire':'코코넛 3 · 그릇 · 불'),t:1,e:6,fx:'boil',an:'craft',req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!potOK()?(LANG==='en'?'You need a pot to boil in':'끓일 그릇이 필요하다'):!has('coconut',3)?(LANG==='en'?'Needs 3 coconuts':'코코넛 3 필요'):'',
  run(){take('coconut',3);give('oil',2);return (LANG==='en'?'You scrape coconut meat and simmer it with water until clear oil floats up. <b>2 coconut oil</b>. It soothes sunburn and protects cracked skin.':'코코넛 속살을 긁어 물과 함께 졸이자 맑은 기름이 떠올랐다. <b>코코넛 기름 2</b>. 햇볕에 덴 살갗을 달래고, 갈라진 피부를 보호한다.')}},
 {id:'raft',g:'camp',at:'camp',l:'작은 뗏목',sub:(LANG==='en'?'6 bamboo or 8 firewood · 4 rope':'대나무 6 또는 장작 8 · 밧줄 4'),t:2,e:30,fx:'build',an:'chop',hide:()=>S.raft,req:()=>!has('rope',4)?(LANG==='en'?'Needs 4 rope':'밧줄 4 필요'):!(has('bamboo',6)||has('wood',8))?(LANG==='en'?'Needs 6 bamboo or 8 firewood':'대나무 6 또는 장작 8 필요'):'',
  run(){take('rope',4);has('bamboo',6)?take('bamboo',6):take('wood',8);S.raft=true;S.morale=cl(S.morale+10);return (LANG==='en'?'You lash logs side by side into a <b>small raft</b>. Now you can fish the deep water past the waves, where the big fish live.':'통나무를 나란히 엮어 <b>작은 뗏목</b>을 만들었다. 파도 너머 깊은 물에서 낚시를 할 수 있다. 큰 고기가 산다.')}}
);
A.push(
 {id:'spin',g:'camp',at:'camp',l:'실 잣기',sub:(LANG==='en'?'3 fiber':'섬유 3'),t:1,e:3,fx:'rope',an:'craft',req:()=>has('fiber',3)?'':(LANG==='en'?'Needs 3 fiber':'섬유 3 필요'),run(){take('fiber',3);give('thread',2);return (LANG==='en'?`You tear palm fiber thin and roll it on your thigh into <b>2 skeins of thread</b>, fine and tough. (Have ${S.inv.thread})`:`야자 섬유를 가늘게 찢어 허벅지 위에서 비벼 꼬았다. 가늘고 질긴 <b>실 2</b>타래. (지금 ${S.inv.thread}타래)`)}},
 {id:'loomC',g:'camp',at:'camp',l:'허리 베틀 만들기',sub:(LANG==='en'?'3 firewood · 1 rope · knife':'장작 3 · 밧줄 1 · 칼'),t:1,e:6,fx:'knap',an:'craft',hide:()=>has('loom'),req:()=>!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):(!has('wood',3)||!has('rope'))?(LANG==='en'?'Needs 3 firewood, 1 rope':'장작 3, 밧줄 1 필요'):'',run(){take('wood',3);take('rope');give('loom');return (LANG==='en'?'You string the warp between two sticks, tie one end to a tree and the other to your belt. Leaning back to pull the threads taut: a <b>backstrap loom</b>. People have woven this way for ages.':'막대 두 개에 날실을 걸고, 한쪽은 나무에 매고 다른 쪽은 허리띠에 걸었다. 몸을 뒤로 젖혀 실을 팽팽히 당기는 <b>허리 베틀</b>. 아주 오래전부터 쓰던 방식이다.')}},
 {id:'weave',g:'camp',at:'camp',l:'천 짜기',sub:(LANG==='en'?'4 thread · backstrap loom':'실 4 · 허리 베틀'),t:1,e:10,fx:'rope',an:'craft',req:()=>!has('loom')?(LANG==='en'?'You need a backstrap loom':'허리 베틀이 필요하다'):has('thread',4)?'':(LANG==='en'?`Needs 4 thread (have ${S.inv.thread||0})`:`실 4 필요 (지금 ${S.inv.thread||0})`),run(){take('thread',4);give('fabric');return (LANG==='en'?`You pass the weft through the warp thread by thread, beating it tight with a stick. Half a day later you have a <b>cloth</b> two hand-spans wide. (Have ${S.inv.fabric})`:`날실 사이로 씨실을 한 올 한 올 넣고 막대로 다졌다. 반나절 만에 손바닥 두 뼘짜리 <b>천</b>이 나왔다. (지금 ${S.inv.fabric}장)`)}},
 {id:'patch',g:'camp',at:'camp',l:'천 조각 잇기',sub:(LANG==='en'?'3 cloth scraps · 1 thread or rope':'천 조각 3 · 실이나 밧줄 1'),t:1,e:4,fx:'rope',an:'craft',req:()=>!has('cloth',3)?(LANG==='en'?'Needs 3 cloth scraps':'천 조각 3 필요'):(has('thread')||has('rope'))?'':(LANG==='en'?'Needs 1 thread or rope':'실이나 밧줄 1 필요'),run(){take('cloth',3);has('thread')?take('thread'):take('rope');give('fabric');return (LANG==='en'?`You layer the ragged scraps, punch holes along the edges and lace them together. One usable <b>cloth</b>. (Have ${S.inv.fabric})`:`너덜너덜한 천 조각들을 겹쳐 놓고 가장자리에 구멍을 내 줄로 엮었다. 쓸 만한 <b>천</b> 한 장. (지금 ${S.inv.fabric}장)`)}}
);
A.push({id:'tear',g:'camp',at:'camp',l:'천 찢어 천 조각 만들기',sub:(LANG==='en'?'1 cloth · knife':'천 1 · 칼'),t:1,e:1,fx:'rope',an:'craft',req:()=>!has('fabric')?(LANG==='en'?'Needs 1 cloth':'천 1 필요'):!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):'',run(){take('fabric');give('cloth',3);return (LANG==='en'?`You nick the cloth with your knife and tear it along the grain. <b>3 cloth scraps</b>. (Have ${S.inv.cloth})`:`칼로 천에 칼집을 내고 결대로 쭉 찢었다. <b>천 조각 3</b>장. (지금 ${S.inv.cloth}장)`)}});
const WBL=['spin','loomC','weave','patch','tear','tan','tanR','vest','moc','wskin','needle','bhook','nhook','lure','bspear','rope','knife','bow','spear','rod','axeC','hammer','wshovel','tube','basket','hat','sandal','mat','hammock','torch','ladder','sling','still','filter','cfilter','hbow','netC','mnet','soap','oil','btrap','saltpan','cache','rattrap','smoker','catch','gutter','wellUp','house','raft','hrope','float','sail','oar','cband','tea','sweet','jerky','mjerky','broth'];
function wbSubs(){if(wbSubs.done)return;wbSubs.done=1;for(const r of RECIPES){const a=A.find(x=>x.id===r.a);if(a&&!a.sub)a.sub=Object.entries(r.in).map(([k,v])=>_nm(k)+' '+v).join(' · ')+(r.need?(LANG==='en'?(r.a==='bspear'?' · knife 1':' · knife'):(r.a==='bspear'?' · 칼 1':' · 칼')):'')+(['wskin'].includes(r.a)?(LANG==='en'?' · bone needle':' · 뼈 바늘'):'')}}
function wbSheet(){wbSubs();sheet2(()=>tx('🛠️ 작업대','🛠️ Workbench'),()=>{
  const L=WBL.map(id=>A.find(a=>a.id===id)).filter(a=>a&&!(a.hide&&a.hide()));
  const ok=L.filter(a=>!a.req()),no=L.filter(a=>a.req()&&!/이미 있다|Already have one/.test(a.req()));
  return `<h4>${tx(`지금 만들 수 있는 것 (${ok.length})`,`Ready to make (${ok.length})`)}</h4><div class="pas">${ok.map(a=>btnFor(a.id).replace('<span>',`<span>${ICON[a.id]||ICON[a.id+'']||''} `)).join('')||`<small>${tx('재료를 더 모으자','Gather more materials')}</small>`}</div>`+
   `<details class="wbno"><summary>${tx(`재료가 모자란 것 (${no.length})`,`Missing materials (${no.length})`)}</summary><ul>${no.map(a=>`<li>${ICON[a.id]||''}<b>${alL(a)}</b> <small>${a.req()}</small></li>`).join('')}</ul></details>`})}

/* ---- 동굴 이사 & 섬 탈출 미션 ---- */
const RAFTN={log:8,hrope:6,float:4,sail:1,oar:1};
const PROV=[['cleanW',8,(LANG==='en'?'Clean water':'깨끗한 물'),'Clean water',(LANG==='en'?'One bowl per day at sea. You need jars, waterskins or a pot to carry it all':'항해 하루에 한 그릇. 항아리·물주머니·냄비가 있어야 다 담는다')],['tea',3,(LANG==='en'?'Rehydration drink (electrolytes)':'수분 보충액 (전해질)'),'Rehydration drink',(LANG==='en'?'Replaces the salt lost to seasickness and sweat':'뱃멀미와 땀으로 잃은 염분을 채운다')],['_food',8,(LANG==='en'?'Long-lasting food (jerky, salted fish, cans)':'오래가는 식량 (육포·염장 생선·통조림)'),'Long-lasting food',(LANG==='en'?'Cooked food spoils fast at sea':'구운 음식은 바다에서 금방 상한다')],['coconut',6,(LANG==='en'?'Coconuts':'코코넛'),'Coconuts',(LANG==='en'?'Water and meat in one':'물과 속살을 함께 준다')],['_fish',1,(LANG==='en'?'Fishing rod or hook':'낚싯대나 낚싯바늘'),'Rod or hook',(LANG==='en'?'Catch fish even in the open sea':'바다 한가운데서도 물고기를 낚는다')],['hat',1,(LANG==='en'?'Palm hat':'야자잎 모자'),'Palm hat',(LANG==='en'?'Shields you from the blazing sun on a shadeless sea':'그늘 없는 바다의 땡볕을 막는다')],['torch',2,(LANG==='en'?'Signal torches':'신호용 횃불'),'Signal torches',(LANG==='en'?'Wave them if you see a ship':'배가 보이면 불을 흔든다')],['bandage',1,(LANG==='en'?'Bandages':'붕대'),'Bandage',(LANG==='en'?'There\'s no going back if you get hurt':'다쳐도 돌아갈 곳이 없다')]];
const provHave=k=>k==='_food'?(S.inv.jerky||0)+(S.inv.ration||0)+(S.inv.smoked||0):k==='_fish'?(has('rod')||has('hook')?1:0):(S.inv[k]||0);
const provOK=()=>PROV.every(([k,n])=>provHave(k)>=n);
const partHave=k=>{const st=S.rstage||0;if(k==='log')return st>=1?8:(S.inv.log||0);if(k==='hrope')return st>=2?6:st>=1?4+(S.inv.hrope||0):(S.inv.hrope||0);if(k==='float')return st>=2?4:(S.inv.float||0);return st>=3?1:(S.inv[k]||0)};
const goodSea=()=>S.weather==='clear'||S.weather==='hot';
A.push(
 {id:'moveCave',g:'cave',at:'cave',l:'동굴로 이사하기',sub:(LANG==='en'?'Move the hearth, workbench and bedding':'화덕·작업대·잠자리 살림을 옮긴다'),t:2,e:20,fx:'build',an:'craft',hide:()=>!S.caveOwned||!S.camp||S.camp==='cave',req:()=>'',
  run(){const prev=S.camp;S.leftHut=S.shelter?{z:prev,house:!!S.house}:null;S.shelter=false;S.house=false;S.broken=false;S.nailed=false;
    const ember=S.fire>0&&(has('pot')||has('can')||has('jar'));if(!ember){S.fire=0;S.outAt=null}S.camp='cave';S.morale=cl(S.morale+15);
    return (LANG==='en'?`You haul your things from the ${znL(prev)} to the cave, trip after trip. You move the hearth stones one by one and stack them again, take the workbench apart and rebuild it inside. You lay your bedding deep inside, out of the wind.`:`${_zn(prev)}에서 동굴까지 몇 번이나 오가며 짐을 날랐다. 화덕 돌을 하나하나 옮겨 다시 쌓고, 작업대를 뜯어 동굴 안에 새로 짰다. 잠자리는 바람 안 드는 안쪽에 깔았다.`)+(ember?(LANG==='en'?' You bring the <b>embers</b> over in a tin can and the fire catches right away.':' 깡통에 담아 온 <b>잿불</b>로 바로 불을 살렸다.'):(LANG==='en'?' You couldn\'t carry the embers. You\'ll need to light a new fire.':' 불씨는 옮기지 못했다. 새로 피워야 한다.'))+(LANG==='en'?' <b>The cave is home now.</b> No rain, no wind.':' <b>이제 동굴이 집이다.</b> 비도 바람도 들지 않는다.')}},
 {id:'logG',g:'grove',at:'grove',l:'통나무 베기',sub:(LANG==='en'?'Hand axe · thick logs for the raft':'손도끼 · 뗏목용 굵은 통나무'),t:2,e:18,fx:'chop',an:'chop',hide:()=>!(S.escape||S.settle)||(S.rstage||0)>=1,req:()=>has('axe')?'':(LANG==='en'?'You need a hand axe (a thin knife can\'t fell thick trees)':'손도끼가 필요하다 (가는 칼로는 굵은 나무를 못 벤다)'),run(){give('log');give('wood',2);return (LANG==='en'?`You chop down a straight tree with the hand axe and lop off the branches. <b>1 log</b> (have ${S.inv.log}/8). The twigs go to firewood.`:`곧게 자란 나무를 손도끼로 찍어 넘기고 가지를 쳐 냈다. <b>통나무 1</b> (지금 ${S.inv.log}/8). 잔가지는 장작으로.`)}},
 {id:'logJ',g:'jungle',at:'jungle',l:'통나무 베기',sub:(LANG==='en'?'Hand axe · hard, straight logs':'손도끼 · 단단하고 곧은 통나무'),t:2,e:18,fx:'chop',an:'chop',hide:()=>!(S.escape||S.settle)||(S.rstage||0)>=1,req:()=>has('axe')?'':(LANG==='en'?'You need a hand axe':'손도끼가 필요하다'),run(){give('log');if(chance(.4))give('log');give('wood',2);return (LANG==='en'?`You fell a straight, hard jungle tree. <b>Logs</b>: now ${S.inv.log}/8. The twigs go to firewood.`:`정글의 곧고 단단한 나무를 베어 냈다. <b>통나무</b> 지금 ${S.inv.log}/8. 잔가지는 장작으로.`)}},
 {id:'hrope',g:'camp',at:'camp',l:(LANG==='en'?'Twist thick rope':'굵은 밧줄 꼬기'),sub:(LANG==='en'?'3 rope':'밧줄 3'),t:1,e:4,fx:'rope',an:'craft',hide:()=>!S.escape,req:()=>has('rope',3)?'':(LANG==='en'?'Needs 3 rope':'밧줄 3 필요'),run(){take('rope',3);give('hrope');return (LANG==='en'?`You twist three ropes together into a <b>thick rope</b> as wide as your forearm. (${S.inv.hrope})`:`밧줄 세 가닥을 다시 꼬아 팔뚝만 한 <b>굵은 밧줄</b>을 만들었다. (${S.inv.hrope}개)`)}},
 {id:'float',g:'camp',at:'camp',l:(LANG==='en'?'Make a float':'부력통 만들기'),sub:()=>has('bamboo',3)?(LANG==='en'?'3 bamboo · 1 clay':'대나무 3 · 진흙 1'):(LANG==='en'?'2 empty bottles or cans · 1 rope':'빈 병·깡통 2 · 밧줄 1'),t:1,e:5,fx:'knap',an:'craft',hide:()=>!S.escape,req:()=>(has('bamboo',3)&&has('clay'))||((S.inv.bottle||0)+(S.inv.can||0)>=2&&has('rope'))?'':(LANG==='en'?'Needs 3 bamboo and 1 clay, or 2 empty bottles or cans and 1 rope':'대나무 3과 진흙 1, 또는 빈 병·깡통 2와 밧줄 1 필요'),
  run(){if(has('bamboo',3)&&has('clay')){take('bamboo',3);take('clay');give('float');return (LANG==='en'?`You seal both ends of the bamboo joints with clay and tie them up. Set on the water, it bobs right up. <b>Float</b> (${S.inv.float})`:`대나무 마디 양끝을 진흙으로 막아 묶었다. 물에 띄워 보니 둥실 뜬다. <b>부력통</b> (${S.inv.float}개)`)}let n=2;while(n>0){if(has('bottle')){take('bottle')}else take('can');n--}take('rope');give('float');return (LANG==='en'?`You plug the empty bottles and cans and lash them together like a net. Air-filled containers don't sink. <b>Float</b> (${S.inv.float})`:`빈 병과 깡통의 입구를 막아 그물처럼 엮었다. 공기가 든 통은 가라앉지 않는다. <b>부력통</b> (${S.inv.float}개)`)}},
 {id:'sail',g:'camp',at:'camp',l:(LANG==='en'?'Make a sail':'돛 만들기'),sub:()=>has('tarp')?(LANG==='en'?'Tarp · 2 rope · 2 firewood':'방수포 · 밧줄 2 · 장작 2'):(LANG==='en'?'2 cloth · 2 rope · 2 firewood':'천 2 · 밧줄 2 · 장작 2'),t:1,e:8,fx:'rope',an:'craft',hide:()=>!S.escape||has('sail')||(S.rstage||0)>=3,req:()=>(!has('rope',2)||!has('wood',2))?(LANG==='en'?'Needs 2 rope, 2 firewood':'밧줄 2, 장작 2 필요'):(has('tarp')||has('fabric',2))?'':(LANG==='en'?'Needs a tarp, or 2 cloth':'방수포, 또는 천 2 필요'),
  run(){take('rope',2);take('wood',2);has('tarp')?take('tarp'):take('fabric',2);give('sail');return (LANG==='en'?'You stretch cloth tight between two spars to make a square <b>sail</b>. With the wind in it, you\'ll go several times faster than rowing.':'활대 두 개에 천을 팽팽히 묶어 네모난 <b>돛</b>을 만들었다. 바람을 받으면 노 젓는 것보다 몇 배 빠르다.')}},
 {id:'oar',g:'camp',at:'camp',l:(LANG==='en'?'Carve oar and rudder':'노와 키 깎기'),sub:(LANG==='en'?'3 firewood · 2 planks · knife':'장작 3 · 판자 2 · 칼'),t:1,e:10,fx:'knap',an:'craft',hide:()=>!S.escape||has('oar')||(S.rstage||0)>=3,req:()=>!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):(!has('wood',3)||!has('plank',2))?(LANG==='en'?'Needs 3 firewood, 2 planks':'장작 3, 판자 2 필요'):'',
  run(){take('wood',3);take('plank',2);give('oar');return (LANG==='en'?'You shave planks into broad blades and bind them to handles. A <b>rudder</b> to steer and an <b>oar</b>.':'판자를 깎아 넓적한 날을 만들고 자루에 묶었다. 방향을 잡을 <b>키</b>와 <b>노</b> 한 쌍.')}},
 {id:'raft1',g:'beach',at:'beach',l:'① 통나무 엮기',sub:(LANG==='en'?'8 logs · 4 thick rope':'통나무 8 · 굵은 밧줄 4'),t:2,e:35,fx:'build',an:'chop',hide:()=>!S.escape||(S.rstage||0)!==0,req:()=>(!has('log',8)||!has('hrope',4))?(LANG==='en'?`Logs ${S.inv.log||0}/8, thick rope ${S.inv.hrope||0}/4`:`통나무 ${S.inv.log||0}/8, 굵은 밧줄 ${S.inv.hrope||0}/4`):'',
  run(){take('log',8);take('hrope',4);S.rstage=1;S.morale=cl(S.morale+10);return (LANG==='en'?'You roll eight logs side by side on the sand and lash them crosswise, top and bottom, with thick rope. It doesn\'t budge when you stand on it. <b>Raft deck done.</b>':'모래밭에 통나무 여덟 개를 나란히 굴려 놓고, 굵은 밧줄로 위아래를 엇갈려 묶었다. 올라서도 꿈쩍 않는다. <b>뗏목 바닥 완성.</b>')}},
 {id:'raft2',g:'beach',at:'beach',l:'② 부력통 달기',sub:(LANG==='en'?'4 floats · 2 thick rope':'부력통 4 · 굵은 밧줄 2'),t:2,e:25,fx:'build',an:'chop',hide:()=>!S.escape||(S.rstage||0)!==1,req:()=>(!has('float',4)||!has('hrope',2))?(LANG==='en'?`Floats ${S.inv.float||0}/4, thick rope ${S.inv.hrope||0}/2`:`부력통 ${S.inv.float||0}/4, 굵은 밧줄 ${S.inv.hrope||0}/2`):'',
  run(){take('float',4);take('hrope',2);S.rstage=2;S.morale=cl(S.morale+10);return (LANG==='en'?'You lash a float tight under each corner of the deck. Even if waves crash over it, it won\'t sink.':'바닥 아래 네 귀퉁이에 부력통을 단단히 묶었다. 파도가 덮쳐도 가라앉지 않을 것이다.')}},
 {id:'raft3',g:'beach',at:'beach',l:'③ 돛대·돛·키 세우기',sub:(LANG==='en'?'Sail · oar and rudder · 2 firewood':'돛 · 노와 키 · 장작 2'),t:2,e:25,fx:'build',an:'chop',hide:()=>!S.escape||(S.rstage||0)!==2,req:()=>(!has('sail')||!has('oar')||!has('wood',2))?(LANG==='en'?'Needs sail, oar and rudder, 2 firewood':'돛, 노와 키, 장작 2 필요'):'',
  run(){take('sail');take('oar');take('wood',2);S.rstage=3;S.morale=cl(S.morale+20);return (LANG==='en'?'You raise a mast in the middle, hoist the sail and hang the rudder at the stern. The wind fills the sail. <b>Escape raft complete!</b> Now you just need provisions for the voyage.':'가운데에 돛대를 세워 돛을 올리고, 꽁무니에 키를 달았다. 바람이 돛을 부풀린다. <b>탈출 뗏목 완성!</b> 이제 항해 준비물만 챙기면 된다.')}},
 {id:'depart',g:'beach',at:'beach',l:'⛵ 출항하기',sub:(LANG==='en'?'Load the provisions and head to sea':'준비물을 싣고 바다로'),t:0,e:0,fx:'build',an:'craft',hide:()=>!S.escape||(S.rstage||0)<3,
  req:()=>!provOK()?(LANG==='en'?'Not enough provisions (check 🧭 Mission)':'항해 준비물이 모자라다 (🧭 미션에서 확인)'):!goodSea()?(LANG==='en'?'The sea is rough. Wait for a clear day':'바다가 거칠다. 맑은 날을 기다리자'):S.hour>10?(LANG==='en'?'Set sail early in the morning (before 10)':'출항은 아침 일찍 (10시 전)'):'',
  run(){return voyage()}}
);
function voyage(){
  for(const[k,n]of PROV){if(k==='_food'){let r=n;const sm=Math.min(r,S.inv.smoked||0);take('smoked',sm);r-=sm;const j=Math.min(r,S.inv.jerky||0);take('jerky',j);r-=j;take('ration',r)}else if(k!=='_fish')take(k,n)}
  const days=rnd(5,8);let water=8,food=8,ex=0;const L=[];
  const bonus=(has('spyglass')?.08:0)+(has('skin')?.04:0)+(has('net')?.04:0)+(has('vest')?.05:0)+(has('jar')?.03:0)+((S.inv.cleanW||0)>=3?.04:0)+(S.health>=70?.04:0);
  let ok=chance(Math.min(.95,.68+bonus));
  const EV=[[(LANG==='en'?'Storm':'폭풍'),'storm'],[(LANG==='en'?'Calm':'고요'),'calm'],[(LANG==='en'?'Rain':'비'),'rain'],[(LANG==='en'?'Fish':'물고기'),'fish'],[(LANG==='en'?'Shark':'상어'),'shark'],[(LANG==='en'?'Birds':'새'),'bird'],[(LANG==='en'?'Current':'해류'),'drift']];
  const deck=shuffle(EV.map(x=>x[1]).concat(shuffle(['calm','fish','rain','bird','drift']))).filter((e,i,arr)=>i===0||e!==arr[i-1]);for(let d=1;d<=days;d++){water--;food--;const e=d===days?'bird':deck[(d-1)%deck.length];let t='';
    if(e==='storm')t=d===days-1&&!ok?(LANG==='en'?'A storm raged all night. One float broke away.':'밤새 폭풍이 몰아쳤다. 부력통 하나가 떨어져 나갔다.'):(LANG==='en'?'Storm. You lowered the sail, tied yourself to the raft and held on.':'폭풍. 돛을 내리고 뗏목에 몸을 묶은 채 버텼다.');
    else if(e==='calm')t=(LANG==='en'?'The wind died. You rowed along with the current.':'바람이 멎었다. 노를 저으며 해류를 따라갔다.');
    else if(e==='rain'){t=(LANG==='en'?'A downpour! You set out every bowl to catch the rain.':'소나기! 그릇을 모두 펼쳐 빗물을 받았다.');water+=2}
    else if(e==='fish'){t=(LANG==='en'?'A mahi-mahi took the line. Even raw, it\'s full of moisture.':'낚싯줄에 만새기가 걸렸다. 날로 먹어도 수분이 많다.');food+=1}
    else if(e==='shark'){t=(LANG==='en'?'A shark fin circled under the raft\'s shadow. You kept your hands and feet out of the water.':'뗏목 그림자 아래로 상어 지느러미가 맴돌았다. 손발을 물에 담그지 않았다.')}
    else if(e==='bird'){t=(LANG==='en'?'Seabirds flying past. Birds head back toward land. You set your course by them.':'바닷새가 날아간다. 새는 육지 쪽으로 돌아간다. 방향을 맞췄다.')}
    else t=d===1?(LANG==='en'?'The island sank below the horizon. Nothing but sea all around.':'섬이 수평선 아래로 사라졌다. 사방이 바다다.'):(LANG==='en'?'The current dragged the raft east. You steered by the stars.':'해류가 뗏목을 동쪽으로 끌고 간다. 별을 보며 방향을 잡았다.');
    L.push((LANG==='en'?`<b>Day ${d}</b> · ${t}`:`<b>${d}일째</b> · ${t}`))}
  if(!ok){S.rstage=1;S.health=cl(S.health-30);S.morale=cl(S.morale-20);S.day+=3;S.hour=8;S.thirst=cl(S.thirst-20);S.hunger=cl(S.hunger-20);
    return (LANG==='en'?'⛵ You set sail... but on the third night a storm snapped the mast and tore off the floats. The current carried you <b>back to the island\'s beach</b>. (Health -30, three days have passed) The log deck survived. Rebuild <b>4 floats, 2 thick rope, the sail, and the oar and rudder</b>, fix it up solidly, and gather your provisions again.':'⛵ 출항했다... 그러나 사흘째 밤, 폭풍에 돛대가 부러지고 부력통이 떨어져 나갔다. 해류에 떠밀려 <b>다시 섬 해변으로</b> 돌아왔다. (건강 -30, 사흘이 지났다) 통나무 바닥은 남았다. <b>부력통 4, 굵은 밧줄 2, 돛, 노와 키</b>를 다시 만들어 단단히 고치고, 준비물도 다시 챙기자.')}
  S.voyage={days,log:L,end:pickOne(['ship','island'])};S.departing=true;return (LANG==='en'?'⛵ You pushed off with the ebbing tide. The sail fills with wind. The island grows smaller and smaller...':'⛵ 썰물에 맞춰 뗏목을 밀었다. 돛이 바람을 받는다. 섬이 점점 멀어진다...')}
/* ---- 갈림길: 탈출 또는 정착 ---- */
let CHOOSING=0;
function needChoice(){return !S.pathChosen&&!S.settle&&!(S.rstage>0)&&S.caveOwned&&S.camp==='cave'}
function checkMission(){if(!S.over&&!CHOOSING&&needChoice()){CHOOSING=1;setTimeout(()=>{if(!S.over&&needChoice())pathChoice();else CHOOSING=0},800)}}
function pathChoice(){showBox((LANG==='en'?`<h2>A Fork in the Road</h2><p class="lead">With a place in the cave at last, you finally have room to think about what comes next.</p><p>Will you sail beyond the horizon, or make this island your home?<br><b>Once you choose, there's no going back.</b></p><ul class="how"><li><b>⛵ Escape</b>: build a raft from logs and rope, pack provisions, and cross the sea.</li><li><b>🏠 Settle</b>: furnish the cave with a bed, table, shelves, water jars, a lamp and murals, and become master of this island.</li></ul>`:`<h2>갈림길</h2><p class="lead">동굴에 자리를 잡으니 비로소 앞날을 생각할 여유가 생겼다.</p><p>수평선 너머로 떠날 것인가, 이 섬을 내 집으로 만들 것인가.<br><b>한 번 고르면 되돌릴 수 없다.</b></p><ul class="how"><li><b>⛵ 탈출</b>: 통나무와 밧줄로 뗏목을 만들고, 항해 준비물을 챙겨 바다를 건넌다.</li><li><b>🏠 정착</b>: 동굴을 침대, 식탁, 선반, 물 항아리, 등불, 벽화로 꾸미고 이 섬의 주인이 된다.</li></ul>`),null,[
  {t:(LANG==='en'?'⛵ Escape':'⛵ 탈출'),fn:()=>{CHOOSING=0;S.pathChosen=1;S.escape=1;S.settle=0;addLog((LANG==='en'?'🧭 <b>New goal: escape the island!</b> Build a raft, pack provisions, and leave this island. (🧭 Mission, top right)':'🧭 <b>새 목표: 섬 탈출!</b> 뗏목을 만들고, 항해 준비물을 챙겨, 이 섬을 떠나자. (오른쪽 위 🧭 미션)'));save();render();setTimeout(missionSheet,400)}},
  {t:(LANG==='en'?'🏠 Settle':'🏠 정착'),fn:()=>{CHOOSING=0;S.pathChosen=1;S.escape=0;S.settle=1;S.furn=S.furn||{};addLog((LANG==='en'?'🏠 <b>New goal: settle the cave!</b> This island is your home. Make the cave a place where people live. (🧭 Mission, top right)':'🏠 <b>새 목표: 동굴 정착!</b> 이 섬이 내 집이다. 동굴을 사람 사는 곳으로 꾸미자. (오른쪽 위 🧭 미션)'));save();buildZone();render();setTimeout(settleSheet,400)}}])}
const FURN=[
 {k:'bed',n:(LANG==='en'?'Wooden bed':'나무 침대'),i:'🛏️',m:{log:2,leaf:6,fabric:1},e:20,eff:(LANG==='en'?'+15 energy when you sleep':'잘 때 기력 +15'),l:(LANG==='en'?'Build a wooden bed':'나무 침대 짜기'),msg:(LANG==='en'?'You build a sturdy frame from logs, pile it thick with palm fronds and cover it with cloth. A <b>wooden bed</b>! No more sleeping on stone.':'통나무로 튼튼한 틀을 짜고 야자잎을 두툼하게 깐 뒤 천을 덮었다. <b>나무 침대</b>! 이제 돌바닥이 아니라 침대에서 잔다.')},
 {k:'table',n:(LANG==='en'?'Table and chairs':'식탁과 의자'),i:'🪑',m:{plank:4,wood:4,rope:2},e:18,eff:(LANG==='en'?'+3 energy when you eat in the cave':'동굴에서 먹으면 기력 +3'),l:(LANG==='en'?'Make a table and chairs':'식탁과 의자 만들기'),msg:(LANG==='en'?'You join planks into a table and set out log stumps for chairs. Now you sit down to eat at a <b>table</b>.':'판자를 이어 식탁을 짜고, 통나무 토막으로 의자를 놓았다. 이제 <b>식탁</b>에 앉아 밥을 먹는다.')},
 {k:'shelf',n:(LANG==='en'?'Food shelf':'식량 선반'),i:'🗄️',m:{plank:3,wood:2,rope:2},e:12,eff:(LANG==='en'?'Cooked food keeps overnight and rats can\'t reach it':'구운 음식이 밤새 상하지 않고 쥐도 못 건드린다'),l:(LANG==='en'?'Put up a food shelf':'식량 선반 세우기'),msg:(LANG==='en'?'You stand a <b>food shelf</b> against the wall. Air flows through it and rats can\'t climb up.':'벽에 기대 <b>식량 선반</b>을 세웠다. 바람이 잘 통하고 쥐가 올라오지 못한다.')},
 {k:'jars',n:(LANG==='en'?'Water jar store':'물 항아리 저장고'),i:'🏺',m:{clay:6,wood:3},e:16,fire:1,eff:(LANG==='en'?'Holds 10 more bowls of water':'물을 10그릇 더 담는다'),l:(LANG==='en'?'Make a water jar store':'물 항아리 저장고 만들기'),msg:(LANG==='en'?'You shape four big clay jars and fire them. Lined up in the corner, they make a solid <b>water store</b>.':'진흙으로 큰 항아리 네 개를 빚어 불에 구웠다. 구석에 줄지어 놓으니 든든한 <b>물 저장고</b>다.')},
 {k:'lamp',n:(LANG==='en'?'Wall lamp':'벽 등불'),i:'🪔',m:{oil:2,can:1,fiber:2},e:6,eff:(LANG==='en'?'+5 energy every night, and peace of mind':'밤마다 기력 +5, 마음이 편해진다'),l:(LANG==='en'?'Hang a wall lamp':'벽 등불 걸기'),msg:(LANG==='en'?'You pour coconut oil into a tin can, set in a fiber wick and hang it on the wall. The cave glows a warm orange. A <b>wall lamp</b>!':'깡통에 코코넛 기름을 붓고 섬유 심지를 꽂아 벽에 걸었다. 동굴 안이 따뜻한 주황빛으로 물든다. <b>벽 등불</b>!')},
 {k:'deco',n:(LANG==='en'?'Murals and decorations':'벽화와 장식'),i:'🎨',m:{stone:3,clay:2,shell:2},e:8,eff:(LANG==='en'?'Better mood every night':'매일 밤 기분이 좋아진다'),l:(LANG==='en'?'Paint murals and decorate':'벽화 그리고 장식하기'),msg:(LANG==='en'?'With charcoal and clay you paint the island and the sun on the wall, and string coconut shells on a cord. Now it really feels like a <b>home</b>.':'숯과 진흙으로 벽에 섬과 해를 그리고, 코코넛 껍데기를 줄에 꿰어 걸었다. 이제 정말 <b>집</b> 같다.')}];
function miss(m){const lack=Object.entries(m).filter(([k,v])=>(S.inv[k]||0)<v).map(([k,v])=>`${_nm(k)} ${S.inv[k]||0}/${v}`);return lack.length?(LANG==='en'?'Missing:':'모자람: ')+lack.join(', '):''}
FURN.forEach(f=>A.push({id:'f_'+f.k,g:'cave',at:'cave',l:f.l,sub:Object.entries(f.m).map(([k,v])=>_nm(k)+' '+v).join(' · ')+' → '+f.eff,t:1,e:f.e,fx:'build',an:'chop',hide:()=>!S.settle||!!(S.furn&&S.furn[f.k]),
  req:()=>(f.fire&&S.fire<=0)?(LANG==='en'?'You need a fire to bake the jars':'항아리를 구우려면 불이 필요하다'):miss(f.m),
  run(){for(const k in f.m)take(k,f.m[k]);S.furn=S.furn||{};S.furn[f.k]=1;S.morale=cl(S.morale+10);let m=f.msg;if(FURN.every(x=>S.furn[x.k])&&!S.wreck2){S.wreck2=1;m+=(LANG==='en'?'<br>🌩 That evening, a great crack echoed from the sea. Another ship must have been wrecked. <b>You should go to the beach.</b>':'<br>🌩 그날 저녁, 바다 쪽에서 우지끈 하는 굉음이 들렸다. 또 배가 난파된 모양이다. <b>해변으로 가 봐야겠다.</b>')}return m}}));
A.push({id:'rescue',g:'beach',at:'beach',l:(LANG==='en'?'Rescue the fallen stranger':'쓰러진 사람 구하기'),sub:(LANG==='en'?'1 clean water':'깨끗한 물 1'),t:1,e:10,fx:'splash',an:'search',hide:()=>!S.wreck2||!!S.rescued,req:()=>!has('cleanW')?(LANG==='en'?'You need 1 clean water (to give her)':'깨끗한 물 1이 필요하다 (먹여야 한다)'):'',
  run(){take('cleanW');S.rescued=1;S.rescuing=1;return (LANG==='en'?'A young woman lies among the broken planks. She\'s still breathing! You hold up her head and trickle in a little water, and she coughs and opens her eyes.':'부서진 널빤지 사이에 젊은 여자가 쓰러져 있다. 숨은 붙어 있다! 고개를 받쳐 물을 조금씩 흘려 넣자, 그녀가 기침을 하며 눈을 떴다.')}});
function settleSheet(){const F=S.furn||{};sheet2((LANG==='en'?'🏠 Mission: Settle the cave':'🏠 미션: 동굴 정착'),()=>(LANG==='en'?`<p style="margin:0 0 6px">Turn the empty rock cave into a real home. Once all six are in place, who knows what might happen.</p><ul class="mis">${FURN.map(f=>`<li>${F[f.k]?'✅':'⬜'} ${f.i} <b>${f.n}</b> <small>${Object.entries(f.m).map(([k,v])=>`${nmL(k)} ${Math.min(S.inv[k]||0,v)}/${v}`).join(' · ')} — ${f.eff}</small></li>`).join('')}</ul>`:`<p style="margin:0 0 6px">텅 빈 바위굴을 사람 사는 집으로 꾸미자. 여섯 가지를 다 갖추면 무슨 일이 생길지도.</p><ul class="mis">${FURN.map(f=>`<li>${F[f.k]?'✅':'⬜'} ${f.i} <b>${f.n}</b> <small>${Object.entries(f.m).map(([k,v])=>`${_nm(k)} ${Math.min(S.inv[k]||0,v)}/${v}`).join(' · ')} — ${f.eff}</small></li>`).join('')}</ul>`)+(FURN.some(f=>!F[f.k])?(LANG==='en'?`<h4>Build</h4><div class="pas">${FURN.filter(f=>!F[f.k]).map(f=>btnFor('f_'+f.k)).join('')}</div>`:`<h4>만들기</h4><div class="pas">${FURN.filter(f=>!F[f.k]).map(f=>btnFor('f_'+f.k)).join('')}</div>`):'')+(S.wreck2&&!S.rescued?(LANG==='en'?'<p>🌩 <b>Someone is lying on the beach!</b> Bring clean water and go see.</p>':'<p>🌩 <b>해변에 누군가 쓰러져 있다!</b> 깨끗한 물을 챙겨 가 보자.</p>'):''))}
A.push({id:'clayB',g:'jungle',at:'jungle',l:(LANG==='en'?'Dig clay':'진흙 캐기'),sub:(LANG==='en'?'The mud wallow where the boar rolled':'멧돼지가 듹굴던 진흙 구덩이'),t:1,e:12,fx:'dig',an:'dig',hide:()=>!(S.boarKills>0),req:()=>S.boarFound?(LANG==='en'?'The boar is standing its ground':'멧돼지가 버티고 있다'):'',
  run(){const n=rnd(2,3);give('clay',n);return (LANG==='en'?`You scoop <b>${n} lumps of sticky clay</b> from the boar's mud wallow.`:`멧돼지가 듹굴던 진흙 구덩이에서 찰진 <b>진흙 ${n}</b>덩이를 퍼 담았다.`)}});
A.push({id:'clayC',g:'cave',at:'cave',l:(LANG==='en'?'Dig out clay':'진흙 파내기'),sub:(LANG==='en'?'Wet floor deep in the cave':'동굴 안쪽 젖은 바닥'),t:1,e:12,fx:'dig',an:'dig',hide:()=>true,req:()=>'',
  run(){const n=rnd(2,3);give('clay',n);return (LANG==='en'?`You dig the damp floor deep in the cave where water seeps through: <b>${n} lumps of clay</b>. You can get clay here even without a stream.`:`물이 스며 나오는 동굴 안쪽 바닥을 파 <b>진흙 ${n}</b>덩이를 퍼냈다. 개울이 없어도 여기서 진흙을 얻을 수 있다.`)}});
function caveFurn(){const F=S.furn||{};const wd=std(0x8a5a34),wd2=std(0x6b4a2a);
 if(false){const g=grp(-4,-5.8);const m=add(new T.Mesh(new T.CircleGeometry(1,14),std(0x4a3626)),g,{cast:false});m.rotation.x=-Math.PI/2;m.position.y=.04;const w=add(new T.Mesh(new T.CircleGeometry(.35,10),new T.MeshStandardMaterial({color:0x6d8f8a,roughness:.1})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.set(.3,.06,.2);hs(['clayC'],-4,-5.8,(LANG==='en'?'Wet clay floor':'젖은 진흙 바닥'),g)}
 if(S.settle&&FURN.some(f=>!F[f.k])){const g=grp(-1.5,-3.5);for(let i=0;i<4;i++){const p=add(new T.Mesh(new T.BoxGeometry(1.4,.1,.3),wd),g);p.position.set(0,.06+i*.1,(i%2)*.2-.1);p.rotation.y=i*.4}hs(FURN.map(f=>'f_'+f.k),-1.5,-3.5,(LANG==='en'?'Furnish the home':'집 꾸미기'),g);HOT[HOT.length-1].settle=1}
 if(F.bed){const g=grp(-6.5,-2);g.rotation.y=.25;const fr=add(new T.Mesh(new T.BoxGeometry(2.4,.35,1.3),wd),g);fr.position.y=.35;[[-1.1,-.55],[1.1,-.55],[-1.1,.55],[1.1,.55]].forEach(([x,z])=>{const l=add(new T.Mesh(new T.CylinderGeometry(.08,.08,.4,6),wd2),g);l.position.set(x,.15,z)});const hb=add(new T.Mesh(new T.BoxGeometry(.15,.9,1.3),wd2),g);hb.position.set(-1.2,.75,0);const mt=add(new T.Mesh(new T.BoxGeometry(2.2,.2,1.15),std(0x7fa34a)),g);mt.position.y=.62;const bl=add(new T.Mesh(new T.BoxGeometry(1.3,.08,1.2),std(0xd9cfa8)),g);bl.position.set(.4,.75,0);const pl=add(new T.Mesh(new T.BoxGeometry(.45,.15,.7),std(0xf1e6cc)),g);pl.position.set(-.85,.8,0);hs(['rest'],-6.5,-2,(LANG==='en'?'Wooden bed':'나무 침대'),g)}
 if(F.table){const g=grp(.8,-4.9);const tp=add(new T.Mesh(new T.BoxGeometry(1.9,.12,1.1),wd),g);tp.position.y=.8;[[-.8,-.45],[.8,-.45],[-.8,.45],[.8,.45]].forEach(([x,z])=>{const l=add(new T.Mesh(new T.CylinderGeometry(.06,.06,.8,6),wd2),g);l.position.set(x,.4,z)});[-1.4,1.4].forEach(x=>{const st=add(new T.Mesh(new T.CylinderGeometry(.3,.33,.5,10),wd2),g);st.position.set(x,.25,0)});const c=add(new T.Mesh(new T.IcosahedronGeometry(.18,0),std(0x6b4a22)),g);c.position.set(-.3,.98,.1);const b=add(new T.Mesh(new T.SphereGeometry(.2,10,6,0,6.28,Math.PI/2,Math.PI/2),std(0x8a6a42,{side:T.DoubleSide})),g);b.position.set(.4,1.06,-.1)}
 if(F.shelf){const g=grp(6,-3.8);g.rotation.y=-.5;[-.8,.8].forEach(x=>{const p=add(new T.Mesh(new T.BoxGeometry(.12,2.2,.12),wd2),g);p.position.set(x,1.1,0)});const cols=[0xc98a4a,0xf2d03a,0xa55a33];for(let i=0;i<3;i++){const s=add(new T.Mesh(new T.BoxGeometry(1.8,.08,.5),wd),g);s.position.y=.5+i*.65;for(let j=0;j<3;j++){const it=add(new T.Mesh(new T.BoxGeometry(.25,.25,.25),std(cols[(i+j)%3])),g);it.position.set(-.55+j*.55,.66+i*.65,0)}}}
 if(F.jars){const g=grp(-6.5,2.8);for(let i=0;i<4;i++){const j=add(new T.Mesh(new T.CylinderGeometry(.3,.42,.95,10),std(0xa55a33)),g);j.position.set((i%2)*.85-.4,.48,Math.floor(i/2)*.85-.4);const lid=add(new T.Mesh(new T.CylinderGeometry(.22,.22,.08,10),std(0x7a4228)),g);lid.position.set(j.position.x,.98,j.position.z)}}
 if(F.lamp)[[-5,-4.6],[3.2,-6.3]].forEach(([x,z])=>{const pg=grp(x,z);const po=add(new T.Mesh(new T.CylinderGeometry(.06,.08,2,6),wd2),pg);po.position.y=1;const g=grp(x,z,2.05);add(new T.Mesh(new T.CylinderGeometry(.14,.14,.25,10),std(0x888888)),g);const fl=new T.Mesh(new T.ConeGeometry(.1,.3,6),new T.MeshBasicMaterial({color:0xffc04a}));fl.position.y=.28;g.add(fl);const L=new T.PointLight(0xffa64a,1.3,14,2);L.position.y=.5;g.add(L)});
 if(F.deco){const g=grp(-3.2,-5.2);g.rotation.y=.35;[-1.6,1.6].forEach(px=>{const p=add(new T.Mesh(new T.CylinderGeometry(.07,.08,2.7,6),wd2),g);p.position.set(px,1.35,-.05)});const c=document.createElement('canvas');c.width=256;c.height=128;const x=c.getContext('2d');x.fillStyle='#8a6a4a';x.fillRect(0,0,256,128);x.fillStyle='#ffd23a';x.beginPath();x.arc(200,30,16,0,7);x.fill();x.strokeStyle='#3a2414';x.lineWidth=4;x.beginPath();x.moveTo(40,110);x.lineTo(60,50);x.stroke();x.fillStyle='#3f7a30';x.beginPath();x.ellipse(60,48,30,10,0,0,7);x.fill();x.strokeStyle='#fff4d6';x.lineWidth=3;x.beginPath();x.arc(130,62,8,0,7);x.moveTo(130,70);x.lineTo(130,95);x.moveTo(118,80);x.lineTo(142,80);x.moveTo(130,95);x.lineTo(120,112);x.moveTo(130,95);x.lineTo(140,112);x.stroke();x.fillStyle='#2f9ed6';x.fillRect(0,112,256,16);
   const pm=new T.Mesh(new T.PlaneGeometry(3,1.5),new T.MeshStandardMaterial({map:new T.CanvasTexture(c)}));pm.position.y=1.5;g.add(pm);for(let i=0;i<9;i++){const s=add(new T.Mesh(new T.SphereGeometry(.09,6,4),std([0xf2e6d8,0xe8c4b0,0xd9a0a0][i%3])),g);s.position.set(-1.6+i*.4,2.5,.05)}}}
function womanSpot(){const g=grp(1,-2.3);g.rotation.y=.6;const sk=std(0xf0c4a0),hr=std(0x3a2414);const dr=add(new T.Mesh(new T.CylinderGeometry(.28,.34,1.3,10),std(0x5fa0d6)),g);dr.rotation.z=Math.PI/2;dr.position.set(0,.25,0);const hd=add(new T.Mesh(new T.SphereGeometry(.3,14,10),sk),g);hd.position.set(-.95,.28,0);const h1=add(new T.Mesh(new T.SphereGeometry(.34,12,8),hr),g);h1.scale.set(1.3,.6,1.1);h1.position.set(-1.15,.22,0);for(let i=0;i<3;i++){const h2=add(new T.Mesh(new T.SphereGeometry(.18,8,6),hr),g);h2.position.set(-1.45-i*.12,.1,(i-1)*.25)}[.3,-.3].forEach(z=>{const a=add(new T.Mesh(new T.CylinderGeometry(.07,.07,.7,6),sk),g);a.rotation.z=Math.PI/2;a.position.set(-.3,.2,z)});[.15,-.15].forEach(z=>{const l=add(new T.Mesh(new T.CylinderGeometry(.08,.08,.8,6),sk),g);l.rotation.z=Math.PI/2;l.position.set(1.05,.15,z)});for(let i=0;i<3;i++){const p=add(new T.Mesh(new T.BoxGeometry(1.3,.1,.3),plankM()),g);p.position.set(-.5+i*.8,.05,1+i*.3);p.rotation.y=i}hs(['rescue'],1,-2.3,(LANG==='en'?'Fallen stranger':'쓰러진 사람'),g);HOT[HOT.length-1].catchy=1}
function settleEnd(){S.rescuing=0;S.over=true;busy=false;clearSave();closePop();cgSync();
  try{localStorage.setItem('nanpa_settles',String((+localStorage.getItem('nanpa_settles')||0)+1))}catch(e){}const D=S.day;
  showBox((LANG==='en'?`<div class="ending"><p class="eyebrow">🏝️ SETTLER ENDING 🏝️</p><h2 class="ecg">Master of the Island</h2><p class="elead">Together <b>with her</b>, you have become master of this island.</p><img class="eart wide" src="https://jiniww-netizen.github.io/Castaway/settle.jpg" alt="Two people watching the sunset over the sea together"><div class="ehero"><span class="ebig" id="ecount">0</span><span class="eunit">days</span><p>Days spent building a life on a desert island with bare hands</p></div>
   <div class="elog" style="max-height:none"><p style="animation-delay:1.2s">A bed, a table, shelves, water jars, a lamp, murals. Before you knew it, the empty rock cave had become a home.</p><p style="animation-delay:2s">That evening, a great crack echoed from the sea. Another ship had been wrecked.</p><p style="animation-delay:2.8s">On the beach, among the broken planks, lay a <b>young woman</b>.</p><p style="animation-delay:3.6s">When you gave her water, she slowly opened her eyes. "...Where... am I?"</p><p class="fin" style="animation-delay:4.4s">"Don't worry. You can live here."<br>On this island, you are no longer alone.</p></div>
   <p class="esub" style="animation-delay:5.2s">This island's story begins anew.</p></div>`:`<div class="ending"><p class="eyebrow">🏝️ 정착 엔딩 🏝️</p><h2 class="ecg">섬의 주인</h2><p class="elead">당신은 <b>그녀와 함께</b> 이 섬의 주인이 되었습니다.</p><img class="eart wide" src="https://jiniww-netizen.github.io/Castaway/settle.jpg" alt="노을 진 바다를 함께 바라보는 두 사람"><div class="ehero"><span class="ebig" id="ecount">0</span><span class="eunit">일</span><p>맨손으로 일군 무인도의 날들</p></div>
   <div class="elog" style="max-height:none"><p style="animation-delay:1.2s">침대, 식탁, 선반, 물 항아리, 등불, 벽화. 텅 빈 바위굴은 어느새 사람 사는 집이 되었다.</p><p style="animation-delay:2s">그날 저녁, 바다 쪽에서 우지끈 하는 굉음이 들렸다. 또 배가 난파된 모양이었다.</p><p style="animation-delay:2.8s">해변에 나가 보니, 부서진 널빤지 사이에 <b>젊은 여자</b>가 쓰러져 있었다.</p><p style="animation-delay:3.6s">물을 먹이자 그녀가 천천히 눈을 떴다. "...여기가... 어디죠?"</p><p class="fin" style="animation-delay:4.4s">"걱정 마세요. 여기서는 살 수 있어요."<br>이 섬에서, 이제 혼자가 아니다.</p></div>
   <p class="esub" style="animation-delay:5.2s">이 섬의 이야기는 여기서 새로 시작된다.</p></div>`),(LANG==='en'?'🏝️ Try a new island':'🏝️ 새 섬에서 다시 도전'));
  {const ov=$('ov'),cf=document.createElement('div');cf.className='confetti';const C=['#ff6a3d','#ffd23a','#3fb6d6','#7fc65a','#ff8fb1','#fff4d6'];for(let i=0;i<90;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=C[i%C.length];p.style.animationDelay=(Math.random()*2.5)+'s';p.style.animationDuration=(3+Math.random()*3)+'s';if(i%3===0)p.style.borderRadius='50%';cf.appendChild(p)}ov.appendChild(cf)}
  {const el=$('ecount'),t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/1500);if(el)el.textContent=Math.round(D*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
  $('box').scrollTop=0;sfx('fanfare');setTimeout(()=>sfx('fanfare'),2600)}
function checkMissionOld(){if(false){S.escape=1;addLog((LANG==='en'?'🧭 <b>New goal: escape the island!</b> Settled in the cave, you can finally see past the horizon. Build a raft, pack provisions, and leave this island. (🧭 Mission, top right)':'🧭 <b>새 목표: 섬 탈출!</b> 동굴에 자리를 잡으니 비로소 수평선 너머가 보인다. 뗏목을 만들고, 항해 준비물을 챙겨, 이 섬을 떠나자. (오른쪽 위 🧭 미션)'));setTimeout(()=>{if(!S.over)missionSheet()},900)}}
function missionSheet(){sheet2(()=>tx('🧭 미션: 섬 탈출','🧭 Mission: Escape the island'),()=>{const st=S.rstage||0;const ck=(o)=>o?'✅':'⬜';
  const parts=[['log',(LANG==='en'?'Logs':'통나무'),(LANG==='en'?'With a hand axe, in the palm grove or jungle':'손도끼로 야자숲·정글에서')],['hrope',(LANG==='en'?'Thick rope':'굵은 밧줄'),(LANG==='en'?'Workbench: 3 rope':'작업대: 밧줄 3')],['float',(LANG==='en'?'Floats':'부력통'),(LANG==='en'?'Workbench: 3 bamboo + clay, or 2 bottles/cans + rope':'작업대: 대나무 3+진흙, 또는 병·깡통 2+밧줄')],['sail',(LANG==='en'?'Sail':'돛'),(LANG==='en'?'Workbench: tarp or 2 cloth + 2 rope + 2 firewood (weave cloth from thread or lace scraps together)':'작업대: 방수포나 천 2 + 밧줄 2 + 장작 2 (천은 실로 짜거나 천 조각을 엮어서)')],['oar',(LANG==='en'?'Oar and rudder':'노와 키'),(LANG==='en'?'Workbench: 3 firewood + 2 planks + knife':'작업대: 장작 3 + 판자 2 + 칼')]];
  return (LANG==='en'?`<p style="margin:0 0 6px">${tx('뗏목을 만들고, 바다에서 버틸 물과 식량을 챙겨 맑은 날 아침 해변에서 출항하자.','Build a raft, pack water and food, and set sail from the beach on a clear morning.')}</p>
  <h4>1. ${tx('뗏목 부품','Raft parts')}</h4><ul class="mis">${parts.map(([k,n,h])=>{const v=Math.min(partHave(k),RAFTN[k]);return `<li>${ck(v>=RAFTN[k])} ${ICON[k]||''} <b>${n}</b> ${v}/${RAFTN[k]} <small>${h}</small></li>`}).join('')}</ul>
  <h4>2. ${tx('해변에서 조립','Assemble on the beach')}</h4><ul class="mis"><li>${ck(st>=1)} ① Lash the logs <small>8 logs · 4 thick rope</small></li><li>${ck(st>=2)} ② Attach the floats <small>4 floats · 2 thick rope</small></li><li>${ck(st>=3)} ③ Raise mast, sail and rudder <small>Sail · oar and rudder · 2 firewood</small></li></ul>
  <h4>3. ${tx('항해 준비물 (5~8일 항해)','Provisions (5–8 day voyage)')}</h4><ul class="mis">${PROV.map(([k,n,ko,en,h])=>{const v=provHave(k);return `<li>${ck(v>=n)} ${ICON[k]||(k==='_food'?'🥓':k==='_fish'?'🎣':'')} <b>${tx(ko,en)}</b> ${Math.min(v,n)}/${n} <small>${h}</small></li>`}).join('')}</ul>
  <h4>4. ${tx('출항','Set sail')}</h4><ul class="mis"><li>${ck(goodSea())} ${tx('맑거나 무더운 날','Clear or hot weather')} <small>${tx('지금','Now')}: ${wxL(S.weather)}</small></li><li>${ck(S.hour<=10)} ${tx('아침 10시 전','Before 10 AM')}</li></ul>
  <p><small>${tx('망원경, 물주머니, 그물, 가죽옷, 진흙 항아리, 여분의 물, 좋은 건강은 항해 성공률을 높인다.','Spyglass, waterskin, net, hide coat, clay jar, extra water and good health improve your odds.')}</small></p>`:`<p style="margin:0 0 6px">${tx('뗏목을 만들고, 바다에서 버틸 물과 식량을 챙겨 맑은 날 아침 해변에서 출항하자.','Build a raft, pack water and food, and set sail from the beach on a clear morning.')}</p>
  <h4>1. ${tx('뗏목 부품','Raft parts')}</h4><ul class="mis">${parts.map(([k,n,h])=>{const v=Math.min(partHave(k),RAFTN[k]);return `<li>${ck(v>=RAFTN[k])} ${ICON[k]||''} <b>${n}</b> ${v}/${RAFTN[k]} <small>${h}</small></li>`}).join('')}</ul>
  <h4>2. ${tx('해변에서 조립','Assemble on the beach')}</h4><ul class="mis"><li>${ck(st>=1)} ① 통나무 엮기 <small>통나무 8 · 굵은 밧줄 4</small></li><li>${ck(st>=2)} ② 부력통 달기 <small>부력통 4 · 굵은 밧줄 2</small></li><li>${ck(st>=3)} ③ 돛대·돛·키 세우기 <small>돛 · 노와 키 · 장작 2</small></li></ul>
  <h4>3. ${tx('항해 준비물 (5~8일 항해)','Provisions (5–8 day voyage)')}</h4><ul class="mis">${PROV.map(([k,n,ko,en,h])=>{const v=provHave(k);return `<li>${ck(v>=n)} ${ICON[k]||(k==='_food'?'🥓':k==='_fish'?'🎣':'')} <b>${tx(ko,en)}</b> ${Math.min(v,n)}/${n} <small>${h}</small></li>`}).join('')}</ul>
  <h4>4. ${tx('출항','Set sail')}</h4><ul class="mis"><li>${ck(goodSea())} ${tx('맑거나 무더운 날','Clear or hot weather')} <small>${tx('지금','Now')}: ${wxL(S.weather)}</small></li><li>${ck(S.hour<=10)} ${tx('아침 10시 전','Before 10 AM')}</li></ul>
  <p><small>${tx('망원경, 물주머니, 그물, 가죽옷, 진흙 항아리, 여분의 물, 좋은 건강은 항해 성공률을 높인다.','Spyglass, waterskin, net, hide coat, clay jar, extra water and good health improve your odds.')}</small></p>`)})}
function raftMesh(st){const g=new T.Group();const lm=std(0x7a5532),rm=std(0xc9a86a);
  if(st>=1){for(let i=0;i<8;i++){const l=new T.Mesh(new T.CylinderGeometry(.2,.22,4.2,7),lm);l.rotation.x=Math.PI/2;l.position.set(-1.6+i*.46,.25,0);l.castShadow=true;g.add(l)}[-1.5,1.5].forEach(z=>{const b=new T.Mesh(new T.CylinderGeometry(.06,.06,3.9,5),rm);b.rotation.z=Math.PI/2;b.position.set(0,.48,z);g.add(b)})}
  if(st>=2)[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]].forEach(([x,z])=>{const f=new T.Mesh(new T.CylinderGeometry(.22,.22,1.2,8),std(0x8fbf4a));f.rotation.x=Math.PI/2;f.position.set(x,.02,z);g.add(f)});
  if(st>=3){const m=new T.Mesh(new T.CylinderGeometry(.08,.1,4,6),lm);m.position.y=2.4;g.add(m);const sl=new T.Mesh(new T.PlaneGeometry(2.4,2.6),std(0xf1e6cc,{side:T.DoubleSide}));sl.position.set(0,2.8,.12);g.add(sl);g.userData.sail=sl;const yd=new T.Mesh(new T.CylinderGeometry(.05,.05,2.6,5),lm);yd.rotation.z=Math.PI/2;yd.position.set(0,4.1,.12);g.add(yd);const rd=new T.Mesh(new T.BoxGeometry(.1,.7,.8),lm);rd.position.set(0,.3,2.4);g.add(rd)}
  return g}
async function escapeSeq(){S.departing=false;S.over=true;busy=true;clearSave();closePop();cgSync();
  try{localStorage.setItem('nanpa_escapes',String((+localStorage.getItem('nanpa_escapes')||0)+1))}catch(e){}
  if(S.zone!=='beach')await travel('beach');
  if(HAS3D&&FX.raft){const r=FX.raft,t0=performance.now(),p0=r.position.clone();man.visible=false;r.add(man);man.position.set(0,.5,.6);man.visible=true;
    sfx('waves');await new Promise(res=>{(function f(n){const k=Math.min(1,(n-t0)/7000);r.position.set(p0.x+k*4,p0.y-.1+Math.sin(n*.003)*.08,p0.z-k*k*30);r.rotation.z=Math.sin(n*.002)*.05;S.pos=[r.position.x*.8,r.position.z*.6];S.dark=k*.55;if(k<1)requestAnimationFrame(f);else res()})(t0)})}
  busy=false;const v=S.voyage||{days:6,log:[],end:'ship'};const done=GOALS.filter(g=>g[2]());const D=S.day;
  let fast=0,newRec=false,cnt=1;try{fast=+localStorage.getItem('nanpa_fast')||0;if(!fast||D<fast){newRec=true;fast=D;localStorage.setItem('nanpa_fast',D)}cnt=+localStorage.getItem('nanpa_escapes')||1}catch(e){}
  const rank=D<20?['⚡',(LANG==='en'?'Lightning Escapee':'번개 탈출자'),'Lightning Escapee']:D<35?['🧭',(LANG==='en'?'Seasoned Survivor':'노련한 생존자'),'Seasoned Survivor']:D<60?['🌊',(LANG==='en'?'Sea Crosser':'바다를 건넌 자'),'Sea Crosser']:['🌟',(LANG==='en'?'Legendary Castaway':'전설의 표류자'),'Legendary Castaway'];
  const opened=Object.values(S.zones).filter(z=>z.open).length;
  const fin=v.end==='ship'?tx('<b>'+(v.days+1)+'일째 새벽.</b> 수평선에 연기 한 줄. 화물선이다! 마지막 횃불을 미친 듯이 흔들었다. 배가 방향을 틀고, 뱃고동이 길게 울렸다.','<b>Dawn of day '+(v.days+1)+'.</b> A thread of smoke on the horizon: a freighter! You waved your last torch like mad. The ship turned. Its horn sounded.'):tx('<b>'+(v.days+1)+'일째 아침.</b> 구름 아래 초록 언덕과 지붕들. 사람이 사는 섬이다! 마지막 힘을 다해 노를 저었다. 해변에서 아이들이 손을 흔든다.','<b>Morning of day '+(v.days+1)+'.</b> Green hills and rooftops under the clouds. An inhabited island! You rowed with the last of your strength. Children waved from the beach.');
  const st=[[D,tx('무인도에서 산 날','Days on the island'),'🏝️'],[v.days,tx('바다를 건넌 날','Days at sea'),'⛵'],[done.length+'/'+GOALS.length,tx('이룬 업적','Achievements'),'🏆'],[S.known.length,tx('알아낸 조합','Recipes learned'),'📖'],[opened,tx('밟아 본 땅','Places explored'),'🗺️'],[(S.boarKills||0)+(S.deep||0),tx('사냥·깊은 탐사','Hunts & expeditions'),'🐗']];
  showBox(`<div class="ending"><p class="eyebrow">🎉 ${tx('무인도 탈출 성공','ESCAPE COMPLETE')} 🎉</p>
   <h2 class="ecg">${tx('축하합니다!','Congratulations!')}</h2>
   <p class="elead">${tx('당신은 드디어 <b>섬을 탈출했습니다.</b>','You have finally <b>escaped the island.</b>')}</p><img class="eart" src="https://jiniww-netizen.github.io/Castaway/escape.jpg" alt="${tx('뗏목 위에서 활짝 웃으며 V를 하는 표류자','The castaway grinning with a V sign on his raft')}">
   <div class="ehero"><span class="ebig" id="ecount">0</span><span class="eunit">${tx('일','days')}</span><p>${tx('맨손으로 무인도에서 살아남은 날','Days survived on a desert island with bare hands')}</p></div>
   <div class="erank">${rank[0]} ${tx('칭호','Title')}: <b>${tx(rank[1],rank[2])}</b></div>
   <div class="estats">${st.map(([n,l,i],k)=>`<div style="animation-delay:${1.6+k*.15}s"><i>${i}</i><b>${n}</b><span>${l}</span></div>`).join('')}</div>
   <p class="erec">${newRec?`🥇 <b>${tx('최단 탈출 기록!','New fastest escape!')}</b> ${D}${tx('일','d')}`:`${tx('최단 탈출 기록','Fastest escape')}: <b>${fast}${tx('일','d')}</b>`} · ${tx('지금까지 탈출','Total escapes')} <b>${cnt}${tx('번','')}</b></p>
   <details class="elogd"><summary>📜 ${tx('항해 일지','Voyage log')}</summary><div class="elog">${v.log.map((l,i)=>`<p style="animation-delay:${2.6+i*.4}s">${l}</p>`).join('')}<p class="fin" style="animation-delay:${2.9+v.log.length*.4}s">${fin}</p></div></details>
   <p class="esub">${tx('물을 찾고, 불을 피우고, 집을 짓고, 마침내 바다를 건넜다.<br>이 섬은 당신의 섬이었다.','You found water, made fire, built a home, and finally crossed the sea.<br>This island was yours.')}</p></div>`,tx('🏝️ 새 섬에서 다시 도전','🏝️ Try a new island'));
  {const ov=$('ov'),cf=document.createElement('div');cf.className='confetti';const C=['#ff6a3d','#ffd23a','#3fb6d6','#7fc65a','#ff8fb1','#fff4d6'];
   for(let i=0;i<90;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=C[i%C.length];p.style.animationDelay=(Math.random()*2.5)+'s';p.style.animationDuration=(3+Math.random()*3)+'s';p.style.transform=`rotate(${Math.random()*360}deg)`;if(i%3===0)p.style.borderRadius='50%';cf.appendChild(p)}ov.appendChild(cf)}
  {const el=$('ecount'),t0=performance.now();(function f(n){const k=Math.min(1,(n-t0)/1500);if(el)el.textContent=Math.round(D*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
  $('box').scrollTop=0;requestAnimationFrame(()=>{$('box').scrollTop=0});sfx('fanfare');setTimeout(()=>sfx('fanfare'),2600)}

const CATCH={trap:{z:'beach',ico:'🐟',ko:(LANG==='en'?'fish trap':'물고기 덫'),rot:(LANG==='en'?'You didn\'t collect yesterday\'s catch from the trap, and the fish <b>rotted</b> in the sun.':'어제 덫에 걸린 물고기를 거두지 않았더니, 햇볕에 상해 <b>썩어 버렸다</b>.')},snare:{z:'grove',ico:'🐇',ko:(LANG==='en'?'snare':'올무'),rot:(LANG==='en'?'You left the rabbit in the snare for over a day; the flies found it and it <b>rotted beyond eating</b>.':'올무에 걸린 토끼를 하루 넘게 내버려 두었더니 파리가 꼬이고 <b>썩어 먹을 수 없게</b> 됐다.')},btrap:{z:'grove',ico:'🐦',ko:(LANG==='en'?'bird trap':'새 덫'),rot:(LANG==='en'?'You didn\'t collect the bird trap in time, and <b>ants and crabs ate everything</b>.':'새 덫에 걸린 것을 제때 거두지 않아 <b>개미와 게가 다 먹어 치웠다</b>.')}};
function collect(k){const c=S.caught&&S.caught[k];if(!c)return '';const g=gain(c.it);delete S.caught[k];S.morale=cl(S.morale+4);return (LANG==='en'?`${CATCH[k].ico} You collected ${g} from the ${CATCH[k].ko}!`:`${CATCH[k].ico} ${CATCH[k].ko}에서 ${g}을(를) 거뒀다!`)}
A.push({id:'getTrap',g:'beach',at:'beach',l:(LANG==='en'?'🐟 Collect the trap':'🐟 덫 거두기'),t:0,e:1,fx:'splash',an:'search',hide:()=>!(S.caught&&S.caught.trap),req:()=>'',run(){return collect('trap')}},
 {id:'getSnare',g:'grove',at:'grove',l:(LANG==='en'?'🐇 Collect the snare':'🐇 올무 거두기'),t:0,e:1,fx:'pickup',an:'search',hide:()=>!(S.caught&&S.caught.snare),req:()=>'',run(){return collect('snare')}},
 {id:'getBtrap',g:'grove',at:'grove',l:(LANG==='en'?'🐦 Collect the bird trap':'🐦 새 덫 거두기'),t:0,e:1,fx:'pickup',an:'search',hide:()=>!(S.caught&&S.caught.btrap),req:()=>'',run(){return collect('btrap')}});
function catchMark(k,x,z,kind){const g=grp(x,z);const b=new T.Group();g.add(b);
  if(kind==='fish'){for(let i=0;i<2;i++){const f=add(new T.Mesh(new T.SphereGeometry(.22,8,6),std(0xd9883a)),b);f.scale.set(1.6,.7,.6);f.position.set(i*.4-.2,.25,i*.3);const tl=add(new T.Mesh(new T.ConeGeometry(.15,.25,4),std(0xd9883a)),b);tl.rotation.z=Math.PI/2;tl.position.set(i*.4-.62,.25,i*.3)}}
  else if(kind==='rabbit'){const bd=add(new T.Mesh(new T.SphereGeometry(.28,8,6),std(0x9c8a78)),b);bd.scale.set(1.3,.8,.9);bd.position.y=.25;[-.08,.08].forEach(e=>{const ear=add(new T.Mesh(new T.CylinderGeometry(.04,.05,.35,5),std(0x9c8a78)),b);ear.position.set(.3,.55,e);ear.rotation.z=-.4})}
  else{const bd=add(new T.Mesh(new T.SphereGeometry(.2,8,6),std(0x5d6b73)),b);bd.position.y=.5;const wg=add(new T.Mesh(new T.BoxGeometry(.5,.04,.2),std(0x48545a)),b);wg.position.y=.55}
  const ex=add(new T.Mesh(new T.SphereGeometry(.14,8,6),new T.MeshBasicMaterial({color:0xffd23a})),g);ex.position.y=1.5;const ex2=add(new T.Mesh(new T.CylinderGeometry(.08,.12,.5,6),new T.MeshBasicMaterial({color:0xffd23a})),g);ex2.position.y=2;
  FX.catches.push({b,ex,ex2});hs(['get'+k[0].toUpperCase()+k.slice(1)],x,z,`${CATCH[k].ico} ${tx('걸렸다! 거두기','Caught! Collect')}`,g);HOT[HOT.length-1].direct=1;HOT[HOT.length-1].catchy=1}
/* ===== 미니게임 ===== */
const MGIDS={fish:'fish',fishL:'fish',rabbit:'rabbit',boar:'boar',drive:'lizard'};
function mg(p){if(S._mg===true||S._mg===false){const r=S._mg;S._mg=null;return r}return chance(p)}
function playMG(kind,p){MUS.mg=kind;musicTick();return new Promise(res0=>{const res=r=>{MUS.mg=null;musicTick();res0(r)};
  const ov=document.createElement('div');ov.className='mg';ov.innerHTML=`<div class="mgtop"><b class="mgt"></b><span class="mgs"></span></div><canvas class="mgc" width="640" height="360"></canvas><div class="mgmsg"></div><div class="mgbtns"></div><button class="mgskip">${tx('운에 맡기기','Leave it to luck')}</button>`;
  document.body.appendChild(ov);const cv=ov.querySelector('canvas'),c=cv.getContext('2d'),W=640,H=360;const $t=ov.querySelector('.mgt'),$s=ov.querySelector('.mgs'),$m=ov.querySelector('.mgmsg'),$b=ov.querySelector('.mgbtns');
  let done=false,raf=0,keyH=null;const T0=()=>performance.now();
  const finish=(r)=>{if(done)return;done=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);setTimeout(()=>{ov.remove();res(r)},r===null?0:900)};
  const kd=e=>{if(keyH){const k=e.key;if([' ','Enter','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k)){e.preventDefault();keyH(k)}}};document.addEventListener('keydown',kd);
  ov.querySelector('.mgskip').onclick=()=>{finish(null)};
  const btns=(arr)=>{$b.innerHTML=arr.map((x,i)=>`<button data-i="${i}" class="${x.c||''}">${x.t}</button>`).join('');$b.querySelectorAll('button').forEach(el=>el.onpointerdown=e=>{e.preventDefault();arr[+el.dataset.i].f()})};
  const msg=(t,cls)=>{$m.className='mgmsg '+(cls||'');$m.innerHTML=t};
  const emo=(e,x,y,sz,rot)=>{c.save();c.translate(x,y);if(rot)c.rotate(rot);c.font=`${sz}px serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(e,0,0);c.restore()};
  const bar=(pos,z0,z1,y)=>{c.fillStyle='#0006';c.fillRect(60,y,W-120,26);c.fillStyle='#7fc65a';c.fillRect(60+(W-120)*z0,y,(W-120)*(z1-z0),26);c.fillStyle='#fff';c.fillRect(60+(W-120)*pos-3,y-8,6,42)};
  const hp=()=>{$s.textContent=`❤️ ${Math.round(S.health)}`};
  const hit=(d,why)=>{hurt(d,why);sfx('hurt');hp();cv.classList.remove('shake');void cv.offsetWidth;cv.classList.add('shake')};
  // --- 공용: 타이밍 바 (n번 중 need번 맞히기)
  function sweep(title,zone,tries,need,speed,bg,icon,label,cb){let hits=0,left=tries,pos=0,dir=1,z0=.5-zone/2+(Math.random()-.5)*(.6-zone),lock=0;const z1=()=>z0+zone;let last=T0();
    $t.textContent=title;msg(tx(`하얀 막대가 <b>초록 구간</b>에 들어올 때 눌러라! (${tries}번 중 ${need}번)`,`Press when the marker is in the <b>green zone</b>! (${need} of ${tries})`));
    const press=()=>{if(lock||done)return;const inZ=pos>=z0&&pos<=z1();if(inZ){hits++;sfx('chop');msg(tx('명중!','Hit!'),'good')}else{sfx('fizz');msg(tx('빗나갔다!','Missed!'),'bad')}left--;lock=1;setTimeout(()=>{lock=0;z0=Math.max(.05,Math.min(.95-zone,Math.random()*(1-zone)))},450);
      if(hits>=need){keyH=null;setTimeout(()=>cb(true),500)}else if(hits+left<need){keyH=null;setTimeout(()=>cb(false),500)}};
    keyH=k=>{if(k===' '||k==='Enter')press()};btns([{t:label,f:press,c:'big'}]);
    (function f(n){if(done||!keyH)return;const dt=(n-last)/1000;last=n;pos+=dir*speed*dt;if(pos>1){pos=1;dir=-1}if(pos<0){pos=0;dir=1}c.clearRect(0,0,W,H);bg(n);emo(icon,W/2,150,90,Math.sin(n/150)*.08);bar(pos,z0,z1(),285);c.fillStyle='#fff';c.font='16px sans-serif';c.textAlign='left';c.fillText(`${tx('명중','Hits')} ${hits}/${need}  ·  ${tx('남은 기회','Left')} ${left}`,60,270);raf=requestAnimationFrame(f)})(T0())}
  const sky=(a,b)=>n=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
  hp();
  // ---------- 낚시
  if(kind==='fish'){const rod=has('rod'),win=(rod?620:has('spear')||has('bspear')?430:330)+(has('lure')&&rod?140:0)+(has('net')?80:0);
    $t.textContent=tx('🎣 낚시','🎣 Fishing');msg(tx('찌를 보다가 <b>쑥 잠길 때</b> 챔질! 살짝 까딱이는 건 가짜 입질이다.','Strike when the float <b>sinks</b>! Small twitches are fakes.'));
    const evs=[];let t=T0()+1000+Math.random()*1200;const fakes=Math.floor(Math.random()*3);for(let i=0;i<fakes;i++){evs.push({t,fake:1});t+=700+Math.random()*900}evs.push({t,fake:0});let state='wait',res2=null;
    const strike=()=>{if(state!=='wait')return;const n=T0();const real=evs.find(e=>!e.fake);if(n>=real.t&&n<=real.t+win){state='ok';sfx('splash');const q=1-(n-real.t)/win;S._mgQ=q;msg(q>.6?tx('완벽한 챔질! 묵직하다!','Perfect strike! Heavy one!'):tx('걸렸다!','Hooked!'),'good');finish(true)}else{state='no';sfx('fizz');msg(n<real.t?tx('헛챔질! 물고기가 놀라 달아났다.','Too early! It got away.'):tx('늦었다! 미끼만 뜯겼다.','Too late! Bait stolen.'),'bad');finish(false)}};
    keyH=k=>{if(k===' '||k==='Enter')strike()};btns([{t:tx('🎣 챔질!','🎣 Strike!'),f:strike,c:'big'}]);
    (function f(n){if(done)return;sky('#7fd0e8','#1f7a96')(n);c.fillStyle='#2b8fb0';c.fillRect(0,170,W,H);for(let i=0;i<6;i++){c.strokeStyle='#ffffff33';c.beginPath();c.arc(W/2,215,20+((n/20+i*30)%180),0,Math.PI*2);c.stroke()}
      let dy=Math.sin(n/300)*3;for(const e of evs){const d=n-e.t;if(d>=0&&d<(e.fake?220:win))dy=e.fake?6:28}const real=evs.find(e=>!e.fake);if(n>real.t+win&&state==='wait'){state='no';msg(tx('입질을 놓쳤다...','Missed the bite...'),'bad');finish(false)}
      c.strokeStyle='#fff';c.beginPath();c.moveTo(560,20);c.quadraticCurveTo(450,120,W/2,205+dy);c.stroke();c.fillStyle='#e8452c';c.beginPath();c.arc(W/2,205+dy,11,0,Math.PI*2);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(W/2,199+dy,7,Math.PI,0);c.fill();
      if(dy>20){emo('💦',W/2+40,190,34);emo('🐟',W/2-10,260,40)}raf=requestAnimationFrame(f)})(T0());return}
  // ---------- 토끼
  if(kind==='rabbit'){const zone=.12+(has('hbow')?.1:0)+(has('bspear')?.06:has('spear')?.03:0)+(shoes()?.03:0);const lbl=has('hbow')?tx('🏹 쏘기!','🏹 Shoot!'):has('spear')||has('bspear')?tx('🔱 던지기!','🔱 Throw!'):tx('🪨 던지기!','🪨 Throw!');
    sweep(tx('🐇 토끼 사냥','🐇 Rabbit hunt'),zone,2,1,1.25,n=>{sky('#bfe6a8','#5d9b47')(n);for(let i=0;i<14;i++)emo('🌿',(i*53+(n/40))%W,330-(i%3)*20,30)},'🐇',lbl,ok=>{msg(ok?tx('잡았다!','Got it!'):tx('토끼가 덤불로 사라졌다.','It vanished into the brush.'),ok?'good':'bad');finish(ok)});return}
  // ---------- 멧돼지 (2단계)
  if(kind==='boar'){const g=boarGear().length;const react=560+(shoes()?150:0);let ph=1,ch=0,dodged=0;
    const phase2=()=>{ph=2;$t.textContent=tx('🐗 멧돼지 · 2단계: 지친 틈을 찔러라','🐗 Boar · Phase 2: Strike while it tires');sweep(tx('🐗 2단계: 창 찌르기','🐗 Phase 2: Spear thrust'),Math.min(.32,.1+.035*g),3,2,1.45,n=>{sky('#5b7a3c','#2f4a22')(n);for(let i=0;i<8;i++)emo('🌴',i*90+20,320,60)},'🐗',tx('🔱 찌르기!','🔱 Thrust!'),ok=>{msg(ok?tx('창끝이 깊이 박혔다! 멧돼지가 쓰러진다!','The spear sinks deep! The boar falls!'):tx('멧돼지가 창을 뿌리치고 덤불로 달아났다!','It shook off the spear and fled!'),ok?'good':'bad');finish(ok)})};
    const charge=()=>{if(done)return;if(S.health<=25){msg(tx('너무 다쳤다! 사냥을 포기하고 물러난다.','Too hurt! You retreat.'),'bad');return finish(false)}if(ch>=3)return phase2();ch++;const side=Math.random()<.5?-1:1;const t0=T0(),dur=1300-ch*120;let res3=null;
      $t.textContent=tx(`🐗 멧돼지 · 1단계: 돌진 피하기 (${ch}/3)`,`🐗 Boar · Phase 1: Dodge the charge (${ch}/3)`);msg(tx('돌진해 오는 반대쪽으로 피해라! ◀ ▶','Dodge to the opposite side! ◀ ▶'));
      const dodge=d=>{if(res3!==null)return;const n=T0();if(n<t0+dur-react){res3='early';msg(tx('너무 일찍 움직였다! 방향을 틀어 들이받는다!','Moved too early! It turns and rams you!'),'bad');hit(has('vest')?5:10,'멧돼지 엄니')}else if(d===-side){res3='ok';dodged++;sfx('rustle');msg(tx('휙! 아슬아슬하게 피했다!','Whoosh! Dodged!'),'good')}else{res3='bad';msg(tx('같은 쪽으로 피했다! 엄니에 받혔다!','Wrong way! Gored!'),'bad');hit(has('vest')?6:12,'멧돼지 엄니')}setTimeout(charge,900)};
      keyH=k=>{if(k==='ArrowLeft')dodge(-1);if(k==='ArrowRight')dodge(1)};btns([{t:'◀ '+tx('왼쪽','Left'),f:()=>dodge(-1)},{t:tx('오른쪽','Right')+' ▶',f:()=>dodge(1)}]);
      (function f(n){if(done||ph!==1)return;sky('#6f8f4a','#2f4a22')(n);for(let i=0;i<8;i++)emo('🌴',i*90+20,110,60);const k=Math.min(1,(n-t0)/dur);const bx=W/2+side*(260-260*k),by=140+120*k;emo('🧍',W/2,270,70);emo('🐗',bx,by,50+60*k,side>0?0:0);if(k>.55&&res3===null)emo('❗',bx,by-60,40);
        if(k>=1&&res3===null){res3='late';msg(tx('피하지 못했다! 정통으로 받혔다!','Too slow! Hit head-on!'),'bad');hit(has('vest')?8:16,'멧돼지 엄니');setTimeout(charge,900);return}if(res3===null)raf=requestAnimationFrame(f)})(T0())};
    $t.textContent=tx('🐗 멧돼지 사냥 · 준비','🐗 Boar hunt · Get ready');sky('#6f8f4a','#2f4a22')(0);for(let i=0;i<8;i++)emo('🌴',i*90+20,110,60);emo('🐗',W/2,170,90);emo('🧍',W/2,275,70);
    const gl=boarGear();msg(tx(`<b>중간 보스 · 멧돼지</b><br><b>1단계 · 돌진 피하기 (3번)</b>: 멧돼지가 한쪽에서 달려온다. 머리 위에 <b>❗가 뜨고 코앞에 왔을 때</b> <b>반대쪽</b> 버튼(◀ ▶, 방향키)을 눌러 피해라. 너무 일찍 움직이면 방향을 틀어 들이받는다.<br><b>2단계 · 창 찌르기</b>: 하얀 막대가 <b>초록 구간</b>에 들어올 때 찌르기. 3번 중 2번 맞히면 성공.<br><small>채비: ${gl.join(', ')||'없음'} · 채비가 많을수록 초록 구간이 넓고, 신발이 있으면 피할 틈이 길고, 가죽옷은 받힐 때 피해를 줄인다. 건강이 25 이하로 떨어지면 스스로 물러난다.</small>`,`<b>Mid-boss · Boar</b><br><b>Phase 1 · Dodge 3 charges</b>: when the ❗ appears and it is right on you, press the <b>opposite</b> side (◀ ▶ or arrow keys). Too early and it turns into you.<br><b>Phase 2 · Spear thrust</b>: press when the marker is in the <b>green zone</b>. 2 hits out of 3 wins.<br><small>Gear: ${gl.join(', ')||'none'}. More gear widens the green zone; shoes give more time to dodge; a hide coat softens hits. You retreat if health drops to 25.</small>`));
    const go=()=>{keyH=null;$b.innerHTML='';msg(tx('온다...!','Here it comes...!'));setTimeout(charge,900)};keyH=k=>{if(k===' '||k==='Enter')go()};btns([{t:tx('⚔️ 시작','⚔️ Start'),f:go,c:'big'}]);return}
  // ---------- 왕도마뱀 (3단계)
  if(kind==='lizard'){const g=caveGear().length;const tor=S.inv.torch||0;let ph=1;
    const p3=()=>{ph=3;sweep(tx('🦎 3단계: 결정타','🦎 Phase 3: Final blow'),Math.min(.3,.08+.04*g),3,2,1.6,n=>{sky('#2a2420','#0e0b09')(n);emo('🔥',90,140,50);emo('🔥',550,140,50)},'🦎',tx('🔱 찌르기!','🔱 Thrust!'),ok=>{msg(ok?tx('창끝이 비늘을 뚫었다! 왕도마뱀이 비명을 지르며 바위틈으로 달아난다!','The spear pierces its scales! It flees into the rocks!'):tx('왕도마뱀이 버티고 섰다. 물러설 수밖에 없다.','It stands its ground. You must retreat.'),ok?'good':'bad');finish(ok)})};
    const p2=()=>{ph=2;let n2=0;const next=()=>{if(done)return;if(S.health<=25){msg(tx('너무 다쳤다! 동굴 밖으로 물러난다.','Too hurt! You retreat.'),'bad');return finish(false)}if(n2>=4)return p3();n2++;const hi=Math.random()<.5;const t0=T0(),dur=1150-n2*90,react=600+(shoes()?150:0);let r=null;
        $t.textContent=tx(`🦎 2단계: 꼬리 휘두르기 피하기 (${n2}/4)`,`🦎 Phase 2: Dodge the tail (${n2}/4)`);msg(hi?tx('꼬리가 <b>높게</b> 휘어 온다! ⤓ 숙여!','Tail swings <b>high</b>! ⤓ Duck!'):tx('꼬리가 <b>낮게</b> 쓸어 온다! ⤒ 뛰어!','Tail sweeps <b>low</b>! ⤒ Jump!'));
        const act2=d=>{if(r!==null)return;const n=T0();if(n<t0+dur-react){r=0;msg(tx('너무 일찍 움직였다!','Too early!'),'bad');hit(has('vest')?6:12,'왕도마뱀 꼬리')}else if((hi&&d==='down')||(!hi&&d==='up')){r=1;sfx('rustle');msg(tx('피했다!','Dodged!'),'good')}else{r=0;msg(tx('꼬리에 맞아 나뒹굴었다!','Knocked down by the tail!'),'bad');hit(has('vest')?6:12,'왕도마뱀 꼬리')}setTimeout(next,850)};
        keyH=k=>{if(k==='ArrowUp')act2('up');if(k==='ArrowDown')act2('down')};btns([{t:tx('⤒ 뛰기','⤒ Jump'),f:()=>act2('up')},{t:tx('⤓ 숙이기','⤓ Duck'),f:()=>act2('down')}]);
        (function f(n){if(done||ph!==2)return;sky('#2a2420','#0e0b09')(n);emo('🦎',150,230,110);const k=Math.min(1,(n-t0)/dur);const ty=hi?150:285;c.strokeStyle='#7a8a3a';c.lineWidth=18;c.lineCap='round';c.beginPath();c.moveTo(200,ty);c.lineTo(200+280*k,ty+Math.sin(n/60)*6);c.stroke();emo('🧍',W-140,265,80);
          if(k>=1&&r===null){r=0;msg(tx('피하지 못했다!','Too slow!'),'bad');hit(has('vest')?7:14,'왕도마뱀 꼬리');setTimeout(next,850);return}if(r===null)raf=requestAnimationFrame(f)})(T0())};next()};
    $t.textContent=tx('🦎 왕도마뱀 · 1단계: 횃불로 몰아붙이기','🦎 Monitor lizard · Phase 1: Torch push');msg(tx('<b>끝판 보스</b>. 버튼을 <b>빠르게 연타</b>해 횃불로 몰아붙여라! (5초)','<b>Final boss</b>. <b>Tap fast</b> to push it back with the torch! (5s)'));
    let push=.25;const per=.028*(tor>=2?1.4:1);const t0=T0()+800;const tap=()=>{if(T0()<t0)return;push=Math.min(1,push+per);sfx('rub')};keyH=k=>{if(k===' '||k==='Enter')tap()};btns([{t:tx('🔥 횃불 휘두르기!','🔥 Wave the torch!'),f:tap,c:'big'}]);let last=T0();
    (function f(n){if(done||ph!==1)return;const dt=(n-last)/1000;last=n;if(n>t0)push=Math.max(0,push-.13*dt);sky('#3a2e26','#0e0b09')(n);const lx=120+push*300;emo('🦎',lx-80,230,120);emo('🔥',lx+60,200+Math.sin(n/80)*6,60);emo('🧍',lx+120,260,80);c.fillStyle='#0008';c.fillRect(60,300,W-120,22);c.fillStyle='#ff8a3d';c.fillRect(60,300,(W-120)*push,22);c.fillStyle='#fff';c.fillRect(60+(W-120)*.85,294,3,34);
      const left=Math.max(0,5-(n-t0)/1000);c.fillStyle='#fff';c.font='18px sans-serif';c.textAlign='left';c.fillText(n<t0?tx('준비...','Ready...'):`${left.toFixed(1)}s`,60,290);
      if(push>=.85){keyH=null;msg(tx('왕도마뱀이 쉭쉭거리며 뒷걸음질 친다! 그런데...','It backs off hissing! But...'),'good');setTimeout(p2,1200);return}
      if(n>t0+5000){keyH=null;msg(tx('밀어붙이지 못했다. 왕도마뱀이 버티고 섰다.','You could not push it back.'),'bad');finish(false);return}raf=requestAnimationFrame(f)})(T0());return}
})}

const fogLeft=()=>Object.values(S.zones).some(z=>!z.open);
function riskP(base,tch){return Math.max(.15,base+(S.hour>=15?.15:0)-(tch?.1:0)-(guard()?.1:0)-(has('vest')?.1:0))}
function fogRisk(base,tch){if(!chance(riskP(base,tch)))return tch?'':(LANG==='en'?' Luckily you made it back without trouble.':' 다행히 별일 없이 돌아왔다.');
  const RK=[['lost',3],['slip',3],['wasp',2],['sap',2],['boar',2],['bog',2],['chill',rainy()?3:1],['snake',2],['rock',2]];let tot=RK.reduce((a,b)=>a+b[1],0);
  let k='lost';{let x=Math.random()*tot;for(const[n,w]of RK){if((x-=w)<0){k=n;break}}}
  sfx('hurt');let m=' <br>⚠ ';
  switch(k){
   case 'lost':if(S.scouted||has('spyglass'))return (LANG==='en'?' You nearly lost your way in the mist, but remembered the lay of the land from the hilltop and found the path.':' 안개 속에서 방향을 잃을 뻔했지만, 언덕에서 봐 둔 지형을 떠올려 길을 찾았다.');S.thirst=cl(S.thirst-15);S.energy=cl(S.energy-12);return m+(LANG==='en'?'You <b>got lost</b> in the thick mist. After passing the same tree again and again, you barely made it back. (Heavy thirst and energy loss) <small>Surveying the island from the hilltop or carrying a spyglass helps you stay on track.</small>':'짙은 안개 속에서 <b>길을 잃었다</b>. 같은 나무를 몇 번이나 지나친 끝에 겨우 돌아왔다. (목마름·기력 크게 소모) <small>언덕에서 섬을 둘러봐 두거나 망원경이 있으면 길을 덜 잃는다.</small>');
   case 'slip':if(guard()&&chance(.6))return (LANG==='en'?' You slipped on a wet slope, but your leather shoes gripped the rock firmly.':' 젖은 비탈에서 미끄러졌지만, 발을 감싼 가죽신이 바위를 단단히 붙잡았다.');S.cond.sprain=8;hurt(6,'비탈에서 추락');return m+(LANG==='en'?'You slipped on a mossy slope and <b>sprained your ankle</b>. (Health -6) <b>Wrap it with a bandage or rest well.</b>':'이끼 낀 비탈에서 미끄러져 <b>발목을 삐었다</b>. (건강 -6) <b>붕대로 감거나 푹 쉬자.</b>');
   case 'wasp':if(tch)return (LANG==='en'?' You disturbed a wasp nest in the bushes, but the torch smoke scattered them.':' 덤불 속 말벌집을 건드렸지만, 횃불 연기에 벌들이 흩어졌다.');S.cond.sting=4;hurt(has('vest')?2:5,'말벌');return m+(LANG==='en'?'You disturbed a <b>wasp nest</b> in the bushes and got stung several times. <b>Scrape out the stingers and cool them with cold water.</b> <small>With smoke (a torch), bees won\'t attack.</small>':'덤불 속 <b>말벌집</b>을 건드려 여러 방 쏘였다. <b>침을 긁어내고 찬물로 식히자.</b> <small>연기(횃불)가 있으면 벌이 덤비지 않는다.</small>');
   case 'sap':if(has('vest'))return (LANG==='en'?' Strange tree sap dripped on you, but your hide coat blocked it.':' 낯선 나무 수액이 떨어졌지만 가죽옷이 막아 주었다.');hurt(6,'독나무 수액');S.morale=cl(S.morale-6);return m+(LANG==='en'?'<b>Poison tree sap</b> dripped from the tree you sheltered under; your arm burns and blisters. (Health -6) Never shelter from the rain under a tree you don\'t know. <b>Wash it off with clean water.</b>':'비를 피한 나무에서 떨어진 <b>독나무 수액</b>에 팔이 화끈거리고 물집이 잡혔다. (건강 -6) 낯선 나무 아래서 비를 피하면 안 된다. <b>깨끗한 물로 씻어 내자.</b>');
   case 'boar':{const sp=has('spear')||has('bspear');if(sp&&chance(.5)){give('bmeat',3);give('rawhide');S.morale=cl(S.morale+8);return m+(LANG==='en'?'A <b>boar</b> charged out of the mist! You planted your spear in the ground and took the charge. <b>3 boar meat, 1 raw boar hide.</b>':'안개 속에서 <b>멧돼지</b>가 돌진해 왔다! 창을 바닥에 박고 버텨 받아냈다. <b>멧돼지고기 3, 멧돼지 생가죽 1.</b>')}const d=has('vest')?8:16;hurt(d,'멧돼지 엄니');S.cond.cut=99;S.cutAge=2;return m+(LANG==='en'?`A <b>boar</b> rammed you out of the mist! Your thigh is torn open. (Health -${d}) <b>Wash the wound and bandage it.</b> <small>With a spear you could stand your ground.</small>`:`안개 속에서 <b>멧돼지</b>가 들이받았다! 허벅지가 찢겼다. (건강 -${d}) <b>상처를 씻고 붕대를 감자.</b> <small>창이 있으면 맞설 수 있다.</small>`)}
   case 'bog':{if(has('rope'))return (LANG==='en'?' Your foot sank in a bog, but you hooked your rope on a tree and pulled yourself out.':' 늪에 발이 빠졌지만, 밧줄을 나무에 걸어 빠져나왔다.');const pool=Object.keys(S.inv).filter(k=>S.inv[k]>0&&CATS.tool.includes(k)&&!['knife','steel','match'].includes(k));S.energy=cl(S.energy-10);if(!pool.length)return m+(LANG==='en'?'You sank waist-deep in a <b>bog</b> and barely crawled out. (Energy -10)':'<b>늪</b>에 허리까지 빠졌다가 간신히 기어 나왔다. (기력 -10)');const lost=pickOne(pool);take(lost);return m+(LANG==='en'?`You sank waist-deep in a <b>bog</b>. Thrashing around, you lost <b>${nmL(lost)}</b> in the mud. <small>With rope you could hook a tree and pull yourself out.</small>`:`<b>늪</b>에 허리까지 빠졌다. 허우적대다 <b>${_nm(lost)}</b>을(를) 진흙 속에 잃어버렸다. <small>밧줄이 있으면 나무에 걸어 빠져나올 수 있다.</small>`)}
   case 'chill':if(has('vest'))return (LANG==='en'?' A cold misty rain poured down, but your hide coat kept you warm.':' 차가운 안개비가 쏟아졌지만, 가죽옷 덕에 몸이 식지 않았다.');S.temp=Math.max(34.2,S.temp-1.4);return m+(LANG==='en'?'You\'re soaked by cold <b>misty rain</b> and your teeth are chattering. <b>Your body temperature dropped sharply.</b> Warm up by a fire. <small>A hide coat keeps the cold off.</small>':'차가운 <b>안개비</b>에 흠뻑 젖어 이가 덜덜 떨린다. <b>체온이 뚝 떨어졌다.</b> 불을 쬐어 몸을 녹이자. <small>가죽옷이 있으면 덜 춥다.</small>');
   case 'snake':if(guard()&&chance(.5))return (LANG==='en'?' A snake in the grass struck at your ankle, but its fangs couldn\'t pierce your leather shoes.':' 풀숲의 뱀이 발목을 노렸지만 가죽신에 이빨이 박히지 않았다.');S.cond.snake=99;S.snakeB=false;hurt(15,'뱀');return m+(LANG==='en'?'A <b>snake</b> in the grass bit your calf! <b>Don\'t tie it, cut it or suck it.</b> Wrap it with a bandage and rest without moving.':'풀숲에서 <b>뱀</b>에게 종아리를 물렸다! <b>묶거나, 째거나, 빨아내지 말고</b> 붕대로 감고 꼼짝 말고 쉬자.');
   case 'rock':if(has('vest')&&chance(.5))return (LANG==='en'?' You were caught in a rockslide, but your thick hide coat left you with only scratches.':' 무너지는 돌무더기에 휩쓸렸지만 두꺼운 가죽옷 덕에 긁힌 정도로 끝났다.');S.cond.cut=99;S.cutAge=0;hurt(7,'낙석');return m+(LANG==='en'?'<b>Rocks gave way</b> on the slope and gashed your arms and legs. (Health -7) <b>Wash and bandage the wounds.</b>':'바위 비탈에서 <b>돌이 무너져</b> 팔다리가 찢겼다. (건강 -7) <b>씻고 붕대를 감자.</b>')}}
function deepFind(tch){
  const T=[['fruit',3],['nest',2],['hive',2],['oldcamp',2],['flint',1],['clay',1],['wreck',2],['herb',1],['rabbit',2]];if(!S.bamboo)T.push(['bamboo',4]);
  let k='fruit';{let x=Math.random()*T.reduce((a,b)=>a+b[1],0);for(const[n,w]of T){if((x-=w)<0){k=n;break}}}
  sfx('pickup');
  switch(k){
   case 'fruit':return (LANG==='en'?`Through the mist you find a valley full of <b>wild fruit</b>. You bring back ${gain({banana:4,coconut:2})}.`:`안개를 헤치고 들어간 골짜기에 <b>야생 과일 군락</b>이 있었다. ${gain({banana:4,coconut:2})}을(를) 따 왔다.`);
   case 'nest':return (LANG==='en'?`A <b>seabird colony</b> in a cliff crack. Every nest has eggs. ${gain({egg:4})}.`:`절벽 틈의 <b>바닷새 번식지</b>. 둥지마다 알이 있다. ${gain({egg:4})}.`);
   case 'hive':if(tch||has('torch'))return (LANG==='en'?`You calm a <b>beehive</b> in a rotten tree hollow with smoke and take the honey. ${gain({honey:2})}.`:`썩은 나무 구멍의 <b>벌집</b>을 연기로 달래 꿀을 땄다. ${gain({honey:2})}.`);if(chance(.6)){S.cond.sting=4;hurt(3,'벌');return (LANG==='en'?`You find a <b>beehive</b> in a tree hollow. You got stung pulling it out by hand, but kept ${gain({honey:1})}. <small>(With smoke you won't get stung.)</small>`:`나무 구멍에서 <b>벌집</b>을 찾았다. 맨손으로 꺼내다 쏘였지만 ${gain({honey:1})}은(는) 챙겼다. <small>(연기가 있으면 안 쏘인다)</small>`)}return (LANG==='en'?`Very carefully, you pry ${gain({honey:1})} from a <b>beehive</b> in a tree hollow.`:`나무 구멍의 <b>벌집</b>에서 조심조심 ${gain({honey:1})}을(를) 떼어 냈다.`);
   case 'oldcamp':{const o=pickOne([{pot:1},{steel:1},{match:3},{rope:3,cloth:2},{bandage:2,herb:1},{hook:2,rope:1},{tarp:1}]);S.morale=cl(S.morale+10);return (LANG==='en'?`Under the vines: <b>the old camp of an earlier castaway</b>! Among the rotten posts you find ${gain(o)}. Over 200 tally marks are scratched on the wall. What happened to this person?`:`덩굴에 덮인 <b>옛 조난자의 야영 흔적</b>! 썩은 기둥 사이에서 ${gain(o)}을(를) 찾았다. 벽에 그어진 날짜 표시가 200개를 넘는다. 이 사람은 어떻게 됐을까.`)}
   case 'flint':return (LANG==='en'?`A black seam of <b>flint</b> shows in the creek cliff. You chip off ${gain({flint:1,stone:3})}. Strike it with a knife spine and sparks fly.`:`냇가 절벽에 검은 <b>부싯돌</b> 층이 드러나 있다. ${gain({flint:1,stone:3})}을(를) 떼어 냈다. 칼등으로 치면 불똥이 튄다.`);
   case 'clay':return (LANG==='en'?`The bottom of the muddy pool is fine <b>clay</b>. ${gain({clay:3})}.`:`질척한 웅덩이 바닥이 고운 <b>진흙</b>이다. ${gain({clay:3})}.`);
   case 'wreck':return (LANG==='en'?`In the middle of the misty marsh, the wreck of a <b>lifeboat</b> washed in by an old storm. You strip off ${gain(pickOne([{plank:3,nail:3},{rope:2,cloth:2,can:1},{plank:2,bottle:1,nail:2}]))}.`:`안개 낀 습지 한가운데, 오래전 폭풍에 밀려온 <b>구명보트</b>의 잔해. ${gain(pickOne([{plank:3,nail:3},{rope:2,cloth:2,can:1},{plank:2,bottle:1,nail:2}]))}을(를) 뜯어 왔다.`);
   case 'herb':if(!S.herbs)S.herbs='jungle';return (LANG==='en'?`<b>Aloe</b> grows thick in the damp shade of the rocks. ${gain({herb:3})}.`:`습한 바위 그늘에 <b>알로에</b>가 무성하다. ${gain({herb:3})}.`);
   case 'rabbit':return (has('spear')||has('bspear'))?(LANG==='en'?`A meadow full of <b>rabbit burrows</b>. You spear one. ${gain({meat:2,rhide:1})}.`:`<b>토끼 굴</b>이 모인 풀밭. 창으로 한 마리를 잡았다. ${gain({meat:2,rhide:1})}.`):(LANG==='en'?`You find a meadow full of <b>rabbit burrows</b>. You couldn't catch any by hand, but you pulled up ${gain({fiber:3})}.`:`<b>토끼 굴</b>이 모인 풀밭을 발견했다. 맨손으론 못 잡았지만, ${gain({fiber:3})}을(를) 뜯어 왔다.`);
   case 'bamboo':{const z=S.zones.stream?pickOne(['jungle','stream']):'jungle';S.bamboo=z;return (LANG==='en'?`Deep in the mist you find a towering <b>bamboo grove</b>! You also note the path that leads there from the ${znL(z)}. Now you can cut bamboo there. ${gain({bamboo:3})}.`:`안개 깊은 곳에서 하늘을 찌르는 <b>대나무 숲</b>을 찾았다! ${_zn(z)}에서 이어지는 길도 봐 두었다. 이제 그곳에서 대나무를 벨 수 있다. ${gain({bamboo:3})}.`)}}}
['beach','grove','dune','rocks','jungle','hill','stream','cave','lagoon'].forEach(zoneCommon);
A.push(
 {id:'basket',l:'야자 바구니',t:1,e:3,fx:'rope',an:'craft',req:()=>has('basket')?(LANG==='en'?'Already have one':'이미 있다'):(!has('leaf',4)||!has('rope'))?(LANG==='en'?'Needs 4 fronds, 1 rope':'야자잎 4, 밧줄 1 필요'):'',
  run(){take('leaf',4);take('rope');give('basket');return (LANG==='en'?'You weave palm fronds into a sturdy <b>basket</b>. Now you can carry more at once.':'야자잎을 엮어 튼튼한 <b>바구니</b>를 만들었다. 이제 한 번에 더 많이 담아 올 수 있다.')}},
 {id:'hat',l:'야자잎 모자',t:1,e:2,fx:'rope',an:'craft',req:()=>has('hat')?(LANG==='en'?'Already have one':'이미 있다'):(!has('leaf',3)||!has('fiber'))?(LANG==='en'?'Needs 3 fronds, 1 fiber':'야자잎 3, 섬유 1 필요'):'',
  run(){take('leaf',3);take('fiber');give('hat');S.morale=cl(S.morale+4);return (LANG==='en'?'You weave a wide-brimmed <b>palm hat</b> and put it on. The sun stings much less.':'챙 넓은 <b>야자잎 모자</b>를 엮어 썼다. 햇볕이 한결 덜 따갑다.')}},
 {id:'filter',l:'천 거름망',t:1,e:1,fx:'rope',an:'craft',req:()=>has('filter')?(LANG==='en'?'Already have one':'이미 있다'):(!has('cloth')||!has('shell'))?(LANG==='en'?'Needs 1 cloth, 1 coconut bowl':'천 1, 코코넛 그릇 1 필요'):'',
  run(){take('cloth');take('shell');give('filter');return (LANG==='en'?'You tie layered cloth over a coconut bowl. Water strained through this <b>filter</b> is much safer.':'코코넛 그릇 위에 천을 겹쳐 묶었다. <b>거름망</b>으로 거른 물은 훨씬 안전하다.')}},
 {id:'tea',l:'수분 보충액 타기',t:0,e:0,fx:'scoop',an:'craft',req:()=>!has('salt')?(LANG==='en'?'Needs 1 salt':'소금 1 필요'):(has('cleanW')&&(has('honey')||has('banana')))||has('coconut')?'':(LANG==='en'?'You need boiled water and something sweet (honey or banana), or a coconut':'끓인 물과 단것(꿀·바나나), 또는 코코넛이 필요하다'),
  run(){take('salt');if(has('cleanW')&&(has('honey')||has('banana'))){take('cleanW');take(has('honey')?'honey':'banana')}else take('coconut');give('tea',2);return (LANG==='en'?'You dissolve a pinch of salt and a little sweetness in clean water. <b>2 rehydration drinks</b>. They replace the water and salt lost to diarrhea.':'깨끗한 물에 소금 한 꼬집과 단것을 조금 녹였다. <b>수분 보충액 2</b>. 설사로 빠져나간 물과 염분을 채워 준다.')}},
 {id:'sweet',l:'꿀 바나나',t:0,e:0,fx:'eat',an:'craft',req:()=>!has('honey')||!has('banana')?(LANG==='en'?'Needs 1 honey, 1 banana':'꿀 1, 바나나 1 필요'):'',
  run(){take('honey');take('banana');give('sweet');return (LANG==='en'?'You slather a banana with honey. <b>Honey banana</b>!':'바나나에 꿀을 듬뿍 발랐다. <b>꿀 바나나</b>!')}},
 {id:'cband',l:'천 붕대',sub:()=>has('cloth')?(LANG==='en'?'1 cloth scrap · 1 boiled water · fire':'천 조각 1 · 끓인 물 1 · 불'):(LANG==='en'?'1 cloth · 1 boiled water · fire (3 bandages)':'천 1 · 끓인 물 1 · 불 (붕대 3)'),t:0,e:0,fx:'boil',an:'craft',req:()=>!(has('cloth')||has('fabric'))?(LANG==='en'?'Needs 1 cloth scrap or cloth':'천 조각이나 천 1 필요'):!has('cleanW')?(LANG==='en'?'Needs 1 boiled water':'끓인 물 1 필요'):S.fire<=0?(LANG==='en'?'The campfire must be burning to boil the cloth':'천을 삶으려면 모닥불이 타고 있어야 한다'):'',
  run(){take('cleanW');if(has('cloth')){take('cloth');give('bandage',2);return (LANG==='en'?'You boil a cloth scrap to sterilize it and tear it into long strips. <b>2 clean bandages</b>.':'천 조각을 끓는 물에 삶아 소독하고 길게 찢었다. 깨끗한 <b>붕대 2</b>개.')}take('fabric');give('bandage',3);return (LANG==='en'?'You boil a whole cloth to sterilize it and tear it into long strips. <b>3 clean bandages</b>.':'천 한 장을 끓는 물에 삶아 소독하고 길게 찢었다. 깨끗한 <b>붕대 3</b>개.')}});
A.push(
 {id:'mat',l:'야자잎 깔개',t:1,e:2,fx:'rustle',an:'craft',req:()=>has('mat')?(LANG==='en'?'Already have one':'이미 있다'):!has('leaf',4)?(LANG==='en'?'Needs 4 fronds':'야자잎 4 필요'):'',run(){take('leaf',4);give('mat');return (LANG==='en'?'You weave layer on layer of palm fronds into a <b>sleeping mat</b>. You\'ll sleep much better than on sand.':'야자잎을 겹겹이 엮어 <b>깔개</b>를 만들었다. 모래 위보다 훨씬 잘 잘 것 같다.')}},
 {id:'hammock',l:'해먹',t:1,e:3,fx:'rope',an:'craft',req:()=>has('hammock')?(LANG==='en'?'Already have one':'이미 있다'):(!has('fabric',2)||!has('rope',2))?(LANG==='en'?'Needs 2 cloth, 2 rope':'천 2, 밧줄 2 필요'):'',run(){take('fabric',2);take('rope',2);give('hammock');S.morale=cl(S.morale+8);return (LANG==='en'?'You sling a <b>hammock</b> between two trees. Swaying to sleep, your dreams will be sweet.':'나무 사이에 <b>해먹</b>을 걸었다. 흔들리며 자면 꿈도 달콤하겠지.')}},
 {id:'torch',l:'횃불',t:0,e:1,fx:'rope',an:'craft',req:()=>(!has('wood')||!has('husk')||!has('fiber'))?(LANG==='en'?'Needs 1 firewood, 1 tinder, 1 fiber':'장작 1, 부싯깃 1, 섬유 1 필요'):'',run(){take('wood');take('husk');take('fiber');give('torch');return (LANG==='en'?'You wrap tinder and fiber around the end of a stick: a <b>torch</b>. It will light your way when you explore.':'막대 끝에 부싯깃과 섬유를 감아 <b>횃불</b>을 만들었다. 탐험할 때 앞길을 밝혀 줄 것이다.')}},
 {id:'sandal',l:'야자 샌들',t:1,e:2,fx:'rope',an:'craft',req:()=>has('sandal')?(LANG==='en'?'Already have one':'이미 있다'):(!has('fiber',2)||!has('leaf',2))?(LANG==='en'?'Needs 2 fiber, 2 fronds':'섬유 2, 야자잎 2 필요'):'',run(){take('fiber',2);take('leaf',2);give('sandal');return (LANG==='en'?'You weave soles from fiber and put on <b>palm sandals</b>. Hot sand and sharp stones are less scary now.':'섬유로 바닥을 엮어 <b>야자 샌들</b>을 신었다. 뜨거운 모래도, 날카로운 돌도 덜 무섭다.')}},
 {id:'hammer',l:'돌망치',t:1,e:3,fx:'knap',an:'craft',req:()=>has('hammer')?(LANG==='en'?'Already have one':'이미 있다'):(!has('stone')||!has('wood')||!has('rope'))?(LANG==='en'?'Needs 1 stone, 1 firewood, 1 rope':'돌 1, 장작 1, 밧줄 1 필요'):'',run(){take('stone');take('wood');take('rope');give('hammer');return (LANG==='en'?'You lash a round stone tight to a stick. A <b>stone hammer</b>! Coconuts and crab shells are no problem now.':'둥근 돌을 막대에 단단히 묶었다. <b>돌망치</b>! 코코넛도 게 껍데기도 문제없다.')}},
 {id:'wshovel',l:'나무 삽',t:1,e:3,fx:'knap',an:'craft',req:()=>has('wshovel')||has('shovel')?(LANG==='en'?'Already have one':'이미 있다'):(!has('plank')||!has('rope'))?(LANG==='en'?'Needs 1 plank, 1 rope':'판자 1, 밧줄 1 필요'):'',run(){take('plank');take('rope');give('wshovel');return (LANG==='en'?'You shape the end of a plank and tie it to a pole. A <b>wooden shovel</b> makes digging easier.':'판자 끝을 깎아 막대에 묶었다. <b>나무 삽</b>으로 땅 파기가 수월해진다.')}},
 {id:'ladder',l:'밧줄 사다리',t:1,e:4,fx:'rope',an:'craft',req:()=>has('ladder')?(LANG==='en'?'Already have one':'이미 있다'):(!has('rope',2)||!has('wood',2))?(LANG==='en'?'Needs 2 rope, 2 firewood':'밧줄 2, 장작 2 필요'):'',run(){take('rope',2);take('wood',2);give('ladder');return (LANG==='en'?'You lash wooden rungs between ropes to make a <b>ladder</b>. No more worrying about falling out of palm trees.':'밧줄에 나무 가로대를 엮어 <b>사다리</b>를 만들었다. 이제 야자나무에서 떨어질 걱정은 없다.')}},
 {id:'sling',l:'투석구',t:1,e:2,fx:'rope',an:'craft',req:()=>has('sling')?(LANG==='en'?'Already have one':'이미 있다'):(!has('rope')||!has('cloth'))?(LANG==='en'?'Needs 1 rope, 1 cloth':'밧줄 1, 천 1 필요'):'',run(){take('rope');take('cloth');give('sling');return (LANG==='en'?'You tie two cords to a cloth scrap to make a <b>sling</b>. Whirl a stone and let fly, and you can even bring down birds.':'천 조각에 밧줄 두 가닥을 달아 <b>투석구</b>를 만들었다. 돌을 빙빙 돌려 던지면 새도 잡을 수 있다.')}},
 {id:'still',l:'태양열 증류기',t:1,e:3,fx:'build',an:'craft',req:()=>has('still')?(LANG==='en'?'Already have one':'이미 있다'):(!has('cloth')||!has('can')||!has('shell'))?(LANG==='en'?'Needs 1 cloth, 1 tin can, 1 coconut bowl':'천 1, 깡통 1, 코코넛 그릇 1 필요'):'',run(){take('cloth');take('can');take('shell');give('still');return (LANG==='en'?'You cover a bowl of salt water with cloth so the condensed drops run into a can. A <b>solar still</b>! When the sun is out, salt water slowly becomes drinking water.':'짠물 그릇 위에 천을 씌우고 맺힌 물이 깡통으로 떨어지게 했다. <b>태양열 증류기</b>! 해가 나면 짠물이 조금씩 마실 물이 된다.')}},
 {id:'jerky',l:'염장 생선',t:0,e:0,fx:'eat',an:'craft',req:()=>(!has('fish')||!has('salt'))?(LANG==='en'?'Needs 1 fish, 1 salt':'생선 1, 소금 1 필요'):'',run(){take('fish');take('salt');give('jerky',2);return (LANG==='en'?'You split the fish, rub it with plenty of salt and dry it. <b>2 salted fish</b>. It keeps a long time.':'생선을 갈라 소금을 듬뿍 뿌려 말렸다. <b>염장 생선 2</b>. 오래 두고 먹을 수 있다.')}},
 {id:'distill',g:'camp',at:'camp',l:'짠물 끓여 증류하기',sub:(LANG==='en'?'Fire · tin can · container · salt water':'불 · 깡통 · 물통 · 짠물'),t:1,e:5,fx:'boil',an:'craft',
  req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!(has('can')||has('pot'))?(LANG==='en'?'You need a tin can or pot to boil in':'끓일 깡통이나 냄비가 필요하다'):!(has('bottle')||has('tube')||has('skin'))?(LANG==='en'?'You need a container to catch the steam (bottle, bamboo canteen, waterskin)':'김을 받아 낼 물통(병·대나무 통·물주머니)이 필요하다'):!has('saltW')?(LANG==='en'?'Needs salt water':'짠물이 필요하다'):'',
  run(){const n=Math.min(3,S.inv.saltW);take('saltW',n);const w=n>=3?2:1;give('cleanW',w);let m=(LANG==='en'?`You boil ${n} bowls of salt water in a can and let the steam that beads on a tilted lid run into a container. <b>${w}</b> bowls of drinking water.`:`깡통에 짠물 ${n}그릇을 끓이며 비스듬히 덮은 뚜껑에 맺힌 김을 물통으로 흘려 받았다. 마실 물 <b>${w}</b>그릇.`);if(n>=2){give('salt');m+=(LANG==='en'?' The white crystals left on the bottom: <b>1 salt</b>.':' 바닥에 남은 하얀 결정은 <b>소금 1</b>.')}return m}},
 {id:'saltB',g:'camp',at:'camp',l:'짠물 졸여 소금 만들기',sub:(LANG==='en'?'2 salt water · fire':'짠물 2 · 불'),t:1,e:4,fx:'boil',an:'craft',req:()=>S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('can')&&!has('pot')&&!has('jar')?(LANG==='en'?'You need a pot to boil it down':'졸일 그릇이 필요하다'):!has('saltW',2)?(LANG==='en'?'Needs 2 salt water':'짠물 2 필요'):'',run(){take('saltW',2);give('salt');return (LANG==='en'?'You boil the salt water right down and white <b>salt</b> is left behind.':'짠물을 바짝 졸이자 하얀 <b>소금</b>이 남았다.')}},
 {id:'rabbit',g:'grove',at:'grove',l:'토끼 사냥',sub:()=>(LANG==='en'?`Success ${Math.round(rabbitP()*100)}% · ${rabN()} rabbits`:`성공 ${Math.round(rabbitP()*100)}% · 토끼 ${rabN()}마리`),t:1,e:10,fx:'snap',an:'chop',req:()=>rabN()<=0?(LANG==='en'?'No rabbits in sight. They\'ll come back in a few days':'토끼가 보이지 않는다. 며칠 지나면 다시 늘어난다'):(has('spear')||has('bspear'))||has('sling')?(has('sling')&&!(has('spear')||has('bspear'))&&!has('stone')?(LANG==='en'?'You need stones to throw':'던질 돌이 필요하다'):''):(LANG==='en'?'You need a spear or a sling':'작살이나 투석구가 있어야 한다'),
  run(){if(!(has('spear')||has('bspear')))take('stone');if(mg(rabbitP())){S.rabbits=rabN()-1;if(S.rabbits<=0)S.rabCD=3;give('meat',2);S.morale=cl(S.morale+5);let x='';if(chance(.45)){give('rhide');x+=(LANG==='en'?', 1 raw rabbit hide':', 토끼 생가죽 1')}if(chance(.35)){give('bone');x+=(LANG==='en'?', 1 bone':', 뼈 1')}return (LANG==='en'?`You catch a <b>rabbit</b> that bolted out of the grass! 2 raw meat${x}.`:`풀숲에서 튀어나온 <b>토끼</b>를 잡았다! 날고기 2${x}.`)}return (LANG==='en'?'The rabbit vanished into the bushes like lightning. Next time, creep up quietly.':'토끼가 번개처럼 덤불 속으로 사라졌다. 다음엔 조용히 다가가자.')}},
 {id:'snare',g:'grove',at:'grove',l:'토끼 올무 놓기',sub:(LANG==='en'?'1 rope':'밧줄 1'),t:1,e:6,fx:'rope',an:'craft',req:()=>S.snare?(LANG==='en'?'Already set':'이미 놓았다'):!has('rope')?(LANG==='en'?'Needs 1 rope':'밧줄 1 필요'):'',run(){take('rope');S.snare=true;return (LANG==='en'?'You hang a rope <b>snare</b> on a rabbit run. Check it every morning.':'토끼가 다니는 길목에 밧줄로 <b>올무</b>를 걸었다. 아침마다 확인하자.')}},
 {id:'track',g:'jungle',at:'jungle',l:'멧돼지 흔적 쫓기',sub:(LANG==='en'?'Follow the muddy tracks and rubbing marks':'진흙 발자국과 비빈 자국을 따라간다'),t:1,e:12,fx:'rustle',an:'search',hide:()=>S.boarFound||S.boarCD>0,req:()=>'',
  run(){if(chance(.5)){S.boarFound=true;return (LANG==='en'?'A mud wallow, bark rubbed raw, rooted-up ground... You follow the signs and find <b>the boar\'s trail</b>. Time to prepare.':'진흙 목욕터, 나무껍질에 비빈 자국, 파헤친 땅... 흔적을 따라가 <b>멧돼지가 다니는 길목</b>을 알아냈다. 이제 준비를 하자.')}return (LANG==='en'?'The tracks vanished in the brush. Try again another day.':'발자국이 덤불 속에서 끊겼다. 다른 날 다시 쫓아 보자.')}},
 {id:'pit',g:'jungle',at:'jungle',l:'함정 구덩이 파기',sub:(LANG==='en'?'Shovel · 4 firewood · 4 fronds':'삽 · 장작 4 · 야자잎 4'),t:1,e:30,fx:'dig',an:'dig',hide:()=>!S.boarFound||S.boarPit,req:()=>!(has('shovel')||has('wshovel'))?(LANG==='en'?'You need a shovel or wooden shovel':'삽이나 나무 삽이 필요하다'):(!has('wood',4)||!has('leaf',4))?(LANG==='en'?'Needs 4 firewood, 4 fronds':'장작 4, 야자잎 4 필요'):'',
  run(){take('wood',4);take('leaf',4);S.boarPit=true;return (LANG==='en'?'You dig a deep pit on the trail, drive sharp stakes into the bottom and cover it with branches and fronds. <b>Pit trap</b> done.':'길목에 깊은 구덩이를 파고 바닥에 뾰족한 말뚝을 박은 뒤, 가지와 야자잎으로 덮었다. <b>함정</b> 완성.')}},
 {id:'bait',g:'jungle',at:'jungle',l:'미끼 놓기',sub:(LANG==='en'?'1 banana or 2 coconuts':'바나나 1 또는 코코넛 2'),t:1,e:4,fx:'rustle',an:'craft',hide:()=>!S.boarFound||S.boarBait,req:()=>has('banana')||has('coconut',2)?'':(LANG==='en'?'Needs 1 banana or 2 coconuts':'바나나 1이나 코코넛 2 필요'),
  run(){if(has('banana'))take('banana');else take('coconut',2);S.boarBait=true;return (LANG==='en'?'You leave sweet-smelling <b>bait</b> on the trail. The boar will let its guard down.':'길목에 달콤한 냄새가 나는 <b>미끼</b>를 놓았다. 멧돼지가 경계를 늦출 것이다.')}},
 {id:'boar',g:'jungle',at:'jungle',l:'멧돼지 사냥',sub:()=>(LANG==='en'?`Gear: ${boarGear().join(', ')||'none'} · Success ${Math.round(boarP()*100)}%`:`채비 ${boarGear().join(', ')||'없음'} · 성공 ${Math.round(boarP()*100)}%`),t:1,e:30,fx:'chop',an:'chop',hide:()=>!S.boarFound,
  req:()=>!(has('spear')||has('bspear'))?(LANG==='en'?'You must have a spear':'작살이나 창이 꼭 있어야 한다'):S.energy<50?(LANG==='en'?'You need at least 50 energy to take it on':'기력이 50은 있어야 덤빌 수 있다'):Object.keys(S.cond).length?(LANG==='en'?'Do this while you\'re healthy':'몸이 성할 때 하자'):boarGear().length<2?(LANG==='en'?'You need at least 2 pieces of gear. Charge in bare-handed and you\'ll die':'채비가 최소 2가지는 있어야 한다. 맨몸으로 덤비면 죽는다'):'',
  run(){const ok=mg(boarP());S.boarBait=false;
    if(ok){S.boarFound=false;S.boarPit=false;S.boarCD=5;S.boarKills=(S.boarKills||0)+1;gain({bmeat:6,rawhide:1,bone:3});S.morale=cl(S.morale+20);let m=(LANG==='en'?'You meet the <b>boar</b> charging through the brush on your spear! You get 6 meat, 1 raw boar hide and 3 bones. No boar will show up around here for a while.':'수풀을 헤치고 돌진해 오는 <b>멧돼지</b>를 창으로 받아냈다! 고기 6, 멧돼지 생가죽 1, 뼈 3을 얻었다. 이 근처 멧돼지는 한동안 나타나지 않을 것이다.');if(!S._mgPlayed&&chance(.15)){hurt(5,'멧돼지 엄니');m+=(LANG==='en'?' A tusk grazed you.':' 엄니에 살짝 긁혔다.')}return m}
    S.boarFound=false;let m='';
    if(!S._mgPlayed&&chance(.6)){const d=has('vest')?10:20;hurt(d,'멧돼지 엄니');S.cond.cut=99;S.cutAge=2;sfx('hurt');m=(LANG==='en'?`⚠ The boar dodged your spear and rammed you! A tusk tore your thigh. (Health -${d}) <b>Wash the wound and bandage it.</b>`:`⚠ 멧돼지가 창을 피해 들이받았다! 허벅지가 엄니에 찢겼다. (건강 -${d}) <b>상처를 씻고 붕대를 감자.</b>`);if(chance(.4)){S.cond.sprain=8;m+=(LANG==='en'?' You went down and sprained your ankle too.':' 넘어지며 발목까지 삐었다.')}}
    else m=(LANG==='en'?'The boar snorted and fled into the brush. You\'re not hurt.':'멧돼지가 콧김을 뿜더니 덤불 속으로 달아났다. 다치진 않았다.');
    return m+(LANG==='en'?' You\'ll have to track it from the start again.':' 흔적을 처음부터 다시 쫓아야 한다.')}},
 {id:'hunt',g:'grove',at:'grove',l:()=>has('hbow')?(LANG==='en'?'Hunt birds with the bow':'활로 새 사냥'):(LANG==='en'?'Hunt birds with the sling':'투석구로 새 사냥'),t:1,e:12,fx:'snap',an:'chop',hide:()=>!has('sling')&&!has('hbow'),req:()=>has('hbow')||has('stone')?'':(LANG==='en'?'You need stones to throw':'던질 돌이 필요하다'),run(){if(!has('hbow'))take('stone');if(chance(has('hbow')?.65:.45)){give('bird');S.morale=cl(S.morale+4);return (LANG==='en'?'The whirling stone hits dead on! You got <b>a bird</b>. (Roast it, or fry it in coconut oil.)':'휙휙 돌린 돌이 정확히 맞았다! <b>새 한 마리</b>를 잡았다. (구워 먹거나, 코코넛 기름에 튀기자)')}return (LANG==='en'?'The stone just missed. The birds scattered in alarm.':'돌이 아슬아슬하게 빗나갔다. 새들이 놀라 날아갔다.')}},
 {id:'huntH',g:'hill',at:'hill',l:()=>has('hbow')?(LANG==='en'?'Hunt birds with the bow':'활로 새 사냥'):(LANG==='en'?'Hunt birds with the sling':'투석구로 새 사냥'),t:1,e:12,fx:'snap',an:'chop',hide:()=>!has('sling')&&!has('hbow'),req:()=>has('hbow')||has('stone')?'':(LANG==='en'?'You need stones to throw':'던질 돌이 필요하다'),run(){if(!has('hbow'))take('stone');if(chance(has('hbow')?.7:.55)){give('bird');S.morale=cl(S.morale+4);return (LANG==='en'?'You hit a seabird on the hilltop! <b>One bird</b>.':'언덕 위 바닷새를 맞혔다! <b>새 한 마리</b>.')}return (LANG==='en'?'The wind curved your stone. So close.':'바람에 돌이 휘었다. 아깝다.')}});
A.push(
 {id:'needle',l:'뼈 바늘',t:1,e:2,fx:'knap',an:'craft',req:()=>has('needle')?(LANG==='en'?'Already have one':'이미 있다'):!has('bone')?(LANG==='en'?'Needs 1 bone':'뼈 1 필요'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):'',run(){take('bone');give('needle');return (LANG==='en'?'You grind a sliver of bone to a point and bore an eye. A <b>bone needle</b>. Now you can sew leather.':'뼈 조각을 갈아 끝을 뾰족하게 하고 구멍을 뚫었다. <b>뼈 바늘</b>. 이제 가죽을 꿰맬 수 있다.')}},
 {id:'nhook',l:'못 낚싯바늘',t:1,e:2,fx:'knap',an:'craft',req:()=>!has('nail')?(LANG==='en'?'Needs 1 nail':'못 1 필요'):!has('stone')?(LANG==='en'?'Needs 1 stone':'돌 1 필요'):'',run(){take('nail');give('hook');return (LANG==='en'?'You hammer a nail against a rock with a stone to bend it, then grind the tip to a point. A <b>fishhook</b>!':'못을 바위에 대고 돌로 두드려 구부리고, 끝을 돌에 갈아 뾰족하게 세웠다. <b>낚싯바늘</b>!')}},
 {id:'lure',l:'금화 루어',t:1,e:2,fx:'knap',an:'craft',req:()=>has('lure')?(LANG==='en'?'Already have one':'이미 있다'):!has('gold')?(LANG==='en'?'Needs 1 gold coin':'금화 1 필요'):!has('fiber')?(LANG==='en'?'Needs 1 fiber':'섬유 1 필요'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):'',run(){take('gold');take('fiber');give('lure');return (LANG==='en'?'You bore a hole in a soft gold coin with your knife tip and hang it on fiber. A <b>gold coin lure</b> that flashes underwater. Fish that chase the glint bite more often.':'칼끝으로 무른 금화에 구멍을 뚫어 섬유로 매달았다. 물속에서 번쩍이는 <b>금화 루어</b>. 반짝임을 쫓는 물고기가 더 잘 문다.')}},
 {id:'bhook',l:'뼈 낚싯바늘',sub:(LANG==='en'?'1 bone · knife':'뼈 1 · 칼'),t:1,e:2,fx:'knap',an:'craft',req:()=>!has('bone')?(LANG==='en'?'Needs 1 bone':'뼈 1 필요'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):'',run(){take('bone');give('hook');return (LANG==='en'?'You carve a bone into a hook, barb and all. A <b>fishhook</b>!':'뼈를 갈고리 모양으로 깎아 미늘까지 냈다. <b>낚싯바늘</b>!')}},
 {id:'bspear',l:'멧돼지 창',t:1,e:8,fx:'knap',an:'craft',req:()=>has('bspear')?(LANG==='en'?'Already have one':'이미 있다'):(!has('bone',5)||!has('wood',2)||!has('rope',2))?(LANG==='en'?'Needs 5 bones, 2 firewood, 2 rope':'뼈 5, 장작 2, 밧줄 2 필요'):!blade()?(LANG==='en'?'Needs a knife':'칼 필요'):'',run(){take('bone',5);take('wood',2);take('rope',2);give('bspear');return (LANG==='en'?'You bind a sharpened bone to the end of a long shaft and add a crossbar so the beast can\'t run up the spear. A <b>boar spear</b>.':'긴 자루 끝에 날카롭게 간 뼈를 묶고, 짐승이 창을 타고 올라오지 못하게 가로막대를 댔다. <b>멧돼지 창</b>.')}},
 {id:'wskin',l:'가죽 물주머니',t:1,e:6,fx:'rope',an:'craft',req:()=>!has('needle')?(LANG==='en'?'You need a bone needle':'뼈 바늘이 필요하다'):(!has('leather')||!has('rope'))?(LANG==='en'?'Needs 1 leather, 1 rope':'가죽 1, 밧줄 1 필요'):'',run(){take('leather');take('rope');give('skin');return (LANG==='en'?'You fold the leather, sew it carefully and cinch the mouth with rope. The <b>waterskin</b> holds three bowls of water.':'가죽을 접어 꼼꼼히 꿰매고 입구를 밧줄로 조였다. <b>물주머니</b>에 물 세 그릇이 들어간다.')}},
 {id:'moc',l:'토끼 가죽신',t:1,e:5,fx:'rope',an:'craft',req:()=>has('moc')?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):(!has('rleather',2)||!has('rope'))?(LANG==='en'?'Needs 2 rabbit leather, 1 rope':'토끼 가죽 2, 밧줄 1 필요'):'',run(){take('rleather',2);take('rope');give('moc');return (LANG==='en'?'You cut rabbit leather to the shape of your feet, fur side in, punch holes with your knife tip and lace them with rope up to the ankle. Warm, tough <b>rabbit-hide shoes</b>. Thorns, venomous bugs and urchin spines can\'t reach your feet.':'토끼 가죽을 털이 안쪽으로 가게 발 모양대로 오리고, 칼끝으로 구멍을 뚫어 밧줄로 엮어 발목까지 감쌌다. 따뜻하고 질긴 <b>토끼 가죽신</b>. 가시와 독충, 성게 가시가 발에 닿지 않는다.')}},
 {id:'vest',l:'멧돼지 가죽옷',t:1,e:8,fx:'rope',an:'craft',req:()=>has('vest')?(LANG==='en'?'Already have one':'이미 있다'):!blade()?(LANG==='en'?'You need a knife':'칼이 필요하다'):(!has('leather')||!has('rope'))?(LANG==='en'?'Needs 1 boar leather, 1 rope':'멧돼지 가죽 1, 밧줄 1 필요'):'',run(){take('leather');take('rope');give('vest');S.morale=cl(S.morale+5);return (LANG==='en'?'You cut thick boar leather to fit your body, punch holes with your knife tip and lace the sides with rope. A <b>boar-hide coat</b>. It keeps off wind, rain and night cold, and softens cuts and bites.':'두툼한 멧돼지 가죽을 몸에 맞게 재단하고, 칼끝으로 구멍을 뚫어 밧줄로 옆구리를 엮었다. <b>멧돼지 가죽옷</b>. 비바람과 밤 추위를 막고, 베이거나 물려도 덜 다친다.')}},
 {id:'broth',l:'뼈 국물',t:1,e:3,fx:'boil',an:'craft',req:()=>!has('bone')?(LANG==='en'?'Needs 1 bone':'뼈 1 필요'):!(has('cleanW')||has('rawW'))?(LANG==='en'?'Needs 1 water':'물 1 필요'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!(has('pot')||has('can')||has('jar'))?(LANG==='en'?'You need a pot to boil in':'끓일 그릇이 필요하다'):'',run(){take('bone');take(has('rawW')?'rawW':'cleanW');give('broth',2);return (LANG==='en'?'You simmer bones in water for a long time. <b>2 bowls</b> of milky <b>bone broth</b>.':'뼈를 물에 넣고 오래 고았다. 뽀얀 <b>뼈 국물 2</b>그릇.')}},
 {id:'mjerky',l:'육포',t:0,e:0,fx:'eat',an:'craft',req:()=>(!has('meat')||!has('salt'))?(LANG==='en'?'Needs 1 raw meat, 1 salt':'날고기 1, 소금 1 필요'):'',run(){take('meat');take('salt');give('jerky',3);return (LANG==='en'?'You slice meat thin, salt it and dry it hard. <b>3 jerky</b>. It keeps a long time.':'고기를 얇게 저며 소금을 뿌리고 바짝 말렸다. <b>육포 3</b>. 오래 두고 먹을 수 있다.')}});
const BAGCRAFT=['nhook','lure','needle','bhook','bspear','wskin','moc','vest','broth','mjerky','knife','rope','bow','spear','rod','axeC','tube','basket','hat','filter','tea','sweet','cband','mat','hammock','torch','sandal','boots','backpack','needle','bspear','skin','moc','vest','hammer','wshovel','ladder','sling','still','jerky'];
A.forEach(a=>{if(BAGCRAFT.includes(a.id)){a.g='bag';a.at=()=>[...S.pos]}});
const RECIPES=[
 {a:'knife',in:{stone:2},hint:(LANG==='en'?'Knock two stones together and you might get an edge':'돌 두 개를 맞부딪치면 날이 설지도')},
 {a:'rope',in:{fiber:3},hint:(LANG==='en'?'Twist fiber and it becomes cord':'섬유를 꼬면 줄이 된다')},
 {a:'bow',in:{rope:1,wood:2},need:1,hint:(LANG==='en'?'Make a bow from rope and wood and spin up a fire':'밧줄과 나무로 활을 만들어 불을 비빈다')},
 {a:'spear',in:{wood:1},need:1,hint:(LANG==='en'?'What if you whittle the end of a long stick with a knife?':'칼로 긴 나무 끝을 뾰족하게 깎으면?')},
 {a:'axeC',in:{stone:2,wood:1,rope:1},need:1,hint:(LANG==='en'?'Tie stone, wood and rope together and you could chop with it':'돌, 나무, 밧줄을 한데 묶으면 찍을 수 있겠다')},
 {a:'rod',in:{hook:1,rope:1,wood:1},hint:(LANG==='en'?'Add line and a stick to a fishhook':'낚싯바늘에 줄과 막대를 달면')},
 {a:'rod',in:{hook:1,rope:1,bamboo:1},hint:(LANG==='en'?'Add line and bamboo to a fishhook':'낚싯바늘에 줄과 대나무를 달면')},
 {a:'tube',in:{bamboo:1},need:1,hint:(LANG==='en'?'Cut hollow bamboo at the joints':'속이 빈 대나무를 마디째 자르면')},
 {a:'basket',in:{leaf:4,rope:1},hint:(LANG==='en'?'Weave palm fronds and you could carry things in them':'야자잎을 엮으면 뭔가 담을 수 있을 것 같다')},
 {a:'hat',in:{leaf:3,fiber:1},hint:(LANG==='en'?'Something to block the blazing sun':'뜨거운 햇볕을 가릴 무언가')},
 {a:'filter',in:{cloth:1,shell:1},hint:(LANG==='en'?'Wouldn\'t straining water through cloth clean it up a little?':'천으로 물을 거르면 조금은 깨끗해지지 않을까')},
 {a:'tea',in:{cleanW:1,salt:1,honey:1},hint:(LANG==='en'?'A little salt and something sweet in boiled water replaces what diarrhea took':'끓인 물에 소금 조금과 단것을 타면 설사로 잃은 수분을 채운다')},
 {a:'tea',in:{cleanW:1,salt:1,banana:1},hint:(LANG==='en'?'Salt and banana in boiled water':'끓인 물에 소금과 바나나를 넣으면')},
 {a:'tea',in:{coconut:1,salt:1},hint:(LANG==='en'?'A pinch of salt in coconut water':'코코넛 물에 소금 한 꼬집을 타면')},
 {a:'sweet',in:{honey:1,banana:1},hint:(LANG==='en'?'Put sweet things together':'달콤한 것끼리 합치면')},
 {a:'cband',in:{cloth:1,cleanW:1},hint:(LANG==='en'?'Boil cloth and it makes clean bandages (needs a fire)':'천을 끓는 물에 삶으면 깨끗한 붕대가 된다 (불이 있어야)')},{a:'cband',in:{fabric:1,cleanW:1},hint:(LANG==='en'?'Boil cloth and it makes clean bandages (needs a fire)':'천을 끓는 물에 삶으면 깨끗한 붕대가 된다 (불이 있어야)')},
 {a:'needle',in:{bone:1},need:1,hint:(LANG==='en'?'Grind a bone and bore a hole and you can sew':'뼈를 갈아 구멍을 뚫으면 꿰맬 수 있다')},
 {a:'nhook',in:{nail:1,stone:1},hint:(LANG==='en'?'Hammer a nail with a stone to bend it':'못을 돌로 두드려 구부리면')},
 {a:'lure',in:{gold:1,fiber:1},need:1,hint:(LANG==='en'?'Hang something shiny on a line and wiggle it underwater':'반짝이는 걸 줄에 매달아 물속에서 흔들면')},
 {a:'tear',in:{fabric:1},need:1,hint:(LANG==='en'?'Tear a large cloth with a knife into small scraps':'큰 천을 칼로 찢으면 작은 조각이 된다')},
 {a:'patch',in:{cloth:3,thread:1},hint:(LANG==='en'?'Lace cloth scraps together with thread for a large cloth':'천 조각들을 실로 엮으면 큰 천이 된다')},
 {a:'bhook',in:{bone:1,rope:1},need:1,hint:(LANG==='en'?'Carve a bone into a hook and tie it to a line':'뼈를 갈고리로 깎아 줄에 매면')},
 {a:'bspear',in:{wood:2,bone:5,rope:2},need:1,hint:(LANG==='en'?'Bind a sharp bone to a long shaft and even big beasts...':'긴 자루 끝에 날카로운 뼈를 묶으면 큰 짐승도')},
 {a:'wskin',in:{leather:1,rope:1},hint:(LANG==='en'?'Sew leather and cinch the mouth and it holds water (needs a needle)':'가죽을 꿰매 입구를 조이면 물을 담을 수 있다 (바늘 필요)')},
 {a:'moc',in:{rleather:2,rope:1},need:1,hint:(LANG==='en'?'Wrap two small soft hides around your feet and lace them up':'보드라운 작은 가죽 두 장을 발에 감아 엮으면')},
 {a:'vest',in:{leather:1,rope:1},need:1,hint:(LANG==='en'?'Cut thick leather to fit your body and lace it with cord':'두꺼운 가죽을 몸에 맞게 잘라 줄로 엮으면')},
 {a:'broth',in:{bone:1,cleanW:1},hint:(LANG==='en'?'Simmer bones in water for a long time (needs fire and a pot)':'뼈를 물에 넣고 오래 고으면 (불과 그릇 필요)')},
 {a:'broth',in:{bone:1,rawW:1},hint:(LANG==='en'?'Boil bones in water you\'ve drawn':'뼈를 떠온 물에 넣고 끓이면')},
 {a:'mjerky',in:{meat:1,salt:1},hint:(LANG==='en'?'To keep meat long, dry it salty':'고기를 오래 두려면 짜게 말려야 한다')},
 {a:'mat',in:{leaf:4},hint:(LANG==='en'?'Leaves under you would make a better bed':'잎을 깔면 잠자리가 나아질 텐데')},
 {a:'hammock',in:{fabric:2,rope:2},hint:(LANG==='en'?'Cloth and rope slung between trees: a swinging bed':'천과 밧줄을 나무 사이에 걸면 흔들 침대')},
 {a:'torch',in:{wood:1,husk:1,fiber:1},hint:(LANG==='en'?'Wrap something flammable around the end of a stick':'막대 끝에 불붙기 좋은 것을 감으면')},
 {a:'sandal',in:{fiber:2,leaf:2},hint:(LANG==='en'?'Your soles hurt so much. What could you weave to wear?':'발바닥이 너무 아프다. 뭘 엮어 신을까')},
 {a:'hammer',in:{stone:1,wood:1,rope:1},hint:(LANG==='en'?'Tie a round stone to a stick':'둥근 돌 하나를 막대에 묶으면')},
 {a:'wshovel',in:{plank:1,rope:1},hint:(LANG==='en'?'Tie a plank to a stick and it\'d be good for digging':'판자를 막대에 묶으면 땅을 파기 좋겠다')},
 {a:'ladder',in:{rope:2,wood:2},hint:(LANG==='en'?'Lace wooden rungs onto rope and it\'d be easy to climb':'줄에 나무 가로대를 엮으면 오르기 쉽겠다')},
 {a:'sling',in:{rope:1,cloth:1},hint:(LANG==='en'?'Could cloth and cord throw a stone far?':'천과 줄로 돌을 멀리 던질 수 있을까')},
 {a:'still',in:{cloth:1,can:1,shell:1},hint:(LANG==='en'?'Warm salt water in the sun and catch only the drops that form':'짠물을 햇볕에 데우고 맺힌 물만 받으면')},
 {a:'jerky',in:{fish:1,salt:1},hint:(LANG==='en'?'To keep fish long, make it salty':'생선을 오래 두고 먹으려면 짜게')}];

['caveRest','seek_cave','camp_cave','draw_cave','dig_cave'].forEach(id=>{const a=A.find(x=>x.id===id);if(!a)return;const r=a.req;a.req=()=>!S.caveOwned?(LANG==='en'?'The monitor lizard is standing its ground':'왕도마뱀이 버티고 있다'):r()});
A.forEach(a=>{if(a.g==='camp'&&a.id!=='rest'){const r=a.req;a.req=()=>!S.camp?(LANG==='en'?'Make a camp first (tap any area)':'먼저 야영지를 만들자 (아무 지역 탭에서)'):r()}});
const B=[
 {id:'eatC',l:'코코넛 먹기',fx:'crack',req:()=>has('coconut')?'':(LANG==='en'?'No coconuts':'코코넛 없음'),
  run(){take('coconut');S.coco++;S.thirst=cl(S.thirst+18);S.hunger=cl(S.hunger+8);let m=(LANG==='en'?'You crack a coconut, drink the water and scrape out the meat.':'코코넛을 깨서 물을 마시고 속살을 긁어 먹었다.');
    if(blade()){give('shell');give('husk');m+=(LANG==='en'?' You keep the shell as a <b>bowl</b> and the husk fiber as <b>tinder</b>.':' 껍데기는 <b>그릇</b>, 껍질 섬유는 <b>부싯깃</b>으로 챙겼다.')}
    else if(has('hammer')){give('husk');give('shell');m+=(LANG==='en'?' You crack it cleanly with the stone hammer and keep a <b>bowl</b> and <b>tinder</b>.':' 돌망치로 깔끔하게 깨서 <b>그릇</b>과 <b>부싯깃</b>을 챙겼다.')}
    else if(has('stone')){give('husk');if(chance(.5)){give('shell');m+=(LANG==='en'?' You crack it with a stone and get a <b>bowl</b> and <b>tinder</b>.':' 돌로 깨서 <b>그릇</b>과 <b>부싯깃</b>을 얻었다.')}else m+=(LANG==='en'?' The shell shattered. You kept only the <b>tinder</b>.':' 껍데기가 박살 났다. <b>부싯깃</b>만 챙겼다.')}
    else{m+=(LANG==='en'?' Cracking it bare-handed smashed the shell to bits.':' 맨손으로 깨느라 껍데기는 산산조각 났다.')}
    if(S.coco>4){S.thirst=cl(S.thirst-14);hurt(5,'설사');m+=(LANG==='en'?' You ate too much today... <b>your stomach is churning.</b>':' 오늘 너무 많이 먹었다... <b>배가 부글거린다.</b>')}return m}},
 {id:'drinkC',l:'끓인 물 마시기',fx:'gulp',req:()=>has('cleanW')?'':(LANG==='en'?'None':'없음'),run(){take('cleanW');S.thirst=cl(S.thirst+26);if(S.temp>37.5)S.temp-=.3;return (LANG==='en'?'You slowly drink clean water. You feel alive again.':'깨끗한 물을 천천히 마셨다. 살 것 같다.')}},
 {id:'drinkR',l:'생수 그냥 마시기',fx:'gulp',req:()=>has('rawW')?'':(LANG==='en'?'None':'없음'),
  run(){take('rawW');S.thirst=cl(S.thirst+26);if(chance(has('cfilter')?.06:has('filter')?.12:.4)){S.sick=Math.max(S.sick,8);return (LANG==='en'?'You drank it as is... a few hours later <b>your gut twists and you run a fever.</b> You should have boiled it.':'그냥 마셨다... 몇 시간 뒤 <b>배가 뒤틀리고 열이 난다.</b> 끓였어야 했다.')}return (LANG==='en'?'You drank it unboiled. Luckily you\'re fine so far.':'끓이지 않고 마셨다. 다행히 아직은 괜찮다.')}},
 {id:'drinkS',l:'짠물 마시기',fx:'gulp',req:()=>has('saltW')?'':(LANG==='en'?'None':'없음'),run(){take('saltW');S.thirst=cl(S.thirst-10);hurt(8,'짠물');sfx('hurt');return (LANG==='en'?'You drank salt water. <b>Your throat burns even worse.</b>':'짠물을 마셨다. <b>목이 더 타들어간다.</b>')}},
 {id:'sea',l:'바닷물 마시기',fx:'gulp',req:()=>'',run(){S.thirst=cl(S.thirst-10);hurt(8,'바닷물');sfx('hurt');return (LANG==='en'?'You couldn\'t hold out and gulped seawater. <b>Your thirst got worse.</b>':'참지 못하고 바닷물을 들이켰다. <b>갈증이 더 심해졌다.</b>')}},
 {id:'eatK',l:'구운 음식 먹기',fx:'eat',req:()=>has('cooked')?'':(LANG==='en'?'None':'없음'),run(){take('cooked');S.hunger=cl(S.hunger+28);S.morale=cl(S.morale+4);if(S.taint>0){S.taint--;if(chance(.6))return poison((LANG==='en'?'food cooked from spoiled ingredients':'상한 재료로 구운 음식'))}return (LANG==='en'?'Warm food fills your belly.':'따뜻한 음식이 배 속을 채운다.')}},
 {id:'eatR',l:'통조림 먹기',fx:'eat',req:()=>has('ration')?'':(LANG==='en'?'None':'없음'),run(){take('ration');S.hunger=cl(S.hunger+25);S.morale=cl(S.morale+3);return (LANG==='en'?'You open a can with your knife and eat. Who knew salty beans could taste this good.':'칼로 통조림을 따서 먹었다. 짭짤한 콩 맛이 이렇게 반가울 줄이야.')}},
 {id:'teaD',l:'수분 보충액 마시기',fx:'gulp',req:()=>has('tea')?'':(LANG==='en'?'None':'없음'),run(){take('tea');S.thirst=cl(S.thirst+35);S.health=cl(S.health+2);if(S.sick>0)S.sick=Math.max(0,S.sick-3);return (LANG==='en'?'You slowly sip the salty-sweet rehydration drink. Strength flows back into your drained body.':'짭짤달큰한 수분 보충액을 천천히 마셨다. 설사로 처졌던 몸에 기운이 돈다.')}},
 {id:'sweetE',l:'꿀 바나나 먹기',fx:'eat',req:()=>has('sweet')?'':(LANG==='en'?'None':'없음'),run(){take('sweet');S.hunger=cl(S.hunger+30);S.morale=cl(S.morale+12);return (LANG==='en'?'Sweetness spreads through your whole body. Today is a good day.':'달콤함이 온몸에 퍼진다. 오늘은 좋은 날이다.')}},
 {id:'eatJ',l:'염장 생선 먹기',fx:'eat',req:()=>has('jerky')?'':(LANG==='en'?'None':'없음'),run(){take('jerky');S.hunger=cl(S.hunger+25);S.thirst=cl(S.thirst-4);return (LANG==='en'?'Salty salted fish. Filling, but it makes you a bit thirsty.':'짭짤한 염장 생선. 든든하지만 목이 좀 마르다.')}},
 {id:'eatMeat',l:'날고기 먹기',fx:'eat',req:()=>has('meat')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('meat');S.hunger=cl(S.hunger+HG.meat);if(STALE&&chance(.8))return poison((LANG==='en'?'smelly raw meat':'냄새나는 날고기'));if(chance(.3)){S.sick=Math.max(S.sick,8);return (LANG==='en'?'You chewed raw meat... <b>now your stomach is upset.</b> Always cook meat.':'날고기를 씹었다... <b>배탈이 났다.</b> 고기는 꼭 익혀 먹어야 한다.')}return (LANG==='en'?'You forced down the gamy raw meat.':'비릿한 날고기를 억지로 삼켰다.')}},
 {id:'broD',l:'뼈 국물 마시기',fx:'gulp',req:()=>has('broth')?'':(LANG==='en'?'None':'없음'),run(){take('broth');S.hunger=cl(S.hunger+15);S.thirst=cl(S.thirst+15);S.morale=cl(S.morale+5);return (LANG==='en'?'Hot bone broth warms your insides.':'뜨끈한 뼈 국물이 속을 데운다.')}},
 {id:'eatB',l:'바나나 먹기',fx:'eat',req:()=>has('banana')?'':(LANG==='en'?'None':'없음'),run(){take('banana');S.hunger=cl(S.hunger+16);S.thirst=cl(S.thirst+3);S.morale=cl(S.morale+3);return (LANG==='en'?'Sweet banana! You feel stronger.':'달콤한 바나나! 기운이 난다.')}},
 {id:'eatF',l:'날생선 먹기',fx:'eat',req:()=>has('fish')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('fish');S.hunger=cl(S.hunger+14);if(STALE&&chance(.8))return poison((LANG==='en'?'smelly raw fish':'냄새나는 날생선'));if(chance(.4)){S.sick=Math.max(S.sick,6);return (LANG==='en'?'You chewed and swallowed raw fish... <b>you feel queasy.</b>':'날생선을 씹어 삼켰다... <b>속이 메스껍다.</b>')}return (LANG==='en'?'Fishy, but filling.':'비리지만 배는 찼다.')}},
 {id:'eatM',l:'날조개 먹기',fx:'eat',req:()=>has('clam')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('clam');S.hunger=cl(S.hunger+HG.clam);if(STALE&&chance(.8))return poison((LANG==='en'?'smelly raw clams':'냄새나는 날조개'));if(chance(.2)){S.sick=Math.max(S.sick,6);return (LANG==='en'?'You ate them raw... <b>your stomach hurts.</b>':'날것을 먹었다... <b>배가 아프다.</b>')}return (LANG==='en'?'Briny, slurped right down.':'짭조름하게 후루룩 삼켰다.')}},
 {id:'eatE',l:'날달걀 먹기',fx:'eat',req:()=>has('egg')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('egg');S.hunger=cl(S.hunger+9);if(STALE&&chance(.8))return poison((LANG==='en'?'spoiled raw egg':'상한 날달걀'));if(chance(.15)){S.sick=Math.max(S.sick,5);return (LANG==='en'?'You cracked and drank a raw egg... <b>your stomach doesn\'t feel good.</b>':'날알을 깨 마셨다... <b>속이 좋지 않다.</b>')}return (LANG==='en'?'Eggy, but rich.':'비릿하지만 고소하다.')}},
 {id:'bandage',l:'붕대 감기',fx:'rope',req:()=>has('bandage')?(S.health<70||S.cond.cut||S.cond.infect||S.cond.sprain||S.cond.snake?'':(LANG==='en'?'Nothing to bandage':'감을 데가 없다')):(LANG==='en'?'None':'없음'),run(){take('bandage');let m=[];if(S.cond.cut){S.cond.cut=Math.min(S.cond.cut,3);S.cutAge=-99;m.push((LANG==='en'?'You covered the wound to keep it clean':'상처를 덮어 더러워지지 않게 했다'))}if(S.cond.infect){S.cond.infect=6;m.push((LANG==='en'?'You changed the festering wound for a clean bandage. It\'ll take a few days for the fever to drop':'곪은 상처를 깨끗한 붕대로 갈았다. 며칠은 지나야 열이 내리겠다'))}if(S.cond.sprain){S.cond.sprain=Math.min(S.cond.sprain,2);m.push((LANG==='en'?'You wrapped the sprained ankle tight':'삔 발목을 압박해 감았다'))}if(S.cond.snake){S.snakeB=true;S.cond.snake=Math.min(S.cond.snake,6);m.push((LANG==='en'?'You wrapped the bitten leg firmly and splinted it. The venom spreads more slowly. Now don\'t move: rest':'물린 다리를 붕대로 단단히 감고 부목처럼 고정했다. 독이 퍼지는 게 느려진다. 이제 움직이지 말고 쉬어야 한다'))}S.health=cl(S.health+2);return (m.join('. ')||(LANG==='en'?'You wrapped the wound cleanly':'상처를 깨끗하게 감쌌다'))+'.'}},
 {id:'wash',l:'상처 씻기',fx:'splash',req:()=>!S.cond.cut?(LANG==='en'?'None':'없음'):has('cleanW')||(has('soap')&&has('rawW'))?'':(LANG==='en'?'You need boiled water (or soap and raw water)':'끓인 물(또는 비누와 생수)이 필요하다'),run(){if(!has('cleanW')){take('soap');take('rawW');S.cond.cut=4;S.cutAge=-99;return (LANG==='en'?'You lather up the <b>soap</b> and scrub the wound with raw water. It won\'t fester, but it\'ll sting for a few days until it heals.':'<b>비누</b>를 거품 내 생수로 상처를 박박 씻어냈다. 곪지는 않겠지만 아물 때까지는 며칠 쓰라리다.')}take('cleanW');S.cond.cut=4;S.cutAge=-99;return (LANG==='en'?'You wash the wound clean with boiled water. It won\'t fester, but it\'ll sting for a few days until it heals.':'끓인 물로 상처를 깨끗이 씻어냈다. 곪지는 않겠지만 아물 때까지는 며칠 쓰라리다.')}},
 {id:'rinse',l:'바닷물로 헹구기',fx:'splash',req:()=>S.cond.jelly>2?'':(LANG==='en'?'None':'없음'),run(){S.cond.jelly=2;return (LANG==='en'?'You pour seawater over the stuck tentacles and rinse them off without rubbing. Fresh water would have fired off more stingers. The burning will fade soon, but soaking in hot water heals it faster.':'바닷물을 부어 붙은 촉수를 문지르지 않고 씻어냈다. 민물을 썼다면 독침이 더 터졌을 것이다. 남은 화끈거림은 곧 가라앉겠지만, 뜨거운 물에 담그면 더 빨리 낫는다.')}},
 {id:'pull',l:'가시 빼기',fx:'knap',req:()=>S.cond.urchin>5?'':(LANG==='en'?'None':'없음'),run(){S.cond.urchin=3;return (LANG==='en'?'You carefully pick out the visible spines with your fingertips. You don\'t dig for the deep fragments. It still throbs. (Soaking in hot water eases the pain.)':'살갗에 보이는 가시를 손끝으로 조심조심 빼냈다. 깊이 박힌 조각은 억지로 파내지 않았다. 아직 욱신거린다. (뜨거운 물에 담그면 통증이 가라앉는다)')}},
 {id:'soak',l:'뜨거운 물에 담그기',fx:'boil',req:()=>!(S.cond.jelly||S.cond.urchin||S.cond.venom)?(LANG==='en'?'None':'없음'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!(has('can')||has('pot')||has('jar'))?(LANG==='en'?'You need a pot to heat water':'데울 그릇이 필요하다'):!(has('saltW')||has('rawW')||has('cleanW'))?(LANG==='en'?'You need water to heat (seawater works)':'데울 물이 필요하다 (바닷물도 된다)'):'',
  run(){const w=['saltW','rawW','cleanW'].find(k=>has(k));take(w);const c=['jelly','urchin','venom'].filter(k=>S.cond[k]);c.forEach(k=>S.cond[k]=Math.min(S.cond[k],1));return (LANG==='en'?`You heat water over the fire and soak in it as hot as you can stand. The venom is weak against heat, and the ${c.map(k=>cdL(k)).join(', ')} pain eases a lot. It'll throb for another day or so.`:`불에 물을 데워, 견딜 수 있을 만큼 뜨거운 물에 한참 담갔다. 독이 열에 약해 ${c.map(k=>_cd(k)).join(', ')} 통증이 한결 가라앉는다. 하루쯤은 더 욱신거리겠다.`)}},
 {id:'mud',l:'벌침 긁어내기',fx:'knap',req:()=>S.cond.sting?'':(LANG==='en'?'None':'없음'),run(){if(has('cleanW')){take('cleanW');S.cond.sting=1;return (LANG==='en'?'You scrape out the stingers with a fingernail, wash with water and apply a cold compress. The swelling starts to go down.':'손톱으로 박힌 벌침을 긁어내고, 물로 씻은 뒤 찬 찜질을 했다. 붓기가 빠지기 시작한다.')}S.cond.sting=Math.min(S.cond.sting,2);return (LANG==='en'?'You scrape out the stingers with a fingernail. With cold water you could make a compress too.':'손톱으로 박힌 벌침을 긁어냈다. 찬물이 있으면 찜질도 할 텐데.')}},
 {id:'cool',l:'찬물로 몸 식히기',fx:'splash',req:()=>!(S.cond.sunburn||S.temp>=38)?(LANG==='en'?'None':'없음'):has('cleanW')||has('rawW')||has('saltW')?'':(LANG==='en'?'Needs water':'물이 필요하다'),run(){take(has('saltW')?'saltW':has('rawW')?'rawW':'cleanW');if(S.cond.sunburn)S.cond.sunburn=Math.min(S.cond.sunburn,3);S.temp-=1;return (LANG==='en'?'You cool down by wiping your forehead, neck and armpits with a wet cloth.':'물에 적신 천으로 이마와 목, 겨드랑이를 닦아 열을 식혔다.')}},
 {id:'warm',l:'불 쬐기',fx:'crackle',req:()=>S.fire>0&&S.zone===S.camp&&S.temp<36.3?'':(LANG==='en'?'None':'없음'),run(){S.temp=Math.min(37,S.temp+1.2);return (LANG==='en'?'You sit close to the campfire and warm your frozen body.':'모닥불 가까이 앉아 언 몸을 녹였다.')}},
 {id:'herb',l:'알로에 바르기',fx:'splash',req:()=>!has('herb')?(LANG==='en'?'None':'없음'):S.cond.sunburn?'':(LANG==='en'?'Nowhere to apply it':'바를 데가 없다'),run(){take('herb');S.cond.sunburn=Math.min(S.cond.sunburn,1);return (LANG==='en'?'You split an aloe leaf and smear the sticky gel on your burning skin. Cool relief.':'알로에 잎을 갈라 끈적한 젤을 화끈거리는 피부에 발랐다. 시원하다.')}},
 {id:'honey',l:'꿀 먹기',fx:'eat',req:()=>has('honey')?'':(LANG==='en'?'None':'없음'),run(){take('honey');S.hunger=cl(S.hunger+HG.honey);S.morale=cl(S.morale+8);S.energy=cl(S.energy+10);return (LANG==='en'?'Sweet honey! Strength surges through you.':'달콤한 꿀! 힘이 솟는다.')}},
 {id:'rum',l:'럼주 마시기',fx:'gulp',req:()=>has('rum')?'':(LANG==='en'?'None':'없음'),run(){take('rum');S.morale=cl(S.morale+25);S.thirst=cl(S.thirst-6);return (LANG==='en'?'The harsh rum burns going down. For a moment you even laugh. (Your throat is a little drier.)':'독한 럼주가 목을 타고 넘어간다. 잠깐이나마 웃음이 나왔다. (목은 좀 더 마르다)')}},
 {id:'bowls',l:'그릇 늘어놓고 빗물 받기',fx:'splash',req:()=>!rainy()?(LANG==='en'?'Only when it\'s raining':'비가 올 때만'):S.bowlsOut?(LANG==='en'?'Already set out':'이미 내놓았다'):cont()===0?(LANG==='en'?'No bowls':'그릇이 없다'):space()<=0?(LANG==='en'?'All your bowls are full':'그릇이 다 찼다'):'',
  run(){S.bowlsOut=true;return (LANG==='en'?`You line up ${space()} empty bowls facing the sky. They'll collect rain until it stops.`:`빈 그릇 ${space()}개를 하늘을 향해 늘어놓았다. 비가 그칠 때까지 빗물이 모일 것이다.`)}},
 {id:'feed',l:'불에 장작 넣기',fx:'crackle',req:()=>S.fire<=0?(LANG==='en'?'No fire':'불 없음'):!has('wood')?(LANG==='en'?'No firewood':'장작 없음'):S.fire>=22?(LANG==='en'?'It\'s enough':'충분하다'):'',run(){take('wood');S.fire=Math.min(24,S.fire+3);sfx('ignite');return (LANG==='en'?'You add firewood and the flames come back to life.':'장작을 넣자 불길이 다시 살아났다.')}}
];

/* ---------- 시간 흐름 ---------- */
const DUR={tear:.5,spin:1.25,loomC:2,weave:3,patch:1.5,moveCave:5,logG:3,logJ:3,hrope:1.25,float:2,sail:3,oar:3,raft1:6,raft2:5,raft3:5,depart:.25,search:1.25,clam:1.25,seek:1.25,draw:1.25,twig:1.25,leaf:1.25,stone:1.25,crab:1.25,banana:1.25,drawS:1.25,snare:1.25,bird:1.25,scout:1.25,
 rope:1.25,knife:1.25,spear:1.25,rod:1.25,tube:1.25,hat:1.25,filter:1,mat:1.25,sling:1.25,needle:1.25,bhook:1.25,cook:1.25,boil:1.25,sandal:1.5,camp:1.5,
 peek:.25,torch:.5,tea:.5,sweet:.1,cband:1,jerky:1,mjerky:1,herbs:1.25,
 climb:1.5,vine:2,clay:2,bambooJ:2,bambooS:2,fish:3,fishL:3,clamL:1.5,rabbit:3,hunt:3,huntH:3,caveRest:2.5,rest:2,distill:3,saltB:2.5,
 catch:2,gutter:2,smoker:3,jar:3,hearth:3,tan:3,explore:3.5,broth:3,bow:2,axeC:2,basket:2,hammer:2,wshovel:2,ladder:2.5,still:2,hammock:2,wskin:3,moc:3,fixhut:3,
 hut:7,wellUp:7,boar:6,track:2,pit:7,bait:1.25,drive:5,vest:5,trap:2};
function dur(a){const id=a.id,b=id.split('_')[0];
  if(id==='explore'&&!fogLeft())return 6;
  if(id==='rest'&&S.hour>=17)return Math.max(.25,20-S.hour);
  if(id==='smokeF')return 4;if(id.startsWith('f_'))return 4;if(id==='clayC'||id==='clayB')return 2;if(id==='dish'||id==='fry')return 1.5;if(id==='hut'&&has('tarp'))return 4;if(id==='ember')return .5;if(id==='rattrap')return 1.5;
  if(b==='dig')return has('shovel')?2.5:scoop()||has('wshovel')?3.5:7;
  if(id==='chop'||id==='chopJ')return has('axe')?1.5:3;
  if(id==='fire')return has('match')?.1:1.5;
  return DUR[id]??DUR[b]??1.25}
function hm(h){const m=Math.round(h*60),en=typeof LANG!=='undefined'&&LANG==='en';return m<60?(en?`${m} min`:(LANG==='en'?`${m} min`:`${m}분`)):en?`${Math.floor(m/60)}h${m%60?` ${m%60}m`:''}`:(LANG==='en'?`${Math.floor(m/60)} h${m%60?` ${m%60} min`:''}`:`${Math.floor(m/60)}시간${m%60?` ${m%60}분`:''}`)}
function clock(h){const H=Math.floor(h),M=Math.round((h-H)*60)%60,mm=String(M).padStart(2,'0');return typeof LANG!=='undefined'&&LANG==='en'?`${H>12?H-12:H}:${mm} ${H<12?'AM':'PM'}`:(LANG==='en'?`${H>12?H-12:H}:${mm} ${H<12?'AM':'PM'}`:`${H<12?'오전':'오후'} ${H>12?H-12:H}:${mm}`)}
function slotOf(h){return h<9.5?0:h<13?1:h<16.5?2:3}

const COND={sunburn:'햇볕 화상',cut:'베인 상처',infect:'상처 감염',venom:'독충 독',sting:'벌 쏘임',jelly:'해파리 독',urchin:'성게 가시',sprain:'발목 삠',snake:'뱀 독'};
const HAZ=[
 {c:'cut',ids:['stone','knife','chop','chopJ','axeC','hammer','bambooJ','bambooS'],p:.06,m:(LANG==='en'?'A sharp stone slices your palm. It\'s bleeding. <b>Wash it with boiled water or bandage it.</b> Left alone, it could fester.':'날카로운 돌에 손바닥이 쭉 베였다. 피가 난다. <b>끓인 물로 씻거나 붕대를 감자.</b> 그냥 두면 곪을 수 있다.')},
 {c:'cut',ids:['crab'],p:.1,m:(LANG==='en'?'Pulling your hand from the rocks, you cut it on a sharp oyster shell. <b>Wash or bandage it.</b>':'바위틈에서 손을 빼다 날카로운 굴 껍데기에 베였다. <b>씻거나 붕대를 감자.</b>')},
 {c:'venom',ids:['twig','leaf','vine','seek_grove','seek_jungle','herbs','explore','track'],p:.05,save:'sandal',m:(LANG==='en'?'Ouch! A <b>centipede</b> hidden under the leaves bit you. Your hand swells and throbs. Centipede venom is weak against heat. <b>Make a fire and soak it in hot water.</b>':'따끔! 낙엽 밑에 숨어 있던 <b>지네</b>에게 물렸다. 손이 붓고 욱신거린다. 지네 독은 열에 약하다. <b>불을 피워 뜨거운 물에 담그자.</b>')},
 {c:'jelly',ids:['fish','fishL','clam','clamL','trap'],p:.07,m:(LANG==='en'?'A burning pain in your leg! A <b>jellyfish</b> stung you. <b>Rinse with seawater. Fresh water fires off more stingers.</b> Don\'t rub it.':'다리에 불에 덴 듯한 통증! <b>해파리</b>에 쏘였다. <b>바닷물로 헹궈야 한다. 민물은 독침을 더 터뜨린다.</b> 문지르면 안 된다.')},
 {c:'urchin',ids:['clamL','crab','seek_lagoon','seek_rocks','fishL'],p:.05,save:'sandal',m:(LANG==='en'?'<b>Sea urchin spines</b> are stuck in your sole. Every step stings. <b>Pull out the visible spines and soak it in hot water to ease the pain.</b>':'발바닥에 <b>성게 가시</b>가 박혔다. 걸을 때마다 찌릿하다. <b>보이는 가시를 빼고, 뜨거운 물에 담가 통증을 달래자.</b>')},
 {c:'sprain',ids:['climb','bird','explore','huntH'],p:.04,m:(LANG==='en'?'You misstep and <b>sprain your ankle</b>. It throbs every time you move. <b>Wrap it with a bandage or rest well.</b>':'발을 헛디뎌 <b>발목을 삐었다</b>. 움직일 때마다 욱신거린다. <b>붕대로 감거나 푹 쉬자.</b>')},
 {c:'snake',ids:['vine','chopJ','banana','seek_jungle','bambooJ','track'],p:.03,m:(LANG==='en'?'A <b>snake</b> shoots out of the bushes and bites your calf! <b>Don\'t tie it, cut it or suck it.</b> Wrap it in a clean bandage and <b>rest without moving</b> so the venom spreads less.':'덤불에서 <b>뱀</b>이 튀어나와 종아리를 물었다! <b>묶거나, 째거나, 빨아내면 안 된다.</b> 깨끗한 붕대로 감고 <b>꼼짝 않고 쉬어야</b> 독이 덜 퍼진다.')}];
const CONDSLOT={sunburn:6,cut:99,venom:6,sting:4,jelly:4,urchin:99,sprain:10,snake:99,infect:99};
/* ---- 풀·꽃·약초 & 음식별 포만감 ---- */
const HG={weed:4,coconut:8,clam:10,fish:14,bird:16,meat:18,honey:22,bmeat:28,egg:9};
const CK={fish:'cfish',clam:'cclam',meat:'cmeat',bmeat:'cbmeat',egg:'cegg',bird:'cbird'};
const PLANT={beach:{g:[-12.5,2.5]},grove:{g:[1.5,7.2],f:[12.5,2]},dune:{g:[-5,-4],f:[5,-5]},jungle:{g:[-11.5,7],f:[11.5,7]},hill:{g:[-6,6],f:[-3,7.5]},stream:{g:[11,6],f:[-11,-1]},lagoon:{g:[-6,-8],f:[6,-8.5]}};
for(const z in PLANT){
  if(PLANT[z].g)A.push({id:'grass_'+z,g:z,at:z,l:'풀 뜯기',sub:(LANG==='en'?'Unknown herbs · sometimes a medicinal root':'이름 모를 풀 · 가끔 약초 뿌리'),t:1,e:5,fx:'rustle',an:'search',req:()=>'',
    run(){const n=rnd(2,3);give('weed',n);let m=(LANG==='en'?`You pick <b>${n} unknown herbs</b> in the grass. Medicine or poison? You won't know until you eat them.`:`풀숲에서 <b>이름 모를 풀 ${n}</b>포기를 뜯었다. 약초인지 독초인지는 먹어 봐야 안다.`);if(chance(.25)){give('root');m+=(LANG==='en'?' You also dig up a thick, fragrant <b>medicinal root</b>!':' 흙 속에서 굵고 향긋한 <b>약초 뿌리</b>도 캐냈다!')}return m}});
  if(PLANT[z].f)A.push({id:'flower_'+z,g:z,at:z,l:'꽃 채집',sub:(LANG==='en'?'Honey or medicinal root · danger in the bushes':'꿀이나 약초 뿌리 · 덤불 속 위험'),t:1,e:7,fx:'rustle',an:'search',req:()=>'',
    run(){const o={};if(chance(.4))o.honey=1;if(chance(.4))o.root=1;const g=gain(o);return g?(LANG==='en'?`You push through the unknown flowers and get ${g}.`:`이름 모를 꽃 덤불을 헤쳐 ${g}을(를) 얻었다.`):(LANG==='en'?'The flowers smell wonderful, but you found nothing useful.':'향기로운 꽃이 가득하지만 쓸 만한 건 찾지 못했다.')}});
}
{const F=Object.keys(PLANT).filter(z=>PLANT[z].f).map(z=>'flower_'+z);
 HAZ.push({c:'snake',ids:F,p:.05,m:(LANG==='en'?'Pushing through the flowers, a hidden <b>snake</b> bites you! <b>Don\'t tie it, cut it or suck it.</b> Wrap it with a bandage and rest without moving. Apply all-purpose ointment if you have it.':'꽃 덤불을 헤치다 숨어 있던 <b>뱀</b>에게 물렸다! <b>묶거나, 째거나, 빨아내지 말고</b> 붕대로 감고 꼼짝 말고 쉬자. 만능 연고가 있으면 바르자.')},
  {c:'venom',ids:F,p:.07,save:'sandal',m:(LANG==='en'?'A <b>venomous bug</b> hidden among the petals stings you. Your hand swells and throbs. The venom is weak against heat. <b>Soak it in hot water.</b>':'꽃잎 사이에 숨어 있던 <b>독충</b>에 쏘였다. 손이 붓고 욱신거린다. 독은 열에 약하다. <b>뜨거운 물에 담그자.</b>')},
  {c:'cut',ids:F,p:.07,save:'sandal',m:(LANG==='en'?'You step on a sharp thorn in the bushes and <b>cut your sole</b>. Wash it, or use a bandage or salve. Shoes would prevent this.':'덤불 속 날카로운 가시를 밟아 <b>발바닥이 베였다</b>. 씻거나 붕대나 상처약을 쓰자. 신발이 있으면 막을 수 있다.')})}
A.push({id:'salve',g:'bag',at:()=>[...S.pos],l:'상처약 만들기',sub:(LANG==='en'?'1 medicinal root · 1 salt':'약초 뿌리 1 · 소금 1'),t:1,e:2,fx:'knap',an:'craft',req:()=>(!has('root')||!has('salt'))?(LANG==='en'?'Needs 1 medicinal root, 1 salt':'약초 뿌리 1, 소금 1 필요'):'',
  run(){take('root');take('salt');give('salve',2);return (LANG==='en'?'You crush the medicinal root with a stone and mix in salt. <b>2 wound salves</b>, bitter and salty enough to sting your nose. Apply to cuts and infections.':'약초 뿌리를 돌로 짓이겨 소금을 섞었다. 쓰고 짠 냄새가 코를 찌르는 <b>상처약 2</b>. 베인 상처와 감염에 바른다.')}},
 {id:'ointment',g:'bag',at:()=>[...S.pos],l:'만능 연고 만들기',sub:(LANG==='en'?'1 medicinal root · 1 coconut oil':'약초 뿌리 1 · 코코넛 기름 1'),t:1,e:2,fx:'knap',an:'craft',req:()=>(!has('root')||!has('oil'))?(LANG==='en'?'Needs 1 medicinal root, 1 coconut oil':'약초 뿌리 1, 코코넛 기름 1 필요'):'',
  run(){take('root');take('oil');give('ointment',2);return (LANG==='en'?'You pound the root into fine powder and mix it with coconut oil. <b>2 all-purpose ointments</b>, smooth and fragrant. Use on snakebites and wounds alike.':'약초 뿌리를 고운 가루로 빻아 코코넛 기름에 개었다. 매끄럽고 향긋한 <b>만능 연고 2</b>. 뱀에 물린 자리에도, 상처에도 바른다.')}});
WBL.push('salve','ointment');
Object.assign(NM,{bird:'새고기',cbird:'구운 새고기',fchick:'후라이드 치킨',bjam:'바나나청'});
A.push({id:'fry',g:'camp',at:'camp',l:'새 튀기기',sub:(LANG==='en'?'Fire · tin can · 1 coconut oil · up to 2 bird meat':'불 · 깡통 · 코코넛 기름 1 · 새고기 최대 2'),t:1,e:4,fx:'sizzle',an:'craft',
  req:()=>!S.camp?(LANG==='en'?'Make a camp first':'먼저 야영지를 만들자'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('can')?(LANG==='en'?'You must have a tin can to fry in':'튀길 깡통이 꼭 필요하다'):!has('oil')?(LANG==='en'?'Needs 1 coconut oil':'코코넛 기름 1 필요'):!has('bird')?(LANG==='en'?'No bird meat to fry':'튀길 새고기가 없다'):'',
  run(){take('oil');const n=Math.min(2,S.inv.bird);STALE=0;take('bird',n);if(STALE)S.taint=(S.taint||0)+STALE;give('fchick',n);return (LANG==='en'?`You heat coconut oil in a can until it sizzles, then drop in the bird and fry it crisp. The smell drifts all the way to the beach. <b>${n} fried chicken</b>! A rare treat.`:`깡통에 코코넛 기름을 붓고 지글지글 끓인 뒤 새고기를 넣어 바삭하게 튀겼다. 고소한 냄새가 해변까지 퍼진다. <b>후라이드 치킨 ${n}</b>! 귀한 음식이다.`)}},
 {id:'bjam',g:'bag',at:()=>[...S.pos],l:'바나나청 담그기',sub:(LANG==='en'?'1 honey · 1 banana · 1 glass bottle → five servings':'꿀 1 · 바나나 1 · 유리병 1 → 다섯 번 먹는다'),t:1,e:2,fx:'scoop',an:'craft',req:()=>(!has('honey')||!has('banana')||!has('bottle'))?(LANG==='en'?'Needs 1 honey, 1 banana, 1 glass bottle':'꿀 1, 바나나 1, 유리병 1 필요'):'',
  run(){take('honey');take('banana');take('bottle');give('bjam',5);return (LANG==='en'?'You slice bananas thin, layer them in a glass bottle and pour honey over them. A jar of sweet <b>banana preserve</b>. Five spoonfuls\' worth.':'바나나를 얇게 썰어 유리병에 켜켜이 담고 꿀을 부어 재웠다. 달콤한 <b>바나나청</b> 한 병. 다섯 번 떠먹을 수 있다.')}});
WBL.push('bjam');RECIPES.push({a:'bjam',in:{honey:1,banana:1,bottle:1},hint:(LANG==='en'?'Steep honey and banana in a bottle':'꿀과 바나나를 병에 재워 두면')});
B.push({id:'eatBird',l:'날 새고기 먹기',fx:'eat',req:()=>has('bird')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('bird');S.hunger=cl(S.hunger+HG.bird);if(STALE&&chance(.8))return poison((LANG==='en'?'smelly bird meat':'냄새나는 새고기'));if(chance(.35)){S.sick=Math.max(S.sick,7);return (LANG==='en'?'You tore into raw bird meat... <b>now your stomach is upset.</b> Always cook it.':'날 새고기를 뜯었다... <b>배탈이 났다.</b> 꼭 익혀 먹자.')}return (LANG==='en'?'You forced down the gamy raw bird meat.':'비릿한 날 새고기를 억지로 삼켰다.')}},
 {id:'eat_fchick',l:(LANG==='en'?'Eat fried chicken':'후라이드 치킨 먹기'),fx:'eat',req:()=>has('fchick')?'':(LANG==='en'?'None':'없음'),run(){take('fchick');S.hunger=cl(S.hunger+30);S.health=cl(S.health+5);S.energy=cl(S.energy+5);capE();S.morale=cl(S.morale+10);if(S.taint>0){S.taint--;if(chance(.6))return poison((LANG==='en'?'chicken fried from spoiled meat':'상한 고기로 튀긴 치킨'))}return (LANG==='en'?'Crunch! <b>Fried chicken</b> on a desert island. So good it brings tears to your eyes. (Health +5, energy +5)':'바삭! 무인도에서 먹는 <b>후라이드 치킨</b>이라니. 눈물이 날 만큼 맛있다. (건강 +5, 기력 +5)')}},
 {id:'useJam',l:'바나나청 한 숟갈',fx:'eat',req:()=>has('bjam')?'':(LANG==='en'?'None':'없음'),run(){take('bjam');S.health=cl(S.health+1);S.energy=cl(S.energy+1);capE();const t0=S.temp;if(S.temp>37)S.temp=Math.max(37,S.temp-1);else if(S.temp<36.6)S.temp=Math.min(36.6,S.temp+1);let m=(LANG==='en'?'You eat a spoonful of sweet banana preserve. (Health +1, energy +1)':'달콤한 바나나청을 한 숟갈 떠먹었다. (건강 +1, 기력 +1)')+(S.temp!==t0?(LANG==='en'?' Your body relaxes and your temperature settles back to normal.':' 몸이 한결 편안해지고 체온이 제자리를 찾아간다.'):'');if(!has('bjam')){give('bottle');m+=(LANG==='en'?' The jar is empty. The empty <b>glass bottle</b> can be used again.':' 병이 비었다. 빈 <b>유리병</b>은 다시 쓸 수 있다.')}return m}});
const DK={fish:'dfish',meat:'dmeat',bmeat:'dbmeat'};
Object.assign(NM,{dfish:'생선 소금구이',dmeat:'고기 소금구이',dbmeat:'멧돼지 소금구이'});
A.push({id:'dish',g:'camp',at:'camp',l:'요리하기',sub:(LANG==='en'?'Fire · tin can · 1 salt · up to 3 fish or meat (more filling, health and energy)':'불 · 깡통 · 소금 1 · 생선·고기 최대 3 (포만감↑ 건강↑ 기력↑)'),t:1,e:4,fx:'sizzle',an:'craft',
  req:()=>!S.camp?(LANG==='en'?'Make a camp first':'먼저 야영지를 만들자'):S.fire<=0?(LANG==='en'?'Needs a fire':'불이 필요하다'):!has('can')?(LANG==='en'?'You must have a tin can to cook':'요리하려면 깡통이 꼭 필요하다'):!has('salt')?(LANG==='en'?'Needs 1 salt':'소금 1 필요'):!(has('fish')||has('meat')||has('bmeat'))?(LANG==='en'?'No fish or meat to cook':'요리할 생선이나 고기가 없다'):'',
  run(){take('salt');let left=3;const got={};STALE=0;for(const k of ['bmeat','meat','fish']){const n=Math.min(left,S.inv[k]||0);if(n>0){take(k,n);got[DK[k]]=n;left-=n}}const bad=STALE;if(bad)S.taint=(S.taint||0)+bad;const g=gain(got);
    return (LANG==='en'?`You cut the meat into bite-size pieces, season it with salt and grill it golden over the fire. ${g}. The smell alone gives you strength.`:`고기를 먹기 좋게 썰어 소금으로 간을 하고, 불에 노릇노릇 구웠다. ${g}. 냄새만으로도 기운이 난다.`)+(bad?(LANG==='en'?' ⚠ Some of it smelled off.':' ⚠ 상한 냄새가 나는 것도 섞여 있었다.'):'')}});
for(const[r,d]of Object.entries(DK))B.push({id:'eat_'+d,l:(LANG==='en'?'Eat '+_nm(d).toLowerCase():_nm(d)+' 먹기'),fx:'eat',req:()=>has(d)?'':(LANG==='en'?'None':'없음'),
  run(){take(d);S.hunger=cl(S.hunger+Math.round(HG[r]*1.4)+2);S.health=cl(S.health+3);S.energy=cl(S.energy+5);capE();S.morale=cl(S.morale+5);if(S.taint>0){S.taint--;if(chance(.6))return poison((LANG==='en'?'dish made from spoiled ingredients':'상한 재료로 만든 요리'))}return (LANG==='en'?`Well-seasoned ${nmL(d)}! Your belly is full and strength flows through you. (Health +3, energy +5)`:`간이 잘 밴 ${_nm(d)}! 배가 든든하고 몸에 힘이 돈다. (건강 +3, 기력 +5)`)}});
RECIPES.push({a:'salve',in:{root:1,salt:1},hint:(LANG==='en'?'Crush medicinal root with salt':'약초 뿌리를 소금과 짓이기면')},{a:'ointment',in:{root:1,oil:1},hint:(LANG==='en'?'Mix medicinal root into oil':'약초 뿌리를 기름에 개면')});
for(const[r,c]of Object.entries(CK))B.push({id:'eat_'+c,l:(LANG==='en'?'Eat '+_nm(c).toLowerCase():_nm(c)+' 먹기'),fx:'eat',req:()=>has(c)?'':(LANG==='en'?'None':'없음'),
  run(){take(c);S.hunger=cl(S.hunger+HG[r]);S.morale=cl(S.morale+3);if(S.taint>0){S.taint--;if(chance(.6))return poison((LANG==='en'?'food cooked from spoiled ingredients':'상한 재료로 구운 음식'))}return (LANG==='en'?`Warm ${nmL(c)} fills your belly.`:`따뜻한 ${_nm(c)}이(가) 배 속을 채운다.`)}});
B.push(
 {id:'eatBmeat',l:'날 멧돼지고기 먹기',fx:'eat',req:()=>has('bmeat')?'':(LANG==='en'?'None':'없음'),run(){STALE=0;take('bmeat');S.hunger=cl(S.hunger+HG.bmeat);if(STALE&&chance(.8))return poison((LANG==='en'?'smelly boar meat':'냄새나는 멧돼지고기'));if(chance(.5)){S.sick=Math.max(S.sick,9);return (LANG==='en'?'You chewed raw boar meat... <b>stomach upset and fever.</b> Boar meat must always be cooked.':'날 멧돼지고기를 씹었다... <b>배탈과 열이 났다.</b> 멧돼지고기는 꼭 익혀 먹어야 한다.')}return (LANG==='en'?'You forced down tough raw boar meat. It\'s filling, at least.':'질긴 날 멧돼지고기를 억지로 삼켰다. 든든하긴 하다.')}},
 {id:'eatWeed',l:'이름 모를 풀 먹기',fx:'eat',req:()=>has('weed')?'':(LANG==='en'?'None':'없음'),run(){take('weed');S.hunger=cl(S.hunger+HG.weed);S.thirst=cl(S.thirst+3);
  if(chance(.55)){const k=pickOne(['sick','energy','snake','wound']);
   if(k==='sick'&&S.sick>0){S.sick=0;S.temp=Math.min(S.temp,37.2);return (LANG==='en'?'You chew the bitter herb and your stomach settles, your fever drops. <b>It was medicine! You\'re cured.</b>':'쌉싸름한 풀을 씹자 속이 가라앉고 열이 내린다. <b>약초였다! 병이 나았다.</b>')}
   if(k==='snake'&&S.cond.snake){delete S.cond.snake;S.health=cl(S.health+3);return (LANG==='en'?'The bitter juice spreads through your veins and the swelling in your bitten leg goes down. <b>An antidote herb! The snake venom is neutralized.</b>':'쓴 풀즙이 혈관을 타고 퍼지자 물린 다리의 붓기가 빠진다. <b>해독초였다! 뱀독이 풀렸다.</b>')}
   if(k==='wound'&&(S.cond.cut||S.cond.infect)){delete S.cond.cut;delete S.cond.infect;S.health=cl(S.health+6);return (LANG==='en'?'You chew the herb and dab the leftover juice on your wounds. The burning wounds <b>start to heal.</b>':'풀을 씹고 남은 즙을 상처에도 발랐다. 화끈거리던 상처가 <b>아물기 시작한다.</b>')}
   S.energy=cl(S.energy+20);capE();return (LANG==='en'?'You chew the fragrant herb and energy flows through you. <b>Energy +20</b>':'향긋한 풀을 씹자 몸에 기운이 돈다. <b>기력 +20</b>')}
  const k=pickOne(['fever','belly','weak']);sfx('hurt');
  if(k==='fever'){S.temp=Math.min(40,S.temp+1.6);return (LANG==='en'?'⚠ Soon after you swallow the herb, your whole body burns. <b>It was poison! A high fever</b> sets in. Rest in the shade and cool down with cold water.':'⚠ 풀을 삼키자 곧 온몸이 달아오른다. <b>독초였다! 심한 고열</b>이 난다. 그늘에서 쉬고 찬물로 식히자.')}
  if(k==='belly'){S.thirst=cl(S.thirst-10);S.energy=cl(S.energy-12);S.health=Math.max(1,S.health-6);return (LANG==='en'?'⚠ Your gut twists and <b>cramps and diarrhea</b> hit. It was poison. (Thirst -10, energy -12, health -6) Drink water.':'⚠ 배가 뒤틀리며 <b>복통과 설사</b>가 몰려온다. 독초였다. (수분 -10, 기력 -12, 건강 -6) 물을 마시자.')}
  S.energy=cl(S.energy-20);S.health=Math.max(1,S.health-4);return (LANG==='en'?'⚠ Your tongue goes numb and your limbs go weak. <b>It was poison.</b> (Energy -20, health -4)':'⚠ 혀가 저리고 손발에 힘이 빠진다. <b>독초였다.</b> (기력 -20, 건강 -4)')}},
 {id:'useSalve',l:'상처약 바르기',fx:'splash',req:()=>!has('salve')?(LANG==='en'?'None':'없음'):(S.cond.cut||S.cond.infect)?'':(LANG==='en'?'No wound to treat':'바를 상처가 없다'),run(){take('salve');if(S.cond.infect)S.cond.infect=3;delete S.cond.cut;S.cutAge=-99;S.health=cl(S.health+4);return (LANG==='en'?'You press the salve firmly into the wound. It stings, then the wound starts to close.':'상처에 상처약을 꾹꾹 눌러 발랐다. 따끔하더니 상처가 아물기 시작한다.')}},
 {id:'useOint',l:'만능 연고 바르기',fx:'splash',req:()=>!has('ointment')?(LANG==='en'?'None':'없음'):(S.cond.snake||S.cond.cut||S.cond.infect)?'':(LANG==='en'?'Nowhere to apply it':'바를 데가 없다'),run(){take('ointment');const m=[];if(S.cond.snake){delete S.cond.snake;m.push((LANG==='en'?'The swelling from the snakebite goes down':'뱀에 물린 자리의 붓기가 빠진다'))}if(S.cond.cut||S.cond.infect){delete S.cond.cut;if(S.cond.infect)S.cond.infect=2;S.cutAge=-99;m.push((LANG==='en'?'The wound heals quickly':'상처가 빠르게 아문다'))}S.health=cl(S.health+5);return (LANG==='en'?'You slather on the all-purpose ointment.':'만능 연고를 듬뿍 발랐다. ')+m.join(', ')+'.'}});
function plantSpot(z){if(z==='jungle'&&S.boarKills>0&&!S.boarFound){const tr=HOT.find(h=>h.ids.includes('track'));if(tr)tr.ids.push('clayB');else{const g=grp(4,-5);const m=add(new T.Mesh(new T.CircleGeometry(1.4,14),std(0x5a4430)),g,{cast:false});m.rotation.x=-Math.PI/2;m.position.y=.04;const w=add(new T.Mesh(new T.CircleGeometry(.5,10),new T.MeshStandardMaterial({color:0x6d6a50,roughness:.15})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.set(.3,.06,.2);hs(['clayB'],4,-5,(LANG==='en'?'Mud pit':'진흙 구덩이'),g)}}if(z==='cave'&&S.caveOwned)caveFurn();if(z==='beach'&&S.wreck2&&!S.rescued)womanSpot();const P=PLANT[z];if(!P)return;
  if(P.g){const[x,zz]=P.g;const g=grp(x,zz);const cm=[std(0x6f9a3a),std(0x8fae4a),std(0x4f7f2f)];for(let i=0;i<14;i++){const b=add(new T.Mesh(new T.ConeGeometry(.07,.7+rz()*.6,3),cm[i%3]),g);b.position.set((rz()-.5)*1.4,.35,(rz()-.5)*1.1);b.rotation.set((rz()-.5)*.7,0,(rz()-.5)*.7)}hs(['grass_'+z],x,zz,(LANG==='en'?'Grass':'풀숲'),g)}
  if(P.f){const[x,zz]=P.f;const g=grp(x,zz);bushIn(g,.55);const fc=[0xff6fa8,0xffd23a,0xb46fff,0xffffff,0xff8a3d];for(let i=0;i<9;i++){const px=(rz()-.5)*1.5,pz=(rz()-.5)*1.2;const st=add(new T.Mesh(new T.CylinderGeometry(.02,.02,.6,4),std(0x4f8a3a)),g);st.position.set(px,.3,pz);const fl=add(new T.Mesh(new T.IcosahedronGeometry(.12,0),std(fc[i%5])),g);fl.position.set(px,.62,pz)}hs(['flower_'+z],x,zz,(LANG==='en'?'Unknown flowers':'이름 모를 꽃'),g)}}
function rabN(){if(S.rabbits==null)S.rabbits=5;return S.rabbits}
function rabbitP(){return (has('hbow')?.2:0)+(has('bspear')?.65:(has('spear')||has('bspear'))?.55:.4)+(shoes()?.05:0)}
function boarGear(){return [has('bspear')&&(LANG==='en'?'Boar spear':'멧돼지 창'),has('vest')&&(LANG==='en'?'Hide coat':'가죽옷'),shoes()&&(LANG==='en'?'Shoes':'신발'),has('torch')&&(LANG==='en'?'Torch':'횃불'),S.boarPit&&(LANG==='en'?'Pit trap':'함정'),S.boarBait&&(LANG==='en'?'Bait':'미끼'),S.energy>=70&&(LANG==='en'?'Plenty of energy':'넉넉한 기력')].filter(Boolean)}
function boarP(){return Math.min(.85,.05+.12*boarGear().length)}
function caveGear(){return [S.inv.torch>=2&&(LANG==='en'?'2 torches':'횃불 2개'),has('bspear')&&(LANG==='en'?'Boar spear':'멧돼지 창'),has('vest')&&(LANG==='en'?'Hide coat':'가죽옷'),shoes()&&(LANG==='en'?'Shoes':'신발'),S.energy>=70&&(LANG==='en'?'Plenty of energy':'넉넉한 기력')].filter(Boolean)}
function caveP(){return Math.min(.9,.08+.17*caveGear().length)}
const GOALS=[[(LANG==='en'?'Make a camp':'야영지 만들기'),'Make a camp',()=>!!S.camp],[(LANG==='en'?'Light a fire':'불 피우기'),'Light a fire',()=>S.fireEver],[(LANG==='en'?'Find fresh water':'민물 찾기'),'Find fresh water',()=>Object.values(S.wells).some(w=>w.q==='fresh'||w.q==='spring')||!!(S.zones.stream&&S.zones.stream.open)],
 [(LANG==='en'?'Build a hearth':'화덕 쌓기'),'Build a hearth',()=>S.hearth],[(LANG==='en'?'Build a shelter':'움막 짓기'),'Build a hut',()=>S.shelter],[(LANG==='en'?'Explore the whole island':'섬 전체 탐험'),'Explore the whole island',()=>Object.values(S.zones).every(z=>z.open)],[(LANG==='en'?'Hunt a boar':'멧돼지 사냥'),'Hunt a boar',()=>S.boarKills>0],
 [(LANG==='en'?'Wear a hide coat':'가죽옷 입기'),'Wear a hide coat',()=>has('vest')],[(LANG==='en'?'Dig a well':'우물 다지기'),'Line the well',()=>S.wellUp],[(LANG==='en'?'Take the cave':'동굴 차지하기'),'Claim the cave',()=>S.caveOwned],[(LANG==='en'?'Know 15 recipes':'조합 15가지 알기'),'Know 15 recipes',()=>S.known.length>=15],[(LANG==='en'?'Survive 50 days':'50일 살아남기'),'Survive 50 days',()=>S.day>50],[(LANG==='en'?'Escape the island':'섬 탈출'),'Escape the island',()=>!!S.voyage],[(LANG==='en'?'Settle the cave':'동굴 정착'),'Settle the cave',()=>!!S.rescued]];
function bodyMult(){return Math.min(2.8,1+.35*Object.keys(S.cond).length+(S.sick>0?.5:0)+(S.temp>=38.5||S.temp<=35.5?.4:0)+(S.health<25?.5:S.health<50?.25:0))}
const hpF=()=>S.health>=50?1:S.health>=25?.75:.55;const eMax=()=>S.health>=50?100:S.health>=25?75:55;
function capE(){if(S.energy>eMax())S.energy=eMax()}
function hpWarn(){const t=S.health<25?2:S.health<50?1:0;if(t>(S.hpT||0)){addLog(t===2?(LANG==='en'?'⚠ <b>You\'re in critical condition.</b> Energy won\'t fill past 55, and everything takes twice the effort. Treat your wounds, eat, drink and sleep well.':'⚠ <b>몸이 위독하다.</b> 기력이 55 이상 차지 않고, 무엇을 해도 힘이 배로 든다. 상처를 치료하고, 먹고 마시고, 푹 자야 한다.'):(LANG==='en'?'⚠ <b>You\'re badly hurt.</b> (Health under 50) Sleep restores less energy (max 75) and work takes more effort. Health only comes back slowly.':'⚠ <b>몸이 많이 상했다.</b> (건강 50 아래) 자도 기력이 덜 차고(최대 75), 일하는 데 힘이 더 든다. 건강은 천천히만 돌아온다.'))}S.hpT=t}
function costOf(a){const e=V(a.e);return e>0?Math.round(e*bodyMult())+(S.cond.sprain?6:0):0}
function hazard(id){
  for(const h of HAZ){if(!h.ids.includes(id)||S.cond[h.c])continue;let p=h.p;if(h.save&&(h.save==='sandal'?shoes():has(h.save)))p/=(h.save==='sandal'&&guard()?6:3);if(h.c==='snake'&&guard())p/=2;if(h.c==='sprain'&&guard())p*=.6;if(has('vest')&&(h.c==='cut'||h.c==='venom'||h.c==='snake'||h.c==='sting'))p/=2;if(chance(p)){S.cond[h.c]=CONDSLOT[h.c];if(h.c==='cut')S.cutAge=0;if(h.c==='snake')S.snakeB=false;sfx('hurt');const d={cut:6,venom:8,jelly:8,urchin:6,sprain:6,snake:15,sting:5}[h.c]||4;hurt(d,_cd(h.c));addLog('⚠ '+h.m+(LANG==='en'?` <small>(Health -${d})</small>`:` <small>(건강 -${d})</small>`));hpWarn();return}}
  if(S.weather==='hot'&&(S.hour>=11&&S.hour<15)&&!shade()&&!has('hat')&&!S.cond.sunburn&&!/rest|caveRest/.test(id)&&chance(.08)){S.cond.sunburn=6;hurt(3,'햇볕 화상');addLog((LANG==='en'?'⚠ Your shoulders and neck are bright red and burning. <b>Sunburn</b>. Get into the shade and cool it with cold water or aloe. A hat would prevent it.':'⚠ 어깨와 목이 벌겋게 달아올랐다. <b>햇볕 화상</b>이다. 그늘로 피하고, 찬물로 식히거나 알로에를 바르자. 모자가 있으면 막을 수 있다.'))}
  if(S.weather==='hot'&&S.hour>=11&&S.hour<14&&!shade()&&!has('hat')&&S.thirst<35&&chance(.25)){hurt(8,'일사병');S.energy=cl(S.energy-12);sfx('hurt');addLog((LANG==='en'?'⚠ Your head is spinning. Signs of <b>heatstroke</b>. <b>Rest in the shade and drink water.</b>':'⚠ 눈앞이 핑 돈다. <b>일사병</b> 기운이다. <b>그늘에서 쉬고 물을 마시자.</b>'))}
}
function condTick(k=1){
  const C=S.cond;
  if(C.cut){hurt(1.5*k,'상처');S.cutAge=(S.cutAge||0)+k*(has('soap')?.5:1);if(S.cutAge>8){delete C.cut;C.infect=99;addLog((LANG==='en'?'⚠ The wound is red, swollen and hot. It\'s <b>infected</b>! Bandage it and rest.':'⚠ 상처가 빨갛게 부어오르고 열이 난다. <b>감염</b>됐다! 붕대를 감고 쉬어야 한다.'))}}
  if(C.infect){hurt((C.infect>=90?5:2)*k,'상처 감염');S.energy=cl(S.energy-3*k);S.thirst=cl(S.thirst-2*k)}
  if(C.venom){hurt(3*k,'독충 독');S.energy=cl(S.energy-5*k)}
  if(C.sting){hurt(1*k,'벌 쏘임');S.morale=cl(S.morale-3*k);S.energy=cl(S.energy-3*k)}
  if(C.sunburn){S.morale=cl(S.morale-2*k);S.energy=cl(S.energy-2*k)}
  if(C.jelly){hurt(3*k,'해파리 독');S.morale=cl(S.morale-2*k)}
  if(C.urchin)hurt(2*k,'성게 가시');
  if(C.snake){hurt((S.snakeB?2:6)*k,'뱀 독');S.energy=cl(S.energy-(S.snakeB?2:6)*k);if(!S.snakeB&&C.snake>=90&&(S.snakeT=(S.snakeT||0)+k)>=2){C.snake=5;S.snakeT=0}}
  if(C.sprain){hurt(.5*k,'발목 삠');S.energy=cl(S.energy-2*k)}
  for(const c in C){if(C[c]<90){C[c]-=k;if(C[c]<=0){delete C[c];addLog((LANG==='en'?`The ${cdL(c)} has finally eased.`:`${_cd(c)} 증상이 겨우 가라앉았다.`))}}}
}
function nightEvents(){
  if(S.weather==='storm'&&S.shelter&&!S.house&&!S.broken&&chance(S.nailed?.12:.35)){S.broken=true;addLog((LANG==='en'?'⚠ The storm <b>blew the roof off your shelter!</b> It won\'t keep out the rain until you fix it. (Repair the shelter at camp)':'⚠ 폭풍에 <b>움막 지붕이 날아갔다!</b> 고치기 전까지는 비를 막지 못한다. (야영지에서 움막 고치기)'))}
  const food=['cooked','fish','meat','bmeat','clam','egg','cfish','cclam','cmeat','cbmeat','cegg','cbird','bird','fchick','dfish','dmeat','dbmeat','banana','coconut','sweet'].filter(k=>has(k));
  const away=!S.camp||S.zone!==S.camp,fireOn=S.fire>0&&!away,safe=!away&&((S.shelter&&!S.broken)||S.house||S.camp==='cave');
  if(!fireOn&&!safe&&chance(.5)){const d=has('vest')?2:4;hurt(d,'들짐승');S.energy=cl(S.energy-12);S.morale=cl(S.morale-4);sfx('hurt');addLog((LANG==='en'?`⚠ In the dark with the fire out, <b>wild animals</b> prowled around your bed. You drove them off again and again, barely slept, and got clawed too. (Energy -12, health -${d}) <b>Keep the campfire burning when you sleep, or build a shelter.</b>`:`⚠ 불이 꺼진 어둠 속에서 <b>들짐승</b>이 잠자리를 기웃거렸다. 몇 번이나 쫓아내느라 제대로 못 자고 할퀴기까지 했다. (기력 -12, 건강 -${d}) <b>모닥불을 지펴 두고 자거나 움막을 짓자.</b>`))}
  if(food.length&&!fireOn&&!has('rattrap')&&!S.cache&&!(S.furn&&S.furn.shelf)&&chance(.3)){let lost=[];for(const k of shuffle(food).slice(0,3)){const n=Math.max(1,Math.ceil(S.inv[k]*(.3+R()*.2)));take(k,n);lost.push(_nm(k)+' '+n)}addLog((LANG==='en'?`⚠ A swarm of <b>rats</b> came in the night and stole your food: ${lost.join(', ')}. A <b>rat trap</b> or a burning campfire at night would stop them.`:`⚠ 밤새 <b>쥐떼</b>가 몰려와 음식을 훔쳐 갔다: ${lost.join(', ')}. <b>쥐덫</b>을 만들거나 모닥불을 지펴 두고 자면 막을 수 있다.`))}
  if(['jungle','lagoon','stream'].includes(S.camp)&&!has('mnet')&&!(S.fire>0)&&!S.house&&chance(.25)){S.energy=cl(S.energy-15);S.morale=cl(S.morale-5);addLog((LANG==='en'?'⚠ <b>Mosquitoes</b> ate you alive all night and you didn\'t sleep a wink. (Energy -15) Water\'s edge and jungle are mosquito dens. Put up a <b>mosquito net</b> or keep a smoky campfire.':'⚠ 밤새 <b>모기</b>떼에 뜯겨 한숨도 못 잤다. (기력 -15) 물가와 정글은 모기 소굴이다. <b>모기장</b>을 치거나 모닥불 연기를 피우자.'))}
}
function autoEat(){
  let msg=[];
  while(S.thirst<20){if(has('cleanW')){take('cleanW');S.thirst=cl(S.thirst+26);msg.push((LANG==='en'?'boiled water':'끓인 물'))}else if(has('tea')){take('tea');S.thirst=cl(S.thirst+15);S.sick=0;msg.push((LANG==='en'?'herbal tea':'약초차'))}else if(has('coconut')&&S.coco<4){take('coconut');S.coco++;S.thirst=cl(S.thirst+18);S.hunger=cl(S.hunger+8);if(blade()||has('hammer')){give('shell');give('husk')}msg.push((LANG==='en'?'coconut':'코코넛'))}else break}
  const F=[['cooked',28],['dbmeat',41],['fchick',30],['cbird',16],['dmeat',27],['dfish',22],['cbmeat',28],['cmeat',18],['cfish',14],['cclam',10],['cegg',9],['ration',25],['jerky',25],['smoked',24],['sweet',30],['banana',16],['honey',22]];
  while(S.hunger<15){const f=F.find(([k])=>has(k));if(!f)break;take(f[0]);S.hunger=cl(S.hunger+f[1]);msg.push(_nm(f[0]))}
  if(msg.length)addLog((LANG==='en'?`(Auto) Too weak to hold out, you ate and drank: <b>${msg.join(', ')}</b>.`:`(자동) 버티기 힘들어 <b>${msg.join(', ')}</b>을(를) 먹고 마셨다.`));
}
function tick(h){
  const k=h/3.5;autoEat();condTick(k);
  const hot=S.weather==='hot';
  S.thirst=cl(S.thirst-((hot?(shade()?11:13)-(has('hat')?2:0):rainy()?7:10))*k);S.hunger=cl(S.hunger-6*k);S.morale=cl(S.morale-k);
  if(S.fire>0){const was=S.fire;S.fire-=(S.hearth?.5:1)*(rainy()&&!roof()?2:1)*h;if(S.fire<=0){S.fire=0;S.outAt=S.day*24+S.hour;addLog(S.hearth?(LANG==='en'?'The campfire went out. Embers remain in the hearth ashes. Within half a day, use <b>Revive embers</b> to bring it back.':'모닥불이 꺼졌다. 화덕 재 속에 불씨가 남아 있다. 반나절 안에 <b>잿불 살리기</b>로 되살리자.'):(LANG==='en'?'The campfire went out.':'모닥불이 꺼졌다.'))}else if(S.fire<=3&&was>3)addLog((LANG==='en'?'The flames are dying down. <b>Add firewood.</b>':'불길이 약해지고 있다. <b>장작을 넣자.</b>'))}
  S.wAcc=(S.wAcc||0)+k;
  while(S.wAcc>=1){S.wAcc-=1;
    if(S.bowlsOut&&rainy()&&space()>0){const n=space();give('cleanW',n);addLog((LANG==='en'?`Rainwater sloshes in the <b>${n}</b> bowls you set out.`:`늘어놓은 그릇 <b>${n}</b>개에 빗물이 찰랑찰랑 고였다.`))}
    if(S.catcher&&rainy()&&space()>0){const n=Math.min(space(),(S.gutter?3:1)+(S.bigCatch?1:0));give('cleanW',n);addLog((LANG==='en'?`The rain catcher collected <b>${n} bowls of clean water</b>.`:`빗물받이에 <b>깨끗한 물 ${n}</b>그릇이 모였다.`))}
    if(has('still')&&!rainy()&&has('saltW')){take('saltW');give('cleanW');addLog((LANG==='en'?'Water from the still dripped into the can. 1 salt water → <b>1 drinking water</b>.':'증류기에 맺힌 물이 깡통에 고였다. 짠물 1 → <b>마실 물 1</b>.'))}}
  if(S.sick>0){S.sick=Math.max(0,S.sick-k);hurt(5*k,'배탈과 열');S.thirst=cl(S.thirst-4*k)}
  if(S.thirst<=0)hurt(14*k,'탈수');
  if(S.hunger<=0)hurt(6*k,'굶주림');
  if(S.energy<=0)hurt(4*k,'탈진');
  {const day=S.hour>=10&&S.hour<16;let tg=36.8;
   if(S.weather==='hot'&&day&&!shade())tg+=1.6-(has('hat')?.6:0);else if(S.weather==='clear'&&day&&!shade())tg+=.5;
   if(rainy()&&!roof())tg-=1.3-(has('vest')?.8:0);
   if(S.thirst<20)tg+=.8;if(S.sick>0)tg+=1.6;if(S.cond.infect)tg+=2.2;if(S.cond.snake||S.cond.venom)tg+=.5;if(S.cond.sunburn)tg+=.3;
   S.temp+=(tg-S.temp)*Math.min(1,.35*h);}
  if(S.temp>=38.5){S.thirst=cl(S.thirst-3*k);S.energy=cl(S.energy-3*k);if(!S.tw){S.tw=1;addLog((LANG==='en'?'⚠ Your body is burning up. A <b>high fever</b>. Rest in the shade, drink water and cool down with cold water.':'⚠ 몸이 불덩이 같다. <b>고열</b>이다. 그늘에서 쉬고, 물을 마시고, 찬물로 몸을 식히자.'))}}
  else if(S.temp<=35.5){S.energy=cl(S.energy-4*k);if(!S.tw){S.tw=1;addLog((LANG==='en'?'⚠ Your teeth are chattering. <b>Hypothermia</b>. Warm up by a fire and get out of the rain.':'⚠ 이가 딱딱 부딪힌다. <b>저체온</b>이다. 불을 쬐고 비를 피하자.'))}}
  else S.tw=0;
  if(S.temp>=39.5)hurt(4*k,'고열');if(S.temp<=34.5)hurt(5*k,'저체온');
  if(S.thirst>45&&S.hunger>35&&!S.sick&&!Object.keys(S.cond).length)S.health=cl(S.health+(S.health<50?.75:1)*k);
  S.energy=cl(S.energy-1.2*h);capE();hpWarn();
}
function typhoon(){const safe=S.house||S.camp==='cave';const lost=[];
  if(S.shelter&&!S.house&&!S.broken&&chance(S.nailed?.6:1)){S.broken=true;lost.push((LANG==='en'?'shelter roof':'움막 지붕'))}
  if(!safe){if(S.catcher&&chance(.6)){S.catcher=false;S.gutter=false;S.bigCatch=false;lost.push((LANG==='en'?'rain catcher':'빗물받이'))}if(S.smoker&&chance(.4)){S.smoker=false;lost.push((LANG==='en'?'smoking rack':'훈제대'))}if(S.fire>0){S.fire=0;S.outAt=S.hearth?S.day*24+20:null;lost.push(LANG==='en'?'campfire':'모닥불')}}
  if(S.trap&&chance(.5)){S.trap=false;lost.push((LANG==='en'?'fish trap':'물고기 덫'))}if(S.btrap&&chance(.5)){S.btrap=false;lost.push((LANG==='en'?'bird trap':'새 덫'))}
  if(!safe){hurt(8,'태풍');S.energy=cl(S.energy-15);S.morale=cl(S.morale-10);S.temp=Math.max(34.5,S.temp-1)}
  S.debris+=rnd(3,5);sfx('hurt');
  addLog(safe?(LANG==='en'?'🌀 A <b>typhoon</b> tore across the island all night. You curled up inside your sturdy home and rode it out. Outside is a mess, but you\'re unhurt.':'🌀 <b>태풍</b>이 밤새 섬을 휩쓸었다. 튼튼한 집 안에서 웅크린 채 버펼다. 바깥은 엉망이지만 몸은 무사하다.')+(lost.length?(LANG==='en'?' Broken: <b>':' 부서진 것: <b>')+lost.join(', ')+'</b>.':''):(LANG==='en'?`⚠ 🌀 A <b>typhoon</b> tore across the island all night! Trees snapped and waves swallowed the beach. ${lost.length?'Blown away or broken: <b>'+lost.join(', ')+'</b>. ':''}The wind and rain chilled you to the bone. (Health -8, energy -15) The beach must be full of washed-up debris.`:`⚠ 🌀 <b>태풍</b>이 밤새 섬을 휩쓸었다! 나무가 꺾이고 파도가 해변을 삼켰다. ${lost.length?'날아가거나 부서진 것: <b>'+lost.join(', ')+'</b>. ':''}비바람에 몸이 얼어붙었다. (건강 -8, 기력 -15) 해변에는 잔해가 잔뜩 밀려왔을 것이다.`))}
function night(){
  autoEat();condTick(1);if(S.typhoonNext){S.typhoonNext=0;typhoon()}nightEvents();
  S.thirst=cl(S.thirst-8);S.hunger=cl(S.hunger-5);
  {const cave=S.camp==='cave',dry=roof();let g=15+(S.camp?10:0)+(cave||S.house?30:S.shelter&&!S.broken?20:0)+(has('hammock')?18:has('mat')?10:0)+(S.fire>0?7:0)+(S.furn&&S.camp==='cave'?(S.furn.bed?15:0)+(S.furn.lamp?5:0):0);const away=!S.camp||S.zone!==S.camp;if(away)g=8;
   const why=[];if(rainy()&&!dry){g-=12;why.push((LANG==='en'?'soaked by rain':'비에 젖어'))}if(S.hunger<25){g-=8;why.push((LANG==='en'?'hungry':'배가 고파'))}if(S.thirst<25){g-=8;why.push((LANG==='en'?'thirsty':'목이 말라'))}if(S.temp<=35.5||(!S.fire&&!dry&&!has('vest'))){g-=6;why.push((LANG==='en'?'cold':'추워서'))}if(S.sick>0){g-=8;why.push((LANG==='en'?'sick':'몸이 아파'))}if(Object.keys(S.cond).length){g-=4*Math.min(3,Object.keys(S.cond).length);why.push((LANG==='en'?'wounds aching':'상처가 쑤셔'))}
   if(away)why.unshift((LANG==='en'?'curled up on bare ground outside camp':'야영지 밖 맨땅에 웅크려'));g=Math.max(away?2:5,Math.round(g*hpF()));S.energy=cl(S.energy+g);capE();if(!Object.keys(S.cond).length&&!S.sick&&S.hunger>25&&S.thirst>25){const hh=Math.round((g>=60?6:g>=30?4:2)*(S.health<50?.75:1));S.health=cl(S.health+hh);if(hh)why.push&&0}S.sleepNote=g>=60?(LANG==='en'?`Slept well (energy +${g})`:`푹 잤다 (기력 +${g})`):g>=30?(LANG==='en'?`Slept okay (energy +${g})`:`그럭저럭 잤다 (기력 +${g})`):(LANG==='en'?`Barely slept${why.length?' ('+why.join(', ')+')':''} (energy +${g})`:`${why.length?why.join(', ')+' ':''}거의 못 잤다 (기력 +${g})`)+(S.health<50?(LANG==='en'?' · Your injuries slow your recovery even in sleep':' · 몸이 상해 잠으로도 회복이 더디다'):'')+(g<25&&!S.shelter&&!cave?(LANG==='en'?' · A bed (mat or shelter) and a fire make for much better sleep':' · 잠자리(깔개·움막)와 불이 있으면 훨씬 개운하다'):'')}if(has('hammock'))S.morale=cl(S.morale+3);
  S.morale=cl(S.morale+(S.fire>0?6:-4)+(S.shelter?4:0)+(S.furn&&S.furn.lamp?5:0)+(S.furn&&S.furn.deco?6:0));if(!S.camp||S.zone!==S.camp)S.morale=cl(S.morale-6);
  if(!S.camp){S.morale=cl(S.morale-6);addLog((LANG==='en'?'With nowhere to sleep, you curled up on the sand. You feel uneasy.':'잘 곳도 정하지 못하고 모래 위에서 웅크려 잤다. 마음이 불안하다.'))}
  {let tg=36.6+(S.fire>0?.5:-1.3)+(S.shelter&&!S.broken?.6:0)+(S.camp==='cave'?.7:0)+(S.house?.6:0)+(has('hammock')?.3:has('mat')?.2:0)+(has('vest')?.8:0)+(rainy()&&!roof()?-1.3+(has('vest')?.5:0):0)+(S.sick>0?1.5:0)+(S.cond.infect?2:0);
   if(!S.camp||S.zone!==S.camp)tg=34.7-(rainy()?1.3:0)+(has('vest')?.8:0)+(S.sick>0?1.5:0)+(S.cond.infect?2:0);S.temp+=(tg-S.temp)*.75;if(S.temp<=34.5){hurt(8,'저체온');addLog((LANG==='en'?'⚠ You shivered all night. <b>Hypothermia</b> has stiffened your body.':'⚠ 밤새 오들오들 떨었다. <b>저체온</b>으로 몸이 굳었다.'))}}
  if(rainy()&&!roof()){S.morale=cl(S.morale-8);hurt(6,'비에 젖은 밤');if(!S.hearth)S.fire=0}
  {const pf=S.fire;S.fire=Math.max(0,S.fire-(S.hearth?3:10));if(pf>0&&S.fire<=0)S.outAt=S.day*24+20+Math.min(10,pf*(S.hearth?10/3:1))}
  if(S.sick>0){S.sick=Math.max(0,S.sick-2);hurt(4,'배탈과 열')}
  if(S.thirst<=0)hurt(14,'탈수');
  let spoil=0;if(!S.smoker&&!(S.furn&&S.furn.shelf))for(const k of ['cooked',...Object.values(CK),'dfish','dmeat','dbmeat','fchick']){if(has(k,2)){const s=Math.floor(S.inv[k]/2);take(k,s);spoil+=s}}
  S.day++;S.slot=0;S.hour=6;S.coco=0;if(S.boarCD>0)S.boarCD--;const rot=ageTick();
  const wasRain=rainy(),wasHot=S.weather==='hot'||S.weather==='clear';S.bowlsOut=false;const r=R();
  if(S.day<=4)S.weather=r<.12?'rain':r<.5?'hot':'clear';else S.weather=r<.06?'storm':r<.24?'rain':r<.58?'hot':'clear';
  if(wasRain&&rainy()&&chance(.5))S.weather='clear';
  if(!S.typhoonNext&&S.day>=6&&chance(.06)){S.typhoonNext=1;S.weather=chance(.5)?'rain':'hot'}
  {const d0=S.debris;if(S.day<=4)S.debris+=(S.weather==='storm'?4:rnd(0,2))+(S.camp==='beach'?1:0);else{S.debris+=(S.weather==='storm'?rnd(1,2):chance(.3)?1:0)+(S.camp==='beach'&&chance(.3)?1:0);S.debris=Math.min(S.debris,Math.max(d0,4))}S._nd=S.debris>d0}
  S.coconuts=Math.min(16,S.coconuts+1);
  if(S.bananaFound||S.banana)S.banana=Math.min(6,S.banana+(S.day%2?1:0));
  for(const z in S.wells){const w=S.wells[z];if(w.q==='fresh'){w.sal=Math.max(.05,w.sal-.2);w.drawn=0}}
  let m=(LANG==='en'?`Morning of day ${S.day}. Weather: <b>${wxL(S.weather)}</b>. ${S.sleepNote||''}`:`${S.day}일째 아침. 날씨: <b>${_wx(S.weather)}</b>. ${S.sleepNote||''}`);if(S.typhoonNext)m+=(LANG==='en'?' 🌀 <b>The sky looks ominous.</b> The wind keeps picking up and the birds are flying inland. <b>A typhoon may hit tonight!</b> Nail down your shelter or take refuge in the cave or a mud house.':' 🌀 <b>하늘이 심상치 않다.</b> 바람이 점점 거세지고 새들이 섬 안쪽으로 날아간다. <b>오늘 밤 태풍이 올 것 같다!</b> 움막에 못을 박아 두거나 동굴·흙벽 집으로 피하자.');if(rainy()&&cont()>0)m+=(LANG==='en'?' It\'s raining! Use <b>🌧 Catch rain</b> at the bottom of the screen to fill empty bowls.':' 비가 온다! 화면 아래 <b>🌧 빗물 받기</b>로 빈 그릇에 물을 받자.');
  if(spoil)m+=(LANG==='en'?` ${spoil} cooked food went bad overnight and had to be thrown out.`:` 밤사이 구운 음식 ${spoil}개가 상해서 버렸다.`);if(rot)m+=rot;
  if(S.hearth&&S.fire>0)m+=(LANG==='en'?' Embers in the hearth are still alive.':' 화덕 속 잿불이 아직 살아 있다.');else if(S.hearth&&emberLeft())m+=(LANG==='en'?' The fire is out, but embers remain in the hearth ashes. Use <b>Revive embers</b> to bring it back.':' 불은 꺼졌지만 화덕 재 속에 불씨가 남아 있다. <b>잿불 살리기</b>로 되살리자.');
  if(S.weather==='storm')m+=S.day<=4?(LANG==='en'?' A storm raged all night and washed lots of debris onto the beach.':' 밤새 폭풍이 몰아쳐 해변에 잔해가 잔뜩 밀려왔다.'):(LANG==='en'?' A storm raged all night and washed a little debris onto the beach.':' 밤새 폭풍이 몰아쳐 해변에 잔해가 조금 밀려왔다.');else if(S.day>4&&S._nd)m+=(LANG==='en'?' Something new seems to have washed up on the beach.':' 해변에 뭔가 새로 떠밀려 온 것 같다.');
  {rabN();if(S.rabbits<=0){S.rabCD=(S.rabCD||3)-1;if(S.rabCD<=0){S.rabbits=2;S.rabCD=0;m+=(LANG==='en'?' Rabbits are showing up in the palm grove again.':' 야자숲에 토끼가 다시 보이기 시작했다.')}}else if(S.rabbits<5)S.rabbits++}
  S.caught=S.caught||{};for(const k in S.caught){if(S.caught[k].day<S.day){m+=' ⚠ '+CATCH[k].rot;delete S.caught[k]}}
  if(S.snare&&!S.caught.snare&&rabN()>0&&chance(.45)){S.rabbits--;if(S.rabbits<=0)S.rabCD=3;const it={meat:2};if(chance(.45))it.rhide=1;if(chance(.3))it.bone=1;S.caught.snare={it,day:S.day};m+=(LANG==='en'?' Something is thrashing in the snare. <b>Looks like a rabbit!</b> (Palm grove)':' 올무 쪽에서 무언가 버둥거린다. <b>토끼가 걸린 것 같다!</b> (야자숲)')}
  if(S.btrap&&!S.caught.btrap&&chance(.4)){S.caught.btrap={it:chance(.5)?{bird:1}:{egg:2},day:S.day};m+=(LANG==='en'?' The bird trap is shaking. <b>Something\'s caught!</b> (Palm grove)':' 새 덫이 흔들린다. <b>뭔가 걸렸다!</b> (야자숲)')}
  if(S.saltpan&&(wasHot)){give('salt');m+=(LANG==='en'?' White <b>salt</b> has dried on the salt pan.':' 소금밭에 하얀 <b>소금</b>이 말라붙었다.')}
  if(S.trap&&!S.caught.trap&&chance(has('net')?.85:.55)){const f=has('net')?rnd(1,3):chance(.3)?2:1;S.caught.trap={it:{fish:f},day:S.day};m+=(LANG==='en'?` Water is splashing in the fish trap. <b>A fish is caught!</b> (Beach) Collect it today.`:` 물고기 덫에서 물이 첨벙인다. <b>고기가 걸렸다!</b> (해변) 오늘 안에 거두자.`)}
  addLog(m);setRain(rainy());
}
async function pass(h){
  let rem=h||0;
  while(rem>0&&!S.over){
    const st=Math.min(rem,.5);tick(st);S.hour+=st;rem-=st;S.slot=slotOf(S.hour);
    if(S.hour>=17.5&&S.dusk!==S.day){S.dusk=S.day;if(S.typhoonNext)addLog((LANG==='en'?'⚠ 🌀 The wind is going wild. <b>A typhoon is coming!</b>':'⚠ 🌀 바람이 미친 듯이 분다. <b>곧 태풍이 온다!</b>'));if(S.camp&&S.zone!==S.camp)addLog((LANG==='en'?'⚠ The sun is setting. <b>Go back to camp and sleep.</b> A night outside is cold and you\'ll barely sleep.':'⚠ 해가 기운다. <b>야영지로 돌아가 자자.</b> 밖에서 밤을 맞으면 춥고 거의 못 잔다.'));addLog(S.fire>0?(LANG==='en'?`The sun is setting. The fire has ${Math.ceil(S.fire)} hours left. The night is 10 hours, so add plenty of firewood.`:`해가 기운다. 불은 ${Math.ceil(S.fire)}시간 남았다. 밤은 10시간이니 장작을 넉넉히 넣어 두자.`):(LANG==='en'?'⚠ The sun is setting. <b>Sleep without a fire and your temperature drops, and wild animals and rats come.</b> Keep a fire going or prepare a shelter and rat trap.':'⚠ 해가 기운다. <b>불 없이 자면 체온이 떨어지고, 들짐승과 쥐떼가 몰려온다.</b> 불을 지펴 두거나 움막·쥐덫을 준비하자.'))}
    if(S.health<=0)return end(false);
    if(S.hour>=20){
      if(typeof render==='function')render();
      await fadeNight();night();S.hour=6;S.slot=0;rem=0;
      if(S.health<=0)return end(false);
      hints();if(typeof save==='function')save();
    }
  }
  if(typeof render==='function')render();
}
function hints(){
  const H={2:(LANG==='en'?'Note to self: under the island, a layer of fresh rainwater floats on top of the seawater. The farther from the sea and the greener the grass, the better the odds of fresh water. But it won\'t come up everywhere.':'수첩 생각: 섬 땅속에는 빗물이 고인 민물층이 바닷물 위에 떠 있다. 바다에서 멀수록, 풀이 무성할수록 민물이 나올 가능성이 높다. 하지만 어디든 나오는 건 아니다.'),
    3:(LANG==='en'?'Note to self: water you draw may carry germs. Boiling it over a fire is safest.':'수첩 생각: 떠온 물에는 병균이 있을 수 있다. 불을 피워 끓이는 게 안전하다.'),
    4:(LANG==='en'?'Note to self: the interior is still in the mist. Exploring might turn up new food and hidden things.':'수첩 생각: 섬 안쪽은 아직 안개 속이다. 탐험하면 새로운 먹을거리와 숨은 물건이 있을지도.'),
    6:(LANG==='en'?'Note to self: doing the same chores every day won\'t last. Build things that lighten the work. A hearth, jars, a smoking rack...':'수첩 생각: 매일 같은 일만 하다간 버틸 수가 없다. 일을 덜어 줄 것을 만들자. 화덕, 항아리, 훈제대...')};
  if(H[S.day])addLog(H[S.day]);
}

/* ---------- 실행 ---------- */
const V=x=>typeof x==='function'?x():x;
function zoneOf(a){if(a.id.startsWith('camp_'))return a.g;if(a.g==='camp')return S.camp;if(a.g==='bag'||a.g==='explore')return null;return (a.grp&&a.grp())||a.g}
let CONF=null,CAMPOK=null;
async function act(a,hh){
  if(busy||S.over)return;const why=a.req();if(why)return toast(why);
  const en=costOf(a);if(en>0&&S.energy<en)return toast(tx(`기력이 ${en} 필요하다. 오른쪽 아래 '쉬기'를 누르자`,`Needs ${en} energy. Tap 'Rest' at the bottom right`));
  if(en>=15&&S.energy-en<10&&CONF!==a.id){CONF=a.id;setTimeout(()=>{if(CONF===a.id)CONF=null},4000);return toast(tx(`이걸 하면 기력이 ${Math.floor(S.energy-en)}만 남는다. 그래도 하려면 한 번 더 누르자`,`This leaves you with ${Math.floor(S.energy-en)} energy. Tap again to go ahead`))}CONF=null;
  if(/^camp_/.test(a.id)&&!S.camp&&CAMPOK!==a.id){const cz=a.id.slice(5);closePop();
    showBox(`<h2 style="font-size:24px;line-height:1.35">⛺ ${tx('정말 여기에 야영지를 만들까요?','Set up camp here?')}</h2><p>${tx(`<b>${_zn(cz)}</b>에 야영지를 만듭니다.`,`You'll make camp at the <b>${_zn(cz)}</b>.`)}${CAMPPERK[cz]?`<br>👍 ${CAMPPERK[cz]}`:''}</p><p style="opacity:.8">${tx('한 번 정하면 쉽게 옮길 수 없어요. 모닥불·잠자리·작업대가 모두 여기에 생깁니다.','Once set, it is hard to move. Your fire, bed and workbench will all be here.')}</p>`,null,
      [{t:tx('네, 여기에 만들게요','Yes, build here'),fn:()=>{CAMPOK=a.id;act(a,hh)}},{t:tx('아니요, 다시 고를래요','No, choose again'),fn:()=>{}}]);return}
  CAMPOK=null;
  busy=true;closePop();render();
  const z=zoneOf(a);if(z&&z!==S.zone&&S.zones[z]&&S.zones[z].open)await travel(z);
  let sp=hh&&hh.ids.includes(a.id)?hh.pos:spotOf(a.id);let ftg=null;if(sp&&V(a.an)==='fish'){ftg=sp;sp=shoreOf(sp)}if(sp)await walk(sp);if(ftg){const dx=ftg[0]-S.pos[0],dz=ftg[1]-S.pos[1],d=Math.hypot(dx,dz)||1;S.face=Math.atan2(dx,dz);if(has('rod'))ftg=[S.pos[0]+dx/d*4.8,S.pos[1]+dz/d*4.8]}
  S._mg=null;S._mgPlayed=false;S._mgQ=0;if(MGIDS[a.id]&&HAS3D!==undefined){const r=await playMG(MGIDS[a.id]);if(r!==null){S._mg=r;S._mgPlayed=true}render()}
  if(a.id==='search'&&hh&&hh.di!==undefined&&S.dOrder){const o=S.dOrder.filter(i=>i!==hh.di);o.splice(Math.max(0,S.debris-1),0,hh.di);S.dOrder=o}
  if(RECIPES.some(r=>r.a===a.id)&&!S.known.includes(a.id))S.known.push(a.id);const fx=V(a.fx);S.anim={k:V(a.an),t0:performance.now(),tgt:ftg};if(ftg){sfx('step');setTimeout(()=>sfx(fx),1500)}else sfx(fx);
  await wait(ftg?2600:fx==='rub'?2400:fx==='chop'||fx==='build'?2000:1500);
  S.anim=null;a.after=null;
  const t=dur(a);S.energy=cl(S.energy-en);S.temp=Math.min(41,S.temp+en*.008);
  GOT={};const msg=a.run();const got=GOT;GOT=null;if(a.after)sfx(a.after);
  S.stamp=S.hour+t;addLog(msg);try{celebrate(got)}catch(e){}hazard(a.id);S.stamp=null;
  await pass(t);if(t>=3&&!S.over&&msg)notice(msg);
  busy=false;save();
  if(a.id==='explore'&&S.lastOpened&&!S.over){await travel(S.lastOpened)}else buildZone();
  render();if(S.departing)escapeSeq();if(S.rescuing)settleEnd();
}
function quick(b){
  if(S.over)return;const why=b.req();if(why)return toast(why);
  sfx(b.fx);addLog(b.run()+(b.fx==='eat'&&S.furn&&S.furn.table&&S.zone==='cave'?(S.energy=cl(S.energy+3),capE(),(LANG==='en'?' <small>(Eating at the table: energy +3)</small>':' <small>(식탁에 앉아 먹으니 기력 +3)</small>')):''));if(S.health<=0)return end(false);render();save();if(b.id==='feed'||b.id==='bowls')buildZone();
}
function deathInfo(){const c=S.cause||'?';const T=[
 [/탈수|짠물|바닷물/,(LANG==='en'?'Your body ran out of water':'몸에 물이 바닥났다'),(LANG==='en'?'Get through the first day on coconuts (up to 4 a day), and dig pits in the dunes or palm grove for fresh water. Find a tin can in the beach debris to boil raw water, and set out bowls when it rains. Never drink seawater or salt water.':'코코넛으로 첫날을 버티고(하루 4개까지), 모래언덕·야자숲에 구덩이를 파 민물을 찾자. 해변 잔해에서 깡통을 구해 생수를 끓이고, 비가 오면 그릇을 늘어놓자. 바닷물·짠물은 절대 마시지 말 것.')],
 [/굶주림/,(LANG==='en'?'You ran out of food':'먹을 것이 바닥났다'),(LANG==='en'?'Get by on clams and coconuts, make a spear and catch rabbits and fish. Fish traps and snares are free food every morning. Salt or smoke leftover meat.':'조개 캐기와 코코넛으로 버티며 작살을 만들어 토끼·물고기를 잡자. 물고기 덫과 올무는 매일 아침 공짜 식량이다. 남는 고기는 염장·훈연해 두자.')],
 [/탈진/,(LANG==='en'?'You collapsed with no energy left':'기력이 바닥나 쓰러졌다'),(LANG==='en'?'When energy is under 30, don\'t push it: rest. Sleeping at camp with a fire restores much more. Make a mat or a shelter.':'기력이 30 아래면 무리하지 말고 쉬자. 야영지에서 불을 피우고 자면 훨씬 잘 회복된다. 깔개·움막을 만들자.')],
 [/배탈|식중독|설사/,(LANG==='en'?'Your body gave out to stomach sickness and fever':'배탈과 열로 몸이 버티지 못했다'),(LANG==='en'?'Always boil raw water and cook raw food. Throw out anything that smells off. If you get sick, drink often and rest. Rehydration drink helps.':'생수는 꼭 끓여 마시고, 날것은 구워 먹자. 상한 냄새가 나는 음식은 버리자. 탈이 나면 물을 자주 마시고 쉬자. 수분 보충액이 좋다.')],
 [/멧돼지|도마뱀/,(LANG==='en'?'A wild beast got you':'사나운 짐승에게 당했다'),(LANG==='en'?'Gear up well (spear, hide coat, shoes, torch, pit trap) and take it on when your health and energy are high.':'채비(창·가죽옷·신발·횛불·함정)를 충분히 갖추고, 건강과 기력이 넉넉할 때 도전하자.')],
 [/뱀/,(LANG==='en'?'Snake venom spread through your body':'뱀독이 온몸에 퍼졌다'),(LANG==='en'?'If bitten, bandage it right away and rest. All-purpose ointment cures it at once. Shoes mean fewer bites; when you\'re weak, avoid the bushes, flowers and jungle.':'물리면 바로 붕대를 감고 쉬자. 만능 연고가 있으면 바로 낫는다. 신발을 신으면 덜 물리고, 몸이 약할 땐 덤불·꽃·정글을 피하자.')],
 [/감염|상처|베인/,(LANG==='en'?'Festering wounds wrecked your body':'상처가 겪아 몸을 망쳤다'),(LANG==='en'?'When cut, wash it with boiled water or bandage it right away. With soap or wound salve it won\'t fester.':'베이면 바로 끓인 물로 씻거나 붕대를 감자. 비누·상처약이 있으면 겪지 않는다.')],
 [/독충|해파리|성게|벌|수액/,(LANG==='en'?'You collapsed from poison':'독에 시달리다 쓰러졌다'),(LANG==='en'?'Soak bug stings and urchin spines in hot water, rinse jellyfish stings with seawater, and scrape out bee stingers. Sandals and torches help prevent them.':'독충·성게는 뜨거운 물에 담그고, 해파리는 바닷물로 헹구고, 벌침은 긁어내자. 샌들과 횛불이 예방이 된다.')],
 [/고열|일사병|화상/,(LANG==='en'?'Your body couldn\'t beat the heat':'몸이 열을 이기지 못했다'),(LANG==='en'?'Rest in the shade at midday and make a hat. With a fever, cool down with cold water and drink.':'무더운 한낮엔 그늘에서 쉬고, 모자를 만들자. 열이 나면 찬물로 몸을 식히고 물을 마시자.')],
 [/저체온|비에 젖은/,(LANG==='en'?'Your body froze':'몸이 얼어붙었다'),(LANG==='en'?'Always sleep at camp with a fire going. A shelter and a hide coat keep off rain and cold.':'밤에는 꼭 야영지에서 불을 지펴 두고 자자. 움막과 가죽옷이 비와 추위를 막아 준다.')],
 [/들짐승/,(LANG==='en'?'Wild animals harassed you every night':'밤마다 들짐승에게 시달렸다'),(LANG==='en'?'Sleep with the campfire lit or build a shelter. Don\'t spend the night outside camp.':'모닥불을 켜 두고 자거나 움막을 짓자. 야영지 밖에서 밤을 맞지 말자.')],
 [/추락|낙석|비탈|삠/,(LANG==='en'?'You were badly hurt in an accident':'사고로 크게 다쳤다'),(LANG==='en'?'Make a rope ladder and shoes, and go to dangerous places only when you\'re healthy.':'밧줄 사다리와 신발을 만들고, 몸이 성할 때 위험한 곳에 가자.')]];
  const f=T.find(t=>t[0].test(c));const ck=Object.keys(S.cond||{});
  const sub=[S.thirst<15&&(LANG==='en'?'thirst':'목마름'),S.hunger<15&&(LANG==='en'?'hunger':'배고픔'),S.energy<10&&(LANG==='en'?'exhaustion':'탈진'),S.temp>=38.5&&(LANG==='en'?'high fever':'고열'),S.temp<=35.5&&(LANG==='en'?'hypothermia':'저체온'),S.sick>0&&(LANG==='en'?'stomach sickness':'배탈'),ck.length&&ck.map(k=>_cd(k)).join('·')].filter(Boolean);
  return (LANG==='en'?`<div style="text-align:left;background:#0000000d;border-radius:12px;padding:10px 12px;margin:0 0 12px"><p style="margin:0 0 6px">💀 <b>Direct cause:</b> ${causeL(c)}${f?' — '+f[1]:''}</p>${sub.length?`<p style="margin:0 0 6px;font-size:14px">⚠ <b>Also piling up:</b> ${sub.join(', ')}</p>`:''}<p style="margin:0;font-size:14px">💡 <b>What to do:</b> ${f?f[2]:'Check your body gauges often and rest before you push too hard.'}</p></div>`:`<div style="text-align:left;background:#0000000d;border-radius:12px;padding:10px 12px;margin:0 0 12px"><p style="margin:0 0 6px">💀 <b>직접적인 원인:</b> ${c}${f?' — '+f[1]:''}</p>${sub.length?`<p style="margin:0 0 6px;font-size:14px">⚠ <b>함께 겹친 것:</b> ${sub.join(', ')}</p>`:''}<p style="margin:0;font-size:14px">💡 <b>해결책:</b> ${f?f[2]:'몸 상태 게이지를 자주 살피고, 무리하기 전에 쉬자.'}</p></div>`)}
function end(win){
  S.over=true;busy=false;clearSave();render();
  let best=0;try{best=+localStorage.getItem('nanpa_best')||0;const d=S.day-1;if(d>best){best=d;localStorage.setItem('nanpa_best',d)}}catch(e){}
  sfx('die');setRain(false);
  deathBox();cgSync();
}
/* 사망 화면: 부활은 광고 없이 섬마다 1회만 제공한다.
   두 번째 사망부터는 새 섬에서 다시 시작한다. */
function deathBox(){
  let best=0;try{best=+localStorage.getItem('nanpa_best')||0}catch(e){}
  const done=GOALS.filter(g=>g[2]());
  const btns=[];
  if(!S.revives)btns.push({t:tx('💪 다시 일어나기 (섬마다 1회)','💪 Get up again (once per island)'),fn:reviveNow,plain:true});
  btns.push({t:tx('새 섬에서 다시','Try a new island'),fn:()=>{newGame();S.started=true;buildZone();render();save()},plain:true});
  showBox(`<h2>${tx(`${S.day}일째, 쓰러지다`,`Fell on day ${S.day}`)}</h2>${deathInfo()}<p>${tx('버틴 날','Days survived')}: <b>${S.day-1}</b> · ${tx('최고 기록','Best')}: <b>${best}</b></p>
   <p>${tx('이룬 것','Achieved')} <b>${done.length}/${GOALS.length}</b>: ${done.map(g=>tx(g[0],g[1])).join(', ')||'-'}</p><p><small>${tx('다음 섬은 모양도, 물 나는 곳도, 숨은 보물도 다르다.','The next island will be different: its shape, its water, its hidden things.')}</small></p>`,null,btns);
  cgSync();
}
function reviveNow(){
  S.over=false;busy=false;try{closePop()}catch(e){}
  S.cause='';S.sick=0;S.cond={};
  S.health=Math.max(S.health||0,45);S.energy=Math.max(S.energy||0,60);
  S.thirst=Math.max(S.thirst||0,45);S.hunger=Math.max(S.hunger||0,45);S.temp=36.8;
  S.revives=(S.revives||0)+1;S.started=true;
  addLog(tx('눈앞이 캄캄해졌다가 다시 숨을 쉬었다. 아직 살아 있다.','Everything went dark… then you breathe again. Still alive.'));
  try{setRain(rainy())}catch(e){}
  buildZone();render();save();sfx('jingle');
  toast(tx('다시 일어났다.','You are back on your feet.'));
  cgSync();
}
/* ---------- 언어 ---------- */
const tx=(ko,en)=>LANG==='en'?en:ko;
const AL_EN={search:'Search debris',clam:'Dig clams',fish:'Sea fishing',trap:'Set fish trap',climb:'Pick coconuts',twig:'Gather dry branches',chop:'Fell a tree',leaf:'Gather fronds & fiber',stone:'Gather stones',knife:'Stone knife',crab:'Catch crabs',vine:'Pull vines',chopJ:'Fell hardwood',banana:'Pick bananas',bambooJ:'Cut bamboo',bambooS:'Cut bamboo',drawS:'Draw stream water',clay:'Dig clay',scout:'Survey the island',bird:'Gather bird eggs',caveRest:'Rest in the cave',fishL:'Lagoon fishing',clamL:'Gather clams',rope:'Twist rope',bow:'Bow drill',fire:'Light a fire',boil:'Boil water',distill:'Distill seawater',saltB:'Boil down salt',cook:'Cook food',spear:'Spear',rod:'Fishing rod',axeC:'Stone axe',hearth:'Build a hearth',jar:'Fire a clay jar',tube:'Bamboo canteen',smoker:'Build a smoking rack',catch:'Rain catcher',gutter:'Bamboo gutter',wellUp:'Line the well',peek:'Peek at the entrance',drive:'Drive out the lizard',tan:'Scrape & dry boar hide',fixhut:'Repair the hut',hut:'Build a hut',rest:'Rest',explore:'Explore inland',dig:'Dig a hole',draw:'Draw water',seek:'Search thoroughly',camp:'Make camp here',basket:'Palm basket',hat:'Palm hat',filter:'Cloth filter',tea:'Rehydration drink',sweet:'Honey banana',cband:'Cloth bandage',mat:'Palm mat',hammock:'Hammock',torch:'Torch',sandal:'Palm sandals',hammer:'Stone hammer',wshovel:'Wooden shovel',ladder:'Rope ladder',sling:'Sling',still:'Solar still',jerky:'Salted fish',rabbit:'Hunt rabbit',snare:'Set a rabbit snare',track:'Track the boar',pit:'Dig a pit trap',bait:'Set bait',boar:'Hunt the boar',hunt:'Sling birds',huntH:'Sling birds',herbs:'Cut aloe',needle:'Bone needle',bhook:'Bone hook',nhook:'Nail hook',moveCave:'Move into the cave',spin:'Spin thread',tear:'Tear fabric into scraps',loomC:'Make a backstrap loom',weave:'Weave fabric',patch:'Join cloth scraps',logG:'Fell a log',logJ:'Fell a log',raft1:'① Lash the logs',raft2:'② Fit the floats',raft3:'③ Raise mast, sail & rudder',depart:'⛵ Set sail',lure:'Gold lure',hbow:'Bow & arrows',netC:'Knot a net',cfilter:'Charcoal filter',soap:'Lye soap',house:'Build a mud-walled house',mnet:'Mosquito net',btrap:'Set a bird trap',saltpan:'Make a salt pan',cache:'Raised food cache',oil:'Press coconut oil',raft:'Small raft',oilU:'Apply coconut oil',bspear:'Boar spear',wskin:'Waterskin',moc:'Rabbit-hide shoes',tanR:'Scrape & dry rabbit hide',vest:'Boar-hide coat',broth:'Bone broth',mjerky:'Jerky',
 eatC:'Eat coconut',drinkC:'Drink clean water',drinkR:'Drink raw water',drinkS:'Drink salt water',sea:'Drink seawater',eatK:'Eat cooked food',eatR:'Eat canned food',eatMeat:'Eat raw meat',broD:'Drink broth',eatJ:'Eat jerky',teaD:'Drink rehydration',sweetE:'Eat honey banana',eatB:'Eat banana',eatF:'Eat raw fish',eatM:'Eat raw clam',eatE:'Eat raw egg',bandage:'Bandage',wash:'Wash the wound',rinse:'Rinse with seawater',pull:'Pull spines',soak:'Soak in hot water',mud:'Scrape out stinger',cool:'Cool down',warm:'Warm by the fire',herb:'Apply aloe',honey:'Eat honey',rum:'Drink rum',bowls:'Set out bowls for rain',feed:'Add firewood'};
Object.assign(AL_EN,{fry:'Fry the bird',bjam:'Make banana preserve',eatBird:'Eat raw bird',useJam:'A spoon of banana preserve',dish:'Cook a seasoned dish',grass:'Pick wild grass',flower:'Gather flowers',salve:'Make wound salve',ointment:'Make ointment',eatWeed:'Eat wild grass',eatBmeat:'Eat raw boar',useSalve:'Apply salve',useOint:'Apply ointment',ember:'Revive embers',smokeF:'Smoke fish & meat',rattrap:'Rat trap',eatSm:'Eat smoked food'});
const LBL_EN={'탈출 뗏목':'Escape raft','뗏목 만드는 곳':'Raft yard','이삿짐 자리':'Move here','흙벽 집':'Mud house','떠밀려 온 잔해':'Debris','조개 구멍':'Clam holes','바다':'Sea','땅 파기':'Dig here','우물':'Well','마른 구덩이':'Dry pit','수상한 곳':'Something odd','야영지 자리':'Camp spot','알로에':'Aloe','샘물':'Spring','모닥불':'Campfire','잠자리':'Bed','작업대':'Workbench','야자나무':'Palm tree','마른 가지':'Dry branches','어린 나무':'Young tree','야자잎·섬유':'Fronds & fiber','토끼':'Rabbit','올무':'Snare','올무 자리':'Snare spot','돌무더기':'Stone pile','물웅덩이':'Tide pool','덩굴':'Vines','단단한 나무':'Hardwood','바나나':'Banana','대나무':'Bamboo','진흙 목욕터':'Mud wallow','멧돼지':'Boar','전망 돌탑':'Lookout cairn','새 둥지':'Bird nest','새 떼':'Birds','개울물':'Stream','진흙 둑':'Clay bank','서늘한 바닥':'Cool floor','물고기 그림자':'Fish shadows','얕은 물':'Shallows','왕도마뱀':'Monitor lizard','안개 낀 길':'Misty path'};
const nmL=k=>LANG==='en'?NM_EN[k]||_nm(k):_nm(k),znL=z=>LANG==='en'?ZN_EN[z]||_zn(z):_zn(z),cdL=k=>LANG==='en'?COND_EN[k]||_cd(k):_cd(k),wxL=w=>LANG==='en'?WX_EN[w]:_wx(w),lbL=l=>LANG==='en'?LBL_EN[l]||l:l;
const alL=a=>LANG==='en'?(a.id==='explore'&&!fogLeft()?'Deep expedition':(AL_EN[a.id]||AL_EN[a.id.split('_')[0]]||V(a.l))):V(a.l);
function setLang(l){if(l===LANG)return;try{localStorage.setItem('nanpa_lang',l)}catch(e){}try{if(S&&S.started&&!S.over){save();sessionStorage.setItem('nanpa_resume','1')}}catch(e){}location.reload()}
function staticText(){$('todoBtn').textContent=tx('할 일','To do');$('restBtn').textContent=tx('쉬기','Rest');$('logBtn').textContent=tx('일지','Log');$('langBtn').textContent=tx('English','한국어');
  $('mute').textContent=muted?tx('소리 꺼짐','Sound off'):tx('소리 켜짐','Sound on');$('bagbtn').firstChild.textContent=tx('가방 ','Bag ');
  document.querySelector('#sheet .shead h2').textContent=tx('가방','Bag');$('bagx').textContent=tx('닫기','Close');$('s2x').textContent=tx('닫기','Close');
  $('combine').textContent=tx('조합하기','Combine');$('clr').textContent=tx('선택 해제','Clear');$('use').textContent=tx('쓰기','Use');$('misBtn').setAttribute('aria-label',tx('미션','Mission'));$('setBtn').setAttribute('aria-label',tx('설정','Settings'));document.querySelector('#sheet .sbox h3').textContent=tx('조합 노트','Recipe notes');document.documentElement.lang=LANG;document.title=tx('난파 — 무인도 생존','Castaway — Desert Island Survival');document.querySelector('.hudtop .ttl').textContent=tx('난파','Castaway')}
/* ---------- 저장 ---------- */
function save(){try{if(!S||S.over)return;const o=Object.assign({},S,{anim:null,walking:false,dark:0});localStorage.setItem('nanpa_save',JSON.stringify({v:2,S:o,G}))}catch(e){}}
function autoSave(){if(S&&S.started&&!S.over)save()}
setInterval(()=>{if(!busy)autoSave()},10000);addEventListener('pagehide',autoSave);addEventListener('beforeunload',autoSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)autoSave()});
function loadSave(){try{const d=JSON.parse(localStorage.getItem('nanpa_save')||'null');return d&&d.v===2?d:null}catch(e){return null}}
function clearSave(){try{localStorage.removeItem('nanpa_save')}catch(e){}}
/* ---------- 화면 ---------- */
function addLog(m){const h=Math.min(20,S.stamp??S.hour??6);S.log.unshift(`<em>${tx(S.day+'일','Day '+S.day)} ${clock(h)}</em>${m}`);S.log.length=Math.min(S.log.length,80)}
const RARE=new Set(['axe','steel','match','spyglass','gold','pot','shovel','boots','backpack','net','flint','tarp','honey','fchick','bjam','root','vest','bspear','hbow','rod','skin','moc','salve','ointment','hammock','lure','sail','oar','bandage','rum','ration','bowdrill','knife','smoked','dbmeat','cbmeat','bmeat','rawhide','leather','jar','hook','spear','herb']);
function celebrate(got){if(!got)return;const ks=Object.keys(got).filter(k=>got[k]>0);if(!ks.length)return;const rare=ks.some(k=>RARE.has(k));
  let px=innerWidth/2,py=innerHeight/2;if(HAS3D&&man){v3.set(man.position.x,man.position.y+2,man.position.z).project(cam);const r=cv.getBoundingClientRect();px=r.left+(v3.x+1)/2*r.width;py=r.top+(1-v3.y)/2*r.height}
  const lay=document.createElement('div');lay.style.cssText='position:fixed;left:0;top:0;width:0;height:0;z-index:25;pointer-events:none';document.body.appendChild(lay);const nk=Math.min(4,ks.length);
  ks.slice(0,4).forEach((k,i)=>{const e=document.createElement('div');e.textContent=(ICON[k]||'✨')+' +'+got[k];e.style.cssText=`position:fixed;left:${px}px;top:${py}px;font:700 ${RARE.has(k)?26:18}px "Noto Sans KR",sans-serif;color:#fff;text-shadow:0 2px 6px #000a;white-space:nowrap`;lay.appendChild(e);const dx=(i-(nk-1)/2)*64;
    e.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:`translate(calc(-50% + ${dx}px),-140%) scale(1.2)`,opacity:1,offset:.25},{transform:`translate(calc(-50% + ${dx}px),-150%) scale(1)`,opacity:1,offset:.7},{transform:`translate(calc(-50% + ${dx}px),-280%) scale(.9)`,opacity:0}],{duration:1700+i*120,easing:'cubic-bezier(.2,.8,.3,1)',fill:'forwards'})});
  const N=rare?28:10,C=['#ffd23a','#ff6a3d','#7fc65a','#3fb6d6','#fff4d6','#ff8fb1'];for(let i=0;i<N;i++){const s=document.createElement('i');const a=Math.random()*6.28,d=(rare?90:50)+Math.random()*(rare?90:40),sz=rare?9:6;s.style.cssText=`position:fixed;left:${px}px;top:${py}px;width:${sz}px;height:${sz}px;border-radius:${i%2?'50%':'2px'};background:${C[i%6]}`;lay.appendChild(s);
    s.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d+30}px)) rotate(${Math.random()*360}deg)`,opacity:0}],{duration:800+Math.random()*500,easing:'cubic-bezier(.1,.7,.3,1)',fill:'forwards'})}
  if(rare){const f=document.createElement('div');f.style.cssText=`position:fixed;left:0;top:0;width:100vw;height:100vh;background:radial-gradient(circle at ${px}px ${py}px,#ffffffaa 0,#ffd23a44 22%,transparent 55%)`;lay.appendChild(f);f.animate([{opacity:0},{opacity:1,offset:.15},{opacity:0}],{duration:750,fill:'forwards'});sfx('jingle')}else sfx('pop');
  setTimeout(()=>lay.remove(),2300)}
let tt;function notice(m){const e=$('toast');e.innerHTML=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),5500)}
function toast(m){const e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('on'),2000)}
B.push(
 {id:'eatSm',l:'훈제 생선·고기 먹기',fx:'eat',req:()=>has('smoked')?'':(LANG==='en'?'None':'없음'),run(){take('smoked');S.hunger=cl(S.hunger+24);S.morale=cl(S.morale+2);return (LANG==='en'?'You tear into the salty, smoky meat. Filling.':'짭조름하고 연기 향이 밴 훈제를 뜯어 먹었다. 든든하다.')}},
 {id:'oilU',l:'코코넛 기름 바르기',fx:'splash',req:()=>!has('oil')?(LANG==='en'?'None':'없음'):S.cond.sunburn?'':(LANG==='en'?'Nowhere to apply it':'바를 데가 없다'),run(){take('oil');S.cond.sunburn=Math.min(S.cond.sunburn,2);return (LANG==='en'?'You rub coconut oil on your burning shoulders. Much better.':'코코넛 기름을 화끈거리는 어깨에 발랐다. 한결 낫다.')}}
);
const QG={drink:{ko:(LANG==='en'?'💧 Drink':'💧 마시기'),en:'💧 Drink',ids:['drinkC','drinkR','drinkS','teaD','broD','rum']},eat:{ko:(LANG==='en'?'🍖 Eat':'🍖 먹기'),en:'🍖 Eat',ids:['eatC','eatK','eatR','sweetE','eatJ','eatSm','eat_fchick','useJam','eat_dbmeat','eat_dmeat','eat_dfish','eat_cbmeat','eat_cmeat','eat_cfish','eat_cclam','eat_cegg','eat_cbird','eatBmeat','eatBird','eatMeat','eatB','eatF','eatM','eatE','honey','eatWeed']},cure:{ko:(LANG==='en'?'🩹 Treat':'🩹 치료'),en:'🩹 Treat',ids:['bandage','wash','rinse','pull','soak','mud','cool','warm','herb','oilU','useSalve','useOint']}};let QOPEN=null;
const BQ={'B:feed':'feed','B:bowls':'bowls'};
function btnFor(id){
  if(id.startsWith('go:')){const z=id.slice(3);return `<button class="pa" data-go="${z}"><span>${tx(znL(z)+'(으)로 가기','Go to '+znL(z))}</span><small>${tx('시간 안 듦','No time')}</small></button>`}
  if(BQ[id]){const b=B.find(x=>x.id===BQ[id]);const w=b.req();if(id==='B:bowls'&&!rainy())return '';return `<button class="pa" data-q="${b.id}" ${S.over||w?'disabled':''}><span>${alL(b)}</span><small>${w?w:tx('바로','Instant')}</small></button>`}
  const a=A.find(x=>x.id===id);if(!a||(a.hide&&a.hide()))return '';const w=a.req(),t=dur(a),e=costOf(a),sub=V(a.sub),bm=bodyMult();
  const info=[LANG==='en'?'':sub,hm(t),e?`${tx('기력','Energy')} ${e}${bm>1?` (${tx('몸 상태','body')} ×${bm.toFixed(1)})`:''}`:''].filter(Boolean).join(' · ');
  const tired=!w&&e>S.energy;return `<button class="pa ${tired?'tired':''}" data-a="${a.id}" data-tip="${tipOf(a.id)}" ${busy||S.over||w||tired?'disabled':''}><span>${alL(a)}</span><small>${w?w:tired?tx(`기력 부족 (필요 ${e}, 지금 ${Math.floor(S.energy)}) · 먼저 쉬자`,`Too tired (needs ${e}, have ${Math.floor(S.energy)}). Rest first`):info}</small></button>`}
let POP=null;
function onHot(h,x,y){if(busy)return toast(tx('하던 일을 마치는 중이다','Finishing the current task'));
  if(h.ids.length===1&&h.ids[0].startsWith('go:'))return travel(h.ids[0].slice(3));
  if(h.wb){sfx('pickup');return wbSheet()}if(h.settle){sfx('pickup');return settleSheet()}
  if(h.direct){const a=A.find(x=>x.id===h.ids[0]);if(a&&!(a.hide&&a.hide()))return act(a,h)}
  {const av=h.ids.map(id=>A.find(a=>a.id===id)).filter(a=>a&&!(a.hide&&a.hide())&&!a.req()&&costOf(a)<=S.energy);const shown=h.ids.filter(id=>btnFor(id)).length;
   if(av.length===1&&shown===1&&dur(av[0])<=2)return act(av[0],h)}
  POP={h,x,y};drawPop();sfx('pickup');if(HAS3D&&h.pos&&!S.over&&!h.sign)walk(h.pos)}
function drawPop(){if(!POP)return;const{h,x,y}=POP;const html=h.ids.map(btnFor).join('');const el=$('pop');
  el.innerHTML=`<b>${lbL(h.label||(h.ids[0]==='explore'?'안개 낀 길':''))}</b>${html||`<small>${tx('지금은 할 수 있는 게 없다','Nothing to do here right now')}</small>`}`;el.hidden=false;
  const r=$('game').getBoundingClientRect(),w=el.offsetWidth,hh=el.offsetHeight;el.style.left=Math.max(8,Math.min(r.width-w-8,x-r.left-w/2))+'px';el.style.top=Math.max(60,Math.min(r.height-hh-90,y-r.top-hh-20))+'px'}
function closePop(){POP=null;$('pop').hidden=true}
$('pop').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.go){closePop();return travel(b.dataset.go)}if(b.dataset.q){quick(B.find(x=>x.id===b.dataset.q));drawPop();return}if(b.dataset.a)act(A.find(x=>x.id===b.dataset.a),POP&&POP.h)});
const BARS=[['thirst',(LANG==='en'?'Water':'수분'),'Water','#2f9ed6'],['hunger',(LANG==='en'?'Food':'포만감'),'Food','#e3a33b'],['energy',(LANG==='en'?'Energy':'기력'),'Energy','#6cbf4a'],['health',(LANG==='en'?'Health':'건강'),'Health','#e5484d']];
function render(){if(S&&S.started&&!S.over)checkMission();{const mb=document.getElementById("misBtn");if(mb)mb.hidden=!(S&&(S.escape||S.settle))}
  $('when').textContent=`${tx(S.day+'일째','Day '+S.day)} · ${clock(S.hour)} · ${wxL(S.weather)}`;
  const tp=S.temp||36.8,tw=Math.max(0,Math.min(100,(tp-34)/7*100)),tc=tp>=38.5?'#ff5a5f':tp<=35.5?'#5aa9ff':tp>=37.6||tp<=36?'#f2c14e':'#6cbf4a';
  $('stats').innerHTML=BARS.map(([k,n,ne,c])=>`<div class="st"><span>${tx(n,ne)}</span><div class="bar"><i style="width:${S[k]}%;background:${S[k]<25?'#ff5a5f':c}"></i></div><span>${Math.round(S[k])}</span></div>`).join('')+
    `<div class="st"><span>${tx('체온','Temp')}</span><div class="bar tbar"><i style="width:${tw}%;background:${tc}"></i></div><span>${tp.toFixed(1)}°</span></div>`;
  const bad=[...(S.sick>0?[tx('배탈·열','Sick')]:[]),...(S.typhoonNext?[tx('🌀 태풍 접근','🌀 Typhoon coming')]:[]),...(S.broken?[tx('움막 부서짐','Hut broken')]:[]),...(tp>=38.5?[tx('고열','Fever')]:tp<=35.5?[tx('저체온','Hypothermia')]:[]),...Object.keys(S.cond).map(cdL)];
  const good=[...Object.keys(S.caught||{}).map(k=>`<b class="ca">${CATCH[k].ico} ${tx(CATCH[k].ko+' 걸림!',k+' caught!')}</b>`),S.fire>0?tx(`불 ${Math.ceil(S.fire)}시간`,`Fire ${Math.ceil(S.fire)}h`):'',S.camp?tx(`야영지: ${_zn(S.camp)}`,`Camp: ${znL(S.camp)}`):tx('야영지 없음','No camp')].filter(Boolean);
  $('flags').innerHTML=bad.map(t=>`<span class="bad">${t}</span>`).join('')+good.map(t=>`<span>${t}</span>`).join('');
  {const av=B.filter(b=>!b.req()&&b.id!=='feed'&&b.id!=='bowls'&&b.id!=='sea');const grp=g=>av.filter(b=>QG[g].ids.includes(b.id));
   if(QOPEN&&!grp(QOPEN).length)QOPEN=null;
   $('bag').innerHTML=(QOPEN?`<div class="qlist">${grp(QOPEN).map(b=>`<button data-b="${b.id}" data-tip="${tipB(b.id)}" class="${QOPEN==='cure'?'cure':''}" ${S.over?'disabled':''}>${ICON[b.id]||''}${alL(b)}</button>`).join('')}</div>`:'')+
   `<div class="qgrp">${(()=>{const bw=B.find(x=>x.id==='bowls');return bw&&!bw.req()&&!S.over?`<button data-b="bowls" style="background:#2f7fd6;outline:2px solid #bfe6f5">🌧 ${tx('빗물 받기','Catch rain')}</button>`:''})()}${Object.keys(QG).map(g=>{const n=grp(g).length;return n?`<button data-g="${g}" class="qg ${g==='cure'?'cure':''} ${QOPEN===g?'on':''}" ${S.over?'disabled':''}>${tx(QG[g].ko,QG[g].en)} <b>${n}</b></button>`:''}).join('')}</div>`}
  $('last').innerHTML=S.log.slice(0,3).map((l,i)=>`<p class="${i?'old':''} ${/⚠/.test(l)?'warn':''}">${l}</p>`).join('');
  $('bagn').textContent=Object.values(S.inv).filter(v=>v>0).length;
  {const zs=Object.keys(S.zones).filter(z=>S.zones[z].open);const fog=true;
   $('travel').innerHTML=zs.map(z=>`<button data-tz="${z}" class="${z===S.zone?'on':''}">${znL(z)}${S.camp===z?' ⌂':''}</button>`).join('')+(fog?`<button data-tz="explore" class="fog">${fogLeft()?tx('안개 속으로','Into the mist'):tx('깊은 안개 속으로','Into the deep mist')}</button>`:'')}
  if(!$('sheet').hidden)renderBag();if(POP)drawPop();if(!$('sheet2').hidden&&SH2)SH2();
  layoutDock();
}
/* 아래쪽 UI(행동 버튼·이동 메뉴·지역 이름)를 겹치지 않게 차례로 쌓는다 */
function layoutDock(){
  const g=$('game'),q=$('bag'),tv=$('travel'),zt=$('ztitle'),bt=document.querySelector('.bottom');
  if(!g||!q||!bt)return;
  const mob=window.matchMedia('(max-width:600px)').matches;
  if(!mob){q.style.bottom=tv.style.bottom=zt.style.bottom='';return}
  const gh=g.getBoundingClientRect().bottom;
  let y=gh-bt.getBoundingClientRect().top+8;            // 일지/할 일 칸 위
  q.style.bottom=y+'px';
  if(q.children.length)y=gh-q.getBoundingClientRect().top+8;              // 행동 버튼 줄 위
  tv.style.bottom=y+'px';
  if(tv.children.length&&getComputedStyle(tv).display!=='none')y=gh-tv.getBoundingClientRect().top+6; // 이동 메뉴 위
  zt.style.bottom=y+'px';                                 // 지역 이름은 맨 위
}
addEventListener('resize',()=>{try{layoutDock()}catch(e){}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{try{layoutDock()}catch(e){}});
$('last').addEventListener('click',()=>{if(window.matchMedia('(max-width:600px)').matches)$('logBtn').click()});
$('bag').addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g){QOPEN=QOPEN===g.dataset.g?null:g.dataset.g;sfx('pickup');render();return}const b=e.target.closest('[data-b]');if(b)quick(B.find(x=>x.id===b.dataset.b))});
document.addEventListener('pointerdown',e=>{if(QOPEN&&!e.target.closest('#bag')){QOPEN=null;render()}});
$('setBtn').addEventListener('click',()=>sheet2(()=>tx('설정','Settings'),()=>`<h4>${tx('언어','Language')}</h4><div class="langsw" style="justify-content:flex-start"><button data-sl="ko" class="${LANG==='ko'?'on':''}">한국어</button><button data-sl="en" class="${LANG==='en'?'on':''}">English</button></div><h4>${tx('배경음악','Music')}</h4><div class="langsw" style="justify-content:flex-start"><button data-mu="on" class="${MUS.on?'on':''}">${tx('켜기','On')}</button><button data-mu="off" class="${!MUS.on?'on':''}">${tx('끄기','Off')}</button></div><div class="volrow${MUS.on?'':' dim'}"><span>🔈</span><input type="range" id="musVol" min="0" max="100" step="5" value="${Math.round(MUS.vol*100)}" aria-label="${tx('배경음악 크기','Music volume')}"><b id="musVolT">${Math.round(MUS.vol*100)}</b></div><h4>${tx('효과음','Sound effects')}</h4><div class="langsw" style="justify-content:flex-start"><button data-sm="on" class="${!muted?'on':''}">${tx('켜기','On')}</button><button data-sm="off" class="${muted?'on':''}">${tx('끄기','Off')}</button></div>`));
$('s2b').addEventListener('click',e=>{const l=e.target.closest('[data-sl]'),m=e.target.closest('[data-sm]');if(l){setLang(l.dataset.sl);SH2&&SH2()}if(m){muted=m.dataset.sm==='off';try{localStorage.setItem('nanpa_sfx',muted?'0':'1')}catch(e){}if(master)master.gain.value=muted?0:.8;SH2&&SH2()}const mu=e.target.closest('[data-mu]');if(mu){MUS.unlocked=true;musSetOn(mu.dataset.mu==='on');SH2&&SH2()}});
$('s2b').addEventListener('input',e=>{if(e.target.id!=='musVol')return;const v=+e.target.value/100;musSetVol(v);const t=$('musVolT');if(t)t.textContent=Math.round(v*100);if(v>0&&!MUS.on)musSetOn(true);MUS.unlocked=true;musicTick()});
$('travel').addEventListener('click',e=>{const b=e.target.closest('[data-tz]');if(!b||busy)return;closePop();const z=b.dataset.tz;if(z==='explore')return act(A.find(x=>x.id==='explore'));if(z!==S.zone)travel(z)});
let SH2=null;
function sheet2(title,fn){SH2=()=>{$('s2t').textContent=typeof title==='function'?title():title;$('s2b').innerHTML=fn()};SH2();$('sheet2').hidden=false}
$('s2x').addEventListener('click',()=>{$('sheet2').hidden=true;SH2=null});
$('sheet2').addEventListener('click',e=>{if(e.target.id==='sheet2'){$('sheet2').hidden=true;SH2=null;return}const b=e.target.closest('button.pa');if(!b)return;$('sheet2').hidden=true;SH2=null;if(b.dataset.go)return travel(b.dataset.go);if(b.dataset.q)return quick(B.find(x=>x.id===b.dataset.q));if(b.dataset.a)act(A.find(x=>x.id===b.dataset.a))});
$('misBtn').addEventListener('click',()=>S.settle?settleSheet():missionSheet());
$('todoBtn').addEventListener('click',()=>sheet2(tx(`${_zn(S.zone)}에서 할 수 있는 일`,`What you can do: ${znL(S.zone)}`),()=>HOT.filter((h,i,a)=>!h.sign&&(h.label||h.ids[0]==='explore')&&a.findIndex(o=>o.label===h.label&&o.ids.join()===h.ids.join())===i).map(h=>{const bs=h.ids.map(btnFor).join('');return bs?`<h4>${lbL(h.label||'안개 낀 길')}</h4><div class="pas">${bs}</div>`:''}).join('')+`<h4>${tx('다른 곳으로','Go elsewhere')}</h4><div class="pas">${Object.keys(S.zones).filter(z=>z!==S.zone&&S.zones[z].open).map(z=>btnFor('go:'+z)).join('')}</div><h4>${tx('어디서나','Anywhere')}</h4><div class="pas">${btnFor('rest')}</div>`));
$('logBtn').addEventListener('click',()=>sheet2(tx('생존 일지','Survival log'),()=>(LANG==='en'?`<h4>${tx('나의 섬','My island')}</h4><div class="goals">${GOALS.map(g=>`<span class="${g[2]()?'ok':''}">${g[2]()?'✓ ':''}${tx(g[0],g[1])}</span>`).join('')}</div><h4>${tx('일지','Log')}</h4><div class="log">${S.log.map(l=>`<p>${l}</p>`).join('')}</div>`:`<h4>${tx('나의 섬','My island')}</h4><div class="goals">${GOALS.map(g=>`<span class="${g[2]()?'ok':''}">${g[2]()?'✓ ':''}${tx(g[0],g[1])}</span>`).join('')}</div><h4>${tx('일지','Log')}</h4>${LANG==='en'?'<p><small>The diary is written in Korean for now.</small></p>':''}<div class="log">${S.log.map(l=>`<p>${l}</p>`).join('')}</div>`)));
$('restBtn').addEventListener('click',()=>act(A.find(x=>x.id==='rest')));
function showBox(html,btn,btns){$('ov').querySelectorAll('.confetti').forEach(e=>e.remove());$('box').classList.remove('start');const bs=btns||[{t:btn,fn:()=>{newGame();S.started=true;buildZone();render();save()}}];
  $('box').innerHTML=html+`<div class="gobtns">${bs.map((b,i)=>`<button class="go ${i&&!b.plain?'go2b':''}" data-i="${i}">${b.t}</button>`).join('')}</div>`;$('ov').hidden=false;
  $('box').querySelectorAll('.gobtns button').forEach(el=>el.onclick=()=>{if(!AC)initAudio();else if(AC.state==='suspended')AC.resume();$('ov').hidden=true;bs[+el.dataset.i].fn();sfx('splash');cgSync()});
  $('box').querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>{setLang(el.dataset.lang);showStart()})}
function showStart(){let best=0;try{best=+localStorage.getItem('nanpa_best')||0}catch(e){}const sv=loadSave();
  const ko=`<p class="lead">당신은 방금 난파당했다.</p>
<p>폭풍우가 몰아치던 밤, 배는 암초에 부딪혀 산산조각 났다. 눈을 떠 보니 이름 모를 섬의 모래밭. 손에 쥔 것은 거의 없다.</p>
<p>마실 물도, 불도, 몸을 누일 곳도 없다. 바닷물은 마실 수 없고, 아무 물이나 마시면 병이 든다.</p>
<p class="lead">살아남아라. 그리고 이 섬을 당신의 섬으로 만들어라.</p>
<p>물을 찾고, 불을 지키고, 집을 짓고, 섬의 주인을 몰아내라. 얼마나 오래, 얼마나 크게 일굴지는 당신에게 달렸다.</p>
<ul class="how"><li>낮은 아침 6시부터 저녁 8시까지. 짧은 일은 하루에 열 번쯤, 긴 일은 반나절이 걸린다.</li><li>함께 떠밀려 온 물건 두 가지로 시작한다. 먼저 야영지를 정하라.</li><li>다치거나 아프면 같은 일도 훨씬 힘들다. 체온을 살펴라. 땡볕엔 고열, 비 오는 밤엔 저체온이 온다.</li><li>섬은 판마다 다르다. 안개 너머를 탐험하고, 숨겨진 것을 찾아라. 동굴의 주인을 몰아내면 최고의 보금자리가 된다.</li><li>빈 땅을 손가락이나 마우스로 누르면 그쪽으로 걸어간다. 물건을 누르면 다가가서 바로 일하고, 할 일이 여러 개면 고르는 창이 뜬다. 끌면 화면이 돌아가고, 두 손가락이나 휠로 확대한다.</li><li>팻말(모바일은 아래 버튼)을 눌러 장소를 옮겨라. 진행은 자동으로 저장된다.</li></ul>`;
  const en=`<p class="lead">You have just been shipwrecked.</p>
<p>On a stormy night your ship struck a reef and broke apart. You wake on the sand of a nameless island with almost nothing in your hands.</p>
<p>No water, no fire, no shelter. Seawater will kill you, and the wrong water will make you sick.</p>
<p class="lead">Survive. Then make this island yours.</p>
<p>Find water, keep a fire, build a home, and drive out the island's master. How long you last and how much you build is up to you.</p>
<ul class="how"><li>Daylight runs from 6 AM to 8 PM. Short tasks fit about ten a day; long ones take half a day.</li><li>You start with two things that washed up with you. Choose a camp first.</li><li>Injuries and illness make every task harder. Watch your body temperature: fever in the midday sun, hypothermia on rainy nights.</li><li>Every island is different. Explore past the mist and find what is hidden. Drive the master out of the cave and it becomes your best home.</li><li>Tap or click empty ground to walk there. Tap an object to walk over and work; if there are several things to do, a menu appears. Drag to turn the view, pinch or scroll to zoom.</li><li>Click signposts to travel (on mobile, use the buttons below). Progress saves automatically.</li></ul>
`;
  const head=`<div class="langsw"><button data-lang="ko" class="${LANG==='ko'?'on':''}">한국어</button><button data-lang="en" class="${LANG==='en'?'on':''}">English</button></div><img class="cover" src="https://jiniww-netizen.github.io/Castaway/hero.jpg" alt="${tx('작은 섬에 선 표류자','A castaway on a small island')}"><h2>${tx('난파','Castaway')}</h2>`;
  const foot=`<p><small>${tx('소리가 나옵니다.','Sound on.')}${best?tx(` 최고 기록: ${best}일`,` Best: ${best} days`):''}</small></p>`;
  const btns=[];if(sv)btns.push({t:tx(`이어하기 (${sv.S.day}일째)`,`Continue (day ${sv.S.day})`),fn:()=>{G=sv.G;S=sv.S;S.over=false;S.started=true;S.anim=null;S.walking=false;S.dark=0;busy=false;setRain(rainy());buildZone();render()}});
  btns.push({t:sv?tx('새 섬에서 시작','Start a new island'):tx('눈을 뜬다','Open your eyes'),fn:()=>{if(sv)clearSave();newGame();S.started=true;buildZone();render();save()}});
  {let rs=null;try{rs=sessionStorage.getItem('nanpa_resume');sessionStorage.removeItem('nanpa_resume')}catch(e){}if(rs&&sv){$('ov').hidden=true;btns[0].fn();return}}
  showBox(head+(LANG==='en'?en:ko)+foot,null,btns);$('box').classList.add('start');$('box').scrollTop=0}
const CATS={water:['cleanW','rawW','saltW'],food:['smoked','fchick','bjam','bird','cbird','dfish','dmeat','dbmeat','weed','root','salve','ointment','bmeat','cfish','cclam','cmeat','cbmeat','cegg','coconut','fish','clam','cooked','banana','egg','honey','ration','tea','sweet','rum','herb','bandage','soap','oil','jerky','salt','meat','broth'],tool:['rattrap','knife','steel','bowdrill','spear','rod','axe','shovel','pot','net','hat','basket','filter','spyglass','lure','loom','hbow','cfilter','mnet','mat','hammock','torch','sandal','boots','backpack','needle','bspear','skin','moc','vest','hammer','wshovel','ladder','sling','still','can','bottle','shell','tube','jar','match','hook','tarp','flint']};
const ICON={plank:'🪧',wood:'🪵',leaf:'🌿',fiber:'🧶',coconut:'🥥',husk:'🌾',shell:'🥣',stone:'🪨',rope:'➰',cloth:'🏳️',nail:'📌',can:'🥫',bottle:'🧴',fish:'🐟',clam:'🦪',cooked:'🍖',rawW:'💧',cleanW:'🚰',saltW:'🌊',knife:'🔪',steel:'🗡️',bowdrill:'🌀',spear:'🔱',clay:'🟤',bamboo:'🎋',banana:'🍌',egg:'🥚',match:'🔥',hook:'🪝',axe:'🪓',rod:'🎣',tube:'🎍',jar:'🫙',tarp:'⛺',spyglass:'🔭',gold:'🪙',lure:'🌟',bandage:'🩹',herb:'🪴',net:'🕸️',shovel:'⛏️',pot:'🍲',flint:'⚡',honey:'🍯',rum:'🥃',ration:'🍱',meat:'🥩',rawhide:'🐗',leather:'🟫',rhide:'🐇',rleather:'🟨',bone:'🦴',needle:'🪡',bspear:'⚔️',skin:'👝',moc:'👞',vest:'🧥',broth:'🍜',boots:'🥾',backpack:'🎒',mat:'🟩',hammock:'🛌',torch:'🔦',sandal:'🩴',hammer:'🔨',wshovel:'🥄',ladder:'🪜',sling:'🎯',still:'⚗️',salt:'🧂',jerky:'🥓',basket:'🧺',hat:'👒',filter:'🫗',tea:'🧃',sweet:'🍡'};Object.assign(ICON,{thread:'🧵',fabric:'🧣',loom:'🧩',spin:'🧵',loomC:'🧩',weave:'🧣',patch:'🧣',tear:'🏳️',log:'🪵',hrope:'🪢',float:'🛟',sail:'⛵',oar:'🛶',moveCave:'🏠',logG:'🪓',logJ:'🪓',raft1:'🪵',raft2:'🛟',raft3:'⛵',depart:'⛵',hbow:'🏹',cfilter:'⚱️',soap:'🧼',mnet:'🦟',oil:'🫒',netC:'🕸️',house:'🛖',btrap:'🐦',saltpan:'🧂',cache:'🏗️',raft:'🛶',tan:'🐗',tanR:'🐇',vest:'🧥',moc:'👞',wskin:'👝',smoker:'🔥',catch:'🌧️',gutter:'🎋',wellUp:'🪣',bow:'🏹',axeC:'🪓',knife:'🔪',rope:'➰',spear:'🔱',rod:'🎣'});
for(const[k,v]of Object.entries({nhook:'📌',cband:'🩹',mjerky:'🥓'}))ICON[k]=ICON[k]||v;Object.assign(ICON,{smoked:'🍢',rattrap:'🪤',smokeF:'🍢',eatSm:'🍢',ember:'🔥',weed:'🌱',root:'🫚',salve:'🧪',ointment:'💊',bmeat:'🥩',cfish:'🐠',cclam:'🦪',cmeat:'🍗',cbmeat:'🍖',cegg:'🍳',eatWeed:'🌱',eatBmeat:'🥩',useSalve:'🧪',useOint:'💊',eat_cfish:'🐠',eat_cclam:'🦪',eat_cmeat:'🍗',eat_cbmeat:'🍖',eat_cegg:'🍳',dish:'🧂',dfish:'🍤',dmeat:'🥘',dbmeat:'🫕',eat_dfish:'🍤',eat_dmeat:'🥘',eat_dbmeat:'🫕',bird:'🐦',cbird:'🍗',fchick:'🍗',bjam:'🍯',fry:'🍗',bjam_:'🍯',eat_fchick:'🍗',eat_cbird:'🍗',eatBird:'🐦',useJam:'🍯'});
Object.assign(ICON,{eatC:'🥥',drinkC:'🚰',drinkR:'💧',drinkS:'🌊',teaD:'🧃',broD:'🍜',rum:'🥃',eatK:'🍖',eatR:'🥫',sweetE:'🍡',eatJ:'🐟',eatMeat:'🥩',eatB:'🍌',eatF:'🐟',eatM:'🦪',eatE:'🥚',honey:'🍯',bandage:'🩹',wash:'🧼',rinse:'🌊',pull:'📍',soak:'♨️',mud:'🐝',cool:'❄️',warm:'🔥',herb:'🪴',oilU:'🫒'});
const ic=k=>ICON[k]||'📦';
const catOf=k=>Object.keys(CATS).find(c=>CATS[c].includes(k))||'mat';
const DESC={thread:(LANG==='en'?'Weave 4 skeins on a loom for cloth. Also used to lace scraps together':'4타래를 베틀로 짜면 천. 천 조각을 엮을 때도 쓴다'),fabric:(LANG==='en'?'For sails, mosquito nets, hammocks':'돛, 모기장, 해먹 재료'),loom:(LANG==='en'?'Weaves thread into cloth':'실을 천으로 짠다'),log:(LANG==='en'?'Deck of the escape raft (8)':'탈출 뗏목의 바닥 (8개)'),hrope:(LANG==='en'?'Thick rope to lash the raft (6)':'뗏목을 묶는 굵은 밧줄 (6개)'),float:(LANG==='en'?'Floats under the raft (4)':'뗏목 아래에 다는 부력통 (4개)'),sail:(LANG==='en'?'The raft\'s sail':'뗏목의 돛'),oar:(LANG==='en'?'Oar and rudder':'노와 방향키'),hbow:(LANG==='en'?'Makes rabbit hunting easier and takes birds without stones':'토끼 사냥이 쉬워지고, 돌 없이도 새를 잡는다'),cfilter:(LANG==='en'?'Straining raw water greatly cuts the odds of getting sick (boiling is best)':'생수를 거르면 탈 날 확률이 크게 준다 (끓이는 게 제일)'),soap:(LANG==='en'?'Lets you wash wounds even with raw water. Carrying it makes wounds fester slower':'생수로도 상처를 씻을 수 있다. 가지고 있으면 상처가 천천히 곪는다'),mnet:(LANG==='en'?'No mosquito bites at night at a waterside or jungle camp':'물가·정글 야영지에서 밤에 모기에 안 뜯긴다'),oil:(LANG==='en'?'Apply to sunburn':'햇볕 화상에 바른다'),wood:(LANG==='en'?'For fires, building, tool handles':'불 때기, 집 짓기, 도구 자루'),leaf:(LANG==='en'?'For roofs, baskets, hats':'지붕, 바구니, 모자 재료'),fiber:(LANG==='en'?'Twist it into rope':'꼬면 밧줄이 된다'),coconut:(LANG==='en'?'Water and meat. Eat with a knife and you keep the bowl':'물과 속살. 칼로 먹으면 그릇이 남는다'),husk:(LANG==='en'?'Dry fiber that catches an ember':'불씨를 옮겨 붙이는 마른 섬유'),shell:(LANG==='en'?'Holds one bowl of water':'물 한 그릇을 담는다'),stone:(LANG==='en'?'For knives, axes, hearths':'칼, 도끼, 화덕 재료'),rope:(LANG==='en'?'Used for tying everything':'묶는 데는 다 쓴다'),cloth:(LANG==='en'?'Rain catchers, filters, bandages. Lace 3 together with thread for a cloth':'빗물받이, 거름망, 붕대. 3장을 실로 엮으면 천'),nail:(LANG==='en'?'Bend with a stone for a fishhook. 4 nail your shelter down sturdy':'돌로 구부리면 낚싯바늘. 4개면 움막을 못 박아 튼튼하게'),plank:(LANG==='en'?'A shovel substitute for digging pits; a well cover':'구덩이를 팔 때 삽 대신, 우물 덮개'),can:(LANG==='en'?'You can boil water in it':'물을 끓일 수 있다'),bottle:(LANG==='en'?'Holds one bowl of water':'물 한 그릇을 담는다'),
 fish:(LANG==='en'?'Filling when roasted':'구우면 든든하다'),clam:(LANG==='en'?'Safest roasted':'구워 먹는 게 안전하다'),cooked:(LANG==='en'?'Warm food. Without a smoking rack it spoils overnight':'따뜻한 음식. 훈제대가 없으면 밤사이 상한다'),rawW:(LANG==='en'?'Boil or filter before drinking':'끓이거나 걸러 마시자'),cleanW:(LANG==='en'?'Safe to drink':'안심하고 마실 물'),saltW:(LANG==='en'?'Drinking it makes you thirstier':'마시면 더 목마르다'),knife:(LANG==='en'?'For all cutting and carving':'자르고 깎는 모든 일에'),steel:(LANG==='en'?'Cuts far better than a stone knife':'돌칼보다 훨씬 잘 든다'),bowdrill:(LANG==='en'?'Spins up a fire with tinder and firewood':'부싯깃과 장작으로 불을 비빈다'),spear:(LANG==='en'?'Spears fish':'물고기를 찌른다'),clay:(LANG==='en'?'Fire it to make a jar':'불에 구우면 항아리'),bamboo:(LANG==='en'?'Canteens, gutters, fishing rods':'물통, 홈통, 낚싯대'),banana:(LANG==='en'?'Sweet banana':'달콤한 바나나'),egg:(LANG==='en'?'Filling when roasted':'구우면 든든하다'),match:(LANG==='en'?'Lights a fire in one strike':'불을 단번에 붙인다'),hook:(LANG==='en'?'Add line and a stick for a fishing rod':'줄과 막대를 달면 낚싯대'),axe:(LANG==='en'?'Fells trees twice as fast':'나무를 두 배로 벤다'),rod:(LANG==='en'?'Catches fish well':'물고기가 잘 잡힌다'),tube:(LANG==='en'?'Holds one bowl of water':'물 한 그릇을 담는다'),jar:(LANG==='en'?'Holds four bowls; boils more at once':'물 네 그릇, 한 번에 더 많이 끓인다'),tarp:(LANG==='en'?'Shelter roof, big rain catcher':'움막 지붕, 큰 빗물받이'),spyglass:(LANG==='en'?'See far. Focus sunlight through the lens to light a fire (clear daytime)':'멀리 보인다. 렌즈로 햇빛을 모아 불을 붙인다 (맑은 낮)'),lure:(LANG==='en'?'Fish bite more when you use a rod':'낚싯대로 낚을 때 물고기가 더 잘 문다'),gold:(LANG==='en'?'You can\'t eat it. Hang it on fiber for a shiny lure':'먹을 순 없다. 섬유로 매달면 반짝이 루어'),bandage:(LANG==='en'?'Covers wounds and compresses sprains':'상처를 덮고, 삔 곳을 압박한다'),herb:(LANG==='en'?'The gel soothes sunburn':'젤을 바르면 햇볕 화상을 달래 준다'),net:(LANG==='en'?'More fish in traps and on the line':'덫과 낚시에 물고기가 더 걸린다'),shovel:(LANG==='en'?'Digs pits fast':'구덩이를 빠르게 판다'),pot:(LANG==='en'?'Boils and holds lots of water':'물을 많이 끓이고 담는다'),flint:(LANG==='en'?'With a knife, lights fires easily':'칼과 함께 있으면 불이 잘 붙는다'),honey:(LANG==='en'?'Fills your belly and lifts your mood':'배와 기분을 채운다'),rum:(LANG==='en'?'Helps you forget your troubles':'시름을 잊게 한다'),ration:(LANG==='en'?'Emergency food that never spoils':'상하지 않는 비상식량'),basket:(LANG==='en'?'Carry back more coconuts, clams and bananas':'코코넛·조개·바나나를 더 담아 온다'),hat:(LANG==='en'?'Less thirst in the heat':'무더위에 덜 목마르다'),filter:(LANG==='en'?'Filter raw water and you rarely get sick':'생수를 걸러 마시면 탈이 잘 안 난다'),tea:(LANG==='en'?'Replaces water and salt lost to diarrhea (boiled water + salt + something sweet)':'설사로 잃은 물과 염분을 채운다 (끓인 물+소금+단것)'),sweet:(LANG==='en'?'A filling, cheering snack':'든든하고 기분 좋은 간식'),mat:(LANG==='en'?'More energy restored at night':'밤에 기력이 더 찬다'),hammock:(LANG==='en'?'Much more energy and morale restored at night':'밤에 기력과 정신력이 크게 찬다'),torch:(LANG==='en'?'Explore without injury and find more (used up after one use)':'탐험할 때 다치지 않고 더 줍는다 (한 번 쓰면 사라짐)'),sandal:(LANG==='en'?'Searching and exploring take less effort':'뒤지기와 탐험이 덜 힘들다'),hammer:(LANG==='en'?'Get coconut bowls without a knife and catch crabs easily':'칼 없이도 코코넛 그릇이 나오고 게가 잘 잡힌다'),wshovel:(LANG==='en'?'Digging pits is easier':'구덩이 파기가 수월하다'),ladder:(LANG==='en'?'No falling from palm trees, and you pick more coconuts':'야자나무에서 안 떨어지고 코코넛을 더 딴다'),sling:(LANG==='en'?'Hunt birds in the palm grove and on the hilltop (needs stones)':'야자숲·언덕에서 새를 사냥한다 (돌 필요)'),still:(LANG==='en'?'Turns salt water into drinking water when the sun is out':'해가 나면 짠물을 마실 물로 바꾼다'),salt:(LANG==='en'?'Combine with fish for salted fish':'생선과 합치면 염장 생선'),jerky:(LANG==='en'?'Filling food that never spoils':'상하지 않는 든든한 식량'),boots:(LANG==='en'?'Protects your feet. Fewer urchin spines, thorns and bug bites':'발을 지켜 준다. 성게·가시·독충을 덜 겪는다'),backpack:(LANG==='en'?'Carry back more coconuts, clams and bananas':'코코넛·조개·바나나를 더 담아 온다'),meat:(LANG==='en'?'Always cook it':'꼭 구워 먹자'),rawhide:(LANG==='en'?'Clean it with a knife at camp and dry it for boar leather':'야영지에서 칼로 손질해 말리면 멧돼지 가죽'),rhide:(LANG==='en'?'Clean it with a knife at camp and dry it for rabbit leather':'야영지에서 칼로 손질해 말리면 토끼 가죽'),rleather:(LANG==='en'?'Two of these and rope make rabbit-hide shoes (needs a knife)':'두 장과 밧줄로 토끼 가죽신 (칼 필요)'),leather:(LANG==='en'?'Lace with rope for a hide coat (needs a knife). Sew with a needle for a waterskin':'밧줄로 엮어 가죽옷 (칼 필요). 바늘로 꿰매면 물주머니'),bone:(LANG==='en'?'For needles, fishhooks, spears, broth':'바늘, 낚싯바늘, 창, 국물'),needle:(LANG==='en'?'Lets you sew leather':'가죽을 꿰맬 수 있다'),bspear:(LANG==='en'?'Better at boar hunting and fishing':'멧돼지 사냥과 낚시를 잘하게 한다'),skin:(LANG==='en'?'Holds three bowls of water':'물 세 그릇을 담는다'),moc:(LANG==='en'?'Greatly reduces thorns, bug bites, urchin spines, snakebites and sprained ankles when exploring and searching':'탐험·뒤지기 때 가시, 독충, 성게 가시, 뱀, 발목 삠을 크게 막는다'),vest:(LANG==='en'?'Keeps you warm in night cold and rain (prevents hypothermia). Reduces cuts, bug, snake and bee injuries, and boar and lizard wounds':'밤 추위와 비에 체온을 지킨다(저체온 예방). 베임·독충·뱀·벌 피해를 줄이고, 멧돼지·도마뱀에게 덜 다친다'),broth:(LANG==='en'?'Fills your belly and quenches thirst':'배와 목을 함께 채운다')};
Object.assign(DESC,{smoked:(LANG==='en'?'Fish and meat dried in smoke. Never spoils':'연기에 그을려 말린 생선·고기. 상하지 않는다'),rattrap:(LANG==='en'?'Rats can\'t steal your food at night':'밤에 쥐떼가 음식을 훔쳐 가지 못한다'),fish:(LANG==='en'?'Filling when cooked. Rots after three days (salting or smoking makes it last)':'구우면 든든하다. 사흘이 지나면 썩는다 (염장·훈연하면 오래 간다)'),meat:(LANG==='en'?'Always cook it. Rots after three days (salting or smoking makes it last)':'꼭 구워 먹자. 사흘이 지나면 썩는다 (염장·훈연하면 오래 간다)'),clam:(LANG==='en'?'Safest cooked. Rots after three days':'구워 먹는 게 안전하다. 사흘이 지나면 썩는다'),egg:(LANG==='en'?'Filling when cooked. Rots after three days':'구우면 든든하다. 사흘이 지나면 썩는다')});
Object.assign(DESC,{bird:(LANG==='en'?'Roast it, or fry it in coconut oil for fried chicken. Rots after three days':'구워 먹거나 코코넛 기름에 튀기면 후라이드 치킨. 사흘이 지나면 썩는다'),cbird:(LANG==='en'?'Without a smoking rack, half spoils overnight':'훈제대가 없으면 밤사이 절반이 상한다'),fchick:(LANG==='en'?'A rare treat. Very filling, health +5, energy +5':'귀한 음식. 배가 크게 차고 건강 +5, 기력 +5'),bjam:(LANG==='en'?'Each spoonful: health +1, energy +1, body temperature 1° toward normal. Finish it and you get the jar back':'한 숟갈마다 건강 +1, 기력 +1, 체온을 정상 쪽으로 1도. 다 먹으면 병이 돌아온다')});
Object.assign(DESC,{dfish:(LANG==='en'?'A dish seasoned with salt. More filling than plain roasted, and raises health':'소금으로 간을 한 요리. 그냥 구운 것보다 배가 더 부르고 건강이 오른다'),dmeat:(LANG==='en'?'A dish seasoned with salt. More filling than plain roasted, and raises health':'소금으로 간을 한 요리. 그냥 구운 것보다 배가 더 부르고 건강이 오른다'),dbmeat:(LANG==='en'?'The most filling dish. Very filling and raises health':'가장 든든한 요리. 배가 크게 차고 건강이 오른다')});
Object.assign(DESC,{weed:(LANG==='en'?'No telling what happens if you eat it. Could be medicine, could be poison. Fills you up a little':'먹으면 무슨 일이 생길지 모른다. 약초일 수도, 독초일 수도 있다. 조금은 배와 목을 채운다'),root:(LANG==='en'?'Mix with salt for wound salve, with coconut oil for all-purpose ointment':'소금과 섞으면 상처약, 코코넛 기름과 섞으면 만능 연고'),salve:(LANG==='en'?'Heals cuts and infections':'베인 상처와 감염을 아물게 한다'),ointment:(LANG==='en'?'Treats snake venom and wounds alike':'뱀독과 상처를 함께 다스린다'),bmeat:(LANG==='en'?'The most filling meat. Eaten raw, it often makes you sick. Rots after three days':'가장 든든한 고기. 날로 먹으면 탈이 잘 난다. 사흘이 지나면 썩는다'),cfish:(LANG==='en'?'Without a smoking rack, half spoils overnight':'훈제대가 없으면 밤사이 절반이 상한다'),cclam:(LANG==='en'?'Without a smoking rack, half spoils overnight':'훈제대가 없으면 밤사이 절반이 상한다'),cmeat:(LANG==='en'?'Without a smoking rack, half spoils overnight':'훈제대가 없으면 밤사이 절반이 상한다'),cbmeat:(LANG==='en'?'The most filling food. Without a smoking rack, half spoils overnight':'가장 든든한 음식. 훈제대가 없으면 밤사이 절반이 상한다'),cegg:(LANG==='en'?'Without a smoking rack, half spoils overnight':'훈제대가 없으면 밤사이 절반이 상한다')});
const USE={bird:'eatBird',cbird:'eat_cbird',fchick:'eat_fchick',bjam:'useJam',dfish:'eat_dfish',dmeat:'eat_dmeat',dbmeat:'eat_dbmeat',weed:'eatWeed',bmeat:'eatBmeat',salve:'useSalve',ointment:'useOint',cfish:'eat_cfish',cclam:'eat_cclam',cmeat:'eat_cmeat',cbmeat:'eat_cbmeat',cegg:'eat_cegg',smoked:'eatSm',coconut:'eatC',cleanW:'drinkC',rawW:'drinkR',saltW:'drinkS',cooked:'eatK',banana:'eatB',fish:'eatF',clam:'eatM',egg:'eatE',bandage:'bandage',herb:'herb',honey:'honey',rum:'rum',ration:'eatR',tea:'teaD',oil:'oilU',sweet:'sweetE',jerky:'eatJ',meat:'eatMeat',broth:'broD'};
const TOOLS=['knife','steel','needle'];let SEL={},LAST=null;
/* ---- 설명 말풍선: 마우스를 올리면 뜬다 ---- */
const OUT={bow:'bowdrill',axeC:'axe',netC:'net',cband:'bandage',mjerky:'jerky',bhook:'hook',nhook:'hook',wskin:'skin',tan:'leather',tanR:'rleather',spin:'thread',loomC:'loom',weave:'fabric',patch:'fabric',tear:'cloth'};
const FDESC={smoker:(LANG==='en'?'Cooked food keeps overnight, and you can smoke fish and meat':'구운 음식이 밤새 상하지 않고, 생선·고기를 훈연할 수 있다'),catch:(LANG==='en'?'When it rains, clean water collects on its own':'비가 오면 깨끗한 물이 저절로 모인다'),gutter:(LANG==='en'?'The rain catcher collects several times more':'빗물받이에 물이 몇 배로 모인다'),wellUp:(LANG==='en'?'Draw more at once from the freshwater well without it turning salty':'민물 우물에서 한 번에 더 많이 떠도 짜지지 않는다'),house:(LANG==='en'?'Stands firm in storms and stays warm at night. Keeps out wild animals and mosquitoes':'폭풍에도 끄떡없고 밤에 따뜻하다. 들짐승·모기를 막는다'),saltpan:(LANG==='en'?'After a clear night you get salt':'맑은 날 밤이 지나면 소금이 생긴다'),cache:(LANG==='en'?'Rats can\'t steal your food':'쥐떼가 음식을 훔쳐 가지 못한다'),btrap:(LANG==='en'?'A bird or eggs caught every morning':'아침마다 새나 알이 걸린다'),raft:(LANG==='en'?'Better fishing beyond the waves':'파도 너머에서 낙시가 더 잘 된다'),hearth:(LANG==='en'?'The fire burns slowly; if it goes out, you can revive the embers within half a day':'불이 천천히 타고, 꺼져도 반나절 안에 잿불을 살릴 수 있다'),hut:(LANG==='en'?'Blocks sun and rain, deeper sleep, keeps wild animals away':'그늘과 비를 막고, 잠이 깊어지고, 들짐승이 오지 않는다'),fixhut:(LANG==='en'?'Makes a collapsed shelter usable again':'무너진 움막을 다시 쓸 수 있게 한다'),trap:(LANG==='en'?'A fish caught every morning':'아침마다 물고기가 걸린다'),snare:(LANG==='en'?'A rabbit caught every morning':'아침마다 토끼가 걸린다'),jar:(LANG==='en'?'Holds 4 bowls of water and boils more at once':'물 4그릇을 담고, 한 번에 더 많이 끓인다'),dish:(LANG==='en'?'Seasoned with salt: very filling, health +3, energy +5':'소금으로 간을 해 포만감이 크고 건강 +3, 기력 +5'),fry:(LANG==='en'?'Fried chicken: fullness 30, health +5, energy +5':'후라이드 치킨: 포만감 30, 건강 +5, 기력 +5'),smokeF:(LANG==='en'?'Smoked fish and meat never spoil':'훈제 생선·고기는 상하지 않는다'),cook:(LANG==='en'?'Cooked food won\'t make you sick like raw':'익히면 날것으로 인한 탈이 없다'),boil:(LANG==='en'?'Boiled water is safe to drink':'끓인 물은 안심하고 마실 수 있다'),distill:(LANG==='en'?'Turns salt water into drinking water and leaves salt':'짠물을 마실 물로 바꾸고 소금도 남는다'),saltB:(LANG==='en'?'Boil down salt water for salt':'짠물을 졸여 소금을 얻는다'),ember:(LANG==='en'?'Revive the fire from hearth embers with just tinder':'화덕 잿불에 부싯깃만으로 불을 되살린다'),fire:(LANG==='en'?'With a fire you can cook, boil water and warm up, and wild animals and rats stay away at night':'불이 있어야 요리·물 끓이기·몸 녹이기가 되고, 밤에 들짐승·쥐떼가 오지 않는다'),rest:(LANG==='en'?'Restores energy; in the evening you sleep until morning':'기력이 차고, 저녁에는 아침까지 잔다'),hrope:(LANG==='en'?'Thick rope to lash the raft':'떼목을 묶는 굵은 밧줄'),float:(LANG==='en'?'Floats under the raft':'떼목 아래 다는 부력통'),sail:(LANG==='en'?'The raft\'s sail':'떼목의 돛'),oar:(LANG==='en'?'The raft\'s oar and rudder':'떼목의 노와 키')};
const brief=s=>(s||'').split(/[.(]/)[0].trim();
function tipOf(id){const k=OUT[id]||id;return brief(DESC[k]||FDESC[id]||'')}
let UREV=null;function tipB(id){if(!UREV)UREV=Object.fromEntries(Object.entries(USE).map(([k,v])=>[v,k]));const k=UREV[id];return k?`<b>${nmL(k)}</b> · ${brief(DESC[k])}`:''}
{const TIP=document.createElement('div');TIP.style.cssText='position:fixed;z-index:30;max-width:260px;background:#1d2a2e;color:#fff4d6;font-size:13px;line-height:1.45;padding:6px 10px;border-radius:9px;pointer-events:none;box-shadow:0 4px 14px #0006;display:none';document.body.appendChild(TIP);let PT='mouse';
 document.addEventListener('pointerdown',e=>{PT=e.pointerType;if(PT!=='mouse')TIP.style.display='none'},true);
 document.addEventListener('mouseover',e=>{if(PT!=='mouse')return;const el=e.target.closest&&e.target.closest('[data-tip]');if(!el||!el.dataset.tip){TIP.style.display='none';return}TIP.innerHTML=el.dataset.tip;TIP.style.display='block'});
 document.addEventListener('mousemove',e=>{if(TIP.style.display!=='block')return;TIP.style.left=Math.max(6,Math.min(innerWidth-272,e.clientX+14))+'px';TIP.style.top=Math.max(6,Math.min(innerHeight-TIP.offsetHeight-6,e.clientY+18))+'px'});
 document.addEventListener('click',()=>{TIP.style.display='none'},true)}
function renderBag(){
  const inv=Object.entries(S.inv).filter(e=>e[1]>0);
  const GL={water:tx('💧 물','💧 Water'),food:tx('🍖 먹을 것·약','🍖 Food & care'),tool:tx('🛠️ 도구·그릇','🛠️ Tools & containers'),mat:tx('🪵 재료','🪵 Materials')};
  $('tiles').innerHTML=inv.length?['water','food','tool','mat'].map(c=>{const it=inv.filter(([k])=>catOf(k)===c);return it.length?`<div class="tgrp">${GL[c]}</div>`+it.map(([k,v])=>`<button class="tile c-${c} ${SEL[k]?'sel':''}" data-i="${k}" data-tip="<b>${nmL(k)}</b> · ${brief(DESC[k])}"><span class="ir"><span class="ico">${ic(k)}</span><b>×${v}</b></span><span class="nm">${nmL(k)}</span></button>`).join(''):''}).join(''):`<p>${tx('아직 빈 가방이다.','The bag is empty.')}</p>`;
  $('detail').innerHTML=LAST&&has(LAST)?`${ic(LAST)} <b>${nmL(LAST)}</b> ×${S.inv[LAST]}${LANG==='en'?'':' — '+(DESC[LAST]||'')+ageNote(LAST)}`:(S.camp?tx('물건을 누르면 설명이 나온다.','Tap an item to inspect it.'):tx('물건을 누르면 설명이 나온다. 작업대가 생기기 전엔 밧줄·횃불·돌칼·창·활비비 같은 기본 도구만 맨손으로 조합할 수 있다.','Tap to inspect. Before you have a workbench, only basic tools can be made by hand.'));
  const ks=Object.keys(SEL).filter(k=>SEL[k]&&has(k));
  $('slots').innerHTML=ks.length?ks.map(k=>`<span>${ic(k)} ${nmL(k)}</span>`).join('<i>+</i>'):`<small>${tx('조합할 물건을 골라 보자','Pick items to combine')}</small>`;
  const u=ks.length===1&&USE[ks[0]];$('use').hidden=!u;if(u){const b=B.find(x=>x.id===u);$('use').textContent=alL(b);$('use').disabled=!!b.req()}
  if(S.camp){$('combine').textContent=tx('🛠️ 작업대로 가기','🛠️ Go to workbench');$('combine').disabled=busy||S.over;$('slots').innerHTML=`<small>${tx('제작은 야영지 <b>작업대</b>에서 한다. 가방에선 물건을 살펴보고, 아래 조합 노트로 만드는 법을 확인하자.','Crafting happens at the camp <b>workbench</b>. Use the notes below for recipes.')}</small>`}
  else{$('combine').textContent=tx('조합하기','Combine');$('combine').disabled=busy||S.over||!ks.filter(k=>!TOOLS.includes(k)).length}
  const seen=new Set();
  $('notes').innerHTML=RECIPES.map((r,i)=>{const kn=S.known.includes(r.a)&&!seen.has(r.a+Object.keys(r.in).join());seen.add(r.a+Object.keys(r.in).join());const a=A.find(x=>x.id===r.a);
    return kn?`<button data-r="${i}">${Object.entries(r.in).map(([k,v])=>ic(k)+nmL(k)+(v>1?' '+v:'')).join(' + ')}${r.need?tx(' (칼 필요)',' (needs knife)'):''}${['wskin'].includes(r.a)?tx(' (바늘 필요)',' (needs needle)'):''} → <b>${alL(a)}</b>${BASIC.includes(r.a)?'':' <small>🛠️</small>'}</button>`:`<button class="unk" disabled>??? ${LANG==='en'?'':'— '+r.hint}</button>`}).join('');
}
function openBag(){SEL={};LAST=null;$('sheet').hidden=false;renderBag()}
$('bagbtn').addEventListener('click',openBag);
$('bagx').addEventListener('click',()=>{$('sheet').hidden=true});
$('sheet').addEventListener('click',e=>{if(e.target.id==='sheet')$('sheet').hidden=true});
$('tiles').addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(!t)return;const k=t.dataset.i;SEL[k]=!SEL[k];LAST=k;sfx('pickup');renderBag()});
$('clr').addEventListener('click',()=>{SEL={};renderBag()});
$('notes').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;if(S.camp)return goWB();SEL={};Object.keys(RECIPES[b.dataset.r].in).forEach(k=>SEL[k]=true);renderBag()});
$('use').addEventListener('click',()=>{const k=Object.keys(SEL).find(k=>SEL[k]);const b=B.find(x=>x.id===USE[k]);if(b){quick(b);if(!has(k))SEL={};renderBag()}});
const BASIC=['rope','torch','knife','spear','bow'];
async function goWB(){$('sheet').hidden=true;if(!S.camp)return;if(S.zone!==S.camp)await travel(S.camp);wbSheet()}
$('combine').addEventListener('click',()=>{if(S.camp)return goWB();
  const ks=Object.keys(SEL).filter(k=>SEL[k]&&!TOOLS.includes(k)).sort().join();
  const rs=RECIPES.filter(r=>Object.keys(r.in).sort().join()===ks);const r=rs.find(r=>{const a=A.find(x=>x.id===r.a);return a&&!a.req()})||rs[0];
  if(!r){sfx('fizz');return toast(tx('이 조합으로는 아무것도 만들 수 없을 것 같다','Nothing comes of that combination'))}
  const a=A.find(x=>x.id===r.a);if(!BASIC.includes(r.a)){sfx('fizz');if(!S.known.includes(r.a))S.known.push(r.a);renderBag();return toast(tx(`${alL(a)}: 맨손으로는 무리다. 야영지를 만들면 생기는 작업대에서 만들자 (조합 노트에 적어 두었다)`,'Needs a workbench. Make a camp first (noted)'))}const why=a.req();if(why)return toast(why);if(costOf(a)>S.energy)return toast(tx(`기력이 ${costOf(a)} 필요하다. 먼저 쉬자`,`Needs ${costOf(a)} energy. Rest first`));
  if(r.need&&!blade())return toast((LANG==='en'?'You need a knife to make this':'칼이 있어야 만들 수 있다'));
  const first=!S.known.includes(r.a);if(first)S.known.push(r.a);
  SEL={};LAST=null;if(first)addLog((LANG==='en'?`New recipe learned: <b>${alL(a)}</b>! (Written in your recipe notes)`:`새 조합을 알아냈다: <b>${V(a.l)}</b>! (조합 노트에 적었다)`));const pr=act(a);renderBag();Promise.resolve(pr).then(()=>{if(!$('sheet').hidden)renderBag()})});
/* ---------- 3D 장면 (장소별) ---------- */
const cv=$('cv');const wait=ms=>new Promise(r=>setTimeout(r,ms));
const HAS3D=!!window.THREE;
let v3b;let T,C,std,ren,scene,cam,sun,hemi,water,wbase,rain,stars,man,parts={},tool,bowStick,stickTop,ZG=null,HOT=[],SIGNS=[],FX={flames:[],smoke:[],fireL:null,sway:[],sparks:[],catches:[]};
let yaw=0,pitch=.62,dist=22;const env={sky:null,sunC:null,sunI:1,hemiI:.5,night:0};
const PC={meta:{},tex:{},sp:null,flip:false,cur:'',tier:1};
/* 차림 단계: 모자+조끼=4(풀세트) · 모자만=5(맨몸+모자) · 가죽 조끼=3 · 신발=2 · 맨몸=1. 아이템을 만들거나 입으면 다음 프레임에 바로 바뀐다 */
function pcTier(){const h=has('hat'),v=has('vest');return h?v?4:5:v?3:(has('sandal')||has('boots')||has('moc'))?2:1}
function pcTick(t,k,e){const sp=PC.sp;if(!sp)return;const M=PC.meta,[px,pz]=S.pos;
  let n='idle',f=0,cy=null,lift=0;const water=zh(px,pz)<-.3;
  if(water&&!k){n='swim';cy=.5;lift=(Math.max(-.02,zh(px,pz)*0)+.05-man.position.y)/1.15}
  else if(S.walking){n='walk'}
  else if(k==='climb'){n='climb'}
  else if(k==='chop'){n='chop'}
  else if(k==='dig'||k==='search'||k==='craft'||k==='rub'||(k==='fish'&&!has('rod'))){n='search'}
  else if(k==='rest'){n='sleep';lift=.55/1.15}
  /* 바라보는 쪽: 몸이 화면 오른쪽을 향하면 그림을 뒤집는다 (원래 그림은 왼쪽을 본다) */
  const ry=man.rotation.y;v3.copy(man.position).project(cam);const sx=v3.x;v3.set(man.position.x+Math.sin(ry),man.position.y,man.position.z+Math.cos(ry)).project(cam);const dx=v3.x-sx;if(Math.abs(dx)>.004)PC.flip=dx>0;
  const m=M[n],tx=PC.tex[n];if(!m||!tx)return;
  const tier=pcTier();PC.tier=tier;PC.cur=n;
  const row=m.rows>1?Math.min(m.rows,tier)-1:0;
  const nf=m.n||1,fps=m.fps||5;
  if(n==='idle')f=0;else if(n==='walk'||n==='climb'||n==='swim')f=Math.floor(t*fps)%nf;else f=Math.floor(e/1000*fps)%nf;
  if(sp.material.map!==tx){sp.material.map=tx;sp.material.needsUpdate=true}
  tx.repeat.set((PC.flip?-1:1)/m.cols,1/m.rows);tx.offset.set((f+(PC.flip?1:0))/m.cols,1-(row+1)/m.rows);
  const H=2.45/1.15*(m.h/258),W=H*m.w/m.h,br=n==='idle'?1+.012*Math.sin(t*2.2):1;sp.scale.set(W,H*br,1);
  sp.center.set(PC.flip?1-m.cx:m.cx,cy!=null?cy:1-m.foot);sp.position.set(0,lift,0);
  if(tool&&tool.visible)tool.visible=false; /* 그림에 도끼가 들어 있어 3D 도구는 숨긴다 */
  const nt=env.night||0,b=1-.5*nt,col=sp.material.color;col.setRGB(b,b,b*(1+.15*nt));
  const tp=S.temp||36.8;if(tp>=37.8)col.lerp(tc2.set(0xff8a7a),Math.min(.35,(tp-37.8)/2));else if(tp<=35.8)col.lerp(tc2.set(0x9fb8ff),.3);if(S.sick>0)col.lerp(tc2.set(0xb8d890),.25)}
window.NanpaPC={tier:function(){return pcTier()},action:function(){return PC.cur},meta:function(){return PC.meta},
  state:function(){var s=PC.sp;if(!s)return null;var m=s.material.map;return {tier:pcTier(),action:PC.cur,map:m&&m.image?(m.image.currentSrc||m.image.src||''):'',
    repeat:m?[+m.repeat.x.toFixed(5),+m.repeat.y.toFixed(5)]:null,offset:m?[+m.offset.x.toFixed(5),+m.offset.y.toFixed(5)]:null,
    row:m?Math.round((PC.meta[PC.cur]?PC.meta[PC.cur].rows:1)*(1-m.offset.y)-1):null,scale:[+s.scale.x.toFixed(3),+s.scale.y.toFixed(3)],
    center:[+s.center.x.toFixed(3),+s.center.y.toFixed(3)],pos:[+s.position.x.toFixed(3),+s.position.y.toFixed(3)],visible:s.visible}},
  dbg:function(o){o=o||{};var w=S.walking,p=S.pos;try{if(o.pos)S.pos=o.pos;if(o.walk)S.walking=true;pcTick(performance.now()/1000,o.k||'',o.e||0);return window.NanpaPC.state()}finally{S.walking=w;S.pos=p}}};
let leafM,trunkM,rockM,frond;
function seeded(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rz=Math.random;
if(HAS3D){
T=THREE;C=c=>new T.Color(c);
std=(c,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,flatShading:true,roughness:.9},o));
ren=new T.WebGLRenderer({canvas:cv,antialias:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;
scene=new T.Scene();env.sky=C(0x88cfee);env.sunC=C(0xffffff);scene.background=env.sky.clone();scene.fog=new T.Fog(0x88cfee,40,120);
cam=new T.PerspectiveCamera(42,1,.1,500);
hemi=new T.HemisphereLight(0xe6f6ff,0xd9b77a,.5);scene.add(hemi);
sun=new T.DirectionalLight(0xffffff,1);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:1,far:120});sun.shadow.bias=-.0006;scene.add(sun);scene.add(sun.target);
rockM=[std(0x8b908d),std(0x9fa4a0),std(0x767b78)];
leafM=[std(0x2a6a28,{side:T.DoubleSide}),std(0x357d30,{side:T.DoubleSide}),std(0x46913a,{side:T.DoubleSide})];
trunkM=[std(0x8a6a42),std(0x9c7a4e)];
frond=new T.PlaneGeometry(1,3.4,1,8);{const p=frond.attributes.position;for(let i=0;i<p.count;i++){const v=(p.getY(i)+1.7)/3.4;p.setX(i,p.getX(i)*Math.sin(Math.PI*Math.min(1,v*1.1+.05))*.9);p.setZ(i,-v*v*1.4);p.setY(i,v*3.4)}frond.rotateX(-Math.PI/2);frond.computeVertexNormals()}
const wg=new T.PlaneGeometry(260,260,70,70);wg.rotateX(-Math.PI/2);wbase=Float32Array.from(wg.attributes.position.array);
water=new T.Mesh(wg,new T.MeshStandardMaterial({color:0x1d9fb2,transparent:true,opacity:.75,roughness:.18,metalness:.1,flatShading:true}));scene.add(water);
{const sb=new T.Mesh(new T.PlaneGeometry(400,400),std(0x2a8790));sb.rotation.x=-Math.PI/2;sb.position.y=-4;scene.add(sb)}
{const n=1600,p=new Float32Array(n*6);for(let i=0;i<n;i++){const x=(Math.random()-.5)*60,y=Math.random()*26,z=(Math.random()-.5)*50;p.set([x,y,z,x-.15,y-.7,z],i*6)}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));rain=new T.LineSegments(g,new T.LineBasicMaterial({color:0xdfefff,transparent:true,opacity:.45}));scene.add(rain)}
{const n=600,p=[];for(let i=0;i<n;i++){const a=Math.random()*6.28,b=Math.random()*1.3+.15,r=200;p.push(Math.cos(a)*Math.cos(b)*r,Math.sin(b)*r,Math.sin(a)*Math.cos(b)*r)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));stars=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:1.3,transparent:true,opacity:0,fog:false}));scene.add(stars)}
{man=new T.Group();man.scale.setScalar(1.15);scene.add(man);
 const sm=c=>new T.MeshStandardMaterial({color:c,roughness:.75});
 const skin=sm(0xf0bf96),shirt=sm(0x74913f);parts.shirt=shirt;const shorts=sm(0x6e4a2c),boot=sm(0x8a6540),hair=sm(0x6b3a1c),band=sm(0xb8925e),rope=sm(0xc9a86a),dark=sm(0x3a2414),white=sm(0xffffff),pack=sm(0x8c6a42),roll=sm(0xd2b48a);
 const mk=(g,geo,m,x,y,z,sx,sy,sz)=>{const o=new T.Mesh(geo,m);o.castShadow=true;o.position.set(x,y,z);if(sx)o.scale.set(sx,sy,sz);g.add(o);return o};
 const SP=(r,w=16,h=12)=>new T.SphereGeometry(r,w,h),CY=(a,b,h,n=14)=>new T.CylinderGeometry(a,b,h,n);
 const FEET={bare:[],sandal:[],boots:[]};
 const leg=sx=>{const g=new T.Group();g.position.set(sx,.55,0);man.add(g);
   mk(g,CY(.15,.14,.26),shorts,0,-.06,0);for(let i=0;i<7;i++){const a=i/7*6.28+sx*9;const f=mk(g,new T.ConeGeometry(.04,.08+(i%3)*.04,3),shorts,Math.cos(a)*.135,-.22-(i%3)*.02,Math.sin(a)*.135);f.rotation.x=Math.PI}mk(g,CY(.085,.09,.34),skin,0,-.32,0);
   const bo=new T.Group();g.add(bo);mk(bo,CY(.13,.13,.18),boot,0,-.38,0);mk(bo,SP(.15),boot,0,-.47,.05,1,.6,1.45);mk(bo,new T.TorusGeometry(.13,.025,6,14),boot,0,-.3,0).rotation.x=Math.PI/2;FEET.boots.push(bo);
   const ba=new T.Group();g.add(ba);mk(ba,SP(.1),skin,0,-.5,.06,1,.55,1.5);FEET.bare.push(ba);
   const sa=new T.Group();g.add(sa);mk(sa,SP(.1),skin,0,-.49,.06,1,.55,1.5);mk(sa,new T.BoxGeometry(.2,.03,.34),sm(0x9a8a4a),0,-.54,.06);mk(sa,new T.TorusGeometry(.08,.018,5,10),sm(0x6f8a3a),0,-.47,.08).rotation.x=Math.PI/2;FEET.sandal.push(sa);return g};
 parts.feet=FEET;
 parts.lL=leg(-.14);parts.lR=leg(.14);
 const up=new T.Group();up.position.y=.55;man.add(up);parts.up=up;
 mk(up,CY(.29,.28,.2),shorts,0,.05,0);
 mk(up,CY(.27,.3,.5),shirt,0,.38,0);mk(up,SP(.29),shirt,0,.6,0,1,.55,.95);
 const vn=mk(up,new T.ConeGeometry(.06,.12,3),skin,0,.62,.27);vn.rotation.x=Math.PI;
 const pk=mk(up,new T.BoxGeometry(.13,.12,.02),sm(0xb8925e),.13,.4,.285);pk.rotation.z=.2;parts.shirtX=[vn,pk];parts.navel=mk(up,SP(.03),sm(0xc98f6a),0,.24,.29);
 const belt=mk(up,new T.TorusGeometry(.295,.035,8,22),rope,0,.17,0);belt.rotation.x=Math.PI/2;mk(up,SP(.05),rope,.06,.15,.3);mk(up,SP(.045),rope,-.02,.15,.3);
 const hd=new T.Group();hd.position.y=1.05;up.add(hd);
 parts.face=skin.clone();mk(hd,SP(.44,24,18),parts.face,0,0,0);mk(hd,SP(.09),parts.face,.43,-.03,0);mk(hd,SP(.09),parts.face,-.43,-.03,0);
 parts.eyes=[];parts.brows=[];[-1,1].forEach(s=>{parts.eyes.push(mk(hd,SP(.075),dark,s*.15,.01,.39,1,1.15,.5));parts.eyes.push(mk(hd,SP(.025),white,s*.15-.02,.05,.42));const bw=mk(hd,new T.BoxGeometry(.13,.035,.03),hair,s*.15,.13,.41);bw.rotation.z=-s*.12;bw.userData.s=s;parts.brows.push(bw);mk(hd,SP(.06),sm(0xf2a98c),s*.25,-.1,.35,1,.6,.4)});
 mk(hd,SP(.05),sm(0xe8ac84),0,-.06,.44);
 const mo=mk(hd,new T.TorusGeometry(.07,.014,6,12,Math.PI),dark,0,-.15,.41);mo.rotation.z=Math.PI;parts.mouth=mo;parts.sweat=mk(hd,SP(.05),new T.MeshStandardMaterial({color:0x9fd8ff,transparent:true,opacity:.85,roughness:.1}),.32,.15,.3,.8,1.3,.8);parts.sweat.visible=false;
 mk(hd,new T.SphereGeometry(.465,20,14,0,6.28,0,1.35),hair,0,.04,-.03);
 for(let i=0;i<9;i++){const a=i/9*6.28+.3;const c=mk(hd,new T.ConeGeometry(.12,.22,6),hair,Math.cos(a)*.3,.32,Math.sin(a)*.3-.06);c.rotation.set(Math.sin(a)*1.25,0,-Math.cos(a)*1.25)}
 mk(hd,SP(.2),hair,0,.38,-.08,1.3,.6,1.2);
 const fr=mk(hd,new T.ConeGeometry(.12,.28,6),hair,.1,.3,.33);fr.rotation.set(1.2,0,-.3);const fr2=mk(hd,new T.ConeGeometry(.1,.24,6),hair,-.12,.3,.34);fr2.rotation.set(1.25,0,.4);
 const bd=mk(hd,new T.TorusGeometry(.45,.055,8,28),band,0,.15,0);bd.rotation.x=Math.PI/2-.08;mk(hd,SP(.07),band,0,.16,-.46);
 const bp=new T.Group();bp.position.set(0,.42,-.34);up.add(bp);parts.pack=bp;
 mk(bp,new T.BoxGeometry(.5,.52,.26),pack,0,0,0);mk(bp,new T.BoxGeometry(.36,.2,.06),sm(0x7a5a36),0,-.1,-.14);
 const rl=mk(bp,CY(.13,.13,.62),roll,0,.34,0);rl.rotation.z=Math.PI/2;mk(bp,new T.TorusGeometry(.135,.02,6,14),pack,.2,.34,0).rotation.y=Math.PI/2;mk(bp,new T.TorusGeometry(.135,.02,6,14),pack,-.2,.34,0).rotation.y=Math.PI/2;
 parts.straps=[-1,1].map(s=>mk(up,new T.BoxGeometry(.07,.42,.05),pack,s*.17,.48,.29));
 const hat=new T.Group();hat.position.set(0,.3,0);hd.add(hat);parts.hat=hat;mk(hat,CY(.62,.62,.04,20),sm(0xc9b26a),0,0,0);mk(hat,CY(.3,.4,.25,14),sm(0xb59a52),0,.13,0);mk(hat,new T.TorusGeometry(.4,.03,5,18),sm(0x6f8a3a),0,.03,0).rotation.x=Math.PI/2;
 const arm=sx=>{const g=new T.Group();g.position.set(sx,.58,0);up.add(g);mk(g,SP(.13),shirt,0,-.02,0);mk(g,CY(.075,.07,.3),skin,0,-.2,0);mk(g,SP(.09),skin,0,-.38,0);return g};
 parts.aL=arm(-.36);parts.aR=arm(.36);
 tool=new T.Group();tool.position.y=-.4;parts.aR.add(tool);
 const hh=mk(tool,CY(.035,.04,.95,8),sm(0x7a5230),0,0,.3);hh.rotation.x=Math.PI/2;
 const ah=mk(tool,new T.DodecahedronGeometry(.16,0),new T.MeshStandardMaterial({color:0x9aa0a0,flatShading:true}),0,.06,.7,.45,1.1,1.25);
 const rw=mk(tool,new T.TorusGeometry(.06,.02,6,10),rope,0,0,.66);
 {const rg=new T.Group();rg.position.y=-.38;parts.aR.add(rg);parts.rod=rg;const pole=mk(rg,CY(.022,.04,2.3,6),sm(0x8a6a3a),0,-1.15,0);parts.pole=pole;
  parts.tip=new T.Object3D();parts.tip.position.y=-2.3;rg.add(parts.tip);parts.spTip=mk(rg,new T.ConeGeometry(.06,.25,5),new T.MeshStandardMaterial({color:0x9aa0a0,flatShading:true}),0,-2.4,0);parts.spTip.rotation.x=Math.PI;
  const lg=new T.BufferGeometry();lg.setAttribute('position',new T.BufferAttribute(new Float32Array(3*12),3));parts.line=new T.Line(lg,new T.LineBasicMaterial({color:0xf4f0e0}));parts.line.frustumCulled=false;scene.add(parts.line);
  parts.bob=new T.Group();scene.add(parts.bob);mk(parts.bob,SP(.09),sm(0xe8452c),0,.05,0);mk(parts.bob,SP(.07),sm(0xffffff),0,-.04,0);
  parts.rip=new T.Mesh(new T.RingGeometry(.15,.22,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}));parts.rip.rotation.x=-Math.PI/2;scene.add(parts.rip)}
 bowStick=new T.Group();up.add(bowStick);const bs=mk(bowStick,CY(.03,.03,1.1,6),sm(0x7a5a32),0,0,0);bs.rotation.z=Math.PI/2;bowStick.position.set(0,.05,.55);
 stickTop=mk(bowStick,CY(.03,.03,.5,6),sm(0x8a6a42),0,.1,0)}
/* 그림 캐릭터: 영상에서 뽑은 동작을 이어 붙여 보여 준다. 3D 몸은 보이지 않게 두고 그림자만 남긴다 */
{const keep=new Set();[parts.rod,bowStick,parts.sweat].forEach(o=>o&&o.traverse(c=>keep.add(c)));
 man.traverse(o=>{if(o.isMesh&&!keep.has(o)){o.material=o.material.clone();o.material.colorWrite=false;o.material.depthWrite=false}});
 PC.meta={"idle": {"w": 200, "h": 288, "cols": 1, "rows": 5, "n": 1, "fps": 0, "foot": 0.945, "cx": 0.5}, "walk": {"w": 200, "h": 288, "cols": 20, "rows": 5, "n": 20, "fps": 5, "foot": 0.945, "cx": 0.5}, "climb": {"w": 216, "h": 288, "cols": 20, "rows": 5, "n": 20, "fps": 5, "foot": 0.945, "cx": 0.5}, "chop": {"w": 224, "h": 320, "cols": 20, "rows": 5, "n": 20, "fps": 5, "foot": 0.945, "cx": 0.5}, "search": {"w": 244, "h": 288, "cols": 20, "rows": 5, "n": 20, "fps": 5, "foot": 0.945, "cx": 0.5}, "sleep": {"w": 268, "h": 152, "cols": 16, "rows": 5, "n": 16, "fps": 4, "foot": 1.0, "cx": 0.5}, "swim": {"w": 204, "h": 160, "cols": 20, "rows": 1, "n": 20, "fps": 5, "foot": 1.0, "cx": 0.5}};
 const ld=new T.TextureLoader();for(const n in PC.meta){const m=PC.meta[n],tx=ld.load(MUS_BASE+'pc_'+n+'.webp');tx.repeat.set(1/m.cols,1/m.rows);tx.minFilter=T.LinearFilter;tx.generateMipmaps=false;PC.tex[n]=tx}
 PC.sp=new T.Sprite(new T.SpriteMaterial({map:PC.tex.idle,transparent:true,alphaTest:.08,toneMapped:false,fog:false}));PC.sp.renderOrder=2;man.add(PC.sp)}
}
/* 장소별 땅 모양 */
const coastZ=(x,a,b)=>a-b*x*x;
function zh(x,z){const Z=S.zone;let h=.3+.06*Math.sin(x*1.1+z*.7)+.04*Math.cos(x*2.3-z*1.7);
  const sea=(sh)=>z>sh?.45*Math.tanh((z-sh)*.5):2.6*Math.tanh((z-sh)*.22);
  if(Z==='beach')return sea(coastZ(x,-2,.03))+.03*Math.sin(x*3);
  if(Z==='rocks')return sea(coastZ(x,-1,.025));
  if(Z==='lagoon'){const d=Math.hypot(x,(z+3)*1.2);if(d<7)return -1.3*(1-(d/7)**2)+.1;if(z<-12)return sea(-12);return h}
  if(Z==='dune'){return h+2.6*Math.exp(-((x+7)**2+(z+5)**2)/18)+3.2*Math.exp(-((x-6)**2+(z+7)**2)/22)+1.6*Math.exp(-((x-1)**2+(z+11)**2)/20)}
  if(Z==='hill'){const r=x*x*.012+(z+1)**2*.016;return Math.max(-3.5,3.2-r*1.6)+.15*Math.sin(x*1.7)}
  if(Z==='stream'){const d=Math.abs((z+2)-x*.45)/Math.sqrt(1.2);if(d<1.9)h=-.45+.7*(d/1.9)**2;return h+(z<-7?(-7-z)*.5:0)}
  if(Z==='cave')return h+(z<-6?(-6-z)*.9:0)+(Math.abs(x)>11?(Math.abs(x)-11)*.8:0);
  return h+(z<-7?(-7-z)*.45:0)}
const ZGROUND={beach:[0xe8cc8e,0xc9ad74],rocks:[0xbfb08a,0x9a9583],lagoon:[0xe0c78c,0xc9ad74],dune:[0xedd49c,0xd8bb7e],grove:[0x5b8a3c,0x9c8a58],jungle:[0x3f6e2c,0x5a4a2a],hill:[0x7aa352,0x9a9583],stream:[0x5f8f3d,0x8a6a42],cave:[0x7d7a72,0x5c5a55]};
function add(m,p,{cast=true,recv=true}={}){m.castShadow=cast;m.receiveShadow=recv;(p||ZG).add(m);return m}
function at(o,x,z,dy=0){o.position.set(x,zh(x,z)+dy,z);return o}
/* 소품 */
function palm(x,z,h,lean,coco){const g=new T.Group();at(g,x,z,-.1);g.rotation.y=rz()*6.28;ZG.add(g);
  let px=0,py=0;const segs=7,sh=h/segs;for(let i=0;i<segs;i++){const c=add(new T.Mesh(new T.CylinderGeometry(.22-i*.015,.27-i*.015,sh*1.05,7),trunkM[i%2]),g);const k=i/segs;px+=lean*sh*k*.6;c.position.set(px,py+sh/2,0);c.rotation.z=-lean*k*.6;py+=sh}
  const top=new T.Group();top.position.set(px,py,0);g.add(top);
  for(let i=0;i<9;i++){const f=add(new T.Mesh(frond,leafM[i%3]),top,{recv:false});f.rotation.y=i/9*6.28+rz()*.3;f.rotation.x=-.15+rz()*.25;f.scale.setScalar(.9+rz()*.35)}
  if(coco)for(let i=0;i<coco;i++){const c=add(new T.Mesh(new T.IcosahedronGeometry(.2,0),std(0x6b4a22)),top);c.position.set(Math.cos(i*2.1)*.32,-.3,Math.sin(i*2.1)*.32)}
  FX.sway.push({o:top,ph:rz()*6});return g}
function tree(x,z,s,cols){const g=new T.Group();at(g,x,z,-.1);ZG.add(g);
  const tr=add(new T.Mesh(new T.CylinderGeometry(.25*s,.42*s,3.8*s,6),std(0x5b4127)),g);tr.position.y=1.9*s;
  const cm=(cols||[0x1f5a24,0x2c6e2b,0x3a7d33]).map(c=>std(c));for(let i=0;i<4;i++){const c=add(new T.Mesh(new T.IcosahedronGeometry((1.3+rz()*.7)*s,0),cm[i%3]),g);c.position.set((rz()-.5)*1.8*s,(3.6+rz()*1.2)*s,(rz()-.5)*1.8*s)}
  FX.sway.push({o:g.children[1],ph:rz()*6});return g}
function rock(x,z,s,m){const r=add(new T.Mesh(new T.DodecahedronGeometry(s,0),m||rockM[Math.floor(rz()*3)]));at(r,x,z,s*.3);r.rotation.set(rz()*3,rz()*3,rz()*3);r.scale.y=.7+rz()*.3;return r}
function bush(x,z,s,m){const b=add(new T.Mesh(new T.IcosahedronGeometry(s,0),m||leafM[Math.floor(rz()*3)]));at(b,x,z,s*.3);b.scale.y=.65;return b}
function tuft(x,z){const g=new T.Group();at(g,x,z);ZG.add(g);for(let i=0;i<5;i++){const b=new T.Mesh(new T.ConeGeometry(.05,.6+rz()*.4,3),std(0x9aa84e));b.position.set((rz()-.5)*.3,.3,(rz()-.5)*.3);b.rotation.set((rz()-.5)*.6,0,(rz()-.5)*.6);g.add(b)}return g}
function grp(x,z,dy=0){const g=new T.Group();at(g,x,z,dy);ZG.add(g);return g}
const plankM=()=>std([0x7a5230,0x8c6440,0x5f3f22][Math.floor(rz()*3)]);
function debrisPiece(g){const k=Math.floor(rz()*5);
  if(k===0){for(let i=0;i<3;i++){const m=add(new T.Mesh(new T.BoxGeometry(1.4+rz()*.6,.1,.3),plankM()),g);m.position.set((rz()-.5)*.4,.06+i*.1,(rz()-.5)*.4);m.rotation.y=rz()*3}}
  else if(k===1){const m=add(new T.Mesh(new T.BoxGeometry(.8,.6,.7),std(0x8c6440)),g);m.position.y=.25;m.rotation.set(.2,rz()*3,.15);const b=add(new T.Mesh(new T.BoxGeometry(.82,.08,.72),std(0x4a3524)),m);b.position.y=.2}
  else if(k===2){const m=add(new T.Mesh(new T.CylinderGeometry(.35,.35,.9,10),std(0x7a5230)),g);m.rotation.z=Math.PI/2;m.position.y=.33;m.rotation.y=rz()*3;[-.3,.3].forEach(o=>{const r=add(new T.Mesh(new T.TorusGeometry(.36,.04,4,12),std(0x444444)),m);r.rotation.x=Math.PI/2;r.position.y=o})}
  else if(k===3){for(let i=0;i<3;i++){const r=add(new T.Mesh(new T.TorusGeometry(.3-i*.07,.06,5,12),std(0xc9a86a)),g);r.rotation.x=Math.PI/2;r.position.y=.06+i*.08}}
  else{const m=add(new T.Mesh(new T.PlaneGeometry(1.4,1,4,3),std(0xd9d0bb,{side:T.DoubleSide})),g);m.rotation.x=-Math.PI/2+.2;m.position.y=.12;const p=m.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,(rz()-.5)*.15);m.geometry.computeVertexNormals();const o=add(new T.Mesh(new T.BoxGeometry(1.2,.1,.25),plankM()),g);o.position.set(.2,.1,.3);o.rotation.y=.7}}
function signMesh(text,col){const c=document.createElement('canvas');c.width=256;c.height=96;const x=c.getContext('2d');x.fillStyle=col||'#8c6440';x.fillRect(0,0,256,96);x.strokeStyle='#5c3b20';x.lineWidth=8;x.strokeRect(4,4,248,88);x.fillStyle='#fff4d6';x.font='bold 40px "Do Hyeon","Noto Sans KR",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,128,50);
  const tex=new T.CanvasTexture(c);const g=new T.Group();const post=add(new T.Mesh(new T.CylinderGeometry(.08,.1,2.2,6),std(0x5c3b20)),g);post.position.y=1.1;
  const b=add(new T.Mesh(new T.BoxGeometry(2,.75,.08),[std(0x8c6440),std(0x8c6440),std(0x8c6440),std(0x8c6440),new T.MeshStandardMaterial({map:tex}),new T.MeshStandardMaterial({map:tex})]),g);b.position.y=1.95;return g}
function sparkle(g,y=1.6){const m=new T.Mesh(new T.OctahedronGeometry(.25,0),new T.MeshBasicMaterial({color:0xffe066}));m.position.y=y;g.add(m);FX.sparks.push(m);return m}
/* 클릭 지점 */
const PROXY=HAS3D?new THREE.MeshBasicMaterial({visible:false}):null;
function hs(ids,x,z,label,g,show=true){g=g||grp(x,z);const px=new T.Mesh(new T.CylinderGeometry(.8,.8,1.8,8),PROXY);px.position.y=.9;g.add(px);g.traverse(o=>o.userData.hs=HOT.length);HOT.push({ids,pos:[x,z+1.2],obj:g,label,show,lbl:null});return g}
function digSpot(z,x,zz){const W=S.wells[z],Z=S.zones[z];const g=grp(x,zz);
  if(Z.dug){const rim=add(new T.Mesh(new T.TorusGeometry(.75,.25,5,12),std(0xc9ab70)),g);rim.rotation.x=Math.PI/2;
    if(W){const w=add(new T.Mesh(new T.CircleGeometry(.6,12),new T.MeshStandardMaterial({color:W.q==='fresh'&&W.sal<.5?0x3fa7d6:0x6d8f8a,roughness:.1})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.y=-.05}
    if(S.wellUp&&W&&W.q==='fresh'){const st=add(new T.Mesh(new T.TorusGeometry(.85,.22,4,10),rockM[1]),g);st.rotation.x=Math.PI/2;st.position.y=.15}}
  else{for(let i=0;i<3;i++){const s=add(new T.Mesh(new T.CylinderGeometry(.03,.03,.6,4),std(0x6b4a22)),g);s.position.set((i-1)*.25,.2,0);s.rotation.z=(i-1)*.4}const m=add(new T.Mesh(new T.CircleGeometry(.7,10),std(ZGROUND[S.zone][1])),g,{cast:false});m.rotation.x=-Math.PI/2;m.position.y=.03}
  hs(['dig_'+z,'draw_'+z],x,zz,Z.dug?(W?'우물':'마른 구덩이'):'땅 파기',g)}
function seekSpot(z,x,zz,kind){const g=grp(x,zz);if(kind==='bush'){bushIn(g,.8);bushIn(g,.6,.6)}else if(kind==='rock'){const r=add(new T.Mesh(new T.DodecahedronGeometry(.9,0),rockM[2]),g);r.position.y=.4}else{const m=add(new T.Mesh(new T.SphereGeometry(.8,8,5,0,6.28,0,1.3),std(ZGROUND[S.zone][0])),g);m.scale.y=.4;const b=add(new T.Mesh(new T.BoxGeometry(.5,.08,.3),std(0x6b4a22)),g);b.position.set(.2,.25,.1);b.rotation.set(.5,.4,.3)}
  if(S.scouted&&S.zones[z].finds.length)sparkle(g,2);hs(['seek_'+z],x,zz,'수상한 곳',g)}
function bushIn(g,s,o=0){const b=add(new T.Mesh(new T.IcosahedronGeometry(s,0),leafM[1]),g);b.position.set(o,s*.4,o*.3);b.scale.y=.7}
function campSpot(z,x,zz){if(S.camp)return;const g=grp(x,zz);for(let i=0;i<7;i++){const a=i/7*6.28;const s=add(new T.Mesh(new T.DodecahedronGeometry(.16,0),rockM[i%3]),g);s.position.set(Math.cos(a)*.6,.08,Math.sin(a)*.6)}
  hs(['camp_'+z],x,zz,'야영지 자리',g)}
function herbSpot(z,x,zz){if(S.herbs!==z)return;const g=grp(x,zz);for(let i=0;i<7;i++){const l=add(new T.Mesh(new T.ConeGeometry(.12,1.1,4),std(0x7fae7a)),g);l.position.set(Math.cos(i)*.2,.5,Math.sin(i)*.2);l.rotation.set(Math.cos(i)*.5,0,Math.sin(i)*.5)}hs(['herbs'],x,zz,'알로에',g)}
function springSpot(z,x,zz){const W=S.wells[z];if(!W||W.q!=='spring')return;const g=grp(x,zz);const r=add(new T.Mesh(new T.DodecahedronGeometry(1,0),rockM[0]),g);r.position.y=.6;const w=add(new T.Mesh(new T.CircleGeometry(.7,10),new T.MeshStandardMaterial({color:0x6fd0f0,roughness:.1})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.set(0,.05,.9);hs(['draw_'+z],x,zz,'샘물',g)}
/* 야영지 */
function buildCamp(cx,cz){
  const fg=grp(cx,cz);for(let i=0;i<9;i++){const a=i/9*6.28;const s=add(new T.Mesh(new T.DodecahedronGeometry(.18,0),rockM[i%3]),fg);s.position.set(Math.cos(a)*.55,.08,Math.sin(a)*.55)}
  if(S.hearth)for(let i=0;i<12;i++){const a=i/12*6.28;const s=add(new T.Mesh(new T.BoxGeometry(.4,.45,.3),rockM[i%3]),fg);s.position.set(Math.cos(a)*.75,.22,Math.sin(a)*.75);s.rotation.y=-a}
  for(let i=0;i<3;i++){const l=add(new T.Mesh(new T.CylinderGeometry(.08,.08,1,5),std(0x4a3524)),fg);l.rotation.z=Math.PI/2;l.rotation.y=i*2.1;l.position.y=.12}
  [[0xff5a1f,.32,1.1],[0xffa23b,.22,.85],[0xfff1a6,.12,.55]].forEach(([c,r,h])=>{const f=new T.Mesh(new T.ConeGeometry(r,h,6),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.92,blending:T.AdditiveBlending,depthWrite:false}));f.position.y=h/2+.12;fg.add(f);FX.flames.push(f)});
  FX.fireL=new T.PointLight(0xff8a3a,0,16,2);FX.fireL.position.y=1;fg.add(FX.fireL);
  for(let i=0;i<7;i++){const s=new T.Mesh(new T.IcosahedronGeometry(.22,0),new T.MeshStandardMaterial({color:0x9a9a9a,transparent:true,opacity:.35,flatShading:true,depthWrite:false}));fg.add(s);FX.smoke.push(s)}
  if(has('pot')||has('can')){const p=add(new T.Mesh(new T.CylinderGeometry(.25,.2,.35,10),std(0x777777)),fg);p.position.set(.75,.2,.3)}
  hs(['ember','fire','B:feed','boil','distill','cook','dish','fry','smokeF','saltB','B:bowls','hearth','jar'],cx,cz,'모닥불',fg);
  // 잠자리
  const sx=cx-3.2,sz=cz-.8;const sh=grp(sx,sz);sh.rotation.y=.3;const pm=std(0x6b4a22);
  if(S.house){const wm=std(0xb07c4e),wd=std(0x8a5a34),th=std(0xc9a55a),dk=std(0x2a1a10);const W=3.2,D=2.4,H=1.95,t=.18;
    const wall=(w,h,d,x,y,z,m)=>{const b=add(new T.Mesh(new T.BoxGeometry(w,h,d),m||wm),sh);b.position.set(x,y,z);return b};
    wall(W,H,t,0,H/2,-D/2);wall(t,H,D,-W/2,H/2,0);wall(t,H,D,W/2,H/2,0);
    wall(1.1,H,t,-W/2+.55,H/2,D/2);wall(1.1,H,t,W/2-.55,H/2,D/2);wall(1.2,.45,t,0,H-.22,D/2);
    const door=add(new T.Mesh(new T.PlaneGeometry(1.2,H-.45),new T.MeshBasicMaterial({color:0x1a0f08})),sh);door.position.set(0,(H-.45)/2,D/2-.05);
    [-1,1].forEach(sd=>{const w=add(new T.Mesh(new T.BoxGeometry(.02,.45,.55),dk),sh);w.position.set(sd*(W/2+.1),1.05,0);const f=add(new T.Mesh(new T.BoxGeometry(.04,.06,.7),wd),sh);f.position.set(sd*(W/2+.11),.8,0)});
    for(let i=0;i<5;i++){const st=add(new T.Mesh(new T.BoxGeometry(W+.02,.05,t+.03),wd),sh);st.position.set(0,.25+i*.33,-D/2);}
    [[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2]].forEach(([x,z])=>{const p=add(new T.Mesh(new T.CylinderGeometry(.09,.1,H+.1,6),wd),sh);p.position.set(x,(H+.1)/2,z)});
    const roof=add(new T.Mesh(new T.ConeGeometry(2.3,1.4,4),th),sh);roof.rotation.y=Math.PI/4;roof.scale.set(1.12,1,.92);roof.position.y=H+.68;
    const rim=add(new T.Mesh(new T.ConeGeometry(2.38,.22,4,1,true),std(0xa8853e,{side:T.DoubleSide})),sh);rim.rotation.y=Math.PI/4;rim.scale.set(1.12,1,.92);rim.position.y=H+.06;
    const sm=add(new T.Mesh(new T.CylinderGeometry(.12,.14,.5,6),dk),sh);sm.position.set(.8,H+1.1,-.4)}
  else if(S.shelter){[[-1.4],[1.4]].forEach(([px])=>{const a=add(new T.Mesh(new T.CylinderGeometry(.07,.08,2.4,5),pm),sh);a.position.set(px,1.1,0)});
    const ridge=add(new T.Mesh(new T.CylinderGeometry(.06,.06,3.2,5),pm),sh);ridge.rotation.z=Math.PI/2;ridge.position.y=2.25;
    if(!S.broken)[-1,1].forEach(sd=>{if(S.tarpRoof){const a=.65,pl=add(new T.Mesh(new T.PlaneGeometry(3.4,2.6),std(0x2f6fa8,{side:T.DoubleSide})),sh);pl.position.set(0,2.3-1.3*Math.sin(a),sd*1.3*Math.cos(a));pl.rotation.x=-sd*(Math.PI/2-a);return}for(let i=0;i<7;i++){const f=add(new T.Mesh(frond,leafM[(i+sd+3)%3]),sh);f.scale.set(1.25,1,.8);f.position.set(-1.5+i*.5,2.3,0);f.rotation.set(0,sd>0?Math.PI:0,0);f.rotateX(-.35)}})}
  if(has('hammock')&&!S.house){const h=add(new T.Mesh(new T.CylinderGeometry(.45,.45,2.2,8,1,true,0,Math.PI),std(0xd9cfa8,{side:T.DoubleSide})),sh);h.rotation.z=Math.PI/2;h.position.set(0,.9,1.4)}
  else if(!S.house&&(has('mat')||!S.shelter)){const m=add(new T.Mesh(new T.BoxGeometry(1.8,.08,.9),std(has('mat')?0x6f9a3a:0xb99a62)),sh);m.position.set(0,.05,.2)}
  hs(['rest','hut','fixhut','house'],sx,sz,S.house?'흙벽 집':'잠자리',sh);
  // 작업대 · 훈제대 · 빗물받이 · 항아리
  const wx=cx+3.2,wz=cz-.6;const wb=grp(wx,wz);
  const tb=add(new T.Mesh(new T.BoxGeometry(1.6,.12,.8),std(0x8c6440)),wb);tb.position.y=.7;[[-.7,-.3],[.7,-.3],[-.7,.3],[.7,.3]].forEach(([a,b])=>{const l=add(new T.Mesh(new T.CylinderGeometry(.05,.05,.7,5),pm),wb);l.position.set(a,.35,b)});
  if(S.smoker){const sm=new T.Group();sm.position.set(0,0,-1.4);wb.add(sm);[[-.7,-.5],[.7,-.5],[-.7,.5],[.7,.5]].forEach(([a,b])=>{const p=add(new T.Mesh(new T.CylinderGeometry(.05,.05,1.6,5),pm),sm);p.position.set(a,.8,b)});for(let i=0;i<4;i++){const f=add(new T.Mesh(new T.ConeGeometry(.12,.5,5),std(0xc98a4a)),sm);f.position.set(-.45+i*.3,.95,0);f.rotation.x=Math.PI}}
  for(let i=0;i<(S.inv.jar||0);i++){const j=add(new T.Mesh(new T.CylinderGeometry(.28,.38,.8,8),std(0xa55a33)),wb);j.position.set(-.8+i*.6,.4,1)}
  if(S.catcher){const cg=new T.Group();cg.position.set(1.6,0,1.2);wb.add(cg);[[-.6,-.6],[.6,-.6],[-.6,.6],[.6,.6]].forEach(([a,b])=>{const p=add(new T.Mesh(new T.CylinderGeometry(.04,.04,1.2,5),pm),cg);p.position.set(a,.6,b)});const c=add(new T.Mesh(new T.PlaneGeometry(1.3,1.3),std(0xe9e2d0,{side:T.DoubleSide})),cg);c.rotation.x=-Math.PI/2;c.position.y=1.15;if(S.gutter){const gt=add(new T.Mesh(new T.CylinderGeometry(.07,.07,1.8,6),std(0x7fae4a)),cg);gt.rotation.z=1.2;gt.position.set(-1,1.4,0)}}
  if(has('still')){const st=add(new T.Mesh(new T.ConeGeometry(.5,.4,8),std(0xd9d0bb)),wb);st.position.set(-1.4,.25,1.2)}
  hs(['smoker','catch','gutter','wellUp','B:bowls'],wx,wz,'작업대',wb);HOT[HOT.length-1].wb=1;
}
/* 이정표 */
function buildSigns(){
  const slots=[[-8.5,5.5],[8.5,5.5],[-9.5,1.8],[9.5,1.8],[-9,-2],[9,-2],[-7.5,-5.5],[7.5,-5.5],[0,-8]];
  const list=Object.keys(S.zones).filter(z=>z!==S.zone&&S.zones[z].open).map(z=>['go:'+z,znL(z)+(S.camp===z?' ⌂':'')+(z==='cave'&&!S.caveOwned?' !':''),z==='beach'?'#2f7f9a':S.camp===z?'#c4532c':null]);
  list.push(['explore',fogLeft()?tx('안개 낀 길','Misty path'):tx('깊은 안개','Deep mist'),'#6b6f73']);
  list.forEach(([id,lab,col],i)=>{const s=slots[i%slots.length];let[x,z]=s;
    const g=signMesh(lab,col);at(g,x,z);g.rotation.y=-x*.06;ZG.add(g);
    if(id==='explore'){for(let k=0;k<5;k++){const c=new T.Mesh(new T.IcosahedronGeometry(1+rz(),1),new T.MeshStandardMaterial({color:0xf4f7f8,transparent:true,opacity:.55,depthWrite:false}));c.position.set(Math.sign(x)*(1.5+rz()*2),1+rz()*1.5,-1-rz()*2);c.scale.y=.5;g.add(c)}}
    if(isPC())hs([id],x,z,'→ '+lab.replace(/ ⌂| !/g,''),g),HOT[HOT.length-1].sign=1});
}
/* 장소 꾸미기 */
const BUILD={
 beach(){
  [[-12,-1,6,.5],[-9.5,3.5,5.2,.6],[10.5,-.5,6,.5],[12.5,4,5,.7],[-14,6,5.5,.4]].forEach(([x,z,h,l])=>palm(x,z,h,l,rz()<.5?2:0));
  const DP=[[-6,-1],[-3,-2.2],[0,-1.6],[3,-2.1],[6,-1.3],[-8,.3],[8,.1],[-1.5,.2],[4.5,-.4],[-4.5,-.6],[1.5,-.8],[-7,-2.6],[7,-2.8]];
  if(!S.dOrder||S.dOrder.length!==DP.length)S.dOrder=DP.map((_,i)=>i);const vis=S.dOrder.slice(0,S.debris);let first=true;
  DP.forEach(([x,z],i)=>{const g=grp(x,z);g.rotation.y=rz()*6;debrisPiece(g);if(!vis.includes(i)){g.visible=false;return}hs(['search'],x,z,'떠밀려 온 잔해',g,first);HOT[HOT.length-1].di=i;first=false});
  {const g=grp(-2,-3.4);for(let i=0;i<9;i++){const s=add(new T.Mesh(new T.SphereGeometry(.09,6,4,0,6.28,0,1.4),std([0xf2e6d8,0xe8c4b0,0xd9d0bb][i%3])),g);s.position.set((rz()-.5)*1.6,.02,(rz()-.5)*1.2);s.scale.y=.5}hs(['clam'],-2,-3.4,'조개 구멍',g)}
  {const g=grp(4.5,-4.2);const w=add(new T.Mesh(new T.RingGeometry(.6,.8,16),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.y=.1;
    if(S.trap)for(let i=0;i<9;i++){const a=Math.PI*(.15+i*.09);const s=add(new T.Mesh(new T.CylinderGeometry(.05,.05,1.3,4),std(0x5c3b20)),g);s.position.set(Math.cos(a)*1.2,.3,Math.sin(a)*1.2-.5)}
    hs(['fish','trap'],4.5,-4.2,'바다',g)}
  if(S.caught&&S.caught.trap)catchMark('trap',3.2,-2.9,'fish');
  for(let i=0;i<8;i++){const x=(rz()-.5)*24,z=rz()*6;const s=add(new T.Mesh(new T.ConeGeometry(.18,.05,5),std(0xff8a5a)),grp(x,z));s.position.y=.04}
  for(let i=0;i<5;i++)rock((rz()-.5)*26,-1+rz()*7,.3+rz()*.3);
  {const g=new T.Group();g.position.set(16,-.8,-26);g.rotation.set(.25,-.8,.35);ZG.add(g);const hm=std(0x4a3322,{side:T.DoubleSide});const hull=add(new T.Mesh(new T.CylinderGeometry(1.6,.5,8,6,1,true,0,Math.PI),hm),g);hull.rotation.z=Math.PI/2;const mast=add(new T.Mesh(new T.CylinderGeometry(.12,.15,7,6),hm),g);mast.position.set(.5,2.8,0);mast.rotation.z=.5}
  digSpot('beach',-6,3.5);seekSpot('beach',-10.5,6.5,'mound');campSpot('beach',3,4);herbSpot('beach',8,5);(S.escape?(()=>{const g=grp(-6,-2.6);if((S.rstage||0)>0){const r=raftMesh(S.rstage);g.add(r);FX.raft=g}else{for(let i=0;i<3;i++){const l=add(new T.Mesh(new T.CylinderGeometry(.18,.2,3.6,7),std(0x7a5532)),g);l.rotation.x=Math.PI/2;l.position.set(-.5+i*.5,.2,0)}}hs(['raft1','raft2','raft3','depart'],-6,-2.6,S.rstage>=3?'탈출 뗏목':'뗏목 만드는 곳',g)})():0);},
 grove(){
  const P=[[-4.8,-5.2],[.6,-6.8],[5.4,-5.2],[-10,-3.5],[-9.5,-8.5],[10,-7.5],[12.5,-1],[-13,1.5],[-12.5,7],[13,6.5]];
  P.forEach(([x,z],i)=>{palm(x,z,5+rz()*1.8,.3+rz()*.3,i<4?Math.min(3,Math.max(0,S.coconuts-i*3)):0);const g=grp(x,z);const px=new T.Mesh(new T.CylinderGeometry(1.1,1.1,5.5,8),PROXY);px.position.y=2.75;g.add(px);hs(['climb','hunt'],x,z,'야자나무',g,i===1)});
  for(let i=0;i<14;i++)bush((rz()-.5)*28,-6+rz()*10,.4+rz()*.4);
  {const g=grp(3.6,7);for(let i=0;i<7;i++){const b=add(new T.Mesh(new T.CylinderGeometry(.05,.07,1.4+rz(),4),std(0x7a5a32)),g);b.rotation.set(Math.PI/2,0,rz()*3);b.position.set((rz()-.5)*.6,.1+i*.05,(rz()-.5)*.6)}hs(['twig'],3.6,7,'마른 가지',g)}
  {const t=tree(6,-1,.55,[0x4f8a3a,0x5f9a44,0x3f7a30]);hs(['chop','logG'],6,-1,'어린 나무',t)}
  {const g=grp(-7.5,-1.8);for(let i=0;i<6;i++){const f=add(new T.Mesh(frond,leafM[i%3]),g);f.rotation.y=i;f.rotation.x=-.6;f.scale.setScalar(.6);f.position.y=.1}hs(['leaf'],-7.5,-1.8,'야자잎·섬유',g)}
  {const g=grp(-6.2,1.6);const fur=std(0xc9b49a);const b=add(new T.Mesh(new T.SphereGeometry(.28,10,8),fur),g);b.position.y=.28;b.scale.set(1,.85,1.3);const h=add(new T.Mesh(new T.SphereGeometry(.18,10,8),fur),g);h.position.set(0,.45,.3);[-1,1].forEach(s=>{const e=add(new T.Mesh(new T.SphereGeometry(.06,6,5),fur),g);e.position.set(s*.07,.75,.27);e.scale.set(1,3,.6)});const tl=add(new T.Mesh(new T.SphereGeometry(.08,6,5),std(0xffffff)),g);tl.position.set(0,.3,-.36);FX.rabbit=g;hs(['rabbit'],-6.2,1.6,'토끼',g)}
  {const g=grp(-6,5.5);const l=add(new T.Mesh(new T.TorusGeometry(.3,.02,5,12),std(0xc9a86a)),g);l.rotation.x=Math.PI/2;l.position.y=.2;const p=add(new T.Mesh(new T.CylinderGeometry(.04,.04,.7,4),std(0x6b4a22)),g);p.position.set(.35,.35,0);hs(['snare'],-6,5.5,S.snare?'올무':'올무 자리',g)}
  if(S.caught&&S.caught.snare)catchMark('snare',-4.6,5.2,'rabbit');
  if(S.btrap){const g=grp(-2.8,6.8);const st=add(new T.Mesh(new T.CylinderGeometry(.04,.05,1.4,5),std(0x6b4a22)),g);st.position.y=.7;st.rotation.z=.3;const lp=add(new T.Mesh(new T.TorusGeometry(.18,.015,4,10),std(0xc9a86a)),g);lp.position.set(.25,1.25,0)}
  if(S.caught&&S.caught.btrap)catchMark('btrap',-2.8,6.8,'bird');
  digSpot('grove',5,4);seekSpot('grove',-2,-3.5,'bush');campSpot('grove',.5,2.5);herbSpot('grove',9,3.5)},
 dune(){
  for(let i=0;i<22;i++)tuft((rz()-.5)*26,-8+rz()*13);
  palm(-12,3,5,.6,0);palm(12.5,1,5.5,.5,0);
  digSpot('dune',0,-.5);seekSpot('dune',-5.5,2.5,'mound');campSpot('dune',4,3.5);herbSpot('dune',8,0)},
 rocks(){
  [[-9,-4,2],[-6,-6,1.5],[8,-4,1.8],[11,-1,1.3],[3,-7,1.6],[-12,1,1.2],[12,4,1],[-3,-5,1]].forEach(([x,z,s])=>rock(x,z,s));
  {const g=grp(-3,1.5);for(let i=0;i<8;i++){const s=add(new T.Mesh(new T.DodecahedronGeometry(.18+rz()*.15,0),rockM[i%3]),g);s.position.set((rz()-.5)*1.2,.12,(rz()-.5)*1)}hs(['stone'],-3,1.5,'돌무더기',g)}
  {const g=grp(4,-2);const w=add(new T.Mesh(new T.CircleGeometry(1.1,12),new T.MeshStandardMaterial({color:0x3fa7c6,roughness:.1})),g,{cast:false});w.rotation.x=-Math.PI/2;w.position.y=.08;for(let i=0;i<6;i++){const r=add(new T.Mesh(new T.DodecahedronGeometry(.35,0),rockM[i%3]),g);r.position.set(Math.cos(i)*1.2,.15,Math.sin(i)*1.2)}const cr=add(new T.Mesh(new T.SphereGeometry(.15,6,4),std(0xd9532c)),g);cr.position.set(.4,.14,.2);cr.scale.y=.5;hs(['crab'],4,-2,'물웅덩이',g)}
  seekSpot('rocks',-8,-.5,'rock');campSpot('rocks',2,4);springSpot('rocks',8,2);herbSpot('rocks',-7,4.5)},
 jungle(){
  const T2=[[-12,-5],[-8,-7],[-3,-7.5],[2,-7],[7,-6.5],[12,-4],[-13,1],[13,1.5],[-10,-2.5],[10,-1.5]];
  T2.forEach(([x,z])=>tree(x,z,.9+rz()*.5));for(let i=0;i<20;i++)bush((rz()-.5)*28,-7+rz()*12,.5+rz()*.5);
  {const t=tree(-5,-1.5,1.1);for(let i=0;i<6;i++){const v=add(new T.Mesh(new T.CylinderGeometry(.04,.04,3.5,4),std(0x4f6e2a)),t);v.position.set(Math.cos(i)*.9,2.2,Math.sin(i)*.9);v.rotation.z=(rz()-.5)*.4}hs(['vine'],-5,-1.5,'덩굴',t)}
  {const t=tree(5.5,-2.5,1.3,[0x2a5a20,0x355f25,0x204a18]);hs(['chopJ','logJ'],5.5,-2.5,'단단한 나무',t)}
  if(S.banana||S.bananaFound||has('banana')){const g=grp(-1,-4.5);const t=add(new T.Mesh(new T.CylinderGeometry(.18,.25,2.6,6),std(0x7a8a4a)),g);t.position.y=1.3;for(let i=0;i<6;i++){const l=add(new T.Mesh(frond,leafM[1]),g);l.position.y=2.6;l.rotation.y=i;l.scale.set(1.6,.8,1)}if(S.banana>0){const b=add(new T.Mesh(new T.IcosahedronGeometry(.35,0),std(0xf2d03a)),g);b.position.set(.3,2.1,0);b.scale.y=1.5}hs(['banana'],-1,-4.5,'바나나',g)}
  if(S.bamboo==='jungle'){const g=grp(8.5,2.5);for(let i=0;i<10;i++){const h=3+rz()*2;const c=add(new T.Mesh(new T.CylinderGeometry(.08,.09,h,6),std(0x8fbf4a)),g);c.position.set((rz()-.5)*1.6,h/2,(rz()-.5)*1.6)}hs(['bambooJ'],8.5,2.5,'대나무',g)}
  if(!S.boarFound&&!(S.boarCD>0)){const g=grp(4,-5);const m=add(new T.Mesh(new T.CircleGeometry(1.4,14),std(0x5a4430)),g,{cast:false});m.rotation.x=-Math.PI/2;m.position.y=.04;for(let i=0;i<6;i++){const f=add(new T.Mesh(new T.CircleGeometry(.12,6),std(0x3a2c20)),g,{cast:false});f.rotation.x=-Math.PI/2;f.position.set(1.6+i*.45,.05,(i%2)*.3-.1)}hs(['track'],4,-5,'진흙 목욕터',g)}
  if(S.boarPit){const g=grp(6.5,-3);const h=add(new T.Mesh(new T.CircleGeometry(1,12),std(0x2a2018)),g,{cast:false});h.rotation.x=-Math.PI/2;h.position.y=.04;for(let i=0;i<6;i++){const st=add(new T.Mesh(new T.CylinderGeometry(.04,.04,.9,4),std(0x7a5a32)),g);st.position.set(Math.cos(i)*.9,.2,Math.sin(i)*.9);st.rotation.z=.8*Math.cos(i)}}
  if(S.boarBait){const g=grp(5,-6);const b=add(new T.Mesh(new T.IcosahedronGeometry(.25,0),std(0xf2d03a)),g);b.position.y=.2}
  if(S.boarFound){const g=grp(4,-5);const hide=std(0x4a3a2e);const b=add(new T.Mesh(new T.SphereGeometry(.7,12,9),hide),g);b.position.y=.7;b.scale.set(1,.85,1.6);const hd=add(new T.Mesh(new T.ConeGeometry(.45,.9,10),hide),g);hd.rotation.x=Math.PI/2;hd.position.set(0,.65,1.3);const sn=add(new T.Mesh(new T.CylinderGeometry(.14,.14,.1,10),std(0x8a6a5a)),g);sn.rotation.x=Math.PI/2;sn.position.set(0,.6,1.76);[-1,1].forEach(s=>{const t=add(new T.Mesh(new T.ConeGeometry(.04,.3,5),std(0xf2ecd8)),g);t.position.set(s*.16,.6,1.6);t.rotation.set(-.6,0,s*.4);const e=add(new T.Mesh(new T.ConeGeometry(.12,.25,4),hide),g);e.position.set(s*.25,1.1,1);for(const z of [-.6,.6]){const l=add(new T.Mesh(new T.CylinderGeometry(.08,.07,.5,6),hide),g);l.position.set(s*.35,.25,z)}});const mane=add(new T.Mesh(new T.BoxGeometry(.12,.2,1.4),std(0x2e241c)),g);mane.position.set(0,1.3,.1);FX.boar=g;hs(['boar'],4,-5,'멧돼지',g)}
  digSpot('jungle',2,3);seekSpot('jungle',-8.5,3,'bush');campSpot('jungle',-2.5,4.5);herbSpot('jungle',5,4.5)},
 hill(){
  for(let i=0;i<10;i++)rock((rz()-.5)*18,(rz()-.5)*12,.4+rz()*.7);for(let i=0;i<16;i++)tuft((rz()-.5)*20,(rz()-.5)*12);
  {const g=grp(0,-3.5);for(let i=0;i<5;i++){const s=add(new T.Mesh(new T.DodecahedronGeometry(.4-i*.06,0),rockM[i%3]),g);s.position.y=.3+i*.45}hs(['scout'],0,-3.5,'전망 돌탑',g)}
  {const g=grp(-5,-.5);const n=add(new T.Mesh(new T.TorusGeometry(.4,.15,5,10),std(0x8a6a42)),g);n.rotation.x=Math.PI/2;n.position.y=.2;for(let i=0;i<Math.min(3,S.birdEggs);i++){const e=add(new T.Mesh(new T.SphereGeometry(.1,6,5),std(0xf2ecd8)),g);e.position.set((i-1)*.15,.25,0)}hs(['bird'],-5,-.5,'새 둥지',g)}
  {const g=grp(5,-1.5);bushIn(g,.5);hs(['huntH'],5,-1.5,'새 떼',g)}
  digSpot('hill',4.5,3);seekSpot('hill',-6,3,'rock');campSpot('hill',1,4);springSpot('hill',-8,-3);herbSpot('hill',8,1)},
 stream(){
  {const N=40,pos=[],idx=[];for(let i=0;i<=N;i++){const x=-18+i*36/N,z=-2+x*.45;[[0,1],[0,-1]].forEach(([,s])=>pos.push(x,-.15,z+s*1.1))}for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();FX.stream=add(new T.Mesh(g,new T.MeshStandardMaterial({color:0x4cb6d8,roughness:.1,side:T.DoubleSide,transparent:true,opacity:.85})),null,{cast:false})}
  for(let i=0;i<12;i++){const x=(rz()-.5)*30;rock(x,-2+x*.45+(rz()<.5?1.6:-1.6),.25+rz()*.3)}
  [[-11,-6],[-5,-7],[3,-6.5],[10,-5],[-13,3],[12,4]].forEach(([x,z])=>tree(x,z,.8+rz()*.4));for(let i=0;i<10;i++)bush((rz()-.5)*28,3+rz()*4,.4+rz()*.3);
  {const g=grp(-2,-.6);const r=add(new T.Mesh(new T.RingGeometry(.4,.55,14),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6})),g,{cast:false});r.rotation.x=-Math.PI/2;r.position.y=.05;hs(['drawS'],-2,-.6,'개울물',g)}
  {const g=grp(3.5,0);const m=add(new T.Mesh(new T.SphereGeometry(.9,8,5,0,6.28,0,1.2),std(0x8a5a3a)),g);m.scale.y=.35;hs(['clay'],3.5,0,'진흙 둑',g)}
  if(S.bamboo==='stream'){const g=grp(-8,3);for(let i=0;i<10;i++){const h=3+rz()*2;const c=add(new T.Mesh(new T.CylinderGeometry(.08,.09,h,6),std(0x8fbf4a)),g);c.position.set((rz()-.5)*1.6,h/2,(rz()-.5)*1.6)}hs(['bambooS'],-8,3,'대나무',g)}
  seekSpot('stream',7,3.5,'bush');campSpot('stream',-3,4.5);herbSpot('stream',9,-1)},
 cave(){
  if(!S.caveOwned){
   for(let i=0;i<16;i++){const a=Math.PI*(i/15);const x=Math.cos(a)*10,z=-7-Math.sin(a)*2.5;rock(x,z,2.2+rz()*1.3)}
   for(let i=0;i<7;i++)rock((rz()-.5)*7,-10-rz()*2,2.8,rockM[2]);
   {const m=new T.Mesh(new T.CircleGeometry(2.4,16,0,Math.PI),new T.MeshBasicMaterial({color:0x080808}));at(m,0,-7.2);ZG.add(m)}
   for(let i=0;i<9;i++){const z=6-i*1.35,x=Math.sin(i*.9)*1.2;const st=add(new T.Mesh(new T.CylinderGeometry(.5+rz()*.15,.55,.12,7),rockM[i%3]));at(st,x,z,.02)}
   [[-3,2],[3,0],[-2.5,-3],[2.8,-4]].forEach(([x,z])=>bush(x,z,.6));for(let i=0;i<8;i++)tuft((rz()-.5)*14,(rz()-.2)*10);
   {const g=grp(0,-5.6);g.scale.setScalar(1.7);const sk=std(0x5e6a3a),bl=std(0x3e4a26);const bd=add(new T.Mesh(new T.SphereGeometry(.45,12,9),sk),g);bd.position.y=.35;bd.scale.set(1,.6,2.2);
    const hd=add(new T.Mesh(new T.SphereGeometry(.3,10,8),sk),g);hd.position.set(0,.4,1.15);hd.scale.set(.9,.6,1.4);
    const tl=add(new T.Mesh(new T.ConeGeometry(.25,2.2,8),bl),g);tl.rotation.x=-Math.PI/2;tl.position.set(0,.3,-1.9);
    [-1,1].forEach(s=>{for(const z of [.55,-.55]){const l=add(new T.Mesh(new T.CylinderGeometry(.08,.06,.5,6),bl),g);l.position.set(s*.45,.18,z);l.rotation.z=s*1}const e=add(new T.Mesh(new T.SphereGeometry(.05,6,5),new T.MeshBasicMaterial({color:0xffd23a})),g);e.position.set(s*.14,.5,1.3)});
    const tg=add(new T.Mesh(new T.ConeGeometry(.03,.4,4),std(0xd9534a)),g);tg.rotation.x=Math.PI/2;tg.position.set(0,.36,1.7);FX.tongue=tg;FX.lizard=g;hs(['peek','drive'],0,-5.6,'왕도마뱀',g)}
   return}
  for(let i=0;i<22;i++){const a=Math.PI*(i/21);const x=Math.cos(a)*11,z=-2-Math.sin(a)*8;rock(x,z,2.4+rz()*1.4,rockM[i%3])}
  for(let i=0;i<10;i++){const s2=add(new T.Mesh(new T.ConeGeometry(.25,1.2+rz(),5),rockM[1]));s2.position.set((rz()-.5)*16,5+rz()*1.5,-6-rz()*4);s2.rotation.x=Math.PI}
  for(let i=0;i<6;i++){const s2=add(new T.Mesh(new T.ConeGeometry(.3,.8+rz()*.8,5),rockM[0]));at(s2,(rz()-.5)*14,-6-rz()*3,.4)}
  {const l=new T.PointLight(0xffc27a,.8,30,2);l.position.set(0,4,-3);ZG.add(l)}
  {const g=grp(2.5,-2.5);const m=add(new T.Mesh(new T.BoxGeometry(1.8,.2,1),std(0x8a8070)),g);m.position.y=.1;hs(['caveRest'],2.5,-2.5,'서늘한 바닥',g)}
  springSpot('cave',-4,-3);seekSpot('cave',-3,1,'rock');campSpot('cave',3,3);if(S.camp&&S.camp!=='cave'){const g=grp(-1,4);for(let i=0;i<3;i++){const b=add(new T.Mesh(new T.BoxGeometry(.5,.4,.4),std(0x8a6a42)),g);b.position.set(i*.55-.5,.2,0)}hs(['moveCave'],-1,4,'이삿짐 자리',g)}},
 lagoon(){
  for(let i=0;i<16;i++){const a=rz()*6.28,r=rz()*5.5;const x=Math.cos(a)*r,z=-3+Math.sin(a)*r/1.2;const m=add(new T.Mesh(new T.DodecahedronGeometry(.2+rz()*.25,0),std([0xff7a8a,0xffb26b,0xd97ad9][i%3])));at(m,x,z,.05)}
  [[-11,-3],[11,-2],[-12,3],[12,4],[-8,-9],[8,-9]].forEach(([x,z])=>palm(x,z,5+rz(),.5,0));
  {const g=grp(0,-3);for(let i=0;i<4;i++){const f=add(new T.Mesh(new T.ConeGeometry(.15,.6,4),new T.MeshBasicMaterial({color:0x123a4a,transparent:true,opacity:.6})),g);f.rotation.z=Math.PI/2;f.position.set((rz()-.5)*3,-.3,(rz()-.5)*2)}FX.fish=g;hs(['fishL'],0,-3,'물고기 그림자',g)}
  {const g=grp(-5.5,1.5);for(let i=0;i<8;i++){const s=add(new T.Mesh(new T.SphereGeometry(.09,6,4,0,6.28,0,1.4),std(0xf2e6d8)),g);s.position.set((rz()-.5)*1.4,.02,(rz()-.5)*1);s.scale.y=.5}hs(['clamL'],-5.5,1.5,'얕은 물',g)}
  seekSpot('lagoon',6.5,2.5,'mound');campSpot('lagoon',-2,5);herbSpot('lagoon',8,5)}
};
function disposeZ(){FX.rabbit=null;FX.boar=null;FX.lizard=null;if(!ZG)return;ZG.traverse(o=>{if(o.geometry&&o.geometry!==frond)o.geometry.dispose()});scene.remove(ZG);HOT.forEach(h=>h.lbl&&h.lbl.remove());HOT=[];FX={flames:[],smoke:[],fireL:null,sway:[],sparks:[],catches:[]}}
function buildZone(){
  if(!HAS3D||!S)return;disposeZ();ZG=new T.Group();scene.add(ZG);
  if(!G.seed)G.seed=Math.floor(Math.random()*1e9);rz=seeded(G.seed+S.zone.length*977+S.zone.charCodeAt(0)*131);
  const g=new T.PlaneGeometry(80,60,100,75);g.rotateX(-Math.PI/2);const p=g.attributes.position,col=[];const[c0,c1]=ZGROUND[S.zone].map(c=>C(c));const tmp=new T.Color(),wet=C(0xc9ad74),deep=C(0x2c8a92);
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)-8;p.setZ(i,z);const h=zh(x,z);p.setY(i,h);
    if(h<-.2)tmp.copy(wet).lerp(deep,Math.min(1,(-h-.2)/2));else if(h<.25&&['beach','rocks','lagoon'].includes(S.zone))tmp.copy(wet);else tmp.copy(c0).lerp(c1,(Math.sin(x*.7)*Math.cos(z*.6)+1)*.25+rz()*.15);
    if(S.zone==='hill'&&h<1.5&&h>-.2)tmp.lerp(C(0xe2c283),Math.min(1,(1.5-h)/1.5));
    tmp.offsetHSL(0,0,(rz()-.5)*.04);col.push(tmp.r,tmp.g,tmp.b)}
  g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
  FX.ground=add(new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1})),null,{cast:false});
  water.visible=['beach','rocks','lagoon','dune','hill'].includes(S.zone);
  BUILD[S.zone]();plantSpot(S.zone);
  if(S.camp===S.zone){const cp=CAMPPOS[S.zone];buildCamp(cp[0],cp[1])}
  buildSigns();
  HOT.forEach(h=>{if(!h.label||!h.show)return;const e=document.createElement('span');e.className='lbl'+(h.sign?' sign':'')+(h.catchy?' catchy':'');e.textContent=h.sign?h.label:lbL(h.label);e.addEventListener('click',ev=>{ev.stopPropagation();onHot(h,ev.clientX,ev.clientY)});$('game').appendChild(e);h.lbl=e});
  $('ztitle').textContent=znL(S.zone)+(S.camp===S.zone?tx(' · 야영지',' · Camp'):'');
}
const CAMPPOS={beach:[3,3.5],grove:[.5,2.5],dune:[4,3],rocks:[2,4],jungle:[-2.5,4.5],hill:[1,4],stream:[-3,4.5],cave:[3,3],lagoon:[-2,5]};
const PCQ=matchMedia('(min-width:601px) and (pointer:fine)');function isPC(){return PCQ.matches}
PCQ.addEventListener&&PCQ.addEventListener('change',()=>{try{if(S&&S.started&&!busy)buildZone()}catch(e){}});
function shoreOf(p){const a0=Math.atan2(-p[0]*.3,1);for(let r=.6;r<9;r+=.3)for(let k=0;k<16;k++){const a=a0+(k%2?1:-1)*Math.ceil(k/2)*Math.PI/8,x=p[0]+Math.sin(a)*r,z=p[1]+Math.cos(a)*r;if(zh(x,z)>.08){const x2=p[0]+Math.sin(a)*(r+.35),z2=p[1]+Math.cos(a)*(r+.35);return[x2,z2]}}return p}
function spotOf(id){const h=HOT.find(h=>h.ids.includes(id));return h?h.pos:null}
async function travel(z){
  if(z===S.zone)return;const f=$('fade');f.classList.add('on');for(let i=0;i<4;i++){sfx('step');await wait(110)}
  WID++;S.walking=false;S.zone=z;S.pos=[0,7];S.face=0;buildZone();save();await wait(150);f.classList.remove('on');sfx(z==='beach'||z==='lagoon'||z==='rocks'?'splash':'rustle');render();
}
let WID=0;function walk(to){const id=++WID;return new Promise(res=>{const from=[...S.pos];const d=Math.hypot(to[0]-from[0],to[1]-from[1]);const dur=350+d*190;const t0=performance.now();let ls=0;
  S.walking=true;if(d>.1)S.face=Math.atan2(to[0]-from[0],to[1]-from[1]);
  (function st(n){if(id!==WID)return res();const k=Math.min(1,(n-t0)/dur);const e=k<.5?2*k*k:1-(-2*k+2)**2/2;S.pos=[from[0]+(to[0]-from[0])*e,from[1]+(to[1]-from[1])*e];if(n-ls>300){sfx('step');ls=n}if(k<1)requestAnimationFrame(st);else{S.walking=false;res()}})(t0)})}
function fadeNight(){return new Promise(res=>{sfx('sleep');const t0=performance.now();(function f(n){const k=(n-t0)/3200;S.dark=k<.5?k*2:2-k*2;if(k<1)requestAnimationFrame(f);else{S.dark=0;sfx('morning');res()}})(t0)})}
function size(){if(!HAS3D)return;const w=cv.clientWidth||1,h=cv.clientHeight||1;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();dist=w/h<.8?42:25;if(w/h<.8)pitch=.72}
new ResizeObserver(size).observe($('game'));
/* 클릭 · 끌기 */
let MARK=null;
function showMark(p){if(!MARK){MARK=new T.Mesh(new T.RingGeometry(.3,.48,28),new T.MeshBasicMaterial({color:0xffd23a,transparent:true,depthWrite:false}));MARK.rotation.x=-Math.PI/2;scene.add(MARK)}
  const t0=performance.now(),id=(MARK.userData.id||0)+1;MARK.userData.id=id;MARK.position.set(p[0],Math.max(zh(p[0],p[1]),-.5)+.06,p[1]);MARK.visible=true;
  (function f(n){if(MARK.userData.id!==id)return;const k=(n-t0)/800;MARK.scale.setScalar(1+k*.8);MARK.material.opacity=Math.max(0,1-k);if(k<1)requestAnimationFrame(f);else MARK.visible=false})(t0)}
if(HAS3D){const rc=new T.Raycaster(),mv=new T.Vector2();let down=null,ptr=new Map(),pinch=0;
 /* 빈 땅을 누르면 그곳으로 걸어간다 */
 const tapGround=(cx,cy)=>{if(!S||!S.started||S.over||busy||!FX.ground)return;const r=cv.getBoundingClientRect();mv.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);rc.setFromCamera(mv,cam);
   const hit=rc.intersectObject(FX.ground)[0];if(!hit)return;let p=[Math.max(-18,Math.min(18,hit.point.x)),Math.max(-12,Math.min(10,hit.point.z))];if(zh(p[0],p[1])<-.3)p=shoreOf(p);
   showMark(p);walk(p).then(()=>{if(!busy)save()})};
 const pick=(cx,cy)=>{const r=cv.getBoundingClientRect();mv.set((cx-r.left)/r.width*2-1,-(cy-r.top)/r.height*2+1);rc.setFromCamera(mv,cam);const hits=rc.intersectObjects(HOT.map(h=>h.obj),true);for(const h of hits){let o=h.object;while(o&&o.userData.hs===undefined)o=o.parent;if(o)return HOT[o.userData.hs]}return null};
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);down={x:e.clientX,y:e.clientY,moved:0}});
 cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)){const h=pick(e.clientX,e.clientY);cv.style.cursor=h?'pointer':'grab';return}const[px,py]=ptr.get(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(down)down.moved+=Math.abs(e.clientX-px)+Math.abs(e.clientY-py);
   if(ptr.size===1){yaw=Math.max(-.7,Math.min(.7,yaw-(e.clientX-px)*.005));pitch=Math.max(.3,Math.min(1.1,pitch+(e.clientY-py)*.003))}
   else if(ptr.size===2){const[a,b]=[...ptr.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)dist=Math.max(12,Math.min(40,dist*pinch/d));pinch=d}});
 const up=e=>{ptr.delete(e.pointerId);if(ptr.size<2)pinch=0;if(down&&down.moved<8&&e.type==='pointerup'){const h=pick(e.clientX,e.clientY);if(h)onHot(h,e.clientX,e.clientY);else{closePop();tapGround(e.clientX,e.clientY)}}down=null};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 cv.addEventListener('wheel',e=>{e.preventDefault();dist=Math.max(12,Math.min(40,dist*(1+e.deltaY*.001)))},{passive:false})}
/* 매 프레임 */
const ENV=[{sky:0xbfe2ee,sun:0xffd9a8,i:.85,h:.45,p:[24,14,10]},{sky:0x7cc8ee,sun:0xffffff,i:1.05,h:.5,p:[10,30,14]},{sky:0x92d0e6,sun:0xfff0d0,i:.95,h:.48,p:[-20,24,10]},{sky:0xf0a375,sun:0xff9a5a,i:.8,h:.42,p:[-30,9,6]}];
const NIGHT={sky:0x0b1730,sun:0x8fa8ff,i:.22,h:.13,p:[10,28,-20]};
const tc=HAS3D?new THREE.Color():null,tc2=HAS3D?new THREE.Color():null,v3=HAS3D?new THREE.Vector3():null;v3b=HAS3D?new THREE.Vector3():null;
function frame(now){
  requestAnimationFrame(frame);if(!S||!HAS3D||!ZG||document.querySelector('.mg'))return;const t=now*.001;
  const cave=S.zone==='cave'&&S.caveOwned,E=ENV[Math.min(S.slot,3)],nf=Math.min(1,S.dark*1.15),rn=rainy()?1:0;
  tc.set(E.sky).lerp(tc2.set(0x7d8f99),rn*.55).lerp(tc2.set(NIGHT.sky),nf);env.sky.lerp(tc,.04);scene.background.copy(env.sky);scene.fog.color.copy(env.sky);
  tc.set(E.sun).lerp(tc2.set(NIGHT.sun),nf);env.sunC.lerp(tc,.04);sun.color.copy(env.sunC);
  const si=(E.i*(1-rn*.5)*(cave?.6:1))*(1-nf)+NIGHT.i*nf;env.sunI+=(si-env.sunI)*.04;sun.intensity=env.sunI;
  const hi=E.h*(1-nf)+NIGHT.h*nf;env.hemiI+=(hi-env.hemiI)*.04;hemi.intensity=env.hemiI;
  const sp=E.p.map((v,i)=>v*(1-nf)+NIGHT.p[i]*nf);sun.position.lerp(v3.set(sp[0],sp[1],sp[2]),.04);sun.target.position.set(0,0,0);
  env.night+=((Math.min(S.slot,3)===3?.35:0)+nf-env.night)*.04;stars.material.opacity=Math.max(0,env.night-.2)*(1-rn);
  if(water.visible){const wp=water.geometry.attributes.position;for(let i=0;i<wp.count;i++){const x=wbase[i*3],z=wbase[i*3+2];wp.setY(i,.12*Math.sin(x*.32+t*1.1)+.1*Math.cos(z*.37+t*.8)+.05*Math.sin((x+z)*.9+t*2))}wp.needsUpdate=true;water.geometry.computeVertexNormals();water.material.color.set(0x1d9fb2).lerp(tc2.set(0x0c2a45),nf*.8)}
  (FX.catches||[]).forEach((c,i)=>{c.b.rotation.y=Math.sin(t*6+i)*.5;c.b.position.y=Math.abs(Math.sin(t*5+i))*.15;const s=1+.25*Math.sin(t*6);c.ex.scale.setScalar(s);c.ex2.scale.setScalar(s);c.ex.position.y=1.5+Math.sin(t*3)*.12;c.ex2.position.y=2+Math.sin(t*3)*.12});
  FX.sway.forEach(p=>{p.o.rotation.z=Math.sin(t*(rn?1.8:.9)+p.ph)*(rn?.12:.05)});
  FX.sparks.forEach(m=>{m.rotation.y=t*2;m.position.y+=Math.sin(t*3)*.004});
  if(FX.rabbit){FX.rabbit.visible=(S.rabbits??5)>0;const k=(t*.9)%4;FX.rabbit.position.x=-6.2+Math.sin(t*.4)*.7;FX.rabbit.position.y=zh(FX.rabbit.position.x,4.5)+Math.max(0,Math.sin(t*6))*.25;FX.rabbit.rotation.y=Math.cos(t*.4)>0?Math.PI/2:-Math.PI/2}
  if(FX.lizard){FX.lizard.rotation.y=Math.sin(t*.7)*.25;FX.tongue.visible=Math.sin(t*5)>.3}
  if(FX.boar){FX.boar.position.x=4+Math.sin(t*.25)*2.5;FX.boar.rotation.y=Math.cos(t*.25)>0?Math.PI/2+.3:-Math.PI/2-.3}
  if(FX.fish)FX.fish.children.forEach((f,i)=>{f.position.x=Math.sin(t*.6+i*1.7)*1.6;f.position.z=Math.cos(t*.5+i)*1.1;f.rotation.y=t*.6+i});
  const on=S.fire>0;FX.flames.forEach((f,i)=>{f.visible=on;const k=(S.fire<1.5?.6:1)*(1+.22*Math.sin(t*13+i*2)+.12*Math.sin(t*23+i));f.scale.set(1,k,1);f.rotation.y=t*(i+1)});
  if(FX.fireL)FX.fireL.intensity=on?(2.2+.6*Math.sin(t*17)+.4*Math.sin(t*29))*(.4+env.night):0;
  FX.smoke.forEach((s,i)=>{s.visible=on;const k=(t*.25+i/FX.smoke.length)%1;s.position.set(Math.sin(k*5+i)*.3,1+k*4,Math.cos(k*4+i)*.2);s.scale.setScalar(.5+k*2);s.material.opacity=.3*(1-k)});
  rain.visible=!!rn&&!cave;if(rain.visible){const rp=rain.geometry.attributes.position;for(let i=0;i<rp.count;i+=2){let y=rp.getY(i)-.9;if(y<0)y+=26;rp.setY(i,y);rp.setY(i+1,y-.7)}rp.needsUpdate=true}
  const[x,z]=S.pos,gy=Math.max(zh(x,z),-.55);man.position.set(x,gy,z);
  man.rotation.y+=(((S.face||0)-man.rotation.y+Math.PI*3)%(Math.PI*2)-Math.PI)*.15;
  const k=S.anim?S.anim.k:'',e=S.anim?now-S.anim.t0:0;
  {const vs=has('vest');parts.shirt.color.setHex(vs?0x8a5a34:0xf0bf96);parts.shirtX.forEach(o=>o.visible=vs);parts.navel.visible=!vs;
   /* 표정·안색·말풍선 */
   const CD=S.cond||{},nc=Object.keys(CD).length,tp=S.temp||36.8;
   let sc=(S.hunger+S.thirst+S.energy+S.health+S.morale)/5-nc*12-(S.sick>0?15:0)-(tp>=38.5||tp<=35.5?12:0);
   const md=Math.max(-1,Math.min(1,(sc-50)/35)),mo=parts.mouth;
   mo.rotation.z=md>=0?Math.PI:0;mo.scale.set(1+.3*Math.max(0,md),Math.max(.15,Math.abs(md)),1);mo.position.y=md>=0?-.15:-.19;
   parts.brows.forEach(b=>{const s=b.userData.s;b.rotation.z=-s*.12*Math.max(0,md)+s*.4*Math.max(0,-md);b.position.y=.13+Math.max(0,-md)*.025});
   const blink=(t%3.7)<.12,tired=S.energy<35?.35+S.energy/35*.65:1,ek=k==='rest'?.08:blink?.08:tired;
   parts.eyes.forEach((o,i)=>{o.scale.y=(i%2?1:1.15)*ek});
   const fc=parts.face.color.setHex(0xf0bf96);
   if(tp>=37.6)fc.lerp(tc2.set(0xff4a3a),Math.min(.65,(tp-37.6)/1.8));else if(tp<=36.2)fc.lerp(tc2.set(0x7fa8ff),Math.min(.6,(36.2-tp)/1.4));
   if(S.sick>0)fc.lerp(tc2.set(0xa9cf7a),.35);if(S.health<30)fc.lerp(tc2.set(0xe8e2dc),.3);
   const hotS=tp>=37.8||(S.weather==='hot'&&S.hour>=11&&S.hour<15&&!shade());parts.sweat.visible=hotS;if(hotS){const p=(t*.8)%1;parts.sweat.position.set(.32,.15-p*.45,.3);parts.sweat.material.opacity=.9*(1-p)}
   if(tp<=35.5)man.position.x+=Math.sin(t*55)*.025;
   let MB=document.getElementById('moodB');if(!MB){MB=document.createElement('div');MB.id='moodB';MB.style.cssText='position:absolute;left:0;top:0;background:#fff;border-radius:14px;padding:1px 7px;font-size:18px;line-height:1.5;pointer-events:none;z-index:2;box-shadow:0 2px 8px #0004;transition:opacity .3s';$('game').appendChild(MB)}
   const IC=[S.thirst<25&&'💧',S.hunger<25&&'🍖',S.energy<20&&'💤',tp>=38.5&&'🤒',tp<=35.5&&'🥶',S.sick>0&&'🤢',CD.snake&&'🐍',(CD.cut||CD.infect)&&'🩸',S.health<30&&'💔'].filter(Boolean);
   if(!IC.length&&md>.8)IC.push('🎵');
   if(IC.length&&!S.over){MB.textContent=IC[Math.floor(t/1.6)%IC.length];v3.set(man.position.x,man.position.y+2.5+Math.sin(t*2.5)*.08,man.position.z).project(cam);MB.style.transform=`translate(-50%,-100%) translate(${(v3.x+1)/2*cv.clientWidth}px,${(1-v3.y)/2*cv.clientHeight}px)`;MB.style.opacity=IC[0]==='🎵'?.75:1}else MB.style.opacity=0;const ft=has('boots')||has('moc')?'boots':has('sandal')?'sandal':'bare';for(const k in parts.feet)parts.feet[k].forEach(o=>o.visible=k===ft);const bp=has('backpack');parts.pack.visible=bp;parts.straps.forEach(o=>o.visible=bp);parts.hat.visible=has('hat')}
  let lL=0,lR=0,aL=0,aR=0,aRz=0,bend=0,dy=0;tool.visible=has('axe');bowStick.visible=false;parts.rod.visible=false;parts.line.visible=false;parts.bob.visible=false;parts.rip.visible=false;let rodX=0;
  if(S.walking){const s=Math.sin(t*7);lL=s*.55;lR=-s*.55;aL=-s*.45;aR=s*.45;dy=Math.abs(Math.cos(t*7))*.05}
  else if(k==='chop'){const s=Math.sin(e*.014);aR=aL=-1.4+s*1.5;bend=.15+s*.1;tool.visible=true}
  else if(k==='dig'){const s=Math.sin(e*.016);bend=.5+s*.15;aR=aL=-1.1+s*.6;tool.visible=true;tool.rotation.x=-.9}
  else if(k==='rub'){dy=-.55;lL=lR=-1.4;bend=.35;aL=-1;aR=-1.1;aRz=Math.sin(e*.03)*.6;bowStick.visible=true;bowStick.position.x=Math.sin(e*.03)*.35;stickTop.rotation.y=e*.05}
  else if(k==='climb'){const p=Math.min(1,e/600)*(e<1100?1:Math.max(0,1-(e-1100)/350));dy=p*3.2;const s=Math.sin(e*.02);aL=-2.6+s*.3;aR=-2.6-s*.3;lL=-.6+s*.4;lR=-.6-s*.4}
  else if(k==='search'||k==='craft'){const s=Math.sin(e*.012);bend=.55;aL=-.9+s*.3;aR=-.9-s*.3;lL=-.25;lR=.15}
  else if(k==='fish'){const tg=S.anim.tgt||[x,z-2];tool.visible=false;
    if(has('rod')){parts.rod.visible=true;parts.pole.visible=true;parts.spTip.visible=false;rodX=-1.25;
      const cast=Math.min(1,e/700),tug=e>1500&&e<2100?Math.sin((e-1500)*.02):0,lift=e>2100?Math.min(1,(e-2100)/300):0;
      aR=-1.9+cast*1.1-tug*.25-lift*.5;aL=-.7+cast*.1;bend=.05;
      if(cast>=1){man.updateMatrixWorld(true);const tp=parts.tip.getWorldPosition(v3b);
        const by=Math.max(zh(tg[0],tg[1]),-.1)+.02+Math.sin(t*3)*.03-(tug>0?.18*Math.abs(tug):0)+lift*.4,bx=tg[0],bz=tg[1];
        parts.bob.visible=true;parts.bob.position.set(bx,by,bz);parts.rip.visible=true;parts.rip.position.set(bx,Math.max(zh(bx,bz),-.1)+.03,bz);const rs=1+((e*.0015)%1)*2.5;parts.rip.scale.setScalar(rs);parts.rip.material.opacity=.5*(1-((e*.0015)%1));
        const pa=parts.line.geometry.attributes.position;for(let i=0;i<12;i++){const u=i/11,sag=(1-lift)*(tug?.1:.55)*Math.sin(u*Math.PI);pa.setXYZ(i,tp.x+(bx-tp.x)*u,tp.y+(by-tp.y)*u-sag,tp.z+(bz-tp.z)*u)}pa.needsUpdate=true;parts.line.visible=true}
    }else if(has('spear')||has('bspear')){parts.rod.visible=true;parts.pole.visible=true;parts.spTip.visible=true;const s=e%900<180?1:0;aR=aL=-1.1+s*.5;bend=.35+s*.2;lL=-.2;lR=.25}
    else{const s=Math.sin(e*.012);bend=.6;aL=-.9+s*.4;aR=-.9-s*.4;lL=-.3;lR=.2}}
  else if(k==='rest'){dy=-.55;lL=lR=-1.5;aL=aR=-.2}
  if(!k&&!S.walking){aL=Math.sin(t*1.5)*.04;aR=has('axe')?-.35:-aL;if(S.sick>0||Object.keys(S.cond).length)bend=.2}
  if(k!=='dig')tool.rotation.x=0;parts.rod.rotation.x+=(rodX-parts.rod.rotation.x)*.3;
  parts.lL.rotation.x+=(lL-parts.lL.rotation.x)*.25;parts.lR.rotation.x+=(lR-parts.lR.rotation.x)*.25;
  parts.aL.rotation.x+=(aL-parts.aL.rotation.x)*.35;parts.aR.rotation.x+=(aR-parts.aR.rotation.x)*.35;parts.aR.rotation.z+=(aRz-parts.aR.rotation.z)*.35;
  parts.up.rotation.x+=(bend-parts.up.rotation.x)*.25;man.position.y+=dy;pcTick(t,k,e);
  const tx=x*.25,tz=z*.15;cam.position.set(tx+Math.sin(yaw)*Math.cos(pitch)*dist,Math.sin(pitch)*dist,tz+3+Math.cos(yaw)*Math.cos(pitch)*dist);cam.lookAt(tx,.5,tz-1.5);
  ren.render(scene,cam);
  const W=cv.clientWidth,H=cv.clientHeight;HOT.forEach(h=>{if(!h.lbl)return;v3.set(h.pos[0],zh(h.pos[0],h.pos[1]-1.2)+(h.sign?2.9:1.6),h.pos[1]-1.2).project(cam);let px=(v3.x+1)/2*W,py=(1-v3.y)/2*H;if(h.sign){px=Math.max(56,Math.min(W-56,px));py=Math.max(96,Math.min(H-180,py))}h.lbl.style.transform=`translate(-50%,-50%) translate(${px}px,${py}px)`;h.lbl.style.opacity=v3.z<1&&(h.sign||Math.abs(v3.x)<1.05&&Math.abs(v3.y)<1.05)?1:0})
}

setInterval(()=>{if(S&&S.fire>0&&!S.over&&R()<.6)sfx('crackle')},260);

/* ---------- CrazyGames SDK: 게임플레이 훅 ---------- */
function cgPlayingNow(){
  if(!S||!S.started||S.over)return false;
  try{if(!$('ov').hidden)return false;if(!$('sheet').hidden||!$('sheet2').hidden)return false}catch(e){}
  return true;
}
function cgSync(){const CG=window.NanpaCG;if(CG&&CG.setPlaying)CG.setPlaying(cgPlayingNow())}
(function(){
  const CG=window.NanpaCG;if(!CG)return;
  CG.onMuteChange=function(){cgApplyGain();try{musicTick()}catch(e){}};
  CG.game={end:end,revive:reviveNow,deathBox:deathBox,newIsland:function(){newGame();S.started=true;buildZone();render();save()},debug:function(){return {ac:AC?AC.state:'none',gain:master?master.gain.value:null,muted:muted,muteAudio:cgMutedNow(),mus:MUS.ctx?MUS.ctx.state:'none',musGain:MUS.out?MUS.out.gain.value:null,musOn:MUS.on,musVol:MUS.vol,want:MUS.want,cur:MUS.cur}}};
  try{const obs=new MutationObserver(function(){cgSync()});['ov','sheet','sheet2'].forEach(function(id){const el=$(id);if(el)obs.observe(el,{attributes:true,attributeFilter:['hidden']})})}catch(e){}
})();
newGame();buildZone();render();requestAnimationFrame(frame);if(!HAS3D)$('game').insertAdjacentHTML('beforeend',(LANG==='en'?'<p class="no3d">The 3D view couldn\'t load. You can keep playing with the \'To do\' button below.</p>':'<p class="no3d">3D 화면을 불러오지 못했다. 아래 \'할 일\' 버튼으로 계속할 수 있다.</p>'));
staticText();showStart();cgSync();
}
