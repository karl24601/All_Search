// Node.js 18+，离线运行。真实脚本与插件函数，模拟 GM 存储、PopClip 和页面上下文。
require('./build-plugin.cjs');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = name => fs.readFileSync(path.join(__dirname,'..',name),'utf8');
const source = read('AllSearch.user.js');
new vm.Script(source);
const boundary = source.indexOf('  // 3. ');
assert.ok(boundary > 0);
const core = new vm.Script(source.slice(0,boundary) +
  'return {menuState,loadSites,activeList,writeMenu,menuJSON,safeURL,builtInSites,targetURL,resolvePage,germanWord};})();');
function tab(db = {}, fault = {}) {
  return core.runInNewContext({
    URL, URLSearchParams,
    GM_getValue(key) {
      if (fault.read) throw Error('read');
      return structuredClone(db[key.slice('__allSearch__'.length)]);
    },
    GM_setValue(key,value) {
      if (fault.write) throw Error('write');
      if (!fault.ignore) db[key.slice('__allSearch__'.length)] = structuredClone(value);
    },
    document: {title:'', querySelector:()=>null, querySelectorAll:()=>[]}
  });
}
let extension, opened, message, settings = 0;
vm.runInNewContext(read('全搜.popclipext/Config.js'), {
  URL, URLSearchParams, defineExtension: value => extension = value,
  popclip: {openUrl: url => opened = url, showText: text => message = text, showSettings: () => ++settings}
});
const menu = options => extension.actions[0].submenu({text:'book'},options);
const api = tab();
const terms = ['book','Treue','König','Müller','東京','民法典','a+#/?&%=','two words','"Test"','a_b','nonsenszz',''];
let actions = 0, roundtrips = 0;
assert.equal(extension.actions.length,1);
assert.equal(menu({}).length,14);
menu({}).at(-1).code();
assert.equal(settings,1);
for (const mode of ['general','foreign']) {
  const sites = api.loadSites(mode);
  const entries = sites.flatMap(g => g.list.map(x => ({...x, parsed:new URL(x.url)})));
  assert.equal(entries.length,mode==='general'?80:50);
  assert.equal(sites.length,mode==='general'?10:3);
  const field = mode==='general'?'sites':'foreign';
  for (const txt of ['',api.menuJSON(sites)]) {
    const groups = menu({display:mode,[field]:txt}).slice(0,-1);
    assert.equal(groups.length,sites.length);
    for (const [i,g] of sites.entries()) {
      const children = groups[i].submenu();
      assert.equal(groups[i].title,g.nameZh);
      assert.equal(children.length,g.list.length);
      for (const [j,item] of g.list.entries()) {
        assert.equal(children[j].title,item.nameZh);
        for (const text of terms) {
          const target = api.targetURL(item,text,mode);
          opened = message = null;
          children[j].code({text});
          assert.equal(opened,target,item.nameZh+' '+text);
          assert.equal(message,null);
          ++actions;
          if (!text && mode==='general' && item.url.includes('%s')) {
            assert.equal(target,null);
            continue;
          }
          const page = new URL(target);
          assert.equal(page.protocol,['国家图书馆','5sing'].includes(item.nameZh) ? 'http:' : 'https:');
          assert.ok(!target.includes('%s'));
          if (!txt && text && item.url.includes('%s')) {
            const word = api.resolvePage(page,entries,mode).word;
            const expected = /\.(wikipedia|wiktionary)\.org$/.test(page.hostname) ? text.replaceAll('_',' ') : text;
            assert.equal(word,expected,item.nameZh+' '+text+' → '+word);
            ++roundtrips;
          }
        }
      }
    }
  }
}
assert.equal(api.germanWord({word:'Treue'}),'Treue');
assert.equal(api.germanWord({word:'Koenig', original:'König'}),'König');
assert.equal(api.germanWord({word:'Koenig', original:'Müller'}),'Koenig');
assert.equal(api.germanWord({word:'Koenig'}),'Koenig');
for (const url of ['javascript:alert(1)','data:text/html,test','https://x:y@example.org/','https://example.org/\n']) assert.equal(api.safeURL(url),null);
const general = api.builtInSites('general');
assert.ok(!JSON.stringify(general).includes('findbooks.eu.org'));
const zlib = 'https://z-lib.sk/s/%s';
assert.equal(general.flatMap(g => g.list).find(s => s.nameZh === 'Z-Library').url, zlib);
assert.ok(!JSON.stringify(general).includes('z-library.gy'));
assert.match(source, /^\/\/ @version\s+3\.0$/m);
assert.match(source, /^\/\/ @connect\s+z-lib\.sk$/m);
// 使用来自检索结果页的独立样例，防止脚本、插件共同使用错误模板而互相验证通过。
const exact = 'http://find.nlc.cn/search/doSearch?query=%E6%A3%80%E7%B4%A2&secQuery=&actualQuery=%E6%A3%80%E7%B4%A2&searchType=2&docType=%E5%85%A8%E9%83%A8&isGroup=isGroup&targetFieldLog=%E5%85%A8%E9%83%A8%E5%AD%97%E6%AE%B5&fromHome=true';
const nlc = exact.replaceAll(encodeURIComponent('检索'),'%s');
const entry = general.flatMap(g=>g.list).find(x=>x.nameZh==='国家图书馆');
assert.equal(entry.url,nlc);
const nlcAction = menu({display:'general'}).find(g=>g.title==='图书').submenu().find(x=>x.title==='国家图书馆');
for (const text of ['检索','民法典','C++ & 法学','Zürich','书名 #1 / 100%']) {
  const expected = exact.replaceAll(encodeURIComponent('检索'),encodeURIComponent(text));
  assert.equal(api.targetURL(entry,text,'general'),expected);
  opened = null;
  nlcAction.code({text});
  assert.equal(opened,expected);
  const params = new URL(opened).searchParams;
  assert.equal(params.get('actualQuery'),text);
  assert.equal(params.get('query'),text);
}
// 内置清单与用户清单独立。对旧模板也只做校验，读取和再次保存均不得改写。
const oldNlc = nlc.replace('&fromHome=', '&orderBy=RELATIVE&fromHome=');
const userURLs = [
  'https://z-library.gy/s/%s', 'https://zlib.li/s/%s?', 'https://www.pexels.com/zh-cn/search/%s',
  'https://search.5sing.kugou.com/?keyword=%s','https://www.75avi.com/#allsearch=%s',
  'https://www.yhdmhy.com/search?q=%s','https://www.502so.com/s/%s','https://yourei.jp/%s',
  'https://pic.sogou.com/pics?query=%s','https://cn.bing.com/search?q=%s',
  'http://weixin.sogou.com/weixin?ie=utf8&type=2&query=%s', 'http://search.bilibili.com/all?keyword=%s',
  'https://corpora.uni-leipzig.de/de/res?corpusId=deu_news_2022&word=%s',oldNlc,
  oldNlc.replace('http:', 'https:'), 'https://findbooks.eu.org/','https://libgen.bz/?req=%s'
];
const preserve = [{nameZh:'法学',name:'translate',iconKey:'personal',list:userURLs.map((url,i)=>({
  nameZh:'入口 '+i, url, icon:'https://example.org/icon.png', data:{visible:true}
}))}];
for (const profile of ['general','foreign']) {
  const db = {['menu.v1.'+profile]:JSON.stringify({current:preserve,preset:preserve})};
  const client = tab(db);
  const state = client.menuState(profile);
  assert.deepEqual(structuredClone(state),{current:preserve,preset:preserve});
  const changed = structuredClone(preserve);
  changed[0].list.reverse();
  changed[0].list[1].data.visible=false;
  assert.ok(client.writeMenu(profile,state,{current:changed,preset:preserve}));
  assert.deepEqual(structuredClone(client.loadSites(profile)),changed);
  for (const key of ['sites','localDefault']) {
    const field=(profile==='general'?'':'foreign.')+key;
    assert.deepEqual(structuredClone(tab({[field]:preserve}).loadSites(profile)),preserve);
  }
  for (const rows of [preserve,preserve[0].list]) {
    const result=menu({display:profile,[profile==='general'?'sites':'foreign']:JSON.stringify(rows)}).slice(0,-1);
    const buttons=result[0].submenu ? result[0].submenu() : result;
    assert.equal(buttons.length,userURLs.length);
    buttons.forEach((button,i)=>{
      button.code({text:'检索'});
      assert.equal(opened,userURLs[i].replaceAll('%s',encodeURIComponent('检索')));
    });
  }
}
const custom = [{nameZh:'自选',list:[
  {nameZh:'同名',url:'https://example.org/?q=%s',data:{visible:false}},
  {nameZh:'手动重新添加',url:'https://findbooks.eu.org/'},
  {nameZh:'自选网址',url:'https://example.org/?s=%s'}
]}];
for (const rows of [custom,custom[0].list]) {
  const result = menu({display:'general',sites:JSON.stringify(rows)}).slice(0,-1);
  const items = result[0].submenu ? result[0].submenu() : result;
  assert.equal(items.length,2);
  items[0].code({text:'abc'});
  assert.equal(opened,'https://findbooks.eu.org/');
}
assert.equal(menu({display:'general',sites:'bad'})[0].title,'一般模式配置有误');
assert.equal(menu({display:'general',sites:'[{"name":"bad","url":"javascript:alert(0)"}]'})[0].title,'一般模式配置有误');
// 数字名称（包括 0）和原始序号应保留，隐藏项也计入序号。
{
  const hidden = {name:'隐藏',url:'https://example.org/',data:{visible:false}};
  const original = [{name:0,list:[hidden,{nameZh:123,url:'https://example.org/search?q=%s'}]}];
  const readState = current => tab({'menu.v1.general':{current,preset:null}}).menuState('general');
  assert.deepEqual(structuredClone(readState(original).current),original);
  assert.throws(()=>readState([]),/当前清单没有分类/);
  assert.throws(()=>readState([{}]),/第 1 个分类缺少名称/);
  assert.throws(()=>readState([{name:0,list:{}}]),/0：网站清单格式错误/);
  assert.throws(()=>readState([{name:'日语',list:[hidden,{}]}]),/日语：第 2 个网站缺少名称/);
  assert.throws(()=>readState([{name:0,list:[{name:123,url:'abc'}]}]),/123 的网址格式不正确/);
}
const db = {}, fault = {}, a = tab(db,fault), b = tab(db);
const base = a.menuState('general'), other = b.menuState('general');
const modified = {current:custom,preset:null};
assert.ok(a.writeMenu('general',base,modified));
assert.equal(b.writeMenu('general',other,{current:null,preset:general}),false);
const snapshot = JSON.stringify(db);
for (const flag of ['write','ignore','read']) {
  fault[flag] = true;
  assert.throws(()=>a.writeMenu('general',modified,{current:null,preset:general}));
  assert.equal(JSON.stringify(db),snapshot);
  fault[flag] = false;
}
assert.ok(a.writeMenu('general',modified,{current:null,preset:custom}));
assert.equal(api.menuJSON(b.loadSites('general')),api.menuJSON(custom));
assert.equal(api.menuJSON(b.loadSites('foreign')),api.menuJSON(api.builtInSites('foreign')));
for (const corrupt of ['{', '[]', '{"current":null}', '{"current":[],"preset":null}']) {
  assert.throws(()=>tab({'menu.v1.general':corrupt}).menuState('general'));
}
// 2.7.2：检查旧清单、日语入口及带 st 的结果页，连跳目标独立比对。
const retired = {nameZh:'旧日语词典',url:'https://yourei.jp/%s'};
const sing = 'http://search.5sing.kugou.com/home/index?keyword=%s';
const kotobank = 'https://kotobank.jp/search?q=%s';
assert.equal(general.flatMap(g=>g.list).find(x=>x.nameZh==='5sing').url,sing);
for (const mode of ['general','foreign']) {
  const catalogs = api.builtInSites(mode);
  const catalog = catalogs.flatMap(g=>g.list);
  assert.ok(!catalog.some(x=>x.url===retired.url));
  const k=catalog.find(x=>x.nameZh==='コトバンク');
  if (mode === 'general') {
    assert.equal(k,undefined);
    continue;
  }
  assert.equal(k.url,kotobank);
  const action=menu({display:mode}).find(g=>g.title==='日语').submenu().find(x=>x.title==='コトバンク');
  const next=catalog.find(x=>x.nameZh==='漢字ペディア');
  const target='https://www.kanjipedia.jp/search?k=%s&kt=1&sk=leftHand';
  for (const word of ['検','日本','微醺特调','東京 +&?#/% Treue ü','a=b&st=x','%E6%A4%9C']) {
    const encoded=encodeURIComponent(word);
    action.code({text:word});
    assert.equal(opened,'https://kotobank.jp/search?q='+encoded+'#allsearch');
    for (const suffix of ['','&t=all&st=site.test','&t=all&p=2&st=site.test']) {
      const result=new URL('https://kotobank.jp/search?q='+encoded+suffix);
      const found=api.resolvePage(result,[],mode);
      assert.equal(found.word,word);
      assert.equal(api.targetURL(next,found.word,mode),target.replace('%s',encoded));
    }
  }
  assert.equal(api.targetURL(k,'',mode),'https://kotobank.jp/');
}
// 不按分类名称猜测用户想放在哪个配置框。
const languages=api.builtInSites('foreign');
const userCategories=menu({sites:JSON.stringify(languages),display:'general'}).slice(0,-1);
assert.deepEqual(Array.from(userCategories,g=>g.title),['英语','日语','德语']);
// 模拟延迟出现的同名表单与异步提交脚本，验证只点击一次。
{
  const from = source.indexOf('  function submitNative(button)');
  const to = source.indexOf('  // 北大法宝使用首页原生检索',from);
  assert.ok(from>0 && to>from);
  const events=new Map(), watchers=new Set();
  class MutationObserver {
    constructor(callback){this.callback=callback}
    observe(){watchers.add(this.callback)}
    disconnect(){watchers.delete(this.callback)}
  }
  const eventTarget={
    addEventListener:(k,fn)=>events.set(k,fn),
    removeEventListener:(k,fn)=>{if(events.get(k)===fn)events.delete(k)}
  };
  const url=new URL('https://kotobank.jp/search?q=%E6%A4%9C#allsearch');
  const scriptEvents=new Map();
  const script={
    addEventListener:(k,fn)=>scriptEvents.set(k,fn),
    removeEventListener:(k,fn)=>{if(scriptEvents.get(k)===fn)scriptEvents.delete(k)}
  };
  const clicks=[],document={...eventTarget,readyState:'complete',forms:[],
    querySelector:sel=>sel.startsWith('script')?script:document.forms[1]
  };
  function form(n) {
    const f={action:url.origin+'/search',method:'get'};
    f.field={form:f,value:'検'};
    f.button={form:f,hasAttribute:()=>false,click:()=>clicks.push([n,url.hash])};
    f.hidden={value:'present'};
    f.querySelector=sel=>sel.includes('hidden')?f.hidden:sel.startsWith('select')?{value:'all'}:sel.includes('submit')?f.button:f.field;
    return f;
  }
  const mutate=()=>{for(const fn of [...watchers])fn()};
  const run=path=>{url.href=new URL(path,url).href;events.get('hashchange')()};
  vm.runInNewContext(source.slice(from,to)+'enableKotobankSearch();',{
    window:eventTarget,document,location:url,URL,
    history:{replaceState:(_,title,path)=>url.href=new URL(path,url).href},
    root:{},MutationObserver
  });
  document.forms.push(form(0),form(1));
  mutate();mutate();
  assert.deepEqual(clicks,[[1,'']]);
  for(const path of ['/search?q=検','/search?q=検&st=result#allsearch','/search?q=#allsearch','/search?q=検&q=検#allsearch','/word/検#allsearch'])run(path);
  document.forms[1].field.value='変更';
  run('/search?q=検#allsearch');
  document.forms[1].field.value='検';
  document.forms[1].button.disabled=true;
  run('/search?q=検#allsearch');
  events.get('input')({isTrusted:true,target:{closest:()=>document.forms[1]}});
  document.forms[1].button.disabled=false;
  mutate();
  assert.deepEqual(clicks,[[1,'']]);
  assert.equal(watchers.size,0);
  document.readyState='interactive';
  document.forms.push(form(2));
  const bottom=document.forms[1];
  bottom.field.value='検索';
  bottom.hidden.value='';
  url.href=new URL('/search?q=検索#allsearch',url).href;
  events.get('hashchange')();
  assert.equal(clicks.length,1);
  assert.equal(scriptEvents.has('load'),true);
  scriptEvents.get('load')();
  assert.equal(clicks.length,1);
  bottom.hidden.value='present';
  mutate();
  events.get('load')?.();
  assert.deepEqual(clicks,[[1,''],[1,'']]);
  assert.equal(scriptEvents.size,0);
  assert.equal(watchers.size,0);
  url.hash='#allsearch';
  events.get('hashchange')();
  events.get('load')();
  assert.equal(clicks.length,3);
  assert.equal(scriptEvents.size,0);
  url.hash='#allsearch';
  events.get('hashchange')();
  scriptEvents.get('error')();
  events.get('load')?.();
  assert.equal(clicks.length,3);
  assert.equal(scriptEvents.size,0);
  events.get('hashchange')();
  events.get('pagehide')();
  assert.equal(scriptEvents.size,0);
  assert.equal(watchers.size,0);
}

