/* Casa Kotor — одна сцена: арка раскрывается в залив. Остальное — тихо. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:900px)').matches;
gsap.registerPlugin(ScrollTrigger);

let lenis=null;
if(!reduce&&window.Lenis){lenis=new Lenis({lerp:.12});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const t=$(a.getAttribute('href'));if(!t)return;e.preventDefault();lenis?lenis.scrollTo(t,{offset:-10,duration:1.2}):t.scrollIntoView({behavior:'smooth'})});

/* шапка */
const nav=$('#nav');ScrollTrigger.create({start:innerHeight*1.2,onToggle:s=>nav.classList.toggle('sc',s.isActive)});

if(!reduce){
  /* герой: вход */
  gsap.from(['.hero-k','.hero-t','.hero-s','.hero-cue'],{y:30,opacity:0,duration:1.4,ease:'expo.out',stagger:.08,delay:.2});
  gsap.from('.arch img',{scale:1.3,duration:2.4,ease:'expo.out'});
  /* арка раскрывается во весь экран */
  const arch=$('#arch');
  gsap.timeline({scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom bottom',scrub:.6}})
    .to(arch,{clipPath:'inset(0vh 0vw 0vh 0vw round 0vw 0vw 0vw 0vw)',ease:'power2.inOut',duration:1},0)
    .to('.arch img',{scale:1,ease:'none',duration:1},0)
    .to(['.hero-k','.hero-s','.hero-cue'],{opacity:0,duration:.3},0)
    .to('.hero-t',{color:'#E9E8E3',duration:.4},.55)
    .to(arch,{'--sh':1,duration:.4},.55);
  /* дальние фото — лёгкий параллакс */
  gsap.to('.place-img img',{scale:1,ease:'none',scrollTrigger:{trigger:'.place',start:'top bottom',end:'bottom top',scrub:true}});
}

/* отзывы */
const Q=[['Проснулись от колоколов — лучший будильник в жизни. Мила оставила домашний пршут и вино.','Анна, Москва. Жила в «Капитанской»'],
['Терраса на крыше — отдельный повод вернуться. Звёзды над заливом такие, что не хочется спать.','Игорь и Лена, Москва. Жили в «Террасе»'],
['Толстые каменные стены: в августе внутри прохладно даже без кондиционера.','Марко, Любляна. Жил в «Арке»'],
['До Морских ворот правда две минуты. Чемоданы нам помогли донести по ступенькам.','Ольга, Тбилиси. Жила в «Лоджии Бока»'],
['Бронировали напрямую — вышло дешевле, чем на сервисах, и ответили за десять минут.','Дмитрий, Москва. Жил в «Арке»']];
let qi=0;const qt=$('#qt'),qa=$('#qa'),qn=$('#qn');
function show(d){qi=(qi+d+Q.length)%Q.length;gsap.to([qt,qa],{opacity:0,y:-8,duration:.25,onComplete(){qt.textContent=Q[qi][0];qa.textContent=Q[qi][1];qn.textContent=(qi+1)+' / '+Q.length;gsap.fromTo([qt,qa],{opacity:0,y:10},{opacity:1,y:0,duration:.6,ease:'expo.out'})}})}
$('#qp').onclick=()=>show(-1);$('#qx').onclick=()=>show(1);

/* бронирование */
const fr=$('#fr'),fi=$('#fi'),fo=$('#fo'),sn=$('#sn'),ss=$('#ss');
const iso=d=>d.toISOString().slice(0,10);const t0=new Date();t0.setDate(t0.getDate()+1);fi.min=iso(t0);fo.min=iso(new Date(+t0+864e5*2));
function calc(){const a=new Date(fi.value),b=new Date(fo.value),n=Math.round((b-a)/864e5);
  if(!fi.value||!fo.value){sn.textContent='Выберите даты';ss.textContent='—';return 0}
  if(n<2){sn.textContent='Минимум две ночи';ss.textContent='—';return 0}
  const w=n%10===1&&n%100!==11?'ночь':[2,3,4].includes(n%10)&&![12,13,14].includes(n%100)?'ночи':'ночей';
  sn.textContent=n+' '+w+' × '+fr.value+' €';ss.textContent=(n*fr.value).toLocaleString('ru-RU')+' €';return n}
[fr,fi,fo].forEach(el=>el.addEventListener('input',()=>{if(el===fi&&fi.value){const m=new Date(+new Date(fi.value)+864e5*2);fo.min=iso(m);if(!fo.value||new Date(fo.value)<m)fo.value=iso(m)}calc()}));
$$('[data-pick]').forEach(b=>b.addEventListener('click',()=>{const o=[...fr.options].find(o=>o.text.startsWith(b.dataset.pick));if(o)fr.value=o.value;calc();const t=$('#book');lenis?lenis.scrollTo(t,{duration:1.2}):t.scrollIntoView({behavior:'smooth'});setTimeout(()=>fi.focus({preventScroll:true}),1300)}));
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.target,m=$('#fm');
  if(!calc()){m.textContent='Укажите даты заезда и выезда — минимум две ночи.';return}
  if(!f.name.value.trim()||!f.contact.value.trim()){m.textContent='Укажите имя и как с вами связаться.';return}
  m.textContent='Запрос отправлен. Мила ответит в течение часа.';f.querySelector('.btn').disabled=true});
})();
