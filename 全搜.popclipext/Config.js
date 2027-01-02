// #popclip
// name: 全搜
// identifier: local.allsearch.sites
// popclipVersion: 6221
// entitlements: [dynamic]
// showAs: icon
// icon: magnifier.svg

// SPDX-License-Identifier: GPL-3.0-only
// BEGIN AllSearch
// 由 AllSearch.user.js 生成，修改后请重新同步。
  const kotobankTemplate = 'https://kotobank.jp/search?q=%s';

  const generalCatalog = [
    ["search", "搜索", [
      ["谷歌", "https://www.google.com/search?q=%s&ie=utf-8&oe=utf-8"],
      ["必应", "https://www.bing.com/search?q=%s&mkt=zh-CN"],
      ["yahoo", "https://search.yahoo.com/search?p=%s"],
      ["DDG", "https://duckduckgo.com/?q=%s"],
      ["百度", "https://www.baidu.com/s?wd=%s&ie=utf-8"],
      ["元宝微信搜索", "https://so.qq.com/isearch?tab=weixin_article&query=%s"],
    ]],
    ["resources", "资源", [
      ["97 盘搜", "https://pansoo.net/search?q=%s&type=online"],
      ["笔趣阁", "https://www.bqg293.xyz/#/search?q=%s"],
      ["包子漫画", "https://baozimh.org/s?q=%s"],
      ["观影", "https://www.xn--kivn76b41nnhi.com/search?q=%s&type=&mode=1"],
      ["爱看机器人", "https://www2.ikanbot.com/search?q=%s"],
    ]],
    ["video", "视频", [
      ["youtube", "https://www.youtube.com/results?search_query=%s"],
      ["bilibili", "https://search.bilibili.com/all?keyword=%s"],
      ["AcFun", "https://www.acfun.cn/search?keyword=%s"],
      ["niconico", "https://www.nicovideo.jp/search/%s"],
      ["抖音", "https://www.douyin.com/search/%s"],
      ["腾讯视频", "https://v.qq.com/x/search/?q=%s"],
      ["爱奇艺", "https://www.iqiyi.com/so/q_%s", "https://www.iqiyi.com/favicon.ico"],
      ["优酷", "https://so.youku.com/search/q_%s", "https://img.alicdn.com/tfs/TB1WeJ9Xrj1gK0jSZFuXXcrHpXa-195-195.png"],
    ]],
    ["music", "音乐", [
      ["Spotify", "https://open.spotify.com/search/%s"],
      ["YouTube Music", "https://music.youtube.com/search?q=%s"],
      ["Apple Music", "https://music.apple.com/cn/search?term=%s"],
      ["网易云音乐", "https://music.163.com/#/search/m/?s=%s&type=1", "https://s1.music.126.net/style/favicon.ico"],
      ["QQ 音乐", "https://y.qq.com/n/ryqq_v2/search?searchid=1&remoteplace=txt.yqq.top&w=%s"],
      ["酷我音乐", "https://kuwo.cn/search/list?key=%s"],
      ["酷狗音乐", "https://www.kugou.com/yy/html/search.html#searchType=song&searchKeyWord=%s"],
      ["5sing", "http://search.5sing.kugou.com/home/index?keyword=%s"],
      ["喜马拉雅", "https://www.ximalaya.com/so/%s"],
    ]],
    ["images", "图片", [
      ["Google Images", "https://www.google.com/search?q=%s&tbm=isch"],
      ["Bing Images", "https://www.bing.com/images/search?q=%s"],
      ["百度图片", "https://image.baidu.com/search/index?tn=baiduimage&fm=result&ie=utf-8&word=%s"],
      ["Wikimedia Commons", "https://commons.wikimedia.org/w/index.php?search=%s&title=Special%3AMediaSearch&type=image"],
      ["Unsplash", "https://unsplash.com/s/photos/%s", "https://unsplash.com/favicon.ico"],
      ["Pexels", "https://www.pexels.com/zh-cn/search/%s/"],
      ["Pixabay", "https://pixabay.com/images/search/%s/", "https://pixabay.com/favicon-32x32.png"],
      ["pixiv", "https://www.pixiv.net/tags/%s"],
      ["Pinterest", "https://www.pinterest.com/search/pins/?q=%s&rs=typed", "https://www.pinterest.com/favicon.ico"],
      ["花瓣", "https://huaban.com/search/?q=%s"],
    ]],
    ["social", "社交", [
      ["知乎", "https://www.zhihu.com/search?q=%s&type=content"],
      ["豆瓣", "https://www.douban.com/search?q=%s"],
      ["小红书", "https://www.xiaohongshu.com/search_result/?keyword=%s&source=web_search_result_notes"],
      ["新浪微博", "https://s.weibo.com/weibo?q=%s"],
      ["百度贴吧", "https://tieba.baidu.com/f?kw=%s&ie=utf-8"],
      ["Reddit", "https://www.reddit.com/search/?q=%s"],
      ["X", "https://x.com/search?q=%s"],
    ]],
    ["shopping", "购物", [
      ["Amazon", "https://www.amazon.com/s?k=%s", "https://www.amazon.cn/favicon.ico"],
      ["淘宝", "https://s.taobao.com/search?q=%s", "https://www.taobao.com/favicon.ico"],
      ["京东", "https://search.jd.com/search?keyword=%s&enc=utf-8", "https://www.jd.com/favicon.ico"],
      ["当当网", "https://search.dangdang.com/?key=%s"],
      ["孔夫子旧书网", "https://search.kongfz.com/product/?keyword=%s", "https://www.kongfz.com/favicon.ico"],
      ["1688", "https://s.1688.com/selloffer/offer_search.htm?keywords=%s"],
      ["值得买", "https://search.smzdm.com/?c=home&s=%s", "https://www.smzdm.com/favicon.ico"],
    ]],
    ["knowledge", "知识", [
      ["Wikipedia", "https://en.wikipedia.org/wiki/%s"],
      ["Encyclopædia Britannica", "https://www.britannica.com/search?query=%s"],
      ["Encyclopedia.com", "https://www.encyclopedia.com/gsearch?q=%s"],
      ["The Free Encyclopedia", "https://encyclopedia.thefreedictionary.com/%s"],
      ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/search/searcher.py?query=%s"],
      ["识典古籍", "https://www.shidianguji.com/search/%s?page_from=home_page"],
      ["OneLook", "https://www.onelook.com/?w=%s"],
      ["FreeDict", "https://de.thefreedictionary.com/%s"],
      ["Forvo", "https://zh.forvo.com/search/%s"],
    ]],
    ["books", "图书", [
      ["Google Scholar", "https://scholar.google.com/scholar?hl=zh-CN&q=%s"],
      ["百度学术", "https://xueshu.baidu.com/s?wd=%s"],
      ["WorldCat", "https://search.worldcat.org/zh-cn/search?q=%s&offset=1"],
      ["Goodreads", "https://www.goodreads.com/search?utf8=%E2%9C%93&q=%s"],
      ["国家图书馆", "http://find.nlc.cn/search/doSearch?query=%s&secQuery=&actualQuery=%s&searchType=2&docType=%E5%85%A8%E9%83%A8&isGroup=isGroup&targetFieldLog=%E5%85%A8%E9%83%A8%E5%AD%97%E6%AE%B5&fromHome=true"],
      ["豆瓣读书", "https://search.douban.com/book/subject_search?search_text=%s"],
      ["读秀", "https://book.duxiu.com/search?Field=all&channel=search&sw=%s&ecode=utf-8&edtype=&searchtype=&view=0"],
      ["Z-Library", "https://z-lib.sk/s/%s"],
      ["LibGen", "https://libgen.ad/"],
      ["SCI-Hub", "https://sci-hub.ru/match/%s"],
    ]],
    ["papers", "论文", [
      ["中国知网", "https://kns.cnki.net/kns8s/defaultresult/index?kw=%s"],
      ["北大法宝", "https://www.pkulaw.com/#allsearch=%s"],
      ["華藝線上圖書館", "https://www.airitilibrary.cn/Article/Query?queryString=%7B%22%E6%9F%A5%E8%A9%A2%E6%99%82%E9%96%93%22%3A%222026%2F04%2F14%2021%3A00%3A59%22%2C%22%E6%9F%A5%E8%A9%A2%E6%AD%B7%E5%8F%B2%E9%A1%9E%E5%9E%8B%E4%BB%A3%E7%A2%BC%22%3A%22ADLang%22%2C%22%E6%98%AF%E5%90%A6%E9%97%9C%E9%8D%B5%E5%AD%97%E7%B5%B1%E8%A8%88%22%3Atrue%2C%22DSF%22%3A%7B%22SearchFileds%22%3A%5B%7B%22FieldName%22%3A0%2C%22SearchKeyWord%22%3A%22%s%22%2C%22FieldQuery%22%3Atrue%7D%5D%2C%22IsFuzzySearch%22%3Afalse%7D%2C%22EBSF%22%3A%7B%22IsFuzzySearch%22%3Afalse%2C%22SearchFileds%22%3A%5B%7B%22FieldName%22%3A0%2C%22SearchKeyWord%22%3A%22%s%22%2C%22FieldQuery%22%3Atrue%2C%22FieldLogic%22%3A0%7D%5D%2C%22SortFiled%22%3A6%2C%22Page%22%3A1%2C%22PageSize%22%3A10%7D%7D"],
      ["Lawsnote 七法", "https://lawsnote.com/search/all/%s"],
      ["SSRN", "https://papers.ssrn.com/searchresults.cfm?term=%s"],
      ["JSTOR", "https://www.jstor.org/action/doBasicSearch?Query=%s&so=rel"],
      ["CiNii", "https://cir.nii.ac.jp/all?q=%s"],
      ["J-Stage", "https://www.jstage.jst.go.jp/result/global/-char/ja?globalSearchKey=%s"],
      ["Beck-online", "https://beck-online.beck.de/Search?pagenr=1&words=%s&st=&searchid="],
    ]],
  ];

  // 网站与跳转规则源自 karl24601 的在线英语、日语、德语词典切换器（MIT）。
  // 行内依次为原名、检索模板和无词条时的入口。固定入口不插入关键词。
  const dictionaryCatalog = [
    ["en", "英语", "english", [
      ["Oxford", "https://www.oxfordlearnersdictionaries.com/definition/english/%s", "https://www.oxfordlearnersdictionaries.com/"],
      ["Cambridge", "https://dictionary.cambridge.org/dictionary/english/%s", "https://dictionary.cambridge.org/dictionary/english/"],
      ["Longman", "https://www.ldoceonline.com/dictionary/%s", "https://www.ldoceonline.com/"],
      ["Collins", "https://www.collinsdictionary.com/dictionary/english/%s", "https://www.collinsdictionary.com/dictionary/english/"],
      ["Chambers", "https://chambers.co.uk/search/?query=%s&title=21st", "https://chambers.co.uk/"],
      ["Merriam", "https://www.merriam-webster.com/dictionary/%s", "https://www.merriam-webster.com/"],
      ["AHDict", "https://www.ahdictionary.com/word/search.html?q=%s", "https://www.ahdictionary.com/"],
      ["Britannica", "https://www.britannica.com/dictionary/%s", "https://www.britannica.com/dictionary"],
      ["Dictionary", "https://www.dictionary.com/browse/%s", "https://www.dictionary.com/"],
      ["FreeDct", "https://www.thefreedictionary.com/%s", "https://www.thefreedictionary.com/"],
      ["Wiktionary", "https://en.wiktionary.org/wiki/%s", "https://en.wiktionary.org/wiki/Wiktionary:Main_Page"],
      ["Vocabulary", "https://www.vocabulary.com/dictionary/%s", "https://www.vocabulary.com/"],
      ["Johnson", "https://johnsonsdictionaryonline.com/views/search.php?term=%s", "https://johnsonsdictionaryonline.com/"],
      ["Century", "https://server-66-113-234-189.da.direct/century-dictionary.com/html/afresults2w.php?query=%s&titlerange=all&stringtype=bool&concordance=yes", "https://server-66-113-234-189.da.direct/century-dictionary.com/html/centurysearchafw.html"],
      ["Webster1913", "https://www.websters1913.com/words/%s", "https://www.websters1913.com/"],
      ["OED", "https://www.oed.com/search/dictionary/?scope=Entries&q=%s", "https://www.oed.com/search/dictionary/"],
      ["Collocation", "https://www.freecollocation.com/search?word=%s", "https://www.freecollocation.com/"],
      ["Thesaurus", "https://www.thesaurus.com/browse/%s", "https://www.thesaurus.com/"],
      ["Etymon", "https://www.etymonline.com/search?q=%s", "https://www.etymonline.com/"],
      ["UrbanDict", "https://www.urbandictionary.com/define.php?term=%s", "https://www.urbandictionary.com/"],
    ]],
    ["ja", "日语", "japanese", [
      ["Weblio", "https://www.weblio.jp/content/%s", "https://www.weblio.jp/"],
      ["コトバンク", kotobankTemplate, "https://kotobank.jp/"],
      ["Wiktionary", "https://ja.wiktionary.org/wiki/%s", "https://ja.wiktionary.org/"],
      ["漢字ペディア", "https://www.kanjipedia.jp/search?k=%s&kt=1&sk=leftHand", "https://www.kanjipedia.jp/"],
      ["OJAD", "https://www.gavo.t.u-tokyo.ac.jp/ojad/search/index/sortprefix:accent/narabi1:kata_asc/narabi2:accent_asc/narabi3:mola_asc/yure:visible/curve:invisible/details:invisible/limit:20/word:%s", "https://www.gavo.t.u-tokyo.ac.jp/ojad/search"],
      ["コロケーション辞典", "https://collocation.hyogen.info/word/%s", "https://collocation.hyogen.info/"],
      ["中日大辞書", "https://hcs.aichi-u.ac.jp/php/start.php"],
      ["Weblio CN", "https://cjjc.weblio.jp/content/%s", "https://cjjc.weblio.jp/"],
      ["Dict Asia", "https://dict.asia/jc/%s", "https://dict.asia/"],
      ["Moji 辞書", "https://www.mojidict.com/search/"],
      ["Weblio EN", "https://ejje.weblio.jp/content/%s", "https://ejje.weblio.jp/"],
      ["WWWJDIC", "https://www.edrdg.org/cgi-bin/wwwjdic/wwwjdic?1C"],
      ["Longman", "https://www.ldoceonline.com/dictionary/japanese-english/%s", "https://www.ldoceonline.com/dictionary/japanese-english/"],
      ["Collins", "https://www.collinsdictionary.com/dictionary/japanese-english/%s", "https://www.collinsdictionary.com/dictionary/japanese-english/"],
    ]],
    ["de", "德语", "german", [
      ["Duden", "https://www.duden.de/suchen/dudenonline/%s", "https://www.duden.de/woerterbuch/"],
      ["Pons", "https://de.pons.com/%C3%BCbersetzung/deutsch-als-fremdsprache?q=%s", "https://de.pons.com/%C3%BCbersetzung/deutsch-als-fremdsprache/"],
      ["Dwds", "https://www.dwds.de/wb/%s", "https://www.dwds.de/wb/"],
      ["Free Dict", "https://de.thefreedictionary.com/%s", "https://de.thefreedictionary.com/"],
      ["Langenscheidt", "https://de.langenscheidt.com/deutsch-chinesisch/%s", "https://de.langenscheidt.com/deutsch-chinesisch/"],
      ["Wörterbuchnetz", "https://woerterbuchnetz.de/?sigle=GlobalSearch&lemma=%s", "https://woerterbuchnetz.de/"],
      ["Verb Formen", "https://www.verbformen.de/deklination/substantive/?w=%s", "https://www.verbformen.de/"],
      ["Wiktionary", "https://de.wiktionary.org/wiki/%s", "https://de.wiktionary.org/wiki/Wiktionary:Hauptseite"],
      ["Thesaurus", "https://www.openthesaurus.de/synonyme/%s", "https://www.openthesaurus.de/"],
      ["Collins", "https://www.collinsdictionary.com/dictionary/german-english/%s", "https://www.collinsdictionary.com/dictionary/german-english/"],
      ["Cambridge", "https://dictionary.cambridge.org/spellcheck/german-english/?q=%s", "https://dictionary.cambridge.org/dictionary/german-english/"],
      ["Dict.cc", "https://www.dict.cc/?s=%s", "https://www.dict.cc/"],
      ["德语助手", "https://www.godic.net/dicts/de/%s", "https://www.godic.net/"],
      ["扎雅词典", "https://w.zhayadeutsch.cn/ww/%s", "https://w.zhayadeutsch.cn/"],
      ["迈迪词典", "https://www.mydict.uk/Dictionary/German-Chinese/%s", "https://www.mydict.uk/Dictionary/German-Chinese/"],
      ["LEO", "https://dict.leo.org/%E5%BE%B7%E8%AF%AD-%E6%B1%89%E8%AF%AD/%s", "https://dict.leo.org/%E5%BE%B7%E8%AF%AD-%E6%B1%89%E8%AF%AD/"],
    ]],
  ];

  function engine(nameZh, url) {
    return { nameZh, url, data: { visible: true } };
  }
  function builtInSites(profile) {
    if (profile === 'foreign') {
      return dictionaryCatalog.map(([, nameZh, iconKey, rows]) => ({
        name: iconKey, nameZh, iconKey, list: rows.map(([title, url]) => engine(title, url)), data: { visible: true }
      }));
    }
    return generalCatalog.map(([name, nameZh, rows]) => ({
      nameZh, name, list: rows.map(([nameZh, url, icon = '']) => ({
        nameZh, url, icon, data: { visible: true }
      })), data: { visible: true }
    }));
  }

  function isVisible(item) {
    return ![false, 0, '0', 'false'].includes(item?.data?.visible);
  }

  function label(item) {
    for (const value of [item?.nameZh, item?.name]) {
      if (Number.isFinite(value)) return String(value);
      if (typeof value === 'string' && value.trim()) return value.trim();
    }
    return '';
  }

  function requireName(item, position) {
    const name = label(item);
    if (!name) throw new Error(position + '缺少名称。');
    return name;
  }

  const invalidSiteURL = '网址格式不正确，请填写完整的 HTTP 或 HTTPS 网址。';

  // 网址和关键词。始终传递原文，只在最终导航时进行一次编码。
  function safeURL(value) {
    if (typeof value !== 'string' || !/^https?:\/\/[^/?#\\\s]+/i.test(value) ||
        /[\p{Cc}\\]/u.test(value)) return null;
    try {
      const u = new URL(value);
      return u.username || u.password || !u.host ? null : u;
    } catch {
      return null;
    }
  }

  function encode(word) {
    const clean = typeof word.toWellFormed === 'function' ? word.toWellFormed() :
      word.replace(/[\uD800-\uDFFF]/gu, '\uFFFD');
    return encodeURIComponent(clean).replace(/[!'()*]/g, c => '%' + c.charCodeAt(0).toString(16));
  }

  function destination(template, word) {
    const base = safeURL(template);
    if (!base) return null;
    // 单独的点路径段会被 URL 规范化为其他页面，避免发起错误跳转。
    if ((word === '.' || word === '..') && base.pathname.split('/').includes('%s')) return null;
    // 華藝的检索参数是内嵌 JSON，两处关键词需要先转义引号和反斜杠。
    const jsonWord = base.hostname === 'www.airitilibrary.cn' && base.searchParams.has('queryString');
    const value = jsonWord ? JSON.stringify(word).slice(1, -1) : word;
    const result = safeURL(template.split('%s').join(encode(value)));
    return result && result.origin === base.origin ? result.href : null;
  }

  const dictionaryHomes = new Map();
  for (const [lang, , , rows] of dictionaryCatalog) {
    for (const [, template, home] of rows) {
      const parsed = new URL(template);
      const site = { lang, parsed, home: new URL(home || template) };
      dictionaryHomes.set(template, site);
    }
  }

  const umlautWord = word => typeof word === 'string' && word.length <= 200 && /[äöü]/i.test(word.normalize('NFC'));

  function targetURL(item, word, profile) {
    word = typeof word === 'string' ? word.trim() : '';
    const template = item.url;
    const site = profile === 'foreign' && dictionaryHomes.get(template);
    // 空词仅用原词典配置的 BlankUrl 或固定入口。非空词不回退到入口。
    if (!word && site) return site.home.href;
    if (!word && template.includes('%s')) return null;
    const link = destination(template, word);
    // 仅在全搜启动搜索时附加一次性片段，词仍在 q，片段不会发送给网站。
    if (link && (template === kotobankTemplate || template === kotobankTemplate + '&t=all')) {
      return link + '#allsearch';
    }
    if (link && site && site.lang === 'de' && site.parsed.hostname === 'www.collinsdictionary.com') {
      return link + '#' + encode(word);
    }
    if (link && site?.lang === 'de' && !link.includes('#') && umlautWord(word)) {
      return link + '#as-de=' + encode(word);
    }
    return link;
  }
// END AllSearch

// 显式导入的 TXT 使用脚本导出的顺序、网址和可见性。
function visibleSites(data, category = '') {
  const rows = [];
  for (const [index, item] of data.entries()) {
    if (!isVisible(item)) continue;
    const position = (category ? category + '：' : '') + `第 ${index + 1} 个网站`;
    const title = requireName(item, position);
    if (!safeURL(item.url)) {
      throw new Error(position + '的' + (category ? '网址格式不正确。' : invalidSiteURL));
    }
    rows.push({title, url: item.url});
  }
  return rows;
}

function parseSites(data) {
  if (!Array.isArray(data)) throw new Error('网站清单格式错误，请粘贴脚本导出的 TXT 全文。');
  if (data.every(row => !('list' in Object(row)))) return visibleSites(data);
  const groups = [];
  for (const [index, group] of data.entries()) {
    const position = `第 ${index + 1} 个分类`;
    const title = requireName(group, position);
    if (!Array.isArray(group.list)) throw new Error(position + '的网站清单格式错误。');
    if (!isVisible(group)) continue;
    const rows = visibleSites(group.list, title);
    if (rows.length) groups.push({title, rows});
  }
  return groups;
}

// 一般模式沿用旧插件的 sites 键；外语配置单独保存。两份清单互不覆盖。
function siteAction(site, profile) {
  return {
    title: site.title, icon: null,
    code(input) {
      const text = String(input?.text ?? popclip.input?.text ?? '').trim();
      const target = targetURL(site, text, profile);
      if (!target && !text) return;
      if (!target) return popclip.showText('无法生成有效网址，请检查关键词或网址设置。');
      return popclip.openUrl(target);
    }
  };
}

const cache = new Map();
function readMenu(profile, value) {
  const raw = String(value ?? '').trim();
  const prior = cache.get(profile);
  if (prior && prior.raw === raw) return prior;
  try {
    const items = parseSites(raw ? JSON.parse(raw) : builtInSites(profile));
    const entry = { raw, items };
    cache.set(profile, entry);
    return entry;
  } catch (error) {
    const reason = error instanceof SyntaxError
      ? '网站清单格式不完整或有误，请重新粘贴全搜导出的 TXT 全文。'
      : error.message;
    return { raw, items: [], error: reason };
  }
}

function actionsFor(menu, profile) {
  const name = profile === 'foreign' ? '外语模式' : '一般模式';
  const action = item => siteAction(item, profile);
  if (menu.error) {
    return [{title: name + '配置有误', icon: null, code: () => popclip.showText(menu.error)}];
  }
  return menu.items.map(group => group.url ? action(group) : ({
    title: group.title, icon: null, submenu: () => group.rows.map(action)
  }));
}

function categories(input, options) {
  const prefs = options || popclip.options || {};
  const display = prefs.display || 'both';
  const menu = [];
  if (display !== 'foreign') menu.push(...actionsFor(readMenu('general', prefs.sites), 'general'));
  if (display !== 'general') menu.push(...actionsFor(readMenu('foreign', prefs.foreign), 'foreign'));
  menu.push({ title: '设置', icon: null, code: () => popclip.showSettings() });
  return menu;
}

const listHelp = '粘贴脚本导出的 TXT 全文，留空则使用默认网站清单。';

defineExtension({
  options: [
    { identifier: 'display', type: 'multiple', label: '显示',
      values: ['both', 'general', 'foreign'], valueLabels: ['全部', '一般模式', '外语模式'], defaultValue: 'both' },
    { identifier: 'sites', type: 'string', label: '一般模式', multiline: true, defaultValue: '',
      description: listHelp },
    { identifier: 'foreign', type: 'string', label: '外语模式', multiline: true, defaultValue: '',
      description: listHelp }
  ],
  actions: [{
    title: '全搜', icon: 'magnifier.svg', requirements: ['text'],
    wantsInitialDisplay: false, wantsPrimaryDisplay: false, submenu: categories
  }]
});
