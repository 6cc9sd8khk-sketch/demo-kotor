/* CASA KOTOR v2 */
(()=>{
const {$,$$,reduce,fine}=Kit;Kit.hold=!reduce;
const H=document.documentElement;

/* ── штемпель ── */
let pmN=0;
const pm=(top,mid,date,waves=true)=>{const id='pmp'+(++pmN);return `<svg viewBox="${waves?'-280':'-100'} -100 ${waves?380:200} 200" aria-hidden="true"><defs><path id="${id}" d="M0 0m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0"/></defs><g filter="url(#ink)">
 <g fill="none" stroke="#B33A26" stroke-width="2.4"><circle r="92"/><circle r="57"/>${waves?[-36,-12,12,36].map(y=>`<path d="M-100 ${y}q-14 -9 -28 0t-28 0t-28 0t-28 0t-28 0t-28 0"/>`).join(''):''}</g>
 <text><textPath href="#${id}">${top}</textPath></text>
 <text text-anchor="middle" y="2" style="font:400 24px Prata;letter-spacing:.03em;fill:#B33A26">${mid}</text><text text-anchor="middle" y="24" style="font:700 10.5px Onest;letter-spacing:.2em;fill:#B33A26">${date}</text></g></svg>`};
document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="ink"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></svg>');
const today=new Date(),MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],MS=['ЯНВ','ФЕВ','МАР','АПР','МАЯ','ИЮН','ИЮЛ','АВГ','СЕН','ОКТ','НОЯ','ДЕК'];
const stampDate=d=>`${String(d.getDate()).padStart(2,'0')} ${MS[d.getMonth()]} ${d.getFullYear()}`;
$('.pl .pm').innerHTML=pm('КОТОР · СТАРИ-ГРАД · ЧЕРНОГОРИЯ · ','Kotor','1647',false);
$('.h-stp .pm').innerHTML=pm('CASA KOTOR · СТАРИ-ГРАД · ','Котор',stampDate(today));
$('.ft .pm').innerHTML=pm('CASA KOTOR · ДО ВСТРЕЧИ · ','Котор','ЧЕРНОГОРИЯ',false);
$('.let .pm').innerHTML=pm('ПИСЬМО ОТПРАВЛЕНО · ','Мила','ОТВЕТИТ ЗА ЧАС',false);

/* ── данные ── */
const AP=[{n:'Капитанская',d:'Студия с видом на площадь',g:2,p:45,f:'p12',a:'28 м²',b:'1 кровать',hw:'Окна — прямо на площадь Святого Луки. Утром колокола и запах кофе из пекарни напротив.',r:-2.2},
 {n:'Арка',d:'С каменной аркой и кухней',g:3,p:65,f:'p17',a:'40 м²',b:'1 спальня',hw:'Каменная арка XVII века в гостиной и настоящая кухня: можно готовить рыбу с утреннего рынка.',r:1.6},
 {n:'Терраса',d:'Своя терраса на крыше',g:4,p:95,f:'p18',a:'55 м²',b:'2 спальни',hw:'Своя терраса на крыше: черепица, залив и крепость. Лучшее место для заката.',r:-1.2},
 {n:'Лоджия Бока',d:'Пентхаус с видом на залив',g:5,p:140,f:'p16',a:'80 м²',b:'2 спальни',hw:'Пентхаус под самой крышей. Из лоджии виден весь Боко-Которский залив.',r:2}];
const t0=new Date();t0.setHours(0,0,0,0);
const busy=(ai,d)=>{const n=Math.floor((d-t0)/864e5);return ((n*7+ai*11)%13)<3};
const season=d=>{const m=d.getMonth();return m>=5&&m<=8?1.5:m===4||m===9?1.2:1};
const dow=d=>{const w=d.getDay();return w===5||w===6?1.1:1};
const S={a:null,b:null,g:2,off:0,ap:null};
const nights=()=>S.a&&S.b?Math.round((S.b-S.a)/864e5):0;
const eachN=f=>{for(let d=new Date(S.a);d<S.b;d.setDate(d.getDate()+1))f(new Date(d))};
const priceFor=ai=>{let s=0;eachN(d=>s+=AP[ai].p*season(d)*dow(d));return Math.round(s)};
const freeFor=ai=>{if(!S.a||!S.b)return true;let ok=true;eachN(d=>{if(busy(ai,d))ok=false});return ok};
const fd=d=>d?d.getDate()+' '+MN[d.getMonth()]:'—';
const nw=n=>n%10===1&&n%100!==11?'ночь':n%10>=2&&n%10<=4&&(n%100<12||n%100>14)?'ночи':'ночей';
const gw=n=>n===1?'гость':n<5?'гостя':'гостей';
const eur=n=>'€ '+n.toLocaleString('ru-RU');

/* ── открытки-апартаменты ── */
$('#apl').innerHTML=AP.map((a,i)=>`<article class="ap" data-i="${i}"><div class="ap-r" style="--r:${a.r}deg"><div class="pc" data-cur="Перевернуть"><div class="pc-in">
  <div class="pc-f"><div class="ph"><img src="img/${a.f}.webp" alt="Апартаменты «${a.n}»" loading="lazy"></div><div class="cp"><h3>${a.n}</h3><span>${a.a} · до ${a.g} ${gw(a.g)}</span></div><span class="fl-b" aria-hidden="true">↻</span></div>
  <div class="pc-b"><p class="hw">${a.hw}</p><div class="mini"><div class="stp"><div class="stp-in">€${a.p}<small>НОЧЬ</small></div></div></div>
   <div class="adr"><span>«${a.n}»</span><span>${a.a} · ${a.b}</span><span>до ${a.g} ${gw(a.g)}</span><span>Котор, Стари-Град</span></div>
   <div class="bt"><button class="btn sm" type="button" data-pick="${i}">Выбрать даты</button><button class="btn sm o" type="button" data-back aria-label="Перевернуть обратно">↺</button></div></div>
 </div></div></div><p class="st"></p></article>`).join('');
$('#apl').addEventListener('click',e=>{const pk=e.target.closest('[data-pick]');if(pk){pick(+pk.dataset.pick);return}
  const pc=e.target.closest('.pc');if(pc)pc.classList.toggle('fl')});
function aps(){const n=nights();let fr=0;
  $$('.ap').forEach((el,i)=>{const a=AP[i],cap=S.g<=a.g,free=freeFor(i),ok=cap&&free;if(ok&&n)fr++;
    el.classList.toggle('na',!ok);el.classList.toggle('sel',S.ap===i);
    el.querySelector('.st').innerHTML=!cap?`<span class="no">Не для ${S.g} ${gw(S.g)}</span>`:!free?'<span class="no">Занято на эти даты</span>':n?`<span>${n} ${nw(n)}</span><b>${eur(priceFor(i))}</b>`:`<span>от ${eur(a.p)} / ночь</span><span>${a.b}</span>`});
  $('#apsub').textContent=n?`${fd(S.a)} — ${fd(S.b)}, ${S.g} ${gw(S.g)}: свободно ${fr} из ${AP.length}.`:'Переверните открытку — на обороте хозяйка написала, чем хороши эти апартаменты.'}

/* ── календарь ── */
const MNn=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
$('#apsel').innerHTML=['Любые',...AP.map(a=>a.n)].map((n,i)=>`<button type="button" data-ap="${i-1}"${i?'':' class="on"'}>${n}</button>`).join('');
const isBusy=d=>S.ap!==null?busy(S.ap,d):AP.every((_,ai)=>busy(ai,d));
const nightP=d=>Math.round((S.ap!==null?AP[S.ap].p:45)*season(d)*dow(d));
let hintMsg='';
function cal(){let h='';const k2=innerWidth<=900?1:2;
  for(let k=0;k<k2;k++){const m=new Date(t0.getFullYear(),t0.getMonth()+S.off+k,1),first=(m.getDay()+6)%7,dim=new Date(m.getFullYear(),m.getMonth()+1,0).getDate();
    h+=`<div class="mon"><h4>${MNn[m.getMonth()]} ${m.getFullYear()}</h4><div class="dg">${['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(x=>`<span class="dn">${x}</span>`).join('')}${'<span></span>'.repeat(first)}`;
    for(let i=1;i<=dim;i++){const d=new Date(m.getFullYear(),m.getMonth(),i),past=d<t0,full=isBusy(d);
      const cls=[S.a&&+d===+S.a?'s':'',S.b&&+d===+S.b?'e':'',S.a&&S.b&&d>S.a&&d<S.b?'in':''].join(' ').trim();
      h+=`<button type="button" data-d="${d.getFullYear()}-${d.getMonth()+1}-${i}" class="${cls}"${past||full?' disabled':''} aria-label="${i} ${MN[d.getMonth()]}">${i}${!past&&!full?`<small>${nightP(d)}</small>`:''}</button>`}
    h+='</div></div>'}
  $('#mons').innerHTML=h;$('#cpv').disabled=S.off<=0;
  const n=nights();$('#hint').textContent=hintMsg||(!S.a?'Выберите дату заезда':!S.b?'Теперь — дату выезда':`${n} ${nw(n)} · ${fd(S.a)} — ${fd(S.b)}`);hintMsg='';
  $('#vIn').textContent=S.a?fd(S.a):'Дата';$('#vOut').textContent=S.b?fd(S.b):'Дата';letter()}
$('#mons').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const [y,m,dd]=b.dataset.d.split('-').map(Number),d=new Date(y,m-1,dd);
  if(!S.a||S.b||d<=S.a){S.a=d;S.b=null}
  else{const n=Math.round((d-S.a)/864e5);if(n<2){hintMsg='Минимум 2 ночи';cal();return}
    let clash=false;for(let x=new Date(S.a);x<d;x.setDate(x.getDate()+1))if(isBusy(x))clash=true;
    if(clash){hintMsg='В этом промежутке есть занятые дни';S.a=d;cal();return}S.b=d}
  cal();aps()});