const zlibAction=menu({display:'general'}).find(g=>g.title==='图书').submenu().find(x=>x.title==='Z-Library');
for(const word of ['检索','C++ & #','König','书/名']){
  zlibAction.code({text:word});
  assert.equal(opened,zlib.replace('%s',encodeURIComponent(word)));
}
// 2.7.6：独立核对示例地址、分类顺序及图标路径。
const names = group => Array.from(group.list, row => row.nameZh);
const books = general.find(g=>g.name==='books');
const papers = general.find(g=>g.name==='papers');
assert.deepEqual(names(books),['Google Scholar','百度学术','WorldCat','Goodreads','国家图书馆','豆瓣读书','读秀','Z-Library','LibGen','SCI-Hub']);
assert.deepEqual(names(papers),['中国知网','北大法宝','華藝線上圖書館','Lawsnote 七法','SSRN','JSTOR','CiNii','J-Stage','Beck-online']);
const knowledge=general.find(g=>g.name==='knowledge');
assert.deepEqual(names(knowledge).slice(2,5),['Encyclopedia.com','The Free Encyclopedia','Stanford Encyclopedia of Philosophy']);
assert.equal(names(general.find(g=>g.name==='images'))[3],'Wikimedia Commons');
for (const [title,word,url] of [
  ['Wikimedia Commons','ice','https://commons.wikimedia.org/w/index.php?search=ice&title=Special%3AMediaSearch&type=image'],
  ['The Free Encyclopedia','art','https://encyclopedia.thefreedictionary.com/art'],
  ['Stanford Encyclopedia of Philosophy','legal','https://plato.stanford.edu/search/searcher.py?query=legal']
]) {
  const item=general.flatMap(g=>g.list).find(x=>x.nameZh===title);
  assert.equal(api.targetURL(item,word,'general'),url);
  menu({display:'general'}).slice(0,-1).flatMap(g=>g.submenu()).find(x=>x.title===title).code({text:word});
  assert.equal(opened,url);
}
const iconAPI=vm.runInNewContext(source.slice(source.indexOf('  const categoryPaths ='),source.indexOf('  // 4. DOM'))+
  '({groupIcon,categoryIcon})',{document:{createElementNS:()=>({setAttribute(k,v){this[k]=v},append(path){this.path=path}})}});
