function productPriceMarkup(x){if(x.includedNote)return `<span class="included-note">${x.includedNote}</span>`;return x.priceCny?`<span class="product-price"><span>${x.priceLabel}</span><strong>¥${x.priceCny.toLocaleString("en-US")}</strong></span>`:x.pricePending?`<span class="product-price is-pending"><span>售价</span><strong>待定</strong></span>`:""}
function uiIcon(name){return `<svg class="ui-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24"><use href="#focux-${name}"></use></svg>`}
const ipInfo={bugatti:{name:'布加迪精酿啤酒',en:'BUGATTI MENEGOLLI',image:'home/s30-image90.webp',text:'布加迪精酿啤酒品牌系列，以鲜明的品牌视觉与系列表达，连接文化与生活方式。',auth:[]},bruce:{name:'李小龙',en:'BRUCE LEE',image:'editorial/bruce-reading.webp',text:'李小龙的影响跨越银幕与武术，延伸至体育、音乐及流行文化。他鲜明的个人风格与哲学思考，持续启发不同领域的创作者与爱好者。',auth:['image9.webp','image10.webp']},molang:{name:'萌浪兔',en:'MOLANG',image:'molang.webp',text:'萌浪与 PIU PIU 的相遇，让独自的旅程变成彼此陪伴的故事。温暖与友谊，是这个角色世界里简单而动人的力量。',auth:['image32.webp']},disney:{name:'迪士尼',en:'DISNEY',image:'disney.webp',text:'以经典角色与丰富的故事世界连接不同年龄的观众，持续带来欢乐、想象与情感共鸣。',auth:['image46.webp']},cat:{name:'魔鬼猫',en:'ZOMBIESCAT',image:'cat.webp',text:'来自未来星球的魔鬼猫，以鲜明外形与个性态度传递积极能量，呈现富有辨识度的潮流文化表达。',auth:['image59.webp']},avengers:{name:'复仇者联盟5',en:'AVENGERS 5',image:'gallery/avengers-set-assembled.webp',text:'图中为复仇者联盟5主题产品套装组装后的成品。金属面部造型与绿色兜帽形成完整的主题形象；下方展示同一套装中的头戴耳机、消毒喷雾、蓝牙音箱与挎包。',auth:[]},stan:{name:'斯坦李',en:'STAN LEE',image:'editorial/stan-working.webp',text:'鲜明的人物形象与漫画创作精神，连接超级英雄文化与爱好者，启发具有辨识度的视觉表达。',auth:[]},jewel:{name:'Jewel',en:'POW! / JEWEL',image:'jewel.webp',text:'Jewel 是 Stan Lee 为香港女歌手邓紫棋 G.E.M. 创作的个人人物形象。从人物原型与创作缘起出发，探索角色、产品与视觉表达。',auth:['image19.webp']}};
const filmInfo={jewel:{title:'Jewel · AI 电影项目',text:'以 Jewel 的英雄故事与世界观为基础，探索 AI 电影的影像叙事与视觉表达。',image:'s33-image118.webp'},live:{title:'真人短剧',text:'围绕真人短剧开展内容承制、制作与发行合作，以多样题材连接观众。',image:'s39-image143.webp'},ai:{title:'AI 短剧',text:'结合 AI 创作与影像制作，探索悬疑、惊悚、奇幻等题材及海外内容表达。',image:'s40-image151.webp'},goshot:{title:'GoShot · 海外短剧平台',text:'面向海外观众的 AI 短剧平台，聚焦悬疑、惊悚、恐怖与奇幻，探索内容创作、传播与观看体验的连接。',image:'s41-image157.webp'}};
const dialog=document.querySelector('#detail-dialog'),content=document.querySelector('#detail-content');let activeTrigger=null,activeIp=null;
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
function ipMarkup(key){const x=ipInfo[key];return `<div class="detail-top"><div class="detail-visual">${key==='avengers'?`<button class="set-detail-finished" data-gallery-open="avengers-set" data-gallery-view="5" aria-label="放大查看组装后的成品"><img src="assets/${x.image}" alt="复仇者联盟5主题套装组装后的成品"><span>组装后的成品 ${uiIcon('arrow-up-right')}</span></button>`:`<img src="assets/${x.image}" alt="${x.name}形象">`}</div><div class="detail-copy"><p class="eyebrow">${x.en}</p><h2>${x.name}</h2><p>${x.text}</p></div></div>${cultureMarkup(key)}${galleryMarkup(key)}${x.auth.length?`<section class="authorization"><h3 class="icon-label">${uiIcon('authorization')}对应授权资料</h3><p>查看对应 IP 的授权资料，点击图片可放大。</p><div class="authorization-grid">${x.auth.map((f,i)=>`<button data-auth="${f}" aria-label="放大${x.name}授权资料${i+1}"><img src="assets/home/${f}" alt="${x.name}授权资料${i+1}"><small>查看授权资料 ↗</small></button>`).join('')}</div></section>`:''}`}
function openDialog(markup,trigger){activeTrigger=trigger;content.innerHTML=markup;dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden'}
document.addEventListener('click',e=>{const ip=e.target.closest('[data-ip]');if(ip){activeIp=ip.dataset.ip;openDialog(ipMarkup(activeIp),ip)}const film=e.target.closest('[data-film]');if(film){const x=filmInfo[film.dataset.film];openDialog(`<div class="film-detail"><p class="eyebrow">FOCUX MEDIA</p><h2>${x.title}</h2><p>${x.text}</p><img src="assets/home/${x.image}" alt="${x.title}"></div>`,film)}const auth=e.target.closest('[data-auth]');if(auth){content.innerHTML=`<div class="auth-enlarged"><button data-return-ip>← 返回 IP 介绍</button><img src="assets/home/${auth.dataset.auth}" alt="对应IP授权资料放大图"></div>`;dialog.scrollTop=0;content.querySelector('button').focus()}if(e.target.closest('[data-return-ip]')){content.innerHTML=ipMarkup(activeIp);dialog.scrollTop=0;content.querySelector('[data-auth]')?.focus()}});
document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>{document.body.style.overflow='';activeTrigger?.focus()});

