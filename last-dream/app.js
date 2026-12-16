'use strict';
const {books,groups,entries} = window.CATALOG;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const names = Object.fromEntries(groups);
const main = $('#main'), search = $('#search'), input = $('#search input'), drawer = $('#drawer');
const escapeHtml = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain = html => html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const entryLink = e => '#entry/'+e.id;
const sourceLink = e => '#book/'+e.b+'/'+e.anchor;
const byTitle = name => entries.find(e=>e.title===name);
const count = id => entries.filter(e=>e.group===id).length;
const storageKey = 'last-dream:bookmarks';
let saved = new Set(), slide=0, listMode=false, toastTimer;
try {saved = new Set(JSON.parse(localStorage.getItem(storageKey)||'[]'))} catch {}
const features = [
  ['狼鹿','deer','来自灵界的白色精灵，头生鹿角。雪地森林深处，一只虚弱的幼体正等待着旅人的帮助。'],
  ['棱镜之森','prism','晶木在日光下折出七彩的光束。沿着溪岸的彩纹前行，林下深处藏着通往彩晶洞穴的裂隙。'],
  ['发光蘑菇地','mushroom','巨大的菌伞在水洼里映出柔光。越过浮游的孢子与薄雾，林间的光亮便一点点暗了下去。'],
  ['微光','glimmer','入夜后，一点星光从天空落下。走近这位失去记忆的旅伴，跟随它去感知世界的异变。']
];
const shortcuts = [
  ['0/当前制作范围','当前制作范围'],['2','第一章剧情'],['1','世界观与属性'],
  ['11','系统与数值'],['14','星塔网络'],['light','光宇宙'],['19','界面设计']
];
function showToast(message){
  clearTimeout(toastTimer);
  $('#toast').textContent=message;
  toastTimer=setTimeout(()=>$('#toast').textContent='',2000);
}
function bookmark(e){
  const active=saved.has(e.id);
  return '<button data-save="'+e.id+'" class="bookmark" aria-label="收藏'+e.title+'" aria-pressed="'+active+'" title="'+(active?'取消收藏':'收藏')+'">'+icon('save')+'</button>';
}
function toggleSave(button){
  const id=button.dataset.save;
  saved.has(id)?saved.delete(id):saved.add(id);
  let message=saved.has(id)?'已添加到收藏':'已取消收藏';
  try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{message+='（仅本次浏览）'}
  if(location.hash==='#saved')render(false);
  else button.outerHTML=bookmark(entries.find(e=>e.id===id));
  showToast(message);
}
function breadcrumbs(links){
  return '<nav class="crumbs" aria-label="当前位置"><a href="#home">图鉴首页</a>'+links.map(([url,label])=>icon('next')+(url?'<a href="'+url+'">'+label+'</a>':'<span>'+label+'</span>')).join('')+'</nav>';
}
function sectionHead(title,right=''){
  return '<div class="section-head"><h2>'+icon('star')+title+'</h2><i></i>'+right+'</div>';
}
function cards(){
  return groups.slice(0,8).map(([id,name])=>'<a class="category" href="#group/'+id+'">'+
    '<span class="illustration">'+icon(id)+'</span><div><h3>'+name+'</h3><small>'+count(id)+' 个条目</small></div><b>'+icon('next')+'</b></a>').join('');
}
function secondary(){
  return groups.slice(8).map(([id,name])=>'<a href="#group/'+id+'">'+icon(id)+name+icon('next')+'</a>').join('');
}
function switchFeature(index){
  slide=(index+features.length)%features.length;
  const [name,file,copy]=features[slide], e=byTitle(name);
  $('#present').innerHTML='<div class="feature-copy"><a href="#group/'+e.group+'" class="overline">'+icon('star')+(e.group==='land'?'世界探索':names[e.group]+'图鉴')+'<i></i></a>'+
    '<h1>'+name+'</h1><p>'+copy+'</p><a class="read" href="'+entryLink(e)+'">查看条目 '+icon('arrow')+'</a></div>'+
    '<a class="picture" href="'+entryLink(e)+'" tabindex="-1" aria-hidden="true"><img fetchpriority="high" src="art/'+file+'.png" alt=""></a>';
  $$('[data-dot]').forEach((btn,i)=>btn.setAttribute('aria-current',String(i===slide)));
}
function home(){
  main.innerHTML='<section class="hero" aria-label="精选图鉴" aria-roledescription="轮播">'+
    '<div class="sky"></div><div class="wrap stage"><div class="dial"><div></div></div>'+
    '<div class="swirls"><i></i><i></i></div><div id="present" aria-live="polite"></div>'+
    '<div class="carousel"><button data-step="-1" aria-label="上一幅">'+icon('prev')+'</button>'+
    features.map(([title],i)=>'<button data-dot="'+i+'" aria-label="'+title+'"></button>').join('')+
    '<button data-step="1" aria-label="下一幅">'+icon('next')+'</button></div></div></section>'+
    '<section class="wrap categories">'+sectionHead('图鉴分类','<a href="#group/all">全部条目 <span>'+entries.length+'</span>'+icon('arrow')+'</a>')+
    '<div class="card-grid">'+cards()+'</div><div class="secondary">'+secondary()+'</div></section>'+
    '<section class="wrap chapters">'+sectionHead('策划分册','<a href="#books">全部分册 <span>'+Object.keys(books).length+'</span>'+icon('arrow')+'</a>')+
    '<div class="quick">'+shortcuts.map(([id,name])=>'<a href="#book/'+id+'">'+name+'</a>').join('')+'</div></section>';
  switchFeature(slide);
  let start;
  $('.stage').addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true});
  $('.stage').addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55 && Math.abs(dx)>Math.abs(dy)*1.7)switchFeature(slide+(dx<0?1:-1));
    start=null;
  },{passive:true});
}
function entryTile(e){
  return '<div class="tile"><a href="'+entryLink(e)+'">'+icon(e.group)+'<div><strong>'+e.title+'</strong><small>'+names[e.group]+' · '+e.tag+'</small></div></a>'+bookmark(e)+'</div>';
}
function collection(group){
  const favorites=group==='saved', all=group==='all';
  const filtered=entries.filter(e=>favorites?saved.has(e.id):all||e.group===group);
  const title=favorites?'我的收藏':all?'全部条目':names[group];
  const tags=e=>['partner','wild'].includes(e.group)?e.tag.split('、'):[e.tag];
  const choices=all||favorites?groups.filter(([id])=>filtered.some(e=>e.group===id)).map(([id,name])=>[id,name]):
    [...new Set(filtered.flatMap(tags))].map(t=>[t,t]);
  main.innerHTML='<div class="wrap inner">'+breadcrumbs([[null,title]])+
    '<div class="heading"><h1>'+title+' <span id="total">'+filtered.length+'</span></h1>'+
    '<button id="layout" class="text-btn"></button></div>'+
    (choices.length>1?'<div class="filters"><button aria-pressed="true" data-filter="">全部</button>'+
      choices.map(([v,n])=>'<button aria-pressed="false" data-filter="'+v+'">'+n+'</button>').join('')+'</div>':'')+
    '<div id="results"></div></div>';
  let selected='';
  function paint(){
    const matches=filtered.filter(e=>!selected||(all||favorites?selected===e.group:tags(e).includes(selected)));
    $('#total').textContent=matches.length;
    $('#layout').innerHTML=listMode?icon('grid')+'网格':icon('list')+'列表';
    $('#results').className='tiles'+(listMode?' list':'');
    $('#results').innerHTML=matches.length?matches.map(entryTile).join(''):'<div class="empty">还没有收藏。点击条目旁的书签即可保存到当前浏览器。<a href="#group/all">浏览全部条目 '+icon('arrow')+'</a></div>';
  }
  $('#layout').onclick=()=>{listMode=!listMode;paint()};
  $$('[data-filter]').forEach(btn=>btn.onclick=()=>{
    selected=btn.dataset.filter;
    $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(btn===b)));
    paint();
  });
  paint();
  return title;
}
function bookList(){
  main.innerHTML='<div class="wrap inner">'+breadcrumbs([[null,'策划分册']])+'<div class="heading"><h1>策划分册</h1></div><div class="books">'+
    Object.entries(books).map(([id,b])=>'<a href="#book/'+id+'"><small>'+(id==='light'?'✦':id.padStart(2,'0'))+'</small>'+b.title+icon('next')+'</a>').join('')+'</div></div>';
  return '策划分册';
}
function sectionMarkup(s,includeHeading=true){
  const rank=Math.min(4,s.level);
  return '<section id="s-'+s.key+'">'+(includeHeading?'<h'+rank+'>'+s.title+'</h'+rank+'>':'')+s.html+'</section>';
}
function readBook(id,anchor){
  const b=books[id];
  const nav=b.sections.slice(1).filter(s=>s.level<=3);
  const i=Object.keys(books).indexOf(id);
  const prev=Object.keys(books)[i-1],next=Object.keys(books)[i+1];
  main.innerHTML='<div class="wrap inner">'+breadcrumbs([['#books','策划分册'],[null,b.title]])+
    '<div class="reader"><aside><details open><summary>本册目录</summary><div>'+nav.map(s=>'<a class="level'+s.level+'" href="#book/'+id+'/'+s.key+'">'+s.title+'</a>').join('')+
    '</div></details></aside><article><h1>'+b.title+'</h1>'+b.sections.map(s=>sectionMarkup(s,s.level!==1)).join('')+
    '<div class="book-nav">'+(prev?'<a href="#book/'+prev+'">'+icon('prev')+books[prev].title+'</a>':'')+
    (next?'<a href="#book/'+next+'">'+books[next].title+icon('next')+'</a>':'')+'</div></article></div></div>';
  if(matchMedia('(max-width: 850px)').matches)$('aside details').open=false;
  return b.title;
}
function portion(e){
  const secs=books[e.b].sections;
  const start=secs.findIndex(s=>s.key===e.anchor);
  const parts=[];
  if(!e.only){
    for(let i=start;i<secs.length;i++){
      if(i>start&&secs[i].level<=secs[start].level)break;
      parts.push(secs[i]);
    }
  }
  for(const key of e.extra)parts.push(secs.find(s=>s.key===key));
  return parts;
}
const textOf = e=>[e.title,e.tag,...e.info.flat(),...portion(e).map(s=>plain(s.html))].join(' ');
for(const e of entries)e.text=textOf(e);
const relatedLines=[
  '狼鹿 Neva 雪地森林 狼嚎 唤春 狼灵闪', '微光 世界感知 次元背囊 星光物品',
  '松尾鼠 松果', '棱镜之森 棱光灵 特殊水晶 彩晶之心 彩晶灵', '棱镜之森 彩晶洞穴 彩晶矿 彩晶 结晶化 聚光灼伤',
  '古代机械遗迹 混沌金属 生锈合金 机械元素 二号机——光子', '法书 回潮 星梦之屿 遗留之海',
  '幽怨之地 幽怨空间 亡鹰 噩梦 吸收黑暗力量', '发光蘑菇地 孢子感染 感染治疗药剂 灯囊虫 伞背蜗',
  '灵魂法书 魂印回响（暂缓）', '星群剑 星群弓 星群盔甲 星座连结 星之庇护 星光锻造台'
].map(line=>line.split(' '));
function related(e){
  const set=new Set(relatedLines.filter(a=>a.includes(e.title)).flat().map(byTitle).filter(Boolean));
  for(const t of entries)if(t.title.length>=2 && (e.text.includes(t.title)||t.text.includes(e.title)))set.add(t);
  set.delete(e);
  return [...set].slice(0,8);
}
function detail(e){
  const parts=portion(e);
  const infos=e.info.map(([label,value])=>'<div class="'+(value.length>25?'wide':'')+'"><dt>'+escapeHtml(label)+'</dt><dd>'+escapeHtml(value)+'</dd></div>').join('');
  const more=related(e);
  const feature=features.find(f=>f[0]===e.title);
  main.innerHTML='<div class="wrap inner">'+breadcrumbs([['#group/'+e.group,names[e.group]],[null,e.title]])+
    '<div class="reader entry"><aside>'+(feature?'<img class="aside-art" src="art/'+feature[1]+'.png" alt="'+e.title+'">':'')+
    '<a class="source" href="'+sourceLink(e)+'">'+icon('book')+'<div><small>查看原文</small>'+books[e.b].title+'</div>'+icon('next')+'</a>'+
    (more.length?'<h3>关联条目</h3><div class="related">'+more.map(t=>'<a href="'+entryLink(t)+'">'+t.title+' <small>'+names[t.group]+'</small></a>').join('')+'</div>':'')+'</aside>'+
    '<article><div class="entry-title"><div>'+icon(e.group)+'<div><small>'+e.tag+'</small><h1>'+e.title+'</h1></div></div>'+bookmark(e)+'</div>'+
    (infos?'<dl>'+infos+'</dl>':'')+parts.map(s=>sectionMarkup(s,s.key!==e.anchor)).join('')+
    '<a class="back" href="#group/'+e.group+'">'+icon('prev')+'浏览'+names[e.group]+'</a></article></div></div>';
  return e.title;
}
const index = entries.map(e=>({title:e.title,sub:names[e.group]+' · '+e.tag,href:entryLink(e),type:e.group,text:e.text})).concat(
  Object.entries(books).flatMap(([id,b])=>b.sections.map(s=>({title:s.title,sub:s.level===1?'策划分册':b.title,href:'#book/'+id+'/'+s.key,type:'book',text:plain(s.html)})))
);
function searchResults(){
  const query=input.value.trim().toLowerCase();
  let results,heading;
  if(query){
    results=index.map(r=>{
      const name=r.title.toLowerCase(), offset=r.text.toLowerCase().indexOf(query);
      const score=name===query?5:name.startsWith(query)?4:name.includes(query)?3:r.sub.toLowerCase().includes(query)?2:offset>=0?1:0;
      return {r,score,offset};
    }).filter(a=>a.score).sort((a,b)=>b.score-a.score);
    heading='搜索结果 · '+results.length;
  }else{
    results=['狼鹿','棱镜之森','微光','松尾鼠','混沌金属'].map(t=>({r:index.find(r=>r.title===t)}));
    heading='推荐条目';
  }
  $('#hits').innerHTML='<p role="status">'+heading+'</p>'+(results.length?results.map(({r,score,offset})=>{
    const desc=score===1?' · …'+r.text.slice(Math.max(0,offset-12),offset+30)+'…':'';
    return '<a href="'+r.href+'">'+icon(r.type)+'<div>'+escapeHtml(r.title)+'<small>'+escapeHtml(r.sub+desc)+'</small></div>'+icon('next')+'</a>';
  }).join(''):'<div class="empty">没有找到相关内容，试试其他关键词。</div>');
  $('#hits').scrollTop=0;
}
function openSearch(){
  if(!search.open){search.showModal();input.value='';searchResults()}
  input.focus();
}
function route(){
  try{return decodeURIComponent(location.hash.slice(1))}catch{return 'home'}
}
function render(reset=true){
  const [page,id,key]=route().split('/');
  const entry=page==='entry'&&entries.find(e=>e.id===id+'/'+key);
  let title;
  if(page==='group'&&(id==='all'||groups.some(g=>g[0]===id)))title=collection(id);
  else if(page==='saved')title=collection('saved');
  else if(page==='books')title=bookList();
  else if(page==='book'&&Object.hasOwn(books,id))title=readBook(id,key);
  else if(entry)title=detail(entry);
  else home();
  document.title=title?title+' · 遗梦旧章':'遗梦旧章 · 图鉴';
  if(reset){
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
  if(page==='book'&&key&&Object.hasOwn(books,id)){
    const target=document.getElementById('s-'+key);
    if(target)target.scrollIntoView();
    const active=$$('aside a').find(a=>a.getAttribute('href')==='#'+route());
    if(active){
      active.setAttribute('aria-current','location');
      if($('aside details').open)$('aside details div').scrollTop=active.offsetTop-95;
    }
  }
}
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
$('#directory').innerHTML='<a href="#home">图鉴首页'+icon('next')+'</a><a href="#group/all">全部条目'+icon('next')+'</a>'+
  '<div>'+groups.map(([id,name])=>'<a href="#group/'+id+'">'+icon(id)+name+'</a>').join('')+'</div>'+
  '<a href="#books">策划分册'+icon('next')+'</a>'+shortcuts.map(([id,label])=>'<a class="sub" href="#book/'+id+'">'+label+'</a>').join('');
$('#menu').onclick=()=>drawer.showModal();
$('#find').onclick=openSearch;
input.oninput=searchResults;
document.addEventListener('keydown',e=>{
  if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return;
  if(search.open){
    const links=$$('#hits a');
    const at=links.indexOf(document.activeElement);
    if(e.key==='Enter'&&document.activeElement===input)links[0]?.click();
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const next=at+(e.key==='ArrowDown'?1:-1);
      (links[next]||input).focus();
    }
  } else if(!$('dialog[open]')){
    if(e.key==='/'){e.preventDefault();openSearch()}
    else if($('.hero')&&['ArrowLeft','ArrowRight'].includes(e.key))switchFeature(slide+(e.key==='ArrowRight'?1:-1));
  }
});
document.addEventListener('click',event=>{
  const node=event.target, dialog=node.closest('dialog'), a=node.closest('a');
  if(dialog&&(node===dialog||node.closest('[data-close]')||a))dialog.close();
  if(a&&a.getAttribute('href')==='#main'){event.preventDefault();main.focus();return}
  if(a&&a.hash&&a.hash===location.hash){event.preventDefault();render();return}
  const btn=node.closest('button');
  if(btn?.hasAttribute('data-step'))switchFeature(slide+Number(btn.dataset.step));
  if(btn?.hasAttribute('data-dot'))switchFeature(Number(btn.dataset.dot));
  if(btn?.hasAttribute('data-save'))toggleSave(btn);
  if(node.matches('article img, article a[href^="art/"]:not([href$=".gpl"])')){
    event.preventDefault();
    $('#viewer img').src=node.src||node.href;
    $('#viewer img').alt=node.alt||node.textContent;
    $('#viewer').showModal();
  }
});
window.addEventListener('hashchange',()=>{for(const d of $$('dialog[open]'))d.close();render()});
render();
