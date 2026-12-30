(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const AC='\u0301',bare=s=>s.split(AC).join('');
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent),installed=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;

/* ---------- lưu tiến độ trong máy ---------- */
const K='nga-v1',day=()=>{const d=new Date;return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let G={done:{},said:{},days:{},cur:null,sex:'m',ph:1,vi:1,noinst:0};
try{Object.assign(G,JSON.parse(localStorage.getItem(K)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(G))}catch(e){}};

/* ---------- phiên âm kiểu Việt, sinh tự động từ câu có dấu nhấn ---------- */
const EXC={'что':'што','конечно':'коне\u0301шно','здравствуй':'здра\u0301ствуй','здравствуйте':'здра\u0301ствуйте','сегодня':'сево\u0301дня','счастья':'ща\u0301стья','лучшего':'лу\u0301тшево','пожалуйста':'пожа\u0301луста','солнце':'со\u0301нце','счёт':'щёт','по':'па','до':'да','со':'са','во':'ва'};
const VO='аеёиоуыэюя',PAIR={б:'п',в:'ф',г:'к',д:'т',ж:'ш',з:'с'},BACK={п:'б',к:'г',т:'д',ш:'ж',с:'з'},VL='пфктшсхцчщ';
const CO={б:'b',в:'v',г:'g',д:'đ',ж:'zh',з:'z',й:'y',к:'k',л:'l',м:'m',н:'n',п:'p',р:'r',с:'s',т:'t',ф:'f',х:'kh',ц:'ts',ч:'ch',ш:'sh',щ:'shh'};
function phw(w){if(w==='по'||w==='до')return w==='по'?'pa':'đa';
 const key=bare(w);w=EXC[key]||w;
 if(!/^(не)?мног/.test(key))w=w.replace(/([ое]\u0301?)го(\u0301?)$/,'$1во$2');
 w=w.replace(/ться$|тся$/,'ца');
 const a=[];for(const c of w)c===AC?a[a.length-1].s=1:a.push({c,s:c==='ё'});
 const nv=a.filter(x=>VO.includes(x.c)).length;
 for(let i=a.length-1;i>=0;i--){const x=a[i];if(!CO[x.c])continue;let j=i+1;while(a[j]&&'ьъ'.includes(a[j].c))j++;const n=a[j]?.c;
  if(x.c==='с'&&n==='ш')x.c='ш';if(PAIR[x.c]&&(!n||VL.includes(n)))x.c=PAIR[x.c];else if(BACK[x.c]&&'бгджз'.includes(n||'-'))x.c=BACK[x.c]}
 const si=a.findIndex(x=>x.s);let out=[],cur='',curS=0;
 const snd=(x,i)=>{const p=a[i-1]?.c,start=!p||VO.includes(p)||'ьъ'.includes(p),hard='жшц'.includes(p||'-');
  if(!x.s&&nv>1){if(x.c==='о')return'a';if(x.c==='е')return start?'yi':hard?'ư':'i';if(x.c==='я')return i===a.length-1?(start?'ya':'ia'):start?'yi':'i'}
  switch(x.c){case'а':return'a';case'о':return'ô';case'у':return'u';case'э':return'e';case'ы':return'ư';case'и':return hard?'ư':'i';
   case'е':return start?'ye':'e';case'ё':return start?'yo':hard||'чщ'.includes(p)?'o':'io';case'ю':return start?'yu':'чщ'.includes(p)?'u':'iu';case'я':return start?'ya':'чщ'.includes(p)?'a':'ia'}};
 for(let i=0;i<a.length;i++){const x=a[i];
  if(VO.includes(x.c)){cur+=snd(x,i);curS=x.s;let j=i+1,cs=[];while(j<a.length&&!VO.includes(a[j].c))cs.push(a[j++]);
   if(j===a.length){cur+=cs.map(c=>CO[c.c]||'').join('');out.push([cur,curS]);cur='';break}
   let keep=cs.filter(c=>CO[c.c]).length>1?1:0;if(!keep&&cs[0]?.c==='й')keep=1;
   while(keep&&cs[keep]&&'ьъ'.includes(cs[keep].c))keep++;
   cur+=cs.slice(0,keep).map(c=>CO[c.c]||'').join('');out.push([cur,curS]);cur=cs.slice(keep).map(c=>CO[c.c]||'').join('');curS=0;i=j-1}
  else cur+=CO[x.c]||''}
 if(cur)out.push([cur,0]);
 return out.map(([t,s])=>s?t.toUpperCase():t).join('-')}
function phon(s){s=s.toLowerCase().replace(/(^|[\s(])([вск]) (?=[а-яё])/g,'$1$2');
 return s.replace(/[а-яё\u0301]+/g,phw).replace(/^./,c=>c.toUpperCase())}

/* ---------- dựng câu theo giới tính người học ---------- */
let EP=[],PC=[],ALL=[];
const rus=s=>s.replace(/\{([^/}]*)\/([^}]*)\}/g,(_,m,f)=>G.sex==='f'?f:m).replace(/'/g,AC);
function build(){
 EP=EPS.map(([t,w,sg,tip,s],i)=>({id:'e'+(i+1),t,w,sg,tip,L:s.split('\n').map((x,k)=>{const[a,r,vi]=x.split('|'),ru=rus(r);return{k:'e'+(i+1)+'.'+k,w:a,ru,ph:phon(ru),vi}})}));
 PC=PCS.map(([id,t,by,w,s,tune])=>({id,t,by,w,sg:'Стихи',tune,L:s.split('\n').map((x,k)=>{const[r,vi]=x.split('|'),ru=rus(r);return{k:id+'.'+k,w:'m',ru,ph:phon(ru),vi}})}));
 ALL=[...EP,...PC]}
build();

/* ---------- giọng đọc của máy ---------- */
const SS=window.speechSynthesis;let V=[],slow=false,run=0,utt=null,warned=false,spoke=false;
const load=()=>{V=(SS?.getVoices()||[]).filter(v=>/^ru/i.test(v.lang))};load();if(SS)SS.onvoiceschanged=load;
const MALE=/yuri|dmitr|pavel|maxim|male\b/i;
function voice(w){const f=w==='m'?G.sex==='f':WHO[w].f,a=V.filter(v=>MALE.test(v.name)!==!!f),good=a.find(v=>/natural|enhanced|premium|online|google/i.test(v.name));
 return{v:good||a[0]||V[0],p:a.length?(w==='n'?.9:1):f?1.1:.75}}
const mouth=(on,w)=>document.querySelectorAll('.stage').forEach(e=>e.classList.toggle('talking',!!on&&w!=='m'));
function hush(){if(SS&&(SS.speaking||SS.pending))SS.cancel();mouth(0)}
async function say(text,w='a'){const id=run,t=bare(text).replace(/_/g,' ');
 if(!SS){if(!warned){warned=true;note('Trình duyệt này không có giọng đọc. Hãy mở bằng Safari.')}await wait(900);return}
 if(SS.speaking||SS.pending){SS.cancel();await wait(90);if(id!==run)return}
 if(!V.length)load();
 mouth(1,w);
 await new Promise(r=>{const u=utt=new SpeechSynthesisUtterance(t),{v,p}=voice(w);u.lang='ru-RU';if(v)u.voice=v;u.pitch=p;u.rate=slow?.55:.85;
  let started=false;const k=setTimeout(r,t.length*(slow?190:120)+3500),chk=setTimeout(()=>{if(!started&&!spoke&&!warned){warned=true;note(isIOS?'Chưa nghe thấy tiếng? Tắt chế độ im lặng, tăng âm lượng rồi bấm vào câu để nghe lại.':'Máy này chưa có giọng tiếng Nga. Trên iPhone thì có sẵn.')}},2500);
  u.onstart=()=>{started=spoke=true};u.onend=u.onerror=()=>{clearTimeout(k);clearTimeout(chk);r()};SS.speak(u)});
 if(id===run)mouth(0)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();stopMic?.();stopTune()}});

