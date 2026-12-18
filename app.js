{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ===== время в Которе ===== */
let hh=12,mm=0;
try{const p=new Intl.DateTimeFormat('ru-RU',{timeZone:'Europe/Podgorica',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date());hh=+p.find(x=>x.type==='hour').value%24;mm=+p.find(x=>x.type==='minute').value}catch(e){const d=new Date();hh=d.getHours();mm=d.getMinutes()}
const TOD=h=>h>=5&&h<10?'morning':h>=10&&h<17?'day':h>=17&&h<21?'evening':'night';
const NAME={morning:'утро',day:'день',evening:'вечер',night:'ночь'};
const VIEW={morning:['mist','Пераст утром: облака лежат на горах, вода как зеркало'],day:['house','Залив днём: каменный дом у воды и горы напротив'],evening:['dusk','Закат над Бокой Которской'],night:['dusk','Ночь над заливом']};
const HELLO={morning:'Доброе утро.',day:'Добрый день.',evening:'Добрый вечер.',night:'Доброй ночи.'};
const SAY={morning:'Пустые улицы и запах кофе. Город ещё принадлежит местным — самое время подняться к крепости, пока не жарко.',
 day:'Лодка до Пераста отходит от набережной в пяти минутах от дома. Вернётесь как раз к закату.',
 evening:'Закат лучше всего смотреть с крепостных стен. Или с нашей террасы — туда ближе.',
 night:'Площади пустеют, крыши остывают. Слышно только море и, иногда, кошек — их в Которе больше, чем машин.'};
let tod=TOD(hh);const wall=$('#wall'),hero=$('.hero');
$('#now').innerHTML=`Сейчас в Которе <b>${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}</b> — ${NAME[tod]}. Можно посмотреть и в другое время:`;
// заранее грузим все виды
Object.values(VIEW).forEach(([f])=>{const i=new Image();i.src=`img/${f}.webp`});
function setTod(t){
  tod=t;document.body.dataset.tod=t;
  const [f,alt]=VIEW[t];const im=$('#viewImg');if(!im.src.endsWith(f+'.webp')){im.style.opacity='0';setTimeout(()=>{im.src=`img/${f}.webp`;im.onload=()=>{im.style.opacity='1'}},250)}
  im.alt=alt;$$('.tod-b button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.t===t)));
  if(wall.classList.contains('open')){$('#h1').textContent=HELLO[t];$('#lead').textContent=SAY[t]}
}
function openWin(on){
  wall.classList.toggle('open',on);hero.classList.toggle('open',on);
  $('#shL').setAttribute('aria-pressed',String(on));$('#shL').setAttribute('aria-label',on?'Закрыть ставни':'Открыть ставни');
  $('#h1').textContent=on?HELLO[tod]:'Откройте ставни.';
  $('#lead').textContent=on?SAY[tod]:'За ними — залив, крыши и колокола церкви Святого Луки. Четыре апартамента, бронирование напрямую: без комиссии сервисов.';
}
$('#shL').addEventListener('click',()=>openWin(!wall.classList.contains('open')));
$('#shR').addEventListener('click',()=>openWin(!wall.classList.contains('open')));
$$('.tod-b button').forEach(b=>b.addEventListener('click',()=>{setTod(b.dataset.t);if(!wall.classList.contains('open'))openWin(true)}));
setTod(tod);

/* ===== четыре окна ===== */
const A=[{id:'cap',n:'Капитанская',fl:'Первый этаж, 28 м², до 2 гостей',p:45,v:'court',va:'Вид из окна: площадь Старого города, над ней на верёвках висят мётлы',w:'Окна на площадь',tx:'Кровать под балдахином и каменная ниша, где капитан держал судовые журналы.',hear:[['Слышно','колокола Святого Луки в 7:00, днём — площадь'],['Свет','утреннее солнце до полудня']],i:'canopy'},
 {id:'arka',n:'Арка',fl:'Второй этаж, 40 м², до 3 гостей',p:65,v:'alley',va:'Вид из окна: узкий каменный переулок',w:'Окна во двор',tx:'Отдельная спальня под старинным сводом. Самые тихие окна в доме.',hear:[['Слышно','почти ничего — двор закрыт с трёх сторон'],['Свет','мягкий, без прямого солнца, летом прохладно']],i:'p16'},
 {id:'ter',n:'Терраса',fl:'Мансарда, 55 м², до 4 гостей',p:95,v:'roofs',va:'Вид сверху: черепичные крыши Старого города',w:'Окна на крыши и крепость',tx:'Терраса на крыше: отсюда видно крепость Святого Ивана и звёзды над заливом.',hear:[['Слышно','чаек и разговоры на соседних крышах'],['Свет','весь день, закат — прямо на террасе']],i:'suite'},
 {id:'lod',n:'Лоджия Бока',fl:'Третий этаж, 80 м², до 5 гостей',p:140,v:'bay',va:'Вид на Которский залив и Старый город',w:'Окна на залив',tx:'Две спальни и венецианская лоджия. Для семьи или двух пар, которые едут вместе.',hear:[['Слышно','колокола и лодки в заливе'],['Свет','вечернее солнце над водой']],i:'p18'}];
$('#apts').innerHTML=A.map(a=>`<article class="apt" id="a-${a.id}">
 <div class="awin"><div class="in"><img class="v" src="img/${a.v}.webp" alt="${esc(a.va)}" loading="lazy"><button class="p l" type="button" aria-pressed="false" aria-label="Открыть ставни: ${esc(a.n)}"></button><button class="p r" type="button" tabindex="-1" aria-hidden="true"></button></div></div>
 <div class="ai"><h3>${a.n}</h3><p class="fl">${a.fl}. ${a.w}.</p><p class="tx">${a.tx}</p>
 <ul class="hear">${a.hear.map(([k,v])=>`<li><b>${k}:</b> ${v}</li>`).join('')}</ul>
 <div class="row"><p class="pr">от ${a.p} € <small>за ночь</small></p><button class="btn ghost sm op" type="button">Открыть окно</button><a class="btn sm" href="#bron" data-apt="${a.id}">Выбрать даты</a></div>
 <div class="inside"><img src="img/${a.i}.webp" alt="Комната «${esc(a.n)}»" loading="lazy"><span>Внутри — так. Но выбирают обычно по окну.</span></div></div></article>`).join('');
const toggleApt=(art,on)=>{const w=art.querySelector('.awin');on=on??!w.classList.contains('open');w.classList.toggle('open',on);art.querySelector('.p.l').setAttribute('aria-pressed',String(on));art.querySelector('.op').textContent=on?'Закрыть окно':'Открыть окно'};
$('#apts').addEventListener('click',e=>{const art=e.target.closest('.apt');if(!art)return;
  if(e.target.closest('.p,.op'))toggleApt(art);
  const a=e.target.closest('[data-apt]');if(a){$('#apt').value=a.dataset.apt;drawCal()}});
const io=new IntersectionObserver((en,o)=>{en.forEach(x=>{if(x.isIntersecting){o.unobserve(x.target);setTimeout(()=>toggleApt(x.target,true),350)}})},{threshold:.6});$$('.apt').forEach(x=>io.observe(x));

/* ===== бронирование ===== */
const sel=$('#apt');sel.innerHTML=A.map(a=>`<option value="${a.id}">${a.n} — от ${a.p} € за ночь</option>`).join('');
const MO=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const MO2=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const today=new Date();today.setHours(0,0,0,0);
const key=d=>d.getFullYear()*10000+d.getMonth()*100+d.getDate();
const busy=(id,d)=>{const k=key(d)+id.length*131+id.charCodeAt(0)*7;return ((k*2654435761)>>>0)%100<18};
let ci=null,co=null;
const nightPrice=(a,d)=>Math.round(a.p*([5,6,7,8].includes(d.getMonth())?1.3:1));
function drawCal(){
  const a=A.find(x=>x.id===sel.value);let h='';
  for(let m=0;m<2;m++){
    const first=new Date(today.getFullYear(),today.getMonth()+m,1),n=new Date(first.getFullYear(),first.getMonth()+1,0).getDate(),off=(first.getDay()+6)%7;
    h+=`<div class="mo"><h4>${MO[first.getMonth()]} ${first.getFullYear()}</h4><div class="g">${['пн','вт','ср','чт','пт','сб','вс'].map(x=>`<span class="wd">${x}</span>`).join('')}${'<span></span>'.repeat(off)}`;
    for(let d=1;d<=n;d++){const dt=new Date(first.getFullYear(),first.getMonth(),d);const dis=dt<today||busy(a.id,dt);
      const k=key(dt);const isEdge=(ci&&k===key(ci))||(co&&k===key(co));const isIn=ci&&co&&dt>ci&&dt<co;
      h+=`<button type="button" data-k="${dt.getTime()}"${dis?' disabled aria-label="'+d+' — занято"':''} class="${isEdge?'edge':isIn?'in':''}">${d}</button>`}
    h+='</div></div>';
  }
  $('#cal').innerHTML=h;sum();
}
function rangeFree(a,b,id){for(let d=new Date(a);d<b;d.setDate(d.getDate()+1))if(busy(id,d))return false;return true}
$('#cal').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b||b.disabled)return;const d=new Date(+b.dataset.k);
  if(!ci||co||d<=ci){ci=d;co=null}else{if(!rangeFree(ci,d,sel.value)){ci=d;co=null}else co=d}
  drawCal()});
