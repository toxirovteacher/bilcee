/* Mubina Boutique · "Black lacquer & gold": the shop's own black wall with gold flutes, its gold MB ring,
   real footage in a gold portal, clothes hanging on a gold rail, a white shoe hall like the real one, and the building itself. */
window.MYHOME=(()=>{
const byId=id=>P.find(p=>p.id===id);
const of=c=>P.filter(p=>p.cat===c);
const price=p=>p.price?`${p.was?`<s>${num(p.was)}</s>`:''}<b>${num(p.price)}</b><small>${lg(' so‘m',' сум')}</small>`:`<i>${esc(t('askP'))}</i>`;
const sizeGo=el=>{Object.assign(S.filters,{cat:'',size:el.dataset.s,color:'',q:''});save();location.hash='#/catalog'};
const furGo=el=>{const p=byId(el.dataset.p);if(!p)return;$$('.mb-fur-t button').forEach(b=>b.setAttribute('aria-pressed',b===el));
 const img=$('.mb-fur-ph img');gsap.to(img,{opacity:0,duration:.25,onComplete:()=>{img.src=src(cardImgs(p)[0],'l');img.alt=nm(p);$('.mb-fur-n').textContent=nm(p);$('.mb-fur-go').href='#/p/'+p.id;gsap.to(img,{opacity:1,duration:.4})}})};
const flutes=n=>`<div class="mb-fl" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;
const hanger=`<svg class="mb-hg" viewBox="0 0 120 46" aria-hidden="true"><path d="M60 4a6 6 0 1 1 6 6c-3 0-6 2-6 6v3M60 19 6 40h108z" fill="none" stroke="url(#mbgold)" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const hangCard=(p,i)=>`<a class="mb-hang" href="#/p/${p.id}" style="--i:${i}">${hanger}<span class="mb-fr"><img src="${src(cardImgs(p)[0],'l')}" alt="${esc(nm(p))}" loading="lazy" width="900" height="1200"></span>
 <span class="mb-tag"><em>${esc(nm(p))}</em><span class="mb-pr">${price(p)}</span></span></a>`;
const shelfCard=p=>`<a class="mb-shoe" href="#/p/${p.id}"><span class="mb-sp"><img src="${src(cardImgs(p)[0],'m')}" alt="${esc(nm(p))}" loading="lazy" width="600" height="800"></span><em>${esc(nm(p))}</em><span class="mb-pr">${price(p)}</span></a>`;
return {
html(){ACT.mbsize=sizeGo;ACT.mbfur=furGo;
 const NEWIDS=['satin-emb','lace-suit-black','lace-suit-ivory','stone-dress'],ny=[byId('satin-emb')].filter(Boolean),news=NEWIDS.map(byId).filter(Boolean),hang=[...of('outer'),...of('dress')].filter(p=>!NEWIDS.includes(p.id)),shoes=of('shoes'),acc=of('acc'),fur=hang.filter(p=>p.was),
  shoeSizes=(GROUPS.find(g=>g.kind==='shoes')||{list:[]}).list,f0=fur[0];
 return `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="mbgold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A6A2C"/><stop offset=".35" stop-color="#F1DC9C"/><stop offset=".6" stop-color="#B38B3C"/><stop offset="1" stop-color="#E9D49A"/></linearGradient></defs></svg>
<section class="mb-hero" id="mb-hero">
 <div class="mb-hp"><img src="${src('hero1','l')}" alt="${esc(lg('Kashtali qora atlas kostyum, Mubina butigining fotosessiyasidan','Чёрный атласный костюм с вышивкой, фотосессия бутика Mubina'))}" width="1026" height="1280" fetchpriority="high"><img class="mb-hp2" src="${src('hero4','l')}" alt="" width="1026" height="1280"></div>
 <div class="mb-hc"><h1>${lg('Yangi kolleksiya','Новая коллекция')}</h1><p>${ny[0]?esc(nm(ny[0]))+' · ':''}${lg('o‘lchamlar 36–42','размеры 36–42')}</p>
  <a class="mb-go" href="#/p/satin-emb">${lg('Ko‘rish','Смотреть')}</a></div>
</section>

<section class="mb-new"><a class="mb-new-h" href="#/catalog"><h2>${lg('Yangi kelganlar','Новинки')}</h2><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="vh">${lg('Katalogni ochish','Открыть каталог')}</span></a>
 <div class="grid">${news.map(card).join('')}</div></section>

<section class="mb-wall"><div class="mb-wall-h"><h2>${lg('Vitrinada yana','Ещё на витрине')}</h2><p>${lg('Butik videolaridan olingan kiyimlar. Bosing — o‘lcham tanlab buyurtma berasiz.','Вещи из видео бутика. Нажмите, выберите размер и закажите.')}</p></div>
 <div class="mb-rail"><div class="mb-bar" aria-hidden="true"></div><div class="mb-row">${hang.map(hangCard).join('')}</div></div></section>

${f0?`<section class="mb-fur"><div class="mb-fur-ph"><img src="${src(cardImgs(f0)[0],'l')}" alt="${esc(nm(f0))}" loading="lazy" width="900" height="1200"></div>
 <div class="mb-fur-c"><h2 class="mb-fur-n">${esc(nm(f0))}</h2>
  <p class="mb-old"><span>${num(f0.was)}</span><svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true"><path class="mb-cut" d="M2 7 98 3" pathLength="1"/></svg></p>
  <p class="mb-new"><b>${num(f0.price)}</b><small>${lg("so‘m","сум")}</small></p>
  <p class="mb-note">${lg('Narx butikning Instagram videosida ko‘rsatilgan. Hozirgi narxni butik tasdiqlaydi.','Цена показана в Instagram-видео бутика. Актуальную цену подтвердит бутик.')}</p>
  ${fur.length>1?`<div class="mb-fur-t" role="group" aria-label="${esc(lg('Rangi','Цвет'))}">${fur.map((p,i)=>`<button data-a="mbfur" data-p="${p.id}" aria-pressed="${i===0}"><img src="${src(cardImgs(p)[0],'s')}" alt="${esc(nm(p))}"></button>`).join('')}</div>`:''}
  <a class="mb-btn gold mb-fur-go" href="#/p/${f0.id}">${lg('Paltoni ko‘rish','Смотреть пальто')}</a></div></section>`:''}

<section class="mb-hall"><div class="mb-hall-top"><img src="${src('shoes','l')}" alt="${esc(lg('Butikning poyabzal zali','Обувной зал бутика'))}" loading="lazy" width="1200" height="1650"><h2>${lg('Poyabzal zali','Обувной зал')}</h2></div>
 <div class="mb-shelf">${shoes.map(shelfCard).join('')}</div>
 ${shoeSizes.length?`<div class="mb-sz"><p>${lg('O‘lchamingizni bosing:','Нажмите свой размер:')}</p>${shoeSizes.map(s=>`<button data-a="mbsize" data-s="${s}">${s}</button>`).join('')}</div>`:''}</section>

${acc.length?`<section class="mb-acc">${flutes(28)}<div class="mb-acc-g">${acc.map(p=>`<a href="#/p/${p.id}"><span class="mb-fr"><img src="${src(cardImgs(p)[0],'l')}" alt="${esc(nm(p))}" loading="lazy" width="900" height="1200"></span><em>${esc(nm(p))}</em><span class="mb-pr">${price(p)}</span></a>`).join('')}
 <div class="mb-acc-t"><h2>${lg('Libosga sumka va ro‘mol','Сумка и платок к образу')}</h2><p>${lg('Vitrinadagi libos bilan birga tanlang.','Подберите к платью с витрины.')}</p></div></div></section>`:''}

<section class="mb-house"><div class="mb-house-ph"><img src="${src('front','l')}" alt="${esc(lg('Mubina butigi binosi','Здание бутика Mubina'))}" loading="lazy" width="1200" height="1750"></div>
 <div class="mb-house-c">${MB_RING('hsg')}<h2>${lg('Butikda kutamiz','Ждём вас в бутике')}</h2>
  <p class="mb-addr">${esc(addr())}</p><p>${lg('Har kuni','Каждый день')} ${F.open}–${F.close}</p>
  <div class="mb-cta"><a class="mb-btn gold" href="${F.map}" target="_blank" rel="noopener">${lg('Xaritada ochish','Открыть на карте')}</a><a class="mb-btn" href="tel:${F.tel}">${F.telShow}</a></div>
  <div class="mb-kids"><img src="${src('kids','m')}" alt="" loading="lazy" width="600" height="800"><p>${lg('Binoda bolalar bo‘limi ham bor.','В здании есть и детский отдел.')}</p></div></div></section>

${REELS.length?`<section class="mb-reels"><div class="mb-wall-h"><h2>${lg('Instagramdagi videolar','Видео в Instagram')}</h2><p>@${esc(F.ig)} · ${lg('85 mingdan ortiq obunachi','более 85 тысяч подписчиков')}</p></div>
 <div class="mb-ph-row">${REELS.map(r=>`<a class="mb-phone" href="#/reel/${r.id}"><span class="mb-scr">${r.video&&!RM()?`<video src="${r.video}" poster="${src(r.img,'m')}" muted loop playsinline preload="none"></video>`:`<img src="${src(r.img,'m')}" alt="" loading="lazy">`}</span>
  <span class="mb-rv"><b>${esc(r.views)}</b> ${lg('ko‘rish','просмотров')}</span><em>${esc(nm(r))}</em></a>`).join('')}</div></section>`:''}

<footer class="mb-end">${flutes(40)}<div class="mb-end-c"><p class="mb-end-w">MUBINA</p>
 <p class="mb-tels"><a href="tel:${F.tel}">${F.telShow}</a><a href="tel:${F.tel2}">${F.tel2Show}</a></p>
 <p>${esc(fact(F.delivery.short,S.lang))}</p><p><a href="https://instagram.com/${esc(F.ig)}" target="_blank" rel="noopener">Instagram @${esc(F.ig)}</a></p>${fineHTML()}</div></footer>`},
enter(){if(RM())return;
 gsap.fromTo('.mb-hp img',{scale:1.12},{scale:1,duration:2.4,ease:'power2.out'});
 gsap.from('.mb-hc>*',{y:20,opacity:0,duration:.9,stagger:.12,delay:.5,ease:'power3.out',clearProps:'transform,opacity'})},
scenes(){
 /* hero: the portal opens to the full screen and the fluted wall slides away as you scroll */
 const mm=gsap.matchMedia();
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
  /* hero: the photo drifts slower than the page, the words lift away */
  gsap.to('.mb-hp img',{yPercent:10,ease:'none',scrollTrigger:{trigger:'#mb-hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.mb-hc',{y:-40,opacity:0,ease:'none',scrollTrigger:{trigger:'#mb-hero',start:'30% top',end:'bottom top',scrub:true}});

  /* the gold sheen runs along the flutes with the scroll */
  gsap.to('.mb-fl',{'--sh':'130%',ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});
  /* hangers sway with scroll speed, like clothes on a moving rail */
  const sway=gsap.quickTo('.mb-hang',"rotation",{duration:.9,ease:'elastic.out(1,.35)'});
  let st0;ScrollTrigger.create({trigger:'.mb-wall',start:'top bottom',end:'bottom top',onUpdate:s=>{sway(gsap.utils.clamp(-3.5,3.5,s.getVelocity()/-400));clearTimeout(st0);st0=setTimeout(()=>sway(0),120)}});
  const row=$('.mb-row');if(row){let lx=row.scrollLeft,tm;row.addEventListener('scroll',()=>{sway(gsap.utils.clamp(-4,4,(row.scrollLeft-lx)/-8));lx=row.scrollLeft;clearTimeout(tm);tm=setTimeout(()=>sway(0),90)},{passive:true})}
  /* the old price is struck through in gold, the new one counts up */
  const nb=$('.mb-new b');if(nb){const to=+String(nb.textContent).replace(/\D/g,'')||0,o={v:to};
   gsap.timeline({scrollTrigger:{trigger:'.mb-fur',start:'top 65%'}}).from('.mb-cut',{strokeDashoffset:1,duration:.7,ease:'power2.inOut'})
    .from(o,{v:Math.round(to*1.67),duration:1.1,ease:'power3.out',onUpdate:()=>nb.textContent=num(Math.round(o.v/1000)*1000)},'-=.2')}
  gsap.fromTo('.mb-house-ph img',{scale:1.18,yPercent:-6},{scale:1,yPercent:6,ease:'none',scrollTrigger:{trigger:'.mb-house',start:'top bottom',end:'bottom top',scrub:true}});
  gsap.fromTo('.mb-hall-top img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.mb-hall',start:'top bottom',end:'top top',scrub:true}});
 });
 /* the phone videos play only while they are on screen */
 const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.35});
 $$('.mb-phone video').forEach(v=>io.observe(v));
 }}})();
