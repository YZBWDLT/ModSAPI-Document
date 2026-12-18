// Regenerate the static reader from a local LastDream checkout. No network or game runtime.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const local = createRequire(path.resolve(process.argv[3] || path.join(__dirname, '../..'), 'package.json'));
const { marked } = local('marked');
const { load } = local('cheerio');
const katex = local('katex');
const {imageSize} = local('image-size');
if (!process.argv[2]) throw Error('Usage: node scripts/lastdream/sync.cjs <LastDream>');
const source = fs.realpathSync(process.argv[2]);
const design = path.join(source, 'docs/design');
const dest = path.resolve(__dirname, '../../static/last-dream');
const art = path.join(dest,'art');
fs.mkdirSync(art,{recursive:true});
const texture = path.join(source, 'resource/textures/ui/quest_map');
for (const name of ['sky','dial','inner','constellations','art/deer','art/prism','art/mushroom','art/glimmer','art/fall','art/leaf','art/snow']) {
  fs.copyFileSync(path.join(texture,name+'.png'), path.join(art,path.basename(name)+'.png'));
}

const files = fs.readdirSync(design).filter(f=>f.endsWith('.md'));
const books = {};
const ids = new Map();
const slug = s=>s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu,'').replace(/\s+/g,'-');
const fragment = html => load(html, {xmlMode:false}, false);
const formulas = [];
const imgs = new Map();
for(const f of files){
  const id = f === '光宇宙.md' ? 'light' : String(parseInt(f,10));
  if (books[id] || id==='NaN') throw Error('Unrecognized chapter '+f);
  ids.set(f,id);
  const input = fs.readFileSync(path.join(design,f),'utf8').replace(/^\uFEFF/,'')
    .replace(/^\$\$\s*\n([\s\S]*?)\n\$\$\s*$/gm,(_,expr)=>{
      const math=katex.renderToString(expr.trim(), {output:'mathml', displayMode:true, strict:'ignore'});
      return '\n\nFORMULA'+(formulas.push(math)-1)+'END\n\n';
    });
  const parts = input.split(/(?=^#{1,5} )/m).filter(t=>t.trim());
  const used=new Set();
  const sections=parts.map(section=>{
    const [heading,...rest]=section.split('\n');
    const level=heading.indexOf(' ');
    const title=heading.slice(level+1).trim();
    let key=slug(title);
    while(used.has(key)) key+='-1';
    used.add(key);
    const raw=rest.join('\n').replace(/^\[返回策划总览\].*$/gm,'');
    const html = marked.parse(raw, {gfm:true});
    return {key,title,level,html};
  });
  books[id]={title:sections[0].title,sections};
}
function locate(b, name){
  const key=slug(name);
  const s=books[b].sections.find(s=>s.key===key);
  if (!s) throw Error('Missing section '+b+' '+name);
  return s;
}
for(const [b,book] of Object.entries(books)) for(const s of book.sections){
  const $=fragment(s.html);
  $('script,style,iframe,form,object,embed').remove();
  $('*').each((_,el)=>{for(const k of Object.keys(el.attribs)) if(/^on/i.test(k)||k==='style') $(el).removeAttr(k)});
  $('a,img').each((_,el)=>{
    const a=$(el), attr=el.name==='a'?'href':'src', uri=a.attr(attr)||'';
    const [file,anchor='']=decodeURIComponent(uri).split('#');
    if(file===''||ids.has(file)){
      const target=file?ids.get(file):b;
      const found=books[target].sections.find(h=>h.key===slug(anchor)||h.key.replace(/-/g,'')===slug(anchor).replace(/-/g,''));
      if(anchor&&!found) console.warn('Unresolved anchor:',b,s.title,uri);
      a.attr(attr,'#book/'+target+(found?'/'+found.key:''));
    } else if (/^\.\.\/(concepts|modeling|references)\//.test(file)&&/\.(png|webp|svg|gpl)$/i.test(file)){
      const filePath=fs.realpathSync(path.resolve(design,file));
      if(!filePath.startsWith(path.join(source,'docs')+path.sep))throw Error(file);
      const name=path.basename(filePath);
      imgs.set(name,filePath);
      a.attr(attr,'art/'+name);
      if(attr==='src'){
        const {width,height}=imageSize(fs.readFileSync(filePath));
        a.attr('loading','lazy').attr('width',width).attr('height',height);
      }
      else a.attr('target','_blank').attr('rel','noreferrer');
    } else if(/^https:\/\/media\.forgecdn\.net\//.test(file)&&attr==='href'){
      a.attr('target','_blank').attr('rel','noopener noreferrer');
    } else {
      // Source code, engine assets and unpublished prototypes stay in the mod checkout.
      a.replaceWith(a.contents());
    }
  });
  $('table').wrap('<div class="table-scroll" tabindex="0"></div>');
  s.html=$.html().replace(/<p>FORMULA(\d+)END<\/p>/g,(_,i)=>'<div class="math">'+formulas[i]+'</div>').trim();
}

const entries=[];
const groups=[
  ['weapon','武器'],['armor','盔甲'],['partner','伙伴'],['wild','友好生物'],
  ['boss','Boss'],['skill','技能'],['block','方块'],['item','其他物品'],
  ['monster','怪物'],['effect','状态效果'],['land','群系与维度'],['ruin','建筑与遗迹']
];
function add(group,b,name,tag,opts={}){
  const {title=name,info=[],extra=[],only=false}=opts;
  const anchor=locate(b,name).key;
  const id=group+'/'+slug(title);
  if(entries.some(e=>e.id===id))throw Error('Duplicate entry '+id);
  const entry={id,group,title,tag,b:String(b),anchor,info,extra:extra.map(t=>locate(b,t).key),only};
  entries.push(entry);
  return entry;
}
function rows(b,section){
  const $=fragment(locate(b,section).html);
  const result=[];
  $('table').each((_,table)=>{
    const heads=$(table).find('th').toArray().map(t=>$(t).text().trim());
    $(table).find('tbody tr').each((_,tr)=>{
      const cells=$(tr).find('td').toArray().map(td=>$(td).text().trim());
      result.push({name:cells[0],cells,info:heads.slice(1).map((h,i)=>[h,cells[i+1]]).filter(p=>p[1])});
    });
  });
  return result;
}
function stats(b,section,name){
  const row=rows(b,section).find(r=>r.name===name);
  if(!row)throw Error('Missing row '+b+' '+section+' '+name);
  return row.info;
}
function many(group,b,names,tag){
  for(const name of names.split(' '))add(group,b,name,tag);
}
for(const row of rows(9,'基础装备数值')){
  const [family,sword,bow,def,dur]=row.cells;
  const tag=family+'系列';
  const crafting=stats(8,'装备获得与转化',tag);
  for(const [type,param] of [['剑',sword],['弓',bow]]){
    if(!param.includes('／')) continue;
    const title=family+type;
    const [damage,life]=param.split('／');
    add('weapon',9,family==='星群'?'星群剑与星群弓':title,tag,{
      title,info:[[type==='剑'?'基础伤害':'满蓄力伤害',damage],['耐久',life],...crafting],
      extra:family==='星群'?['星座连结']:family==='暗星'?['暗星装备反应']:[]
    });
  }
  add('armor',9,family+'盔甲',tag,{info:[['护甲 · 头胸腿靴',def],['耐久 · 头胸腿靴',dur],...crafting]});
}
for(const row of rows(4,'数据总表')){
  let title=row.name;
  if(['狼鹿（进化后）','灵影菇','极寒爪牙','凛冬之主（伙伴形态）','暗月之蛟','暗灵'].includes(title))continue;
  const two=title.startsWith('二号机');
  const nature=rows(4,'已确认伙伴').find(r=>two?r.name.startsWith('二号机'):r.name===title);
  const element=two?(title.includes('光子')?'金、光':'金、暗'):nature.cells[1];
  const tag=title==='冥光'?'圣水、暗、光':element;
  add('partner',4,title==='白羊座·阿瑞斯'?'阿瑞斯':title,tag,{title,info:[['属性',element],...row.info,...stats(4,'普攻参数',two?title.slice(-2):title)]});
}
for(const row of rows(7,'原版群系补充生物')){
  add('wild',7,row.name,row.cells[1],{info:row.info});
}
many('wild',7,'蝴蝶 冰晶 星光生物 彩晶蝶与彩晶虫','主世界');
many('wild',7,'苔甲犀狳 海带灵驹 光萤 经验精灵','灵树生态');
many('wild',7,'灯囊虫 伞背蜗','发光蘑菇地');
many('wild',7,'避世鱼与幼体 脂囊鱼与幼体 弹跃蜥 弗雷斯诺兽 末地蜻蜓','星梦之屿');
many('boss',7,'寒冰爪牙 Neva 混沌金属 恶念聚合体 强化末影龙 黑暗碎片 亡鹰 噩梦 海妖 棱光灵','首领遭遇');
many('boss',7,'龙之试炼','试炼');
many('boss',7,'光明长老 凛冬之主','暂缓');
many('boss',7,'星座试炼','待定');
for(const row of rows(6,'基础技能参数'))add('skill',6,row.name,'伙伴技能',{info:row.info});
for(const row of rows(17,'法书技能')){
  add('skill',17,'法书技能','玩家魔法',{title:row.name,info:row.info,only:true,extra:['魔法指南']});
}
many('skill',10,'世界感知 星之视 星之协 锁魂咒 遗失诅咒 镜像术 星之跃 吸收黑暗力量 星之力 星之心','玩家能力');
many('skill',9,'星座连结','装备技能');
for(const s of books[18].sections.slice(1)){
  for(const r of rows(18,s.title))add('block',18,s.title,s.title==='光宇宙'?'光宇宙 · 暂缓':s.title,{title:r.name,info:r.info,only:true});
}
add('block',18,'记忆中的星界','记忆中的星界',{title:'折景边石'});
many('block',8,'星光锻造台','制作');
many('item',8,'星光物品 暗星 松果 彩晶之心 金属 星光草 发光蘑菇','材料');
add('item',8,'培养资源','材料',{title:'元素之光',info:stats(8,'培养资源','元素之光'),only:true});
add('item',8,'彩晶与彩晶矿','材料',{title:'彩晶'});
for(const name of ['生锈合金','机械元素'])add('item',8,'生锈合金与机械元素','材料',{title:name});
many('item',8,'法书 技能卡 星光瓶 次元背囊 月光团团的种子 水蛇蛋 感染治疗药剂','道具');
many('item',8,'灵魂法书','来源待定');
many('item',9,'微光纹饰','纹饰');
for(const chapter of books[8].sections.filter(s=>s.level===3)){
  for(const r of rows(8,chapter.title))add('item',8,chapter.title,'候选设计',{title:r.name,info:r.info,only:true});
}
for(const name of '恸哭灵 缚影灵 噬烛灵 骸寄者 镜行灵 唤隙者'.split(' ')){
  add('monster',7,name,'灵魂与黑暗',{info:stats(20,'六种轮廓与动作',name)});
}
many('monster',7,'暗影 闪辉幼虫 夜灵菇王 死菌根须 滚球虫 幼树灵 铁甲等足兽 噬鳃兽 黑色铁甲等足兽','旧档备查');
many('effect',6,'霜冻 冻结 暗噬 孢子感染 结晶化 聚光灼伤 星之庇护','效果');
many('land',5,'灵树生态 雪地森林 发光蘑菇地 棱镜之森 彩晶洞穴','主世界');
many('land',5,'幽怨之地 幽怨空间 光宇宙 记忆中的星界 星界 遗留之海 星梦之屿','区域与维度');
for(const s of books[16].sections.filter(s=>s.level===2))add('ruin',16,s.title,'探索地点');
// Keep the source books in the checkout. Only export selected articles and stories.
const sourceStories=JSON.parse(fs.readFileSync(path.join(__dirname,'stories.json'),'utf8'));
const storyIds=new Set();
const chapters=sourceStories.map(({book,key,label,name,art,preview,pages})=>{
  const stories=pages.map(({source,links,...page})=>{
    locate(book,source);
    const id='story/'+key+'/'+page.key;
    if(storyIds.has(id))throw Error('Duplicate story: '+id);
    storyIds.add(id);
    const related=links.map(title=>{
      const match=entries.find(e=>e.title===title);
      if(!match)throw Error('Missing story link: '+title);
      return match.id;
    });
    return {...page,id,group:'story',tag:label+' · '+name,related};
  });
  return {key,label,name,art,preview,pages:stories};
});
const destinations=new Map();
function bind(ref,url){
  if(!destinations.has(ref))destinations.set(ref,new Set());
  destinations.get(ref).add(url);
}
for (const chapter of sourceStories){
  bind('#book/'+chapter.book,'#story/'+chapter.key);
  for(const page of chapter.pages){
    bind('#book/'+chapter.book+'/'+locate(chapter.book,page.source).key,'#story/'+chapter.key+'/'+page.key);
  }
}
function selectParts(e){
  const sections=books[e.b].sections;
  const first=locate(e.b,e.anchor);
  const parts=[];
  if(!e.only){
    for(let i=sections.indexOf(first);i<sections.length;i++){
      if(sections[i]!==first&&sections[i].level<=first.level)break;
      parts.push(sections[i]);
    }
  }
  for(const extra of e.extra)parts.push(locate(e.b,extra));
  return parts;
}
for(const e of entries){
  e.parts=selectParts(e);
  for(const s of e.parts)bind('#book/'+e.b+'/'+s.key,'#entry/'+e.id);
}
function publish({id,group,title,tag,anchor,info,parts}){
  const body=parts.map(s=>{
    const h='h'+Math.min(s.level,4);
    return (s.key===anchor?'':'<'+h+'>'+s.title+'</'+h+'>')+s.html;
  }).join('\n');
  const $=fragment(body);
  $('a[href^="#book/"]').each((_,el)=>{
    const a=$(el);
    const links=destinations.get(a.attr('href'));
    const target=links?.size===1?[...links][0]:null;
    if(target && target!=='#entry/'+id)a.attr('href',target);
    else a.replaceWith(a.contents());
  });
  return {id,group,title,tag,info,html:$.html()};
}
// 数组顺序即制作顺序。持久化和分享链接使用固定的 key。
const targets=[...entries,...chapters.flatMap(chapter=>chapter.pages)];
const sections=JSON.parse(fs.readFileSync(path.join(__dirname,'tasks.json'),'utf8'));
const taskKeys=new Set();
const taskGroups=sections.map(section=>{
  if(!/^[a-z][a-z0-9-]*$/.test(section.key)||taskKeys.has(section.key)||!section.title||!section.items?.length)
    throw Error('Invalid task section: '+section.key);
  taskKeys.add(section.key);
  const items=section.items.map(({key,links,...item})=>{
    const id=section.key+'/'+key;
    if(!/^[a-z][a-z0-9-]*$/.test(key)||taskKeys.has(id))throw Error('Invalid or repeated task: '+id);
    taskKeys.add(id);
    if(!item.tag||!item.title||!item.summary||!item.steps?.length||!item.verify||!Array.isArray(links))
      throw Error('Incomplete task: '+id);
    if(item.art!=='stars'&&!fs.existsSync(path.join(art,item.art+'.png')))throw Error('Missing task art: '+id);
    if(item.reference){
      const {file,alt}=item.reference;
      if(!/^[a-z0-9_-]+\.png$/.test(file)||!alt||!fs.existsSync(path.join(art,file)))
        throw Error('Invalid task reference: '+id);
    }
    const related=links.map(title=>{
      const found=targets.filter(target=>target.title===title);
      if(found.length!==1)throw Error('Unresolved task link: '+id+' / '+title);
      return found[0].id;
    });
    return {key,...item,related};
  });
  return {...section,items};
});
const catalog={groups,entries:entries.map(publish),chapters,taskGroups};
// Media in private design chapters should not be copied into a new build.
for(const [name,filePath] of imgs){
  if(catalog.entries.some(e=>e.html.includes('"art/'+name+'"')))fs.copyFileSync(filePath,path.join(art,name));
}
fs.writeFileSync(path.join(dest,'catalog.js'),'window.CATALOG='+JSON.stringify(catalog)+';\n');
console.log(entries.length+' entries, '+storyIds.size+' stories, '+taskGroups.map(g=>g.title+' '+g.items.length).join(' / '));
console.log(groups.map(([id,name])=>name+' '+entries.filter(e=>e.group===id).length).join(' / '));