$('#cpv').onclick=()=>{if(S.off>0){S.off--;cal()}};$('#cnx').onclick=()=>{if(S.off<10){S.off++;cal()}};
$('#apsel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;setAp(+b.dataset.ap)});
function setAp(i){S.ap=i<0?null:i;$$('#apsel button').forEach(x=>x.classList.toggle('on',+x.dataset.ap===i));
  if(S.ap!==null&&S.g>AP[S.ap].g){S.g=AP[S.ap].g;$('#gv').textContent=S.g}
  if(S.ap!==null&&S.a&&S.b&&!freeFor(S.ap)){S.b=null;hintMsg='На эти даты «'+AP[S.ap].n+'» занята — выберите другие'}
  $('#lmini').src='img/'+(S.ap===null?'p0':AP[S.ap].f)+'.webp';cal();aps()}
function pick(i){setAp(i);Kit.scrollTo($('#book'),{offset:-20})}
const gs=d=>{const max=S.ap!==null?AP[S.ap].g:5;S.g=Math.max(1,Math.min(max,S.g+d));$('#gv').textContent=S.g;aps();letter()};
$('#gm').onclick=()=>gs(-1);$('#gp').onclick=()=>gs(1);
['#bIn','#bOut','#bGo'].forEach(id=>$(id).onclick=()=>Kit.scrollTo($('#book'),{offset:-20}));

/* ── письмо хозяйке ── */
function letter(){const n=nights(),a=S.ap!==null?AP[S.ap]:null;
  let t='Дорогая Мила!<br>';
  t+=S.a&&S.b?`Мы хотим приехать <b>${fd(S.a)}</b> и уехать <b>${fd(S.b)}</b> — это ${n} ${nw(n)}. `:S.a?`Мы хотим приехать <b>${fd(S.a)}</b>… `:'Мы хотим приехать в Котор… ';
  t+=`Нас будет <b>${S.g}</b>. `;t+=a?`Очень хотим апартаменты «<b>${a.n}</b>».`:'Подскажите, какие апартаменты свободны?';
  $('#ltxt').innerHTML=t;
  const tb=$('#ltb');if(a&&n&&freeFor(S.ap)){const p=priceFor(S.ap),tax=Math.round(1.5*S.g*n),tot=p+35+tax;
    tb.innerHTML=`<tr><td>Проживание, ${n} ${nw(n)}</td><td>${eur(p)}</td></tr><tr><td>Уборка</td><td>€ 35</td></tr><tr><td>Туристический налог</td><td>${eur(tax)}</td></tr><tr><td>Комиссия сервисов</td><td class="free">€ 0</td></tr><tr class="t"><td>Итого</td><td>${eur(tot)}</td></tr>`;
    $('#lfree').textContent=`Бесплатная отмена до ${fd(new Date(S.a.getTime()-7*864e5))}.`;$('#lsend').disabled=false}
  else{tb.innerHTML='';$('#lfree').textContent=a?'Выберите даты в календаре — посчитаем стоимость.':'Выберите апартаменты и даты — посчитаем стоимость.';$('#lsend').disabled=!(S.a&&S.b)}}
$('#lf').addEventListener('submit',e=>{e.preventDefault();const f=e.target;let ok=true;['n','e'].forEach(k=>{const el=f.elements[k],bad=!el.value.trim()||(k==='e'&&!/.+@.+\..+|^\+?[\d\s()-]{7,}$/.test(el.value.trim()));el.classList.toggle('err',bad);if(bad)ok=false});
  if(!ok)return;const L=$('.let');L.classList.add('sent');$('#lok').textContent=`Письмо ушло. Мила ответит на ${f.elements.e.value.trim()} в течение часа — обычно быстрее.`;
  if(reduce){$('.let .pm').style.opacity=1;return}
  gsap.fromTo('.let .pm',{opacity:0,scale:2.2,rotate:-30},{opacity:1,scale:1,rotate:-12,duration:.45,ease:'power4.in',onComplete:()=>gsap.fromTo(L,{x:-4},{x:0,duration:.4,ease:'elastic.out(1,.3)'})})});

/* ── карта ── */
const RT={g:'M300 282 L262 292 L214 304',f:'M300 282 L352 300 L392 304 L430 268 L404 236 L452 204 L428 170 L486 138 L514 110',b:'M300 282 L262 292 L214 304 L186 262 L158 214 L126 172',a:'M300 282 L262 292 L214 304 L170 360 L120 420 L66 468'};
$$('.map .rt').forEach(p=>p.setAttribute('d',RT[p.dataset.r]));
function route(k){$$('.lst button').forEach(b=>b.classList.toggle('on',b.dataset.r===k));
  $$('.map .rt').forEach(p=>{const on=p.dataset.r===k;if(reduce)p.style.strokeDashoffset=on?0:1;else gsap.to(p,{strokeDashoffset:on?0:1,duration:on?1.2:.4,ease:on?'power2.inOut':'power2.out',overwrite:true})});
  $$('.map .pt').forEach(g=>g.querySelector('circle').setAttribute('r',g.dataset.r===k?11:7))}
$$('.lst button').forEach(b=>{b.addEventListener('click',()=>route(b.dataset.r));if(fine)b.addEventListener('mouseenter',()=>route(b.dataset.r))});

/* ── шапка, меню ── */
const hd=$('#hd'),mn=$('#mn');let mOpen=false,ly=0;
addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('sc',y>30);hd.classList.toggle('hid',y>ly&&y>500&&!mOpen);ly=y},{passive:true});
function menu(o){if(o===mOpen)return;mOpen=o;H.classList.toggle('mo',o);$('#bg').setAttribute('aria-expanded',o);
  if(reduce){mn.style.visibility=o?'visible':'hidden';mn.style.clipPath='none';return}
  if(o){Kit.stop();gsap.set(mn,{visibility:'visible'});gsap.to(mn,{clipPath:'inset(0 0 0% 0)',duration:.8,ease:'expo.inOut'});gsap.fromTo('.mn nav a',{y:40,opacity:0},{y:0,opacity:1,stagger:.06,duration:.8,ease:'expo.out',delay:.3})}
  else{Kit.start();gsap.to(mn,{clipPath:'inset(0 0 100% 0)',duration:.6,ease:'expo.inOut',onComplete:()=>gsap.set(mn,{visibility:'hidden'})})}}