/* ---------- nghe bạn nói: máy nhận giọng, nếu không được thì thu rồi phát lại ---------- */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let srOff=!SR,recOff=!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder),stopMic=null;
const canMic=()=>!srOff||!recOff;
function listen(live){hush();return new Promise(res=>{const r=new SR;let alts=[],err='',fin=false;r.lang='ru-RU';r.interimResults=true;r.maxAlternatives=5;
 const end=()=>{if(fin)return;fin=true;clearTimeout(k);stopMic=null;res({alts,err})},k=setTimeout(()=>{try{r.abort()}catch(e){}end()},12000);
 r.onresult=e=>{let s='';for(let i=0;i<e.results.length;i++)s+=e.results[i][0].transcript+' ';alts=e.results.length===1?[...e.results[0]].map(a=>a.transcript):[s];live?.(s.trim());if(e.results[e.results.length-1].isFinal)setTimeout(()=>{try{r.stop()}catch(x){}end()},250)};
 r.onerror=e=>{err=e.error;if(/not-allowed|service|language/.test(err))srOff=true;end()};r.onend=end;stopMic=()=>{try{r.stop()}catch(e){}setTimeout(end,1200)};
 try{r.start()}catch(e){err='fail';srOff=true;end()}})}
async function record(live){hush();let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){recOff=true;return{err:'not-allowed'}}
 const m=new MediaRecorder(st),ch=[];m.ondataavailable=e=>ch.push(e.data);live?.('Đang thu. Nói xong bấm nút đỏ lần nữa.');
 await new Promise(r=>{m.onstop=r;m.start();const k=setTimeout(()=>stopMic?.(),9000);stopMic=()=>{clearTimeout(k);stopMic=null;if(m.state!=='inactive')m.stop()}});
 st.getTracks().forEach(t=>t.stop());const url=URL.createObjectURL(new Blob(ch,{type:m.mimeType}));return{url}}
