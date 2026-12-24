/* Dubai House Andijon home: pointed arches (the shop's Dubai theme) frame the shop's own Reels covers;
   real prices, sizes and origin from its posts; the most-watched dresses first. */
window.MYHOME=(()=>{
const V=window.DH_VIEWS||{},C=window.DH_CODES||{};
const k=n=>n>=1000?(n/1000).toFixed(n>=10000?0:1).replace('.0','')+lg(' ming',' тыс.'):String(n);
const byViews=()=>[...P].sort((a,b)=>(V[b.id]||0)-(V[a.id]||0));
const go=el=>{Object.assign(S.filters,{cat:el.dataset.c,size:'',color:'',q:''});save();location.hash='#/catalog'};
const archCard=p=>`<a class="dh-ac" href="#/p/${p.id}"><span class="dh-arch"><img src="${src(cardImgs(p)[0],'m')}" alt="${esc(nm(p))}" loading="lazy" width="480" height="853"><i class="dh-v">${k(V[p.id]||0)} ${lg('ko‘rish','просм.')}</i></span>
 <em>${esc(nm(p))}</em><span class="dh-pr"><b>${num(p.price)}</b> ${lg('so‘m','сум')}</span><small>${p.sizes&&p.sizes[0]!=='Standart'?esc(p.sizes[0]+'–'+p.sizes[p.sizes.length-1]):lg('Aksiya','Акция')}</small></a>`;
return {
html(){ACT.dhcat=go;
 const top=byViews().slice(0,6),hero=byViews().slice(0,3),cnt=c=>P.filter(p=>p.cat===c).length;
 const vids=REELS.map(r=>({...r,v:(window.DH_REELV||{})[r.id]}));
 return `<section class="dh-hero"><div class="dh-hero-arches">${hero.map((p,i)=>`<a href="#/p/${p.id}" class="dh-ha a${i}"><img src="${src(cardImgs(p)[0],'l')}" alt="${esc(nm(p))}" ${i?'loading="lazy"':'fetchpriority="high"'} width="480" height="853"></a>`).join('')}</div>
 <div class="dh-hero-t"><p class="dh-kick">Andijon · ${lg('Cho‘lpon shoh ko‘chasi 5B','ул. Чулпон шох 5Б')}</p><h1>Dubai House</h1><p class="dh-sub">${lg('Muslima ayollar liboslari — Dubay, Turkiya va Xitoydan. Har kuni 9:00 dan 23:00 gacha.','Одежда для мусульманок — из Дубая, Турции и Китая. Каждый день с 9:00 до 23:00.')}</p>
 <div class="dh-cta"><a class="dh-btn fill" href="#/catalog">${lg('Katalogni ochish','Открыть каталог')}</a><a class="dh-btn" href="tel:${F.tel}">${F.telShow}</a></div></div></section>

<section class="dh-org"><h2>${lg('Qayerdan keladi','Откуда')}</h2><div class="dh-org-r">${STORE.cats.map(c=>{const p=P.find(x=>x.cat===c.id);return `<button class="dh-oc" data-a="dhcat" data-c="${c.id}"><span class="dh-arch sm">${p?`<img src="${src(cardImgs(p)[0],'m')}" alt="" loading="lazy">`:''}</span><b>${esc(nm(c))}</b><small>${cnt(c.id)} ${lg('model','моделей')}</small></button>`}).join('')}</div></section>

<section class="dh-top"><div class="dh-h"><h2>${lg('Eng ko‘p ko‘rilganlar','Самые просматриваемые')}</h2><p>${lg('Instagramdagi videolari eng ko‘p ko‘rilgan liboslar.','Платья, чьи видео в Instagram посмотрели больше всего.')}</p></div>
 <div class="dh-row">${top.map(archCard).join('')}</div></section>

<section class="dh-all"><a class="dh-h dh-hl" href="#/catalog"><h2>${lg('Yangi kelganlar','Новинки')}</h2><span>${P.length} ${lg('model','моделей')} →</span></a><div class="grid">${P.slice(0,8).map(card).join('')}</div>
 <a class="dh-btn fill wide" href="#/catalog">${lg('Barchasini ko‘rish','Смотреть все')}</a></section>

${vids.length?`<section class="dh-reels"><div class="dh-h"><h2>${lg('Instagramdagi videolar','Видео в Instagram')}</h2><p>@${esc(F.ig)}</p></div><div class="dh-row">${vids.map(r=>`<a class="dh-ph" href="${r.url}" target="_blank" rel="noopener"><span class="dh-scr">${r.v&&!RM()?`<video src="${r.v}" poster="${src(r.img,'m')}" muted loop playsinline preload="none"></video>`:`<img src="${src(r.img,'m')}" alt="" loading="lazy">`}</span><b>${k(r.views)} ${lg('ko‘rish','просмотров')}</b></a>`).join('')}</div></section>`:''}

<section class="dh-visit"><div class="dh-visit-a">${DH_ARCH}</div><div><h2>${lg('Butikka keling','Приходите в бутик')}</h2><p class="dh-addr">${esc(addr())}</p><p>${lg('Har kuni','Каждый день')} ${F.open}–${F.close}</p>
 <p class="dh-tels"><a href="tel:${F.tel}">${F.telShow}</a><a href="tel:${F.tel2}">${F.tel2Show}</a></p>
 <div class="dh-cta"><a class="dh-btn fill" href="${F.map}" target="_blank" rel="noopener">${lg('Xaritada ochish','Открыть на карте')}</a><a class="dh-btn" href="https://instagram.com/${esc(F.ig)}" target="_blank" rel="noopener">Instagram</a></div></div></section>
<footer class="dh-end"><p class="dh-end-w">Dubai House</p>${fineHTML()}</footer>`},
enter(){if(RM())return;gsap.from('.dh-ha',{y:40,opacity:0,duration:1.1,stagger:.12,ease:'power3.out',clearProps:'transform,opacity'});gsap.from('.dh-hero-t>*',{y:18,opacity:0,duration:.9,stagger:.1,delay:.3,ease:'power3.out',clearProps:'transform,opacity'})},
scenes(){
 const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;e.isIntersecting?v.play().catch(()=>{}):v.pause()}),{threshold:.35});
 $$('.dh-ph video').forEach(v=>io.observe(v));
 if(!RM())gsap.utils.toArray('.dh-ha img').forEach((im,i)=>gsap.to(im,{yPercent:8+i*3,ease:'none',scrollTrigger:{trigger:'.dh-hero',start:'top top',end:'bottom top',scrub:true}}));
}}})();