$('#bg').onclick=()=>menu(!mOpen);$$('.mn a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

cal();aps();route('g');

/* ── день в Которе ── */
const DAY=[[420,'Утро','Колокола Святого Луки — и кофе на площади прямо под окнами.'],[720,'Полдень','Набережная и пляж — в пяти минутах. Лодка до Пераста от € 15.'],[1180,'Закат','Солнце уходит за крепостную стену. Ужин в конобе за углом.'],[1380,'Ночь','С крыши «Террасы» видно, как звёзды кружат над заливом.']];
const dImg=$$('.d-img img'),tint=$('.d-tint'),sun=$('#sun'),glow=$('#glow'),arc=$('#arc'),clk=$('.d-clock'),dlb=$('.d-lbl'),dcap=$('.d-cap'),tls=$$('.d-tl span');
const AL=arc.getTotalLength(),TC=[[360,'#FF8A6A',.6],[560,'#FFE2C8',.15],[800,'#FFFFFF',0],[1080,'#FFC27A',.25],[1200,'#FF6A2E',.6],[1290,'#2A3C78',.6],[1440,'#0A1538',.7]];
const lerp=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const dst={t:360};let dI=-1;
function dr(){const t=dst.t;
  [570,950,1290].forEach((m,i)=>{const o=ss(m-50,m+50,t);dImg[i+1].style.opacity=o});
  dImg.forEach((im,i)=>im.style.transform=`scale(${1.12-.12*ss(0,1440,t)+i*.0})`);
  let k=0;while(k<TC.length-2&&t>TC[k+1][0])k++;const A=TC[k],B=TC[k+1],f=Math.max(0,Math.min(1,(t-A[0])/(B[0]-A[0])));
  tint.style.background=gsap.utils.interpolate(A[1],B[1],f);tint.style.opacity=lerp(A[2],B[2],f);
  const day=t<=1230,s=day?(t-360)/(1230-360):(t-1230)/(1440-1230)*.42,pt=arc.getPointAtLength(AL*Math.max(0,Math.min(1,s)));
  sun.setAttribute('cx',pt.x);sun.setAttribute('cy',pt.y);glow.setAttribute('cx',pt.x);glow.setAttribute('cy',pt.y);
  const noon=1-Math.abs(s-.5)*2;sun.setAttribute('fill',day?gsap.utils.interpolate('#FF9A55','#FFF4CF',noon):'#E8EDF8');sun.setAttribute('r',day?20:14);
  glow.setAttribute('fill',day?gsap.utils.interpolate('#FF7A3A','#FFE9A8',noon):'#AFC3FF');
  const mm=Math.round(t/5)*5,hh=Math.floor(mm/60)%24;clk.textContent=String(hh).padStart(2,'0')+':'+String(mm%60).padStart(2,'0');
  let i=0;DAY.forEach((d,j)=>{if(t>=[0,570,950,1290][j])i=j});
  if(i!==dI){const first=dI<0;dI=i;tls.forEach((s,j)=>s.classList.toggle('on',j===i));dlb.textContent=DAY[i][1];
    const sw=()=>dcap.innerHTML=`<p class="hw">${DAY[i][2]}</p>`;
    if(first||reduce)sw();else gsap.timeline().to(dcap,{opacity:0,y:-16,duration:.2,overwrite:true}).add(sw).fromTo(dcap,{y:18},{opacity:1,y:0,duration:.5,ease:'expo.out'})}}
dr();

/* ── reduced motion ── */
const pl=$('.pl');
if(reduce){pl.classList.add('off');dst.t=1180;dr();return}

/* ── прелоадер ── */
Kit.stop();
gsap.timeline()
 .fromTo('.pl .pm',{scale:2.6,rotate:-40,opacity:0},{scale:1,rotate:-12,opacity:1,duration:.55,ease:'power4.in'},.2)
 .fromTo('.pl .pm',{x:-6},{x:0,duration:.5,ease:'elastic.out(1,.3)'})
 .from('.pl-t',{opacity:0,y:10,duration:.5},'-=.4')
 .to('.pl-in',{scale:.92,opacity:0,duration:.45,ease:'power2.in'},'+=.35')
 .fromTo(pl,{clipPath:'inset(0% 0% 0% 0%)'},{clipPath:'inset(0% 0% 100% 0%)',duration:.9,ease:'expo.inOut'},'-=.1')
 .add(()=>{Kit.start();Kit.release();intro()},'-=.55').add(()=>pl.classList.add('off'));

function intro(){const s=new SplitText('.hero h1',{type:'lines,words',mask:'lines'});
  gsap.timeline()
   .from(s.words,{yPercent:115,duration:1.25,stagger:.05,ease:'expo.out'},0)
   .from('.hero .ey,.hero .ld,.bk,.h-note',{y:30,opacity:0,duration:1.1,stagger:.08,ease:'expo.out'},.3)
   .fromTo('.h-stp',{y:120,rotate:12,opacity:0},{y:0,rotate:-3,opacity:1,duration:1.5,ease:'expo.out'},.15)
   .fromTo('.h-stp .pm',{scale:2.4,rotate:-50,opacity:0},{scale:1,rotate:-12,opacity:1,duration:.45,ease:'power4.in'},1.25)
   .fromTo('.h-stp',{x:-5},{x:0,duration:.5,ease:'elastic.out(1,.3)'},1.7)
   .fromTo('.h-hw',{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)',duration:1.2,ease:'power2.inOut'},1.5)
   .fromTo('.h-hw path',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:.8,ease:'power2.inOut'},2.3)}

/* ── прокрутка ── */
Kit.ready(()=>{
  gsap.to('.h-stp .stp',{yPercent:-6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.timeline({scrollTrigger:{trigger:'.day',start:'top top',end:()=>'+='+innerHeight*3.2,pin:true,scrub:.6}})
   .fromTo(dst,{t:360},{t:1440,duration:1,ease:'none',onUpdate:dr}).to({},{duration:.06});
  ScrollTrigger.batch('.ap',{start:'top 90%',once:true,onEnter:b=>gsap.from(b,{y:90,opacity:0,duration:1.2,stagger:.1,ease:'expo.out'})});
  gsap.from('.calw,.let',{y:60,opacity:0,duration:1.2,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:'.bkg-g',start:'top 85%'}});
  gsap.from('.map',{clipPath:'inset(8% 8% 8% 8% round 30px)',duration:1.4,ease:'expo.out',scrollTrigger:{trigger:'.map',start:'top 85%'}});
  gsap.from('.map .wall',{strokeDasharray:1,strokeDashoffset:1,duration:1.8,ease:'power2.inOut',scrollTrigger:{trigger:'.map',start:'top 80%'}});
  ScrollTrigger.create({trigger:'.map',start:'top 70%',once:true,onEnter:()=>route('g')});
  gsap.from('.ft .pm',{scale:2,rotate:-60,opacity:0,duration:.5,ease:'power4.in',scrollTrigger:{trigger:'.ft',start:'top 75%'}});
  ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();