const playUrl=u=>new Promise(r=>{const a=new Audio(u),k=setTimeout(r,11000);a.onended=a.onerror=()=>{clearTimeout(k);r()};a.play().catch(r)});
const NUM={2:'два',5:'пять',10:'десять',80:'восемьдесят',100:'сто',300:'триста'};
const words=s=>bare(s.toLowerCase()).replace(/ё/g,'е').replace(/(\d+)[:.]00/g,'$1').replace(/100\s?000/g,'сто тысяч').replace(/\d+/g,n=>' '+(NUM[n]||n)+' ').replace(/₽/g,' рублей ').replace(/[^а-я\d]+/g,' ').trim().split(' ').filter(Boolean);
function lev(a,b){let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!==b[j-1]));p=q}return p[b.length]}
const same=(a,b)=>a===b||(a.length>3&&lev(a,b)<=(a.length>7?2:1));
function score(target,heard){const a=words(target),b=words(heard),n=a.length,m=b.length,d=Array.from({length:n+1},()=>Array(m+1).fill(0));
 for(let i=n-1;i>=0;i--)for(let j=m-1;j>=0;j--)d[i][j]=same(a[i],b[j])?1+d[i+1][j+1]:Math.max(d[i+1][j],d[i][j+1]);
 const ok=Array(n).fill(false);let i=0,j=0;while(i<n&&j<m)if(same(a[i],b[j])){ok[i++]=true;j++}else if(d[i+1][j]>=d[i][j+1])i++;else j++;
 return{ok,p:n?ok.filter(Boolean).length/n:0}}

/* ---------- hình vẽ ---------- */
const LK={a:['#ffd9c4','#c9702b','#d01742'],n:['#f7cdb0','#8d8794','#7a2f8f'],x:['#f2c29c','#3a2417','#0f8a7e'],o:['#fbc9a6','#f0c04a','#ff8a3d']};
function person(w){const[sk,h,c]=LK[w];
 const back={a:`<path d="M54 104C44 40 84 18 120 18s78 22 66 86l10 92c-10 12-26 8-30-4H76c-6 12-24 14-32 2z" fill="${h}"/>`,n:`<path d="M46 120C36 44 82 20 120 20s86 24 74 100l-12 66H58z" fill="${c}"/>`,x:`<path d="M58 104C48 46 88 24 122 24s72 24 60 80z" fill="${h}"/>`,o:`<path d="M54 104c-6-60 30-80 66-80s72 20 66 80l4 70c-10 10-22 6-28-2H80c-8 10-20 12-30 2z" fill="${h}"/>`}[w];
 const front={a:`<path d="M66 94c0-38 30-52 54-52s54 14 54 52c-18-4-36-16-44-30-12 18-36 30-64 30z" fill="${h}"/><path d="M56 60c10-34 40-46 64-46s56 12 64 46c-34-16-94-16-128 0z" fill="#1440a8"/><circle cx="120" cy="12" r="15" fill="#fff"/><path d="M52 62c36-18 100-18 136 0v14c-36-16-100-16-136 0z" fill="#fff"/>`,
  n:`<path d="M66 92c2-34 26-50 54-50s52 16 54 50c-14-20-34-28-54-28s-40 8-54 28z" fill="${h}"/><path d="M50 108C48 50 84 28 120 28s72 22 70 80c-10-42-40-58-70-58s-60 16-70 58z" fill="${c}"/><circle cx="74" cy="60" r="7" fill="#ffd84d"/><circle cx="120" cy="38" r="7" fill="#ffd84d"/><circle cx="166" cy="60" r="7" fill="#ffd84d"/>`,
  x:`<path d="M64 88c2-32 28-46 56-46s54 12 56 46c-16-2-28-10-34-20-20 14-50 22-78 20z" fill="${h}"/>`,
  o:`<path d="M68 88c4-26 28-38 52-38s48 12 52 38c-30-14-74-14-104 0z" fill="${h}"/><ellipse cx="120" cy="62" rx="98" ry="17" fill="#ffeeb8"/><path d="M70 60c4-36 24-48 50-48s46 12 50 48c-28 8-72 8-100 0z" fill="#ffeeb8"/><path d="M71 48c28 9 70 9 98 0l2 12c-30 9-72 9-102 0z" fill="#d01742"/>`}[w];
 return back+`<path d="M20 270c0-56 40-78 100-78s100 22 100 78z" fill="${c}"/><path d="M120 192c60 0 100 22 100 78h-56c0-42-14-68-44-78z" fill="#000" opacity=".15"/><path d="M99 158h42v36c-6 14-36 14-42 0z" fill="${sk}"/><path d="M99 168c12 10 30 10 42 2v10c-14 10-30 8-42 0z" fill="#8a3b2a" opacity=".25"/>
 <path d="M66 100c0-34 24-52 54-52s54 18 54 52c0 42-26 70-54 70s-54-28-54-70z" fill="${sk}"/><path d="M152 60c26 26 24 84-24 109 28-4 46-34 46-69 0-18-8-32-22-40z" fill="#8a3b2a" opacity=".12"/>${front}
 <g class="eye"><ellipse cx="99" cy="112" rx="6" ry="8" fill="#1a1a38"/><ellipse cx="141" cy="112" rx="6" ry="8" fill="#1a1a38"/><circle cx="101" cy="109" r="2" fill="#fff"/><circle cx="143" cy="109" r="2" fill="#fff"/></g>
 ${w==='n'?'<g fill="none" stroke="#5b4a63" stroke-width="3"><circle cx="99" cy="112" r="15"/><circle cx="141" cy="112" r="15"/><path d="M114 111h12"/></g>':`<path d="M90 97q9-6 18-1M132 96q9-5 18 1" stroke="${h}" stroke-width="4" fill="none" stroke-linecap="round"/>`}
 <circle cx="83" cy="131" r="9" fill="#e5405f" opacity=".32"/><circle cx="157" cy="131" r="9" fill="#e5405f" opacity=".32"/><path d="M106 138q14 9 28 0" stroke="#7a1f2b" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse class="mo" cx="120" cy="144" rx="11" ry="9" fill="#7a1f2b"/>
 ${w==='a'?'<path d="M84 184c22 14 50 14 72 0l8 18c-26 16-62 16-88 0z" fill="#fff"/><path d="M132 206l24-6 4 52-22 4z" fill="#fff"/>':w==='x'?'<path d="M92 188h56l6 16c-20 10-48 10-68 0z" fill="#ffd84d"/>':w==='n'?'<path d="M100 176h40l-10 26 18 40-28-20-28 20 18-40z" fill="#ffd84d"/>':'<path d="M90 194c10 40 50 40 60 0" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="1 11" stroke-linecap="round"/>'}`}
