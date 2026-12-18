'use strict';
const {chapters,groups,entries,taskGroups} = window.CATALOG;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const names = {...Object.fromEntries(groups),story:'故事剧情'};
const main = $('#main'), search = $('#search'), input = $('#search input'), drawer = $('#drawer');
const escapeHtml = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain = html => html.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
const entryLink = e=>e.group==='story'?'#'+e.id:'#entry/'+e.id;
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
const stories=chapters.flatMap(c=>c.pages);
const library=[...entries,...stories];
const findEntry=id=>library.find(e=>e.id===id);
const lastPageKey='last-dream:story';
const pad=n=>String(n).padStart(2,'0');
let lastPage;
try{lastPage=stories.find(s=>s.id===localStorage.getItem(lastPageKey))}catch{}

function storyArt(art){
  if(art!=='stars')return '<img class="story-art" alt="" src="art/'+art+'.png">';
  const nodes=[[30,99],[98,60],[172,112],[264,30],[326,80],[256,165],[172,112]];
  const lights=nodes.slice(0,-1).map(([x,y],i)=>
    '<g transform="translate('+x+' '+y+') scale('+(i===2?1:.5)+')">'+
      '<circle r="17" opacity=".55"/><path d="M0-16Q1-1 14 0Q1 1 0 16Q-1 1-14 0Q-1-1 0-16" fill="white"/></g>'
  ).join('');
  return '<svg aria-hidden="true" class="story-art star-field" viewBox="0 0 360 190" stroke="currentColor" fill="none">'+
    '<ellipse cx="183" cy="98" rx="171" ry="43" transform="rotate(-17 183 98)" opacity=".36"/>'+
    '<circle cx="172" cy="112" r="50" opacity=".3" stroke-dasharray="2 4"/>'+
    '<polyline points="'+nodes.join(' ')+'" opacity=".8"/>'+lights+'</svg>';
}
function storyShelf(){
  const jump=lastPage?'<a href="'+entryLink(lastPage)+'">继续阅读 <span>· '+lastPage.title+'</span>'+icon('arrow')+'</a>':
    '<a href="#story">开始阅读 '+icon('arrow')+'</a>';
  return '<section class="wrap chapters">'+sectionHead('故事剧情',jump)+
    '<div class="story-covers">'+chapters.map(c=>
      '<a class="cover" href="#story/'+c.key+'">'+storyArt(c.art)+'<div><small>'+c.label+(c.preview?' · 预览':'')+
      '</small><h3>'+c.name+'</h3><span>'+c.pages.length+' 篇 '+icon('arrow')+'</span></div></a>'
    ).join('')+'</div></section>';
}
function storyPage(id,key){
  const arc=chapters.find(c=>c.key===id)||chapters[0];
  const page=arc.pages.find(p=>p.key===key)||arc.pages[0];
  const pos=arc.pages.indexOf(page);
  const nav=chapters.map(c=>'<a href="#story/'+c.key+'"'+(c===arc?' aria-current="true"':'')+'>'+
    c.label+(c.preview?'预览':'')+'</a>').join('');
  const timeline=arc.pages.map((p,i)=>'<a href="'+entryLink(p)+'"'+(p===page?' aria-current="page"':'')+'>'+
    '<span>'+pad(i+1)+'</span>'+p.title+'</a>').join('');
  const prev=arc.pages[pos-1], next=arc.pages[pos+1];
  const end=arc.key==='main'?'<a href="#story/stars">第二章预览 '+icon('next')+'</a>':
    '<a href="#story/main">回到第一章 '+icon('arrow')+'</a>';
  const paragraphs=page.paragraphs.map(t=>t.startsWith('「')?
    '<blockquote>'+escapeHtml(t)+'</blockquote>':'<p>'+escapeHtml(t)+'</p>').join('');
  const links=page.related.map(findEntry).map(e=>
    '<a href="'+entryLink(e)+'">'+icon(e.group)+e.title+'</a>').join('');
  const small=matchMedia('(max-width: 850px)').matches;
  main.innerHTML='<div class="wrap inner story">'+breadcrumbs([[null,'故事剧情']])+
    '<div class="story-head"><h1>故事剧情</h1><nav aria-label="故事分组">'+nav+'</nav></div>'+
    '<div class="reader"><aside><details class="timeline"'+(small?'':' open')+'>'+
    '<summary>'+arc.name+'<small>'+pad(pos+1)+' / '+pad(arc.pages.length)+'</small></summary>'+
    '<nav aria-label="篇目">'+timeline+'</nav></details></aside>'+
    '<article><div class="story-scene">'+storyArt(page.art)+'<div class="scene-title">'+
    '<small>'+icon('star')+arc.name+' · '+pad(pos+1)+'</small><h2>'+page.title+'</h2></div>'+bookmark(page)+'</div>'+
    '<div class="prose">'+paragraphs+'</div>'+
    '<nav class="story-nav" aria-label="翻篇">'+(prev?'<a href="'+entryLink(prev)+'">'+icon('prev')+prev.title+'</a>':'<a href="#home">'+icon('prev')+'图鉴首页</a>')+
    (next?'<a href="'+entryLink(next)+'">'+next.title+icon('next')+'</a>':end)+'</nav>'+
    '<div class="story-links"><span>相关图鉴</span>'+links+'</div></article></div></div>';
  lastPage=page;
  try{localStorage.setItem(lastPageKey,page.id)}catch{}
  return page.title+' · 故事剧情';
}