const categories=[...general,...api.builtInSites('foreign')];
// 每个内置域名都应有一张独立于网络和页面策略的备用图。
const imageBlock = source.slice(source.indexOf('  function bundledIcons()'),source.lastIndexOf('})();'));
const images = vm.runInNewContext(imageBlock+'\nbundledIcons()');
const hosts = new Set(categories.flatMap(group=>group.list.map(row=>new URL(row.url).host)));
assert.deepEqual([...images.keys()].sort(),[...hosts].sort());
for(const [host,b64] of images){
  const data=Buffer.from(b64,'base64');
  assert.equal(data.toString('ascii',0,4),'RIFF',host);
  assert.equal(data.toString('ascii',8,12),'WEBP',host);
  assert.equal(data.readUInt32LE(4)+8,data.length,host);
}
const keys=categories.map(iconAPI.groupIcon);
assert.deepEqual(keys,['search','resources','video','music','image','social','shopping','knowledge','books','papers','english','japanese','german']);
for(const key of keys) {
  const icon=iconAPI.categoryIcon(key);
  assert.ok(icon.path.d.startsWith('M'));
  const line=['resources','books','papers','english','japanese','german'].includes(key);
  assert.equal(icon.viewBox,line?'-2 -2 28 28':'0 0 1024 1024');
  if (line) assert.equal(icon.path['stroke-width'],'1.6');
}
const prior=structuredClone(general);
const oldBooks=prior.at(-2),oldPapers=prior.at(-1);
Object.assign(oldBooks,{name:'scholar',nameZh:'文献'});
Object.assign(oldPapers,{name:'translate',nameZh:'法学'});
oldPapers.list.unshift(...oldBooks.list.splice(0,2));
oldPapers.list.push(oldBooks.list.pop());
const previousKnowledge=prior.find(g=>g.name==='knowledge').list;
previousKnowledge.splice(3,2);
previousKnowledge.push({nameZh:'コトバンク',url:kotobank});
const beforeState=JSON.stringify({current:prior,preset:prior});
const kept=tab({'menu.v1.general':beforeState}).menuState('general');
for(const list of [kept.current,kept.preset]) assert.deepEqual(structuredClone(list),prior);
const keptActions=menu({display:'general',sites:JSON.stringify(prior)}).slice(0,-1);
for(const [i,g] of keptActions.entries()){
  assert.equal(g.title,prior[i].nameZh);
  assert.deepEqual(Array.from(g.submenu(),x=>x.title),names(prior[i]));
}
// 在同一域名有多个模板时，按域名筛选不能改变最终识别结果。
for (const profile of ['general','foreign']) {
  const all = api.loadSites(profile).flatMap(g => g.list.map(i => ({...i, parsed:new URL(i.url)})));
  for (const row of all) {
    const link = api.targetURL(row, 'Treue + 検索 & ü', profile);
    const page = new URL(link);
    const candidates = all.filter(item => item.parsed.host === page.host);
    assert.deepEqual(api.resolvePage(page,candidates,profile), api.resolvePage(page,all,profile));
  }
}
// 主栏和下拉菜单分别收起。用虚拟时钟验证先后次序及取消操作。
{
  const start=source.indexOf('  function bindHover()');
  const end=source.indexOf('  const barOffset',start);
  assert.ok(start>0 && end>start);
  const panel=()=>({
    events:{}, addEventListener(type, handler){this.events[type]=handler},
    emit(type){this.events[type]({pointerType:'mouse'})}
  });
  const bar=panel(), popup=panel(), shadow=panel(), win=panel();
  const tasks=new Map();
  let now=0, seq=0, closed=0, folded=0;
  const context={
    bar,popup,shadow,window:win,dialog:{open:false},handle:panel(),anchor:{},
    setTimeout(fn,ms){tasks.set(++seq,{fn,at:now+ms});return seq},
    clearTimeout(id){tasks.delete(id)},
    closeMenu(){closed++;context.anchor=null},
    collapseBar(){folded++;hover.cancel()}
  };
  const hover=vm.runInNewContext(source.slice(start,end)+'bindHover()',context);
  function advance(ms){
    now+=ms;
    for(const [id,task] of tasks)if(task.at<=now){tasks.delete(id);task.fn()}
  }
  hover.leaveMenu();
  bar.emit('pointerleave');
  advance(80);
  popup.emit('pointerenter');
  advance(600);
  assert.deepEqual([closed,folded],[0,0]);
  popup.emit('pointerleave');
  bar.emit('pointerenter');
  advance(600);
  assert.deepEqual([closed,folded],[1,0]);
  context.anchor={};
  bar.emit('pointerleave');
  advance(159);
  assert.deepEqual([closed,folded],[1,0]);
  advance(1);
  assert.deepEqual([closed,folded],[2,0]);
  advance(489);
  assert.deepEqual([closed,folded],[2,0]);
  advance(1);
  assert.deepEqual([closed,folded],[2,1]);
  context.anchor={};
  bar.emit('pointerleave');
  win.emit('blur');
  assert.equal(tasks.size,0);
  assert.equal(folded,2);
}
// 每次展开重新计量位移，双向达到 100 像素才收起。弹窗及收起动画期间不重复触发。
{
  const events = {};
  const noop = () => {};
  const target = { addEventListener: noop };
  const win = { navigation: target, addEventListener(type,fn){ events[type]=fn; } };
  const bar = { hidden:false, inert:false }, dialog = { open:false };
  let folds = 0;
  const context = {
    bar, dialog, window:win, document:target, shadow:target, scrollYAtOpen:450,
    collapseBar(){folds++}, refreshLayout:noop, routeChanged:noop, syncSettings:noop,
    flushIcons:noop, scheduleIcons:noop
  };
  const start = source.indexOf('  function bindPageEvents()');
  const end = source.indexOf('  function syncSettings()',start);
  vm.runInNewContext(source.slice(start,end)+'bindPageEvents()',context);
  function scroll(y){ win.scrollY=y; events.scroll(); }
  scroll(351); scroll(549);
  assert.equal(folds,0);
  scroll(350);
  assert.equal(folds,1);
  context.scrollYAtOpen=350;
  scroll(449); scroll(450);
  assert.equal(folds,2);
  for (const [panel,key] of [[bar,'hidden'],[bar,'inert'],[dialog,'open']]) {
    panel[key]=true; scroll(900); panel[key]=false;
  }
  assert.equal(folds,2);
}
const badges=['english','japanese','german'].map(name=>iconAPI.categoryIcon(name).path.d);
assert.equal(new Set(badges.map(d=>d.split('Z')[0])).size,1);
assert.equal(new Set(badges).size,3);
console.log('PASS',actions,'plugin actions,',roundtrips,'URL round trips, menu/storage tests');