const FL=Array.from({length:46},(_,i)=>`<circle cx="${(i*173+31)%800}" cy="${(i*97+13)%470}" r="${2+i%4}" fill="#fff" opacity="${i%3?.9:.5}"/>`).join('');
const dome=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-24 60h48v230h-48z" fill="#f4ede2"/><path d="M4 60h20v230H4z" fill="#000" opacity=".13"/><path d="M-9 98c0-14 18-14 18 0v40H-9z" fill="#24346e"/><path d="M-26 60c-24-34 14-48 26-88 12 40 50 54 26 88z" fill="${c}"/><path d="M0-28c12 40 50 54 26 88H8c18-34-4-50-8-88z" fill="#000" opacity=".18"/><path d="M0-56v30M-8-46H8" stroke="#ffd84d" stroke-width="5"/></g>`;
function stage(el,w,sign,home){el.querySelector('svg')?.remove();const sea=w==='o',sc=home?1.3:1.55,x=home?262:226,y=home?262:196;
 const scene=sea?`<rect width="800" height="600" fill="#35b7e8"/><circle cx="640" cy="120" r="56" fill="#ffe46b"/><path d="M0 330h800v130H0z" fill="#0b7fb8"/><path d="M0 362q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0v20H0z" fill="#fff" opacity=".3"/><path d="M0 440q200-44 420-8t380-10v178H0z" fill="#ffdf9e"/><path d="M96 600c-10-150 0-270 40-370l20 8c-34 100-36 220-24 362z" fill="#8a5a34"/><g fill="#0c7a4d"><path d="M146 232c-50-50-110-40-146 6 50-20 96-20 146-6z"/><path d="M146 232c-20-64 10-110 60-130-20 46-26 88-60 130z"/><path d="M146 232c60-40 120-20 146 30-46-26-96-30-146-30z"/><path d="M146 232c-60 0-100 40-104 92 30-46 64-72 104-92z"/></g>`
 :`<rect width="800" height="600" style="fill:var(--sky)"/><circle cx="700" cy="90" r="40" fill="#fff3c4"/><g transform="translate(${home?110:0} ${home?70:0})">${dome(120,150,1,'#d01742')}${dome(196,96,1.25,'#ffd84d')}${dome(276,158,1,'#12998b')}</g><path d="M0 400q170-90 380-30t420-40v270H0z" fill="#c9d9fb"/>
 <g transform="translate(520 220)"><path d="M0 60h270v300H0z" fill="#a4491f"/><path d="M0 100h270M0 140h270M0 180h270M0 220h270M0 260h270" stroke="#7c3212" stroke-width="5"/><path d="M-30 74L135-40 300 74z" fill="#fff"/><path d="M12 62L135-18 258 62z" fill="#7c3212"/><path d="M160 106h84v104h-84z" fill="#ffd84d"/><path d="M202 106v104M160 146h84" stroke="#fff" stroke-width="7"/><path d="M150 96h104v124H150z" fill="none" stroke="#fff" stroke-width="12"/><path d="M144 92l58-32 58 32z" fill="#fff"/></g>`;
 el.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="${WHO[w].n}">${scene}
 ${home?'':`<g transform="translate(400 128)"><rect x="-132" y="-44" width="264" height="84" rx="12" fill="#fff"/><rect x="-123" y="-35" width="246" height="66" rx="7" fill="#d01742"/><text y="14" text-anchor="middle" font-size="42" font-weight="800" fill="#fff" font-family="system-ui,sans-serif">${sign}</text></g>`}
 <g transform="translate(${x} ${y}) scale(${sc})">${person(w)}</g>${sea?'':`<path d="M0 572q200-34 400-8t400-8v44H0z" fill="#fff"/>`+FL}</svg>`)}

/* ---------- điều hướng ---------- */
let view='home',S=null,step=0,pos=0;
const STEP=['Nghe','Nói theo','Nhập vai','Đọc','Viết'];
function go(v){run++;hush();stopMic?.();stopTune();view=v;const real=v==='quick'?'talk':v;
 for(const i of['home','abc','songs','book'])$(i).hidden=i!==real;$('talk').classList.toggle('on',real==='talk');
 document.querySelectorAll('nav button').forEach(b=>b.removeAttribute('aria-current'));document.querySelector(`nav [data-go="${v==='talk'?'home':v}"]`)?.setAttribute('aria-current','page');
 ({home,abc,songs,book,quick})[v]?.()}
const nextEp=()=>EP.find(e=>(G.done[e.id]||0)<5)||EP[15];
function home(){const h=new Date().getHours(),g=h<11?["До'брое у'тро!",'Chào buổi sáng!']:h<18?["До'брый день!",'Chào buổi chiều!']:["До'брый ве'чер!",'Chào buổi tối!'],r=rus(g[0]);
 $('hr').textContent=r;$('hp').textContent=phon(r);$('hv').textContent=g[1];stage($('hs'),'a','',1);
 const c=G.cur&&ALL.find(e=>e.id===G.cur.id),e=c||nextEp(),n=c?G.cur.step:Math.min(G.done[e.id]||0,4);
 $('start').textContent=c?'Nói tiếp chuyện đang dở':'Nói chuyện ngay';$('sub').textContent=e.t+' · '+STEP[n];
 $('inst').hidden=!(isIOS&&!installed&&!G.noinst);
 $('today').innerHTML=`<span><b>${G.days[day()]||0}</b>câu nói hôm nay, thử đạt 10</span><span><b>${Object.keys(G.days).length}</b>ngày đã luyện</span><span><b>${EP.filter(e=>G.done[e.id]>=5).length}/16</b>chuyện đã xong</span>`;
 document.querySelectorAll('[data-sex]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sex===G.sex));
 $('eps').innerHTML=EP.map(e=>{const d=G.done[e.id]||0;return`<button data-ep="${e.id}"><span class="sg ${d>=5?'fin':''}">${e.sg}</span><span><h3>${e.t}</h3><small>${WHO[e.w].n} · ${d>=5?'đã xong':d?`xong ${d}/5 phần`:'chưa bắt đầu'}</small></span></button>`}).join('')}
function open(id,st,i=0){const e=ALL.find(x=>x.id===id);go('talk');S=e;step=EP.includes(e)?st??Math.min(G.done[id]||0,4):1;pos=i;play()}
function chrome(t){$('bar').innerHTML=`<h2>${t}</h2><button data-a="slow" aria-pressed="${slow}">Chậm</button><button data-a="ph" aria-pressed="${!!G.ph}">Phiên âm</button><button data-a="vi" aria-pressed="${!!G.vi}">Nghĩa</button>`;$('talk').classList.toggle('noph',!G.ph);$('talk').classList.toggle('novi',!G.vi)}
const bottom=()=>{$('log').scrollTop=1e6};
function bub(l,w=l.w){const b=document.createElement('button');b.className='bub'+(w==='m'?' me':'');b.innerHTML=`<span class="ru" lang="ru">${esc(l.ru)}</span><span class="ph">${esc(l.ph)}</span><span class="vi">${esc(l.vi)}</span>`;b.onclick=()=>say(l.ru,w);$('log').append(b);bottom()}
function note(t){if(!$('talk').classList.contains('on'))return;const p=document.createElement('p');p.className='say';p.textContent=t;$('log').append(p);bottom()}
const dock=h=>{$('dock').innerHTML=h;bottom()};
const MIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"><rect x="9" y="2.500" width="6" height="11.500" rx="3" fill="currentColor"/><path d="M5 11.500a7 7 0 0014 0M12 18.500v3.500"/></svg>';
function said(l){G.said[l.k]=(G.said[l.k]||0)+1;G.days[day()]=(G.days[day()]||0)+1;save()}

async function play(){const my=++run,ep=EP.includes(S);hush();stopMic?.();stage($('ts'),S.w,S.sg);chrome(S.t);
 $('steps').style.display=ep?'':'none';$('steps').innerHTML=STEP.map((s,i)=>`<button data-step="${i}" ${i===step?'aria-current="step"':''} class="${(G.done[S.id]||0)>i?'d':''}">${s}</button>`).join('');
 $('log').innerHTML='';dock('');
 if(step===0){note('Cứ nghe thôi, chưa cần nói. Bấm vào câu nào để nghe lại câu đó.');dock('<button data-a="next">Bỏ qua, sang phần nói theo</button>');for(const l of S.L){bub(l);await say(l.ru,l.w);if(my!==run)return;await wait(450);if(my!==run)return}finish();return}
 if(step<3){note(!ep?'Máy đọc một câu, bạn đọc theo một câu.':step===1?`${WHO[S.w].n} nói, rồi đến lượt bạn. Nghe mẫu và bắt chước.`:'Lần này không có mẫu. Nhìn nghĩa tiếng Việt và tự trả lời.');
  S.L.slice(0,pos).forEach(l=>bub(l));
  for(;pos<S.L.length;pos++){G.cur={id:S.id,step,i:pos};save();const l=S.L[pos];
   if(l.w!=='m'){dock('<p class="vi">Đang nghe…</p>');bub(l);await say(l.ru,l.w);if(my!==run)return;await wait(250)}
   else{await turn(l,step===2,my);if(my!==run)return;bub(l)}
   if(my!==run)return}
  finish();return}
 step===3?read(my):write(my)}

/* lượt bạn nói một câu */
function turn(l,role,my){return new Promise(async res=>{let tries=0,hid=role,msg='',mine=null;
 const draw=sc=>{let k=0;const t=l.ru.split(' ').map(x=>{const n=words(x).length;if(!n)return esc(x);const o=sc&&sc.ok.slice(k,k+n).every(Boolean);k+=n;return`<i class="${sc?(o?'y':'n'):''}">${esc(x)}</i>`}).join(' ');
  dock(`${hid?`<p class="t"><b>${esc(l.vi)}</b></p>`:`<p class="t ru" lang="ru">${t}</p><p class="ph">${esc(l.ph)}</p><p class="vi">${esc(l.vi)}</p>`}<p id="msg" role="status">${esc(msg)}</p><div class="row"><button id="again">${hid?'Gợi ý':'Nghe mẫu'}</button>${canMic()?`<button class="mic" id="mic" aria-label="Bấm rồi nói">${MIC}</button>`:''}<button id="ok">${sc||mine||!canMic()?'Nói xong, đi tiếp':'Đi tiếp'}</button></div>`);
  $('again').onclick=()=>{hid=false;draw();say(l.ru,'m')};
  $('ok').onclick=()=>{hush();stopMic?.();if(sc||mine||!canMic())said(l);res()};
  const m=$('mic');if(m)m.onclick=async()=>{if(stopMic){stopMic();return}m.classList.add('live');const live=t=>{if($('msg'))$('msg').textContent=t};
   if(srOff){const r=await record(live);if(my!==run)return;if(r.err){msg='Chưa dùng được micro. Vào Cài đặt của iPhone, phần Safari, mục Micro và chọn cho phép. Còn giờ bạn cứ nói to rồi bấm đi tiếp.';draw();return}
    mine=1;hid=false;msg='Giọng bạn, rồi đến giọng mẫu. Nghe xem khác chỗ nào.';draw();await playUrl(r.url);URL.revokeObjectURL(r.url);if(my===run)say(l.ru,'m');return}
   live('Đang nghe bạn nói…');const r=await listen(live);if(my!==run)return;
   if(!r.alts.length){msg=srOff?(recOff?'Máy không cho dùng micro ở đây. Bạn cứ nói to rồi bấm đi tiếp.':'Máy này không chấm được giọng. Bấm nút đỏ lần nữa để thu và nghe lại giọng mình.'):r.err==='network'?'Mạng yếu, chưa nhận được giọng. Thử lại nhé.':'Chưa nghe thấy gì. Bấm nút đỏ rồi nói to hơn chút.';draw();return}
   const best=r.alts.map(a=>({a,...score(l.ru,a)})).sort((x,y)=>y.p-x.p)[0];tries++;hid=false;
   if(best.p>=.65){said(l);msg=best.p===1?'Отлично! Máy nghe rõ cả câu.':'Хорошо! Máy nghe ra gần hết câu.';draw(best);await wait(1500);if(my===run)res()}
   else{msg=`Máy nghe thành “${best.a.trim()}”. ${tries>1?'Câu này khó, đi tiếp cũng được.':'Nghe mẫu rồi thử lại chữ màu đỏ nhé.'}`;draw(best)}}};
 msg=!canMic()?'Nói to câu này nhé':srOff?'Bấm nút đỏ, nói, rồi nghe lại giọng mình':'Bấm nút đỏ rồi nói';draw();if(!role)await say(l.ru,'m')})}

function finish(){const ep=EP.includes(S),last=step===4;if(ep)G.done[S.id]=Math.max(G.done[S.id]||0,step+1);G.cur=ep&&!last?{id:S.id,step:step+1,i:0}:null;save();
 if(!ep){note('Xong rồi, nghe hay lắm!');dock('<div class="row"><button data-a="redo">Đọc lại</button><button class="go" data-go="songs">Về Nhạc, thơ</button></div>');return}
 document.querySelector(`[data-step="${step}"]`)?.classList.add('d');
 if(last){const i=EP.indexOf(S),n=EP[i+1];note('Xong chuyện này rồi! '+S.tip);dock(`<div class="row"><button data-go="quick">Thử phản xạ</button>${n?`<button class="go" data-ep="${n.id}">Chuyện sau: ${n.t}</button>`:'<button class="go" data-go="songs">Nghe nhạc, đọc thơ</button>'}</div>`);return}
 dock(`<div class="row"><button data-a="redo">Làm lại</button><button class="go" data-a="next">Tiếp: ${STEP[step+1]}</button></div>`)}

const shuf=a=>a.map(x=>[Math.random(),x]).sort((x,y)=>x[0]-y[0]).map(x=>x[1]);
const uniq=(a,f)=>a.filter((l,i)=>a.findIndex(x=>f(x)===f(l))===i);
/* câu hỏi chọn 1 trong 3 */
function pick(head,right,wrong,html,my,done){return new Promise(r=>{dock(head+`<div class="opts">${shuf([right,...wrong]).map(v=>`<button data-r="${v===right?1:''}">${html(v)}</button>`).join('')}</div>`);
 $('dock').querySelectorAll('.opts button').forEach(b=>b.onclick=async()=>{if(!b.dataset.r){b.className='n';return}b.className='y';$('dock').querySelectorAll('button').forEach(x=>x.disabled=true);await done();if(my===run)r()})})}
async function read(my){note('Nhìn chữ, chọn nghĩa. Không có phiên âm đâu nhé.');
 for(const l of shuf(uniq(S.L,x=>x.vi)).slice(0,4)){await pick(`<p class="t ru" lang="ru">${esc(l.ru)}</p>`,l.vi,shuf([...new Set(S.L.map(x=>x.vi))].filter(v=>v!==l.vi)).slice(0,2),esc,my,async()=>{bub(l,'m');await say(l.ru,'m')});if(my!==run)return}finish()}
function tiles(l,parts,sep,my){return new Promise(r=>{let at=0;dock(`<p class="vi">${esc(l.vi)}</p><div class="ans t ru" lang="ru"></div><div class="row tiles">${shuf(parts).map(x=>`<button class="ru">${esc(x)}</button>`).join('')}</div><button id="hear">Nghe lại</button>`);
 $('hear').onclick=()=>say(l.ru,'m');say(l.ru,'m');
 $('dock').querySelectorAll('.tiles button').forEach(b=>b.onclick=async()=>{if(b.textContent!==parts[at]){b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),450);return}at++;b.style.visibility='hidden';$('dock').querySelector('.ans').textContent=parts.slice(0,at).join(sep);
  if(at===parts.length){bub(l);await say(l.ru,'m');if(my===run)r()}})})}
async function write(my){note('Nghe rồi xếp từ thành câu, sau đó xếp chữ cái thành từ.');
 const mine=uniq(S.L.filter(l=>l.w==='m'),x=>x.ru),long=shuf(S.L.filter(l=>l.ru.split(' ').length>2)).sort((a,b)=>(b.w==='m')-(a.w==='m')).slice(0,2);
 for(const l of long){await tiles(l,l.ru.split(' '),' ',my);if(my!==run)return}
 const w=shuf([...new Set(mine.flatMap(l=>l.ru.toLowerCase().match(/[а-яё\u0301]+/g)))].filter(x=>{const n=bare(x).length;return n>3&&n<9})).slice(0,2);
 for(const x of w){const l=mine.find(l=>l.ru.toLowerCase().includes(x));await tiles({w:'m',ru:x,ph:phon(x),vi:'Từ trong câu: '+l.vi},[...bare(x)],'',my);if(my!==run)return}finish()}

/* ---------- phản xạ: nghe một câu bất kỳ, đáp lại ngay ---------- */
const QA=()=>EP.flatMap(e=>e.L.flatMap((l,i)=>l.w!=='m'&&e.L[i+1]?.w==='m'?[{e,q:l,a:e.L[i+1]}]:[]));
async function quick(){const my=run,all=QA(),open=all.filter(x=>(G.done[x.e.id]||0)>0),pool=open.length>5?open:all.slice(0,12);S=EP[0];$('steps').style.display='none';chrome('Phản xạ');$('log').innerHTML='';stage($('ts'),'a','Привет!');
 note('Có người hỏi, bạn chọn câu đáp hợp nhất rồi nói to câu đó.');dock('<button class="go" id="qs">Bắt đầu</button>');await new Promise(r=>$('qs').onclick=r);let n=0;
 for(;;){for(const x of shuf(pool)){stage($('ts'),x.e.w,x.e.sg);bub(x.q);dock('<p class="vi">Đang nghe…</p>');await say(x.q.ru,x.q.w);if(my!==run)return;
   const bad=shuf(uniq(all.filter(y=>y.e!==x.e&&y.a.ru!==x.a.ru),y=>y.a.ru)).slice(0,2).map(y=>y.a);
   await pick(`<p class="ru" lang="ru">${esc(x.q.ru)}</p><p class="vi">${esc(x.q.vi)}</p>`,x.a,bad,l=>`<span class="ru" lang="ru">${esc(l.ru)}</span><br><small>${esc(l.ph)}</small>`,my,async()=>{});if(my!==run)return;
   await turn(x.a,false,my);if(my!==run)return;bub(x.a);if(++n%5===0)note(`Đã đáp ${n} câu. Giỏi lắm!`)}}}

/* ---------- mặt chữ, nhạc thơ, sổ câu ---------- */
function abc(){$('letters').innerHTML=ABC.map(([t,d,s])=>`<h2>${t}</h2><p class="vi">${d}</p><div class="abc">${s.split('\n').map(x=>{const[L,p,w,v]=x.split('|'),r=rus(w);return`<button data-say="${esc(r)}"><span class="L" lang="ru">${L}</span><span>${p}<br><span class="ru" lang="ru">${r}</span> <small>${phon(r)} · ${v}</small></span></button>`}).join('')}</div>`).join('')}
let AX=null,tuneT=[],tuneOn='';
function stopTune(){tuneT.forEach(clearTimeout);tuneT=[];AX?.close();AX=null;tuneOn='';document.querySelectorAll('.ln i.on').forEach(e=>e.classList.remove('on'));document.querySelectorAll('[data-tune]').forEach(b=>b.textContent='Hát theo')}
function tune(id,btn){if(tuneOn===id){stopTune();return}stopTune();hush();const p=PC.find(x=>x.id===id),sp=[...btn.closest('article').querySelectorAll('.ln i')],q={1:60,2:62,3:64,4:65,5:67,6:69,7:71};AX=new(window.AudioContext||window.webkitAudioContext);AX.resume();tuneOn=id;btn.textContent='Dừng';let t=.15;
 p.tune.n.split(' ').forEach((tok,i)=>{const at=t;tok.split('+').forEach(n=>{const[a,b='1']=n.split(':'),m=12+q[a[0]]+(a[1]==='.'?-12:0),d=b*p.tune.b,o=AX.createOscillator(),g=AX.createGain(),s=AX.currentTime+t;o.type='triangle';o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(.3,s+.02);g.gain.exponentialRampToValueAtTime(.01,s+d*.98);o.connect(g);g.connect(AX.destination);o.start(s);o.stop(s+d);t+=d});
  tuneT.push(setTimeout(()=>sp.forEach((e,k)=>e.classList.toggle('on',k===i)),at*1000))});tuneT.push(setTimeout(stopTune,t*1000+300))}
function songs(){$('pieces').innerHTML=PC.map(p=>{const sy=p.tune?.syl.split('/');return`<article><h3>${p.t}</h3><small>${p.by}</small>${p.L.map((l,i)=>`<div><div class="ln" lang="ru">${sy?sy[i].split('|').map(s=>`<i>${s.replace('_',' ')}</i>`).join(''):esc(l.ru)}</div><small>${esc(l.ph)}<br>${esc(l.vi)}</small></div>`).join('')}<div class="row">${p.tune?`<button class="go" data-tune="${p.id}">Hát theo</button>`:''}<button class="${p.tune?'':'go'}" data-ep="${p.id}">Đọc theo</button></div></article>`}).join('');
 $('hits').innerHTML=HITS.map(h=>{const r=rus(h[0]);return`<article><h3 lang="ru">${r}</h3><span class="ph">${phon(r)}</span><span>${h[1]}<br><small>${h[2]}</small></span><div class="row"><button data-say="${esc(r)}">Nghe tên bài</button><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(h[3])}" target="_blank" rel="noopener">Mở YouTube</a></div></article>`}).join('')}