// 各板块独立排序。勾选记录仅保存在本机，按板块与任务的固定 key 区分。
const taskDialog=$('#task-info');
const taskPath=(section,task)=>'#tasks/'+section.key+(task?'/'+task.key:'');
const taskStorage=section=>'last-dream:tasks:'+section.key;
const progress=new Map(taskGroups.map(section=>{
  let keys=[];
  try{keys=JSON.parse(localStorage.getItem(taskStorage(section))||'[]')}catch{}
  const savedKeys=new Set(Array.isArray(keys)?keys:[]);
  return [section,new Set(section.items.filter(t=>savedKeys.has(t.key)).map(t=>t.key))];
}));
const hiddenGroups=new Set();
let activeGroup,taskSequence=[];
function visibleTasks(){
  const done=progress.get(activeGroup);
  return activeGroup.items.filter(t=>!hiddenGroups.has(activeGroup)||!done.has(t.key));
}
function drawTasks(){
  const tasks=activeGroup.items, done=progress.get(activeGroup);
  const visible=visibleTasks(), next=tasks.find(t=>!done.has(t.key));
  $('#task-count').textContent=done.size+' / '+tasks.length;
  $('#task-progress').value=done.size;
  $('#hide-done').checked=hiddenGroups.has(activeGroup);
  $('#task-list').innerHTML=visible.map(t=>{
    const finished=done.has(t.key), current=t===next;
    const state=finished?'已完成':current?'下一项':'';
    const number=tasks.indexOf(t)+1;
    return '<li value="'+number+'" class="'+(finished?'done':current?'current':'')+'">'+
      '<a data-task="'+t.key+'" href="'+taskPath(activeGroup,t)+'" aria-haspopup="dialog">'+
      '<span class="task-node">'+(finished?icon('tick'):current?icon('star'):'')+'</span>'+
      '<span class="task-no">'+pad(number)+'</span>'+
      '<span class="task-copy"><strong>'+escapeHtml(t.title)+'</strong><small>'+escapeHtml(t.summary)+'</small></span>'+
      '<span class="task-state">'+state+'</span><span class="task-phase">'+escapeHtml(t.tag)+'</span>'+icon('next')+
      '</a></li>';
  }).join('');
  $('#task-empty').hidden=visible.length>0;
}
function taskPage(sectionKey,key,reset){
  const section=taskGroups.find(g=>g.key===sectionKey)||taskGroups[0];
  const task=section.items.find(t=>t.key===key);
  const fresh=!$('#task-list')||activeGroup!==section;
  activeGroup=section;
  if(fresh){
    const tabs=taskGroups.map(g=>'<a href="'+taskPath(g)+'"'+(section===g?' aria-current="page"':'')+'>'+
      icon(g.icon)+escapeHtml(g.title)+'<small>'+pad(g.items.length)+'</small></a>').join('');
    main.innerHTML='<div class="wrap inner task-board">'+breadcrumbs([[null,'任务清单']])+
      '<div class="task-mast">'+storyArt('stars')+'<div><div class="overline">'+icon('star')+'第一章 · 元素伙伴<i></i></div>'+
        '<h1>任务清单</h1><p>按建议制作顺序排列，点击查看详情。</p></div>'+
        '<div class="progress-box"><div>'+escapeHtml(section.title)+' · 本机已完成 <output id="task-count"></output></div>'+
        '<progress id="task-progress" aria-label="'+escapeHtml(section.title)+'本机完成进度" max="'+section.items.length+'"></progress></div></div>'+
      '<div class="task-controls"><nav class="task-tabs" aria-label="任务板块">'+tabs+'</nav>'+
        '<label><input type="checkbox" id="hide-done">隐藏已完成</label></div>'+
      '<ol id="task-list" aria-label="'+escapeHtml(section.title)+'制作任务"></ol>'+
      '<p id="task-empty" class="empty" hidden>本组任务已全部勾选。<button class="text-btn">显示已完成</button></p></div>';
    $('#hide-done').onchange=e=>{
      if(e.target.checked)hiddenGroups.add(section);else hiddenGroups.delete(section);
      drawTasks();
    };
    $('#task-empty button').onclick=()=>{hiddenGroups.delete(section);drawTasks();$('#hide-done').focus()};
    $('#task-list').onclick=e=>{
      const link=e.target.closest('[data-task]');
      if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
      e.preventDefault();
      history.pushState({taskRow:true},'',link.hash);
      taskPage(section.key,link.dataset.task,false);
    };
    if(reset){window.scrollTo(0,0);main.focus({preventScroll:true})}
  }
  document.title=section.title+' · 任务清单 · 遗梦旧章';
  if(task&&!visibleTasks().includes(task))hiddenGroups.delete(section);
  if(fresh||task)drawTasks();
  if(task){
    taskSequence=visibleTasks();
    showTask(task);
  }else if(!fresh&&taskDialog.dataset.section===section.key)restoreTaskFocus();
}
function showTask(t){
  const tasks=activeGroup.items, done=progress.get(activeGroup);
  const no=tasks.indexOf(t)+1, at=taskSequence.indexOf(t);
  const related=t.related.map(findEntry).map(e=>'<a href="'+entryLink(e)+'">'+
    icon(e.group==='story'?'book':e.group)+escapeHtml(e.title)+'</a>').join('');
  const ref=t.reference;
  const picture=ref?'<button class="task-reference" aria-haspopup="dialog" aria-label="放大查看'+escapeHtml(t.title)+'参考图">'+
    '<img src="art/'+escapeHtml(ref.file)+'" alt="'+escapeHtml(ref.alt)+'"><span>'+icon('search')+'查看大图</span></button>':'';
  document.title=t.title+' · 任务清单 · 遗梦旧章';
  taskDialog.dataset.section=activeGroup.key;
  taskDialog.dataset.key=t.key;
  taskDialog.innerHTML='<div class="modal-head"><span>'+icon('tasks')+escapeHtml(activeGroup.title)+' · '+pad(no)+' / '+tasks.length+
    '</span><button data-close aria-label="关闭任务详情" autofocus>'+icon('close')+'</button></div>'+
    '<div class="task-banner">'+storyArt(t.art)+'<div><small>'+escapeHtml(t.tag)+'</small>'+
      '<h2 id="task-title">'+escapeHtml(t.title)+'</h2></div></div>'+
    '<div class="task-body">'+picture+
      (t.lore?'<h3>角色设定</h3><p class="task-lore">'+escapeHtml(t.lore)+'</p>':'')+
      '<h3>制作内容</h3><ul>'+t.steps.map(s=>'<li>'+escapeHtml(s)+'</li>').join('')+
      '</ul><h3>验收标准</h3><p>'+escapeHtml(t.verify)+'</p>'+
      (related?'<div class="story-links"><span>相关条目</span>'+related+'</div>':'')+'</div>'+
    '<div class="task-actions"><button data-move="-1" '+(at===0?'disabled':'')+'>'+icon('prev')+'上一项</button>'+
    '<button id="mark-task"></button><button data-move="1" '+(at===taskSequence.length-1?'disabled':'')+'>下一项'+icon('next')+'</button></div>';
  function updateMark(){
    const marked=done.has(t.key);
    $('#mark-task').innerHTML=icon('tick')+(marked?'取消完成':'标为完成');
    $('#mark-task').setAttribute('aria-pressed',String(marked));
  }
  updateMark();
  $('#mark-task').onclick=()=>{
    if(done.has(t.key))done.delete(t.key);else done.add(t.key);
    updateMark();
    try{localStorage.setItem(taskStorage(activeGroup),JSON.stringify([...done]))}
    catch{$('#mark-task').textContent=done.has(t.key)?'已完成（仅本次）':'已取消（仅本次）'}
    drawTasks();
  };
  $$('[data-move]').forEach(b=>b.onclick=()=>{
    const dest=taskSequence[at+Number(b.dataset.move)];
    history.replaceState(history.state,'',taskPath(activeGroup,dest));
    showTask(dest);
  });
  if(!taskDialog.open)taskDialog.showModal();
  taskDialog.scrollTop=0;
  $('#task-info [data-close]').focus({preventScroll:true});
}
function restoreTaskFocus(){
  const tasks=activeGroup.items;
  const rows=$$('[data-task]'), active=tasks.findIndex(t=>t.key===taskDialog.dataset.key);
  const row=rows.find(a=>tasks.findIndex(t=>t.key===a.dataset.task)>=active)||rows.at(-1)||$('#hide-done');
  row.focus({preventScroll:true});
  row.scrollIntoView({block:'nearest'});
}
taskDialog.addEventListener('close',()=>{
  if(taskDialog.open||route()!=='tasks/'+taskDialog.dataset.section+'/'+taskDialog.dataset.key)return;
  if(history.state?.taskRow)history.back();
  else{
    history.replaceState(history.state,'',taskPath(activeGroup));
    taskPage(activeGroup.key,null,false);
  }
});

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
  else button.outerHTML=bookmark(findEntry(id));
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
    '<section class="wrap categories">'+sectionHead('图鉴分类',
      '<nav class="catalog-links" aria-label="图鉴快捷入口"><a href="#tasks">'+icon('tasks')+'任务清单</a>'+
      '<a href="#group/all">全部条目 <span>'+entries.length+'</span>'+icon('arrow')+'</a></nav>')+
    '<div class="card-grid">'+cards()+'</div><div class="secondary">'+secondary()+'</div></section>'+
    storyShelf();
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
  return '<div class="tile"><a href="'+entryLink(e)+'">'+icon(e.group==='story'?'book':e.group)+'<div><strong>'+e.title+'</strong><small>'+names[e.group]+' · '+e.tag+'</small></div></a>'+bookmark(e)+'</div>';
}
function collection(group){
  const favorites=group==='saved', all=group==='all';
  const filtered=(favorites?library:entries).filter(e=>favorites?saved.has(e.id):all||e.group===group);
  const title=favorites?'我的收藏':all?'全部条目':names[group];
  const tags=e=>['partner','wild'].includes(e.group)?e.tag.split('、'):[e.tag];
  const choices=all||favorites?Object.entries(names).filter(([id])=>filtered.some(e=>e.group===id)).map(([id,name])=>[id,name]):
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
for(const e of entries)e.text=[e.title,e.tag,...e.info.flat(),plain(e.html)].join(' ');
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
  const appearances=stories.filter(s=>s.related.includes(e.id));
  const infos=e.info.map(([label,value])=>'<div class="'+(value.length>25?'wide':'')+'"><dt>'+escapeHtml(label)+'</dt><dd>'+escapeHtml(value)+'</dd></div>').join('');
  const more=related(e);
  const feature=features.find(f=>f[0]===e.title);
  main.innerHTML='<div class="wrap inner">'+breadcrumbs([['#group/'+e.group,names[e.group]],[null,e.title]])+
    '<div class="reader entry"><aside>'+(feature?'<img class="aside-art" src="art/'+feature[1]+'.png" alt="'+e.title+'">':'')+
    (appearances.length?'<h3>故事剧情</h3><div class="related">'+appearances.map(s=>'<a href="'+entryLink(s)+'">'+s.title+icon('next')+'</a>').join('')+'</div>':'')+
    (more.length?'<h3>关联条目</h3><div class="related">'+more.map(t=>'<a href="'+entryLink(t)+'">'+t.title+' <small>'+names[t.group]+'</small></a>').join('')+'</div>':'')+'</aside>'+
    '<article><div class="entry-title"><div>'+icon(e.group)+'<div><small>'+e.tag+'</small><h1>'+e.title+'</h1></div></div>'+bookmark(e)+'</div>'+
    (infos?'<dl>'+infos+'</dl>':'')+e.html+
    '<a class="back" href="#group/'+e.group+'">'+icon('prev')+'浏览'+names[e.group]+'</a></article></div></div>';
  return e.title;
}
const index = entries.map(e=>({title:e.title,sub:names[e.group]+' · '+e.tag,href:entryLink(e),type:e.group,text:e.text})).concat(
  {title:'任务清单',sub:taskGroups.map(g=>g.title).join(' · '),href:'#tasks',type:'tasks',text:'制作任务 开发计划 任务清单'},
  taskGroups.flatMap(g=>[
    {title:g.title+'任务',sub:'任务清单 · '+g.items.length+' 项',href:taskPath(g),type:g.icon,text:g.title+'制作任务'},
    ...g.items.map(t=>({title:t.title,sub:'任务清单 · '+g.title+' · '+t.tag,href:taskPath(g,t),
      type:'tasks',text:[t.summary,t.lore,...t.steps,t.verify].join(' ')}))
  ]),
  {title:'故事剧情',sub:'第一章 · 自由探索 · 第二章预览',href:'#story',type:'book',text:'故事剧情'},
  stories.map(s=>({title:s.title,sub:'故事剧情 · '+s.tag,href:entryLink(s),type:'book',text:s.paragraphs.join(' ')}))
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
  else if(page==='tasks')return taskPage(id,key,reset);
  else if(page==='story')title=storyPage(id,key);
  else if(entry)title=detail(entry);
  else home();
  document.title=title?title+' · 遗梦旧章':'遗梦旧章 · 图鉴';
  if(reset){
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }

}
$$('[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
$('#directory').innerHTML='<a href="#home">图鉴首页'+icon('next')+'</a><a href="#group/all">全部条目'+icon('next')+'</a>'+
  '<div>'+groups.map(([id,name])=>'<a href="#group/'+id+'">'+icon(id)+name+'</a>').join('')+'</div>'+
  '<a href="#tasks">任务清单'+icon('next')+'</a>'+
  '<a href="#story">故事剧情'+icon('next')+'</a>'+chapters.map(c=>'<a class="sub" href="#story/'+c.key+'">'+c.label+' · '+c.name+(c.preview?'（预览）':'')+'</a>').join('');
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
  if(btn?.matches('.task-reference')||node.matches('article img, article a[href^="art/"]:not([href$=".gpl"])')){
    event.preventDefault();
    const source=btn?.querySelector('img')||node;
    $('#viewer img').src=source.src||source.href;
    $('#viewer img').alt=source.alt||source.textContent;
    $('#viewer').showModal();
  }
});
window.addEventListener('hashchange',()=>{
  for(const d of $$('dialog[open]'))d.close();
  render();
});
render();