// Keep the mobile navigation predictable for keyboard and pointer users.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
document.addEventListener('click',e=>{if(nav.classList.contains('open')&&!e.target.closest('header')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});
window.addEventListener('resize',()=>{if(innerWidth>760){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});

function galleryMarkup(brand){const items=ipGalleries.filter(x=>x.brand===brand&&x.category!=='culture');if(!items.length)return '';if(brand==='avengers'){const x=items[0];return `<section class="detail-gallery">${productPriceMarkup(x)}<h3>套装组成</h3><p>以下四个组成部分属于同一套装。点击图片可放大查看；消毒喷雾提供两张细节视图。</p><div class="set-composition set-composition-detail">${[0,1,3,4].map(i=>`<button data-gallery-open="${x.id}" data-gallery-view="${i}" aria-label="放大查看${x.views[i].title}"><img src="${x.views[i].src}" alt="套装${x.views[i].title}" loading="lazy"><span>${i===1?'消毒喷雾':x.views[i].title}<b>${uiIcon('arrow-up-right')}</b></span></button>`).join('')}</div></section>`}const name=brand==='stan'?'02 / 产品与衍生设计':brand==='bruce'||brand==='jewel'?'02 / 产品与衍生设计':'系列与场景';return `<section class="detail-gallery"><h3>${name}</h3><p>点击图片放大查看。部分图片为产品方案或示意展示。</p><div class="gallery-grid">${items.map(x=>`${x.detailUrl?`<a class="gallery-tile product-entry" href="${x.detailUrl}">`:`<button class="gallery-tile" data-gallery-open="${x.id}" aria-label="放大查看${x.title}">`}<span class="gallery-picture"><img src="${x.src}" alt="${x.title}" loading="lazy"><b>${uiIcon('arrow-up-right')}</b></span><span class="gallery-title">${x.title}</span><small>${x.kind}</small>${productPriceMarkup(x)}${x.detailUrl?`<span class="product-detail-cta">查看产品详情 ↗</span></a>`:"</button>"}`).join('')}</div></section>`}
const lightbox=document.createElement('dialog');lightbox.className='gallery-lightbox';lightbox.setAttribute('aria-label','IP图片浏览');document.body.appendChild(lightbox);let galleryItems=[],galleryIndex=0,galleryTrigger;
function showGalleryImage(){const x=galleryItems[galleryIndex];lightbox.innerHTML=`<button class="lightbox-close" aria-label="关闭图片">${uiIcon('close')}</button><div class="lightbox-frame"><img src="${x.src}" alt="${x.title}"></div><div class="lightbox-caption"><div><p>${x.title}</p><small>${x.kind}</small>${productPriceMarkup(x)}${x.detailUrl?`<a href="${x.detailUrl}" class="product-detail-cta">查看产品详情 ↗</a>`:""}</div><div class="lightbox-controls"><button data-gallery-step="-1" aria-label="上一张图片">←</button><span aria-live="polite">${galleryIndex+1} / ${galleryItems.length}</span><button data-gallery-step="1" aria-label="下一张图片">→</button></div></div>`}
document.addEventListener('click',e=>{const trigger=e.target.closest('[data-gallery-open]');if(!trigger)return;const x=ipGalleries.find(x=>x.id===trigger.dataset.galleryOpen);if(!x)return;if(x.detailUrl){location.href=x.detailUrl;return;}galleryTrigger=trigger;galleryItems=x.views?x.views.map(v=>({...v,kind:x.title,pricePending:v.src===x.src&&x.pricePending})):ipGalleries.filter(i=>i.brand===x.brand&&(x.category==='culture'||i.category!=='culture'));galleryIndex=x.views?Number(trigger.dataset.galleryView||0):galleryItems.findIndex(i=>i.id===x.id);showGalleryImage();lightbox.showModal();document.body.style.overflow='hidden';lightbox.querySelector('.lightbox-close').focus()});
lightbox.addEventListener('click',e=>{if(e.target.closest('.lightbox-close'))lightbox.close();const step=e.target.closest('[data-gallery-step]');if(step){galleryIndex=(galleryIndex+Number(step.dataset.galleryStep)+galleryItems.length)%galleryItems.length;showGalleryImage();lightbox.querySelector(`[data-gallery-step="${step.dataset.galleryStep}"]`).focus()}if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close()}});
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();galleryIndex=(galleryIndex+(e.key==='ArrowRight'?1:-1)+galleryItems.length)%galleryItems.length;showGalleryImage();lightbox.querySelector('.lightbox-close').focus()}});
lightbox.addEventListener('close',()=>{if(!dialog.open)document.body.style.overflow='';galleryTrigger?.focus()});