function book(){const l=uniq(ALL.flatMap(e=>e.L).filter(x=>G.said[x.k]),x=>x.ru);$('said').innerHTML=l.length?l.map(x=>`<button data-say="${esc(x.ru)}"><span class="ru" lang="ru">${esc(x.ru)}</span><span class="ph">${esc(x.ph)}</span><span class="vi">${esc(x.vi)}</span></button>`).join(''):'<p>Chưa có câu nào. Vào Trò chuyện và nói câu đầu tiên: <b>Приве́т!</b></p>'}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.go)go(d.go);else if(d.ep){const c=G.cur?.id===d.ep?G.cur:null;c?open(d.ep,c.step,c.i):open(d.ep,(G.done[d.ep]||0)>=5?1:undefined)}
 else if(d.step){step=+d.step;pos=0;play()}else if(d.tune)tune(d.tune,b);else if(d.say){stopTune();say(d.say,'a')}
 else if(d.sex){G.sex=d.sex;save();build();document.querySelectorAll('[data-sex]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.sex===G.sex))}
 else if(d.a==='start'){const c=G.cur&&ALL.find(x=>x.id===G.cur.id);c?open(c.id,G.cur.step,G.cur.i):open(nextEp().id)}
 else if(d.a==='next'){G.done[S.id]=Math.max(G.done[S.id]||0,step+1);save();step++;pos=0;play()}
 else if(d.a==='redo'){pos=0;play()}else if(d.a==='noinst'){G.noinst=1;save();$('inst').hidden=true}
 else if(d.a==='slow'){slow=!slow;b.setAttribute('aria-pressed',slow)}
 else if(d.a==='ph'||d.a==='vi'){G[d.a]=G[d.a]?0:1;save();b.setAttribute('aria-pressed',!!G[d.a]);$('talk').classList.toggle('no'+d.a,!G[d.a])}});

go('home');
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
window.__t={score,phon,words,ALL:()=>ALL,PCS};
})();