sel.addEventListener('change',()=>{ci=co=null;drawCal()});
function nights(){return ci&&co?Math.round((co-ci)/864e5):0}
function sum(){
  const a=A.find(x=>x.id===sel.value),n=nights();const s=$('#sum');
  if(!ci){s.innerHTML='<p>Выберите в календаре дату заезда.</p>';return}
  if(!co){s.innerHTML=`<p>Заезд ${ci.getDate()} ${MO2[ci.getMonth()]}. Теперь выберите выезд.</p>`;return}
  let t=0;for(let d=new Date(ci);d<co;d.setDate(d.getDate()+1))t+=nightPrice(a,d);
  s.innerHTML=`<p>«${a.n}», ${ci.getDate()} ${MO2[ci.getMonth()]} — ${co.getDate()} ${MO2[co.getMonth()]}, ${n} ${n%10===1&&n%100!==11?'ночь':n%10>=2&&n%10<=4&&(n%100<10||n%100>=20)?'ночи':'ночей'}</p><p class="t">${t} €</p><p class="s">Без комиссии сервисов. Летом цена выше на 30 %. ${n<2?'Минимум две ночи.':''}</p>`;
}
drawCal();
$('#form').addEventListener('submit',e=>{
  e.preventDefault();const n=$('#fn').value.trim(),c=$('#fc').value.trim(),er=$('#ferr');
  let m='';if(!ci||!co)m='Выберите даты заезда и выезда в календаре.';else if(nights()<2)m='Минимум две ночи — выберите выезд позже.';else if(!n||!c)m='Напишите имя и контакт, чтобы Мила могла ответить.';
  er.textContent=m;er.hidden=!m;if(m)return;
  const a=A.find(x=>x.id===sel.value);$('#form').hidden=true;const ok=$('#ok');ok.hidden=false;
  ok.innerHTML=`<p class="big">Хвала, ${esc(n)}.</p><p>Запрос на «${a.n}» у Милы. Она ответит в течение часа — обычно в WhatsApp. Ставни к вашему приезду откроем.</p>`;ok.focus();
});
}