// Pause while reading, interacting, off-screen, or viewing IP details.
(()=>{
 const root=document.querySelector('.ip-carousel');if(!root)return;
 const slides=[...root.querySelectorAll('.ip-slide')],dots=[...root.querySelectorAll('[data-carousel-to]')];
 const pause=root.querySelector('[data-carousel-pause]'),announce=root.querySelector('.carousel-announcement');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let index=0,elapsed=0,last=0,userPaused=reduced.matches,hover=false,focused=false,visible=true,startX=0,startY=0,swiping=false;
 const duration=6000;
 const syncPause=()=>{pause.setAttribute('aria-pressed',String(userPaused));pause.setAttribute('aria-label',userPaused?'播放自动轮播':'暂停自动轮播');pause.firstElementChild.textContent=userPaused?'▶':'Ⅱ'};
 function show(next,manual=false){
  index=(next+slides.length)%slides.length;elapsed=0;root.style.setProperty('--carousel-progress','0');
  slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===index);slide.setAttribute('aria-hidden',String(i!==index));slide.inert=i!==index});
  dots.forEach((dot,i)=>{dot.classList.toggle('is-active',i===index);dot.setAttribute('aria-current',String(i===index))});
  root.querySelector('.ip-carousel-counter b').textContent=String(index+1).padStart(2,'0');
  if(manual)announce.textContent=slides[index].getAttribute('aria-label');
 }
 root.querySelector('[data-carousel-prev]').addEventListener('click',()=>show(index-1,true));
 root.querySelector('[data-carousel-next]').addEventListener('click',()=>show(index+1,true));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i,true)));
 pause.addEventListener('click',()=>{userPaused=!userPaused;syncPause()});syncPause();
 root.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});root.addEventListener('pointerleave',()=>hover=false);
 root.addEventListener('focusin',()=>focused=true);root.addEventListener('focusout',()=>{queueMicrotask(()=>focused=root.contains(document.activeElement))});
 root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1),true)}});
 const stage=root.querySelector('.ip-carousel-stage');
 stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.isPrimary===false)return;startX=e.clientX;startY=e.clientY;swiping=true});
 stage.addEventListener('pointerup',e=>{if(!swiping)return;swiping=false;const dx=e.clientX-startX,dy=e.clientY-startY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3){show(index+(dx<0?1:-1),true)}});
 stage.addEventListener('pointercancel',()=>swiping=false);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.15}).observe(root);
 reduced.addEventListener('change',e=>{if(e.matches){userPaused=true;syncPause()}});
 function tick(now){const delta=last?Math.min(now-last,100):0;last=now;
  if(!userPaused&&!hover&&!focused&&visible&&!document.hidden&&!swiping&&!document.querySelector('dialog[open]')){
   elapsed+=delta;if(elapsed>=duration)show(index+1);root.style.setProperty('--carousel-progress',String(elapsed/duration));
  }
  requestAnimationFrame(tick);
 }
 requestAnimationFrame(tick);
})();

const cultureStories = {"bruce": {"lead": "力量之外，思想长存。", "intro": "李小龙（1940—1973）的影响，跨越武术、电影与流行文化。从香港的成长经历，到美国的教学探索，再到银幕上的突破，他持续寻找属于自己的表达方式。", "body": "在武术训练之外，他阅读、书写，也研究身体与镜头的关系。截拳道所强调的开放与个人表达，让他的文化影响延伸到银幕之外。通过生活照片、师承影像与著述，走近一个不断学习、思考与创作的李小龙。", "timeline": [["1940", "生于旧金山，成长于香港。"], ["1959—1960年代", "赴美生活、教学，探索个人武术表达。"], ["1971—1973", "回港发展电影，留下具有国际影响的银幕作品。"]]}, "jewel": {"lead": "从真实的灵感，到英雄的想象。", "intro": "Jewel 是 Stan Lee 为香港女歌手邓紫棋 G.E.M. 创作的个人人物形象。她的歌声与舞台能量，成为这个英雄角色的重要创作灵感。", "body": "2018 年，Jewel 在上海的 Stan Lee 相关活动中公开亮相。原始视觉以鲜明的角色轮廓、舞台氛围与动作姿态，把音乐人的个人表达转化为英雄形象。这里从人物原型与创作缘起出发，再走向角色设计、产品与后续视觉演绎。", "timeline": [["创作缘起", "Stan Lee 与 G.E.M. 相遇，人物与歌声成为灵感。"], ["2018", "Jewel 角色公开亮相。"], ["视觉延展", "由原始形象，探索产品设计与影像表达。"]]}, "stan": {"lead": "每个英雄背后，都有想象的起点。", "intro": "Stan Lee（1922—2018）是一位漫画编剧、编辑与创作者。他与 Jack Kirby、Steve Ditko 等艺术家合作，将人物的日常烦恼、情感与责任融入超级英雄故事。", "body": "从故事构思到分镜批注，从纸上的对白到更广阔的影像世界，创作始终贯穿他的人生。人物影像、漫画笔记与公开活动记录，呈现了他对故事、读者和想象力的持续热情。", "timeline": [["1941", "以 Stan Lee 署名发表早期文字故事。"], ["1960年代", "与多位艺术家共同塑造经典漫画角色。"], ["2008年度", "获美国国家艺术奖章，创作影响延续至今。"]]}};
function cultureMarkup(key){const c=cultureStories[key];if(!c)return '';const items=ipGalleries.filter(x=>x.brand==='culture-'+key);return `<section class="detail-culture"><p class="eyebrow">01 / CULTURE & ORIGINS</p><h3>文化与创作档案</h3><h4>${c.lead}</h4><p>${c.intro}</p><p>${c.body}</p><ol class="culture-timeline">${c.timeline.map(([y,t])=>`<li><strong>${y}</strong><p>${t}</p></li>`).join('')}</ol><div class="culture-image-grid">${items.slice(1).map(x=>`<button class="gallery-tile" data-gallery-open="${x.id}" aria-label="放大查看${x.title}"><span class="gallery-picture"><img src="${x.src}" alt="${x.title}" loading="lazy"><b>${uiIcon('arrow-up-right')}</b></span><span class="gallery-title">${x.title}</span></button>`).join('')}</div></section>`}

// V11 contact QR dialog
(() => {
  const qrDialog = document.querySelector('#contact-qr-dialog');
  if (!qrDialog) return;
  let trigger = null;
  let previousOverflow = '';
  document.querySelectorAll('[data-contact-qr]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      previousOverflow = document.body.style.overflow;
      qrDialog.showModal();
      document.body.style.overflow = 'hidden';
    });
  });
  qrDialog.querySelector('[data-contact-qr-close]').addEventListener('click', () => qrDialog.close());
  qrDialog.addEventListener('click', event => {
    if (event.target !== qrDialog) return;
    const rect = qrDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) qrDialog.close();
  });
  qrDialog.addEventListener('close', () => {
    document.body.style.overflow = previousOverflow;
    trigger?.focus({preventScroll: true});
  });
})();
