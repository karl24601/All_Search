// ==UserScript==
// @name         全搜 All Search
// @namespace    all-search
// @version      3.0
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAANBUlEQVR42u1be3BU5RX/nbub7AbMO4GgWKOgICAgdioyjmKnUgfaCnXEaS2o1bbjjAkOUGurjoLFOrR18NHpY6xgpcrDykMBUdHK0NEZW+XtAzCAaEISExJCspvd+53+sZvd73Xv3l3hr/b+Ydy7H/d83/nOOb/z+91vgf/xi4IOHLOGq0hgGjGuFcAYAoYBqAUwiDn1IIb8HwKYUx8HrvQHZgaBkPk2c18zmn6W/X7m614ArQC3MNM+MF4rdkJv7L+DOk6LA0b9lUvDg7EYjLsAhDNzYIBIWgynFs3MIEr/TS8WRGAh36fsfXlc2mnQxtGAcyz2YDwHICDJ4CcQK1p0sJG6C3MAM41ZhVsIeBTAUPsOSJPIGs/uurTjyjeeO552IhhK6LDytewNKEFnjm8hh+85+JOilSBi2zIdr/WPewELifBMZvHKYrKLYqEtnlOTl8dRZrIEFlDGQ39e+t/b7BEhbU+OONUDyvwIdULg2Qv+kpgXOAJuXMOh/Uk8A8JcJdyNHE/9ySvHjZ1iLZ3gMd6y4wHsKR8Jyz6tKlqI2eT6RsD+JBpAmKvuoL6zZE5WqDvO0uIy99m240iNF5YIYykt5Oexlz01wpTnCb77gvZEg28EjHuer2XCq+CUY05Hjqvjc+S4Fhnm/XxrkBE5ggVPP9wQ3Wo4oH45RwdHcZiZhypVWnAmPOVqzfCoxrbxevVXolqu9gTBOloIT3TwsydHjlI3BTcnE5ERx+ZTH2RYGxTB3cwYCqasZ4UexpAeKucca2mQuj2hljCkBCiPEMojKV93xQldMcbxXuCDVoZsT4VEtTCqacVGDVHmJ0Gu5fth4XD8ZwCWZSOAmcb8nb8AUd1XxfFrhgMzzidcNZxQVuzfY3T3A28dFdjcBLx5ROg7ZdrLRJ4lwqzzU8dJTmw+3BA5B0RMAHDxSp5MxO98FRwfVQksmUIYV0MFtaR72xi/3O7iow49xwPUFL2hkLOMLbUCAMG54nBj8btOuhLMLBTHIw5j8RWEDd9zCl48AIyrJbx8QxgPTnG0PgM+fQZJ87OgkTZO7huEEDOzMCh4spHjbOacnlOVEcYL0x3MvqjwhevXj8Y6+MdMBxURAEIqYAHmB+l7BTqFWluQyprJ2SJIqMsrh4gwsgJYPi2E2hL/Be1sZXzeA7ScSk1iyCBgeClh4hBvp40f4uCVGwm3bXLxyZfCwg285+fJJYR2X3BdxgHMqIOlyrKQcy7r2SEljBXTQqjxWPyhE4xn9zG2Ngl0xuw4XhkFpo8gzBnrYESF6Yy6wYQVM0KY+SLQeipdIBFkflKagI3IybbbVJdBgdF/ExwUxyMO4/kZDsZWm5Nu7wMe2CGw7SjnhePTRzhYdGUIVSX24nj92oSVDZpolKPPIIKQ1vfZ/BJy/HCc5cKSLijzJtkXf7SbMWtdEtuOCCuOwwfHNx8SmPlSAse62VocF14ektrgYDmutM3GOAsXMJsL1lgbUF9G+PE4c/Ff9AA3bnRxvFdzml47mFTnStzgWBfj+y+5aO4xnXDnZSEML4XEJUjjEqo9lUtA4S6ZxafHO3KOQKOketW/9xvm4vtdxh1bk+jokx8Oa+eWhSZYKXV7r8BPNycRd00n3H9lOAcqmZEBD/SC4EwPqEWANx+vLwOuOdd0wJJ3GQc6PPh4ATi+t1Vg6TvCsDPtAgdfK3eykWNhj6TpEyarhOEkJ3cOpQZfd765+CNdjFUfCim8tRwvEMdX7Eri004zCmaMJM/52XJciWybvQEYzHjOR3P7dr0pHj29h+EKtRpPPTeF4yr2qexRIVIA9rQytjW5GRwXIKzY7WLx1WHVAReG8If3kjk0weDcQOoDbLmUdWXdIMaYal2+Y2w+5CrjfzCa8PBVoYI6wHvfBFbvczPP3nLAxaKrQiDKRt7YWsLZpYQvuv1ynNKRZ4tItW8wagCxrLllnWHr2t5rSVFbOedKwoW3wCVhKL162ynggxZz3MBcguQ4+ShEMCPAm4/baO2H7Wzw8TUfCsSSQHUJFD5uY2ry1XySsemga8hse9sEJg1TI6o8Qjn1Caucp/cNJNUAD+Uks4iKiJn/pxISjqdz7mQ/YeVeNxCXMHV/835P3HRWaVpYgbB1lhah1GovG7lhtXe243hSmNtWFLJJ45YmSuLj+eJ42DHtCs7ieFDugoH0hokCjq5X23C8vdfcieoovhIfD4LjtYPN2tN2SqjPs/UZuljCFpVYrwG2HBrA8bZecydGVdtx/Jv1IYzXiqau++8+LvBmk8jiOOw4PrraTL3WU6ws0i/HjQ5QsUdaH+DDBve3mxEwtoZQHgFOxLLjbh4Xwq+nBoGCEH7xRgKr9gpPHC8tYlxca0bArmYRIMdT6WBjj7I9iQt4dVIpT3X0Mj7uMKNgyjmO1NsToqE8Yc8Hx6+pNx25rzVVGPWaASXd1E6QfGoPjLe9Prr6jqMCo6rUFc69xMHmA27Go2v3C8STSVQPIg33VM8f72Fs/Ni1CK7Znbr9MtOb2w+7uXV/jf+z8NALoNSA3Lr6js8Ebp+oTurycxxcN8LBloMCREBXnPHcHld7t8c+b4DsOD7jIgeXDnMsDkjmleMqJTcLpNoJCn9Wtf2owOETZhosuSaM4aWF83F9Z84rIzzyrSLDTlOnwL+OcEHvEk29wMIGfXGcGYIJi7YnjYlVlRBWzipGzSAnbz6u26spIayaHUFliVn87nstAVfYxJrc6nXKWRa9YMABQXH8n0cY24+YXL2+grD5h0WYVOfkycezOzlhKGHrLREMLzcXv+2Qi7ebXHuba+Eupj3vyHby1dUXvJ60andDBhPW3VSMhVeEURwKyMeZEQ0D91wZxitzohgy2C6V9/SzmuPsl+Pe9pSCadUEA2huracE5qxL4ETMeuIEjZPD2H5bBHPGh1BVYhNE0y9VosDciWHsuCOKhslFvpB5/cVhPDa9uIAcJ0+BdGAiBAD1T8aV2XmeuZEgbXSNg+dmFXnu2sD1frPAsS5G80kBhwhDBxOGlxMmne3kTZlX7Upi/qZ4jvMCHidE1ENGAAOti8oo44BCdPWaEmD5zGJMqMt/MYVea3YnMe/luNE3qLifq69J/W1bXEYBNEHvTrG9F5i1qh8PvuWdEvlcnX2M+19P4MW9Sc8xs8eH8fh3I545rjZ10M45eGqC8OiY0jlEZsc1wMcTLmP5+y7W7nUxf0oYt14aRjjPgEi4wPL/JPDYjiS6Y6l3gYKB2ZeEPZ0AAPM2xs0qz3ITp/F/MtVuAoDzlsXYdubG+4yOdNZHi5jKKGHahSFMG+ng6voQoh7cqC8BvN3kYusBF69+kkRXjA17j38nklmsNR12JdG4IeaZ4+yhQmUi+OEyCiuaoJbj5NOre7HHzj6B1XsYq3enxtdXEOorCRdWOXABHPzSxdFO4NMOV+vVob5LBKdzHZ5OmD0hDCCChg1xKzcgQurMkYUbwKoK++nqNr0gAB9v6mQ0dQBvHXKlZwbA8bS9xo0xAFEfJ6QgtGF93M4GfbiB1AeQ7VydtXfWOzz27BtOR6+eqkGNG2JYs8unME4owhPXR8xjPb7zs+kBQXR1Pn183N6rq4rUgJzVsCGGNbsSnk64aWIRnpwZtW4adLVbaO8FCIgXpqv7a272Xh2+vTp87DWsj2N1Dif8fGqx9qIXXvPryjhACG7x753ZJz0sfJwD8PECcbxhXQyrd3o7YcHUCMqjMOenOZ2IWuQIaDGbIL8cOj18XGGhkj3yecsMhq8THAIiIS+KTxnCJ4RokWRx2pnJjUA5fnr4OAu22rMd1dP7jbteiuH5900nrNmZwPFujxOm0kkXMH0kFUFaX4iufjr4uJ89v/QDM+ati+GBLTF0x4DuGPDAlhjuXNsbyB4Rrc+UwpFPcCQW6z3OjHKbji93Uuxxfl/h2R6d4sD/WztLImOns+P97ZWlEbA7ButJdGN+4O7OkopaPET9DgAcbKS4YPrTmcJxPz6uF8x8cZyZ0R0Duvp0UQfeNYXpj3iI+hVBJNbX9wgzt50pHIeh2PjleDAc981x/Z1jFp3aQkgsMRShjoequxk8h1PN+BnBcWinxbxzPBCOe+a48Vuk7OIFAze3L609aTgAAJrvPWsrMe47kzhuqs4U6C2zl9Nt9lQnKhG5oGtpxesKbBpn/n511qNgevpM4rh3jsP/3J+E4745bq8pfz7xu8pl+no9Bb26JT0LAPwWDPL6jU4uzS0XH9d/OMgWjc+Q6TxRx1bt010OcWPn0qqnrI2TlwNa7jvr98TODcz8+ZnC8UJz3HqOIVOwle09DMYNXov3jQAlGhZ33wo4jQy+9EzguNJnBMFxP3upzx+A8NSJ31Y+k2ttef3Soe6Rk7VuP88goq8z8zgCjWXmmrzP6JBdgzS1PHhrfOnnCEY7EfaDeQ9A/06Gw5t6flPahv9fwa7/AkIXIwkav1VxAAAAAElFTkSuQmCC
// @author       karl
// @description  搜索引擎快捷跳转，支持任意网站展示。
// @license      GPL-3.0-only
// @homepage     https://github.com/karl24601/All_Search
// @homepageURL  https://github.com/karl24601/All_Search
// @match        *://*/*
// @grant        GM_deleteValue
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      yuanbao.tencent.com
// @connect      so.qq.com
// @connect      www.cnki.net
// @connect      kns.cnki.net
// @connect      z-lib.sk
// @run-at       document-end
// @noframes
// 已移除 @downloadURL/@updateURL，避免自动更新覆盖本地修改
// ==/UserScript==

// 基于 karl 的 2.0 版和 endday / all-search 项目重构，沿用原命名空间并兼容旧版 GM 菜单。
// SPDX-License-Identifier: GPL-3.0-only
(() => {
  'use strict';

  // 1. 一般模式和外语模式分别保存清单与默认值，方向和外观共用。
  // BEGIN SHARED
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

  // END SHARED

  // 2. 设置、清单持久化与搜索词提取。
  const defaults = {
    profile: 'general',
    mode: 'horizontal', align: 'flex-start',
    glass: 'frost', favicon: 1,
    primaryColor: '#1890ff', primaryTextColor: '#606266', bgColor: '#ffffff'
  };
  const choices = {
    profile: { general: '一般模式', foreign: '外语模式' },
    glass: { frost: '磨砂', clear: '通透', off: '原版' },
    mode: { horizontal: '横向', vertical: '竖向' },
    align: { 'flex-start': '开始', center: '居中', 'flex-end': '末尾' },
    favicon: { 1: '显示', 2: '隐藏' },
  };
  const prefix = '__allSearch__';

  function read(key, strict = false) {
    try {
      const value = GM_getValue(prefix + key);
      return typeof value === 'string' && /^\s*[[{]/.test(value) ? JSON.parse(value) : value;
    } catch {
      if (strict) throw new Error('无法读取已保存的网站清单。');
      console.warn('[All Search] 无法读取设置，已使用默认值', key);
    }
  }

  function preference(key, input) {
    if (choices[key]) {
      if (!['string', 'number'].includes(typeof input) ||
          !Object.prototype.hasOwnProperty.call(choices[key], input)) return defaults[key];
      return typeof defaults[key] === 'number' ? Number(input) : input;
    }
    if (typeof input !== 'string' || !/^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(input)) return defaults[key];
    return input.length === 4 ? '#' + [...input.slice(1)].map(c => c + c).join('') : input;
  }

  function decodePath(value) {
    try { return decodeURIComponent(value); } catch { return value; }
  }

  function hashParts(u) {
    const hash = u.hash.slice(1);
    const index = hash.indexOf('?');
    if (index >= 0) return [hash.slice(0, index), new URLSearchParams(hash.slice(index + 1))];
    return hash.includes('=') ? ['', new URLSearchParams(hash)] : [hash, new URLSearchParams()];
  }

  // 只比较固定的前后缀，不把用户提供的参数名或模板编译成正则表达式。
  function capture(pattern, actual, path = false) {
    if (actual == null || !pattern.includes('%s')) return null;
    const parts = pattern.split('%s');
    const count = parts.length - 1;
    const length = (actual.length - pattern.length + 2 * count) / count;
    if (length < 0 || !Number.isInteger(length)) return null;
    const raw = actual.slice(parts[0].length, parts[0].length + length);
    if (parts.join(raw) !== actual || (path && raw.includes('/'))) return null;
    return path ? decodePath(raw) : raw;
  }

  function templateMatch(template, page, hash) {
    if (template.host !== page.host) return null;
    const [hashPath, hashQuery] = hashParts(template);
    const [actualHash, actualQuery] = hash;
    const trim = p => p.replace(/\/$/, '');
    const pathWord = capture(template.pathname, page.pathname, true);
    if (pathWord === null && trim(template.pathname) !== trim(page.pathname.split(';')[0]) &&
        template.pathname !== page.pathname) return null;
    const hashWord = capture(hashPath, actualHash, true);
    if (hashPath && hashWord === null && trim(hashPath) !== trim(actualHash)) return null;
    let word = pathWord ?? hashWord;
    let score = 0;
    for (const [params, current] of [[template.searchParams, page.searchParams], [hashQuery, actualQuery]]) {
      for (const [key, pattern] of params) {
        if (key.includes('%s')) {
          for (const actual of current.keys()) {
            const found = capture(key, actual);
            if (found !== null) { word = found; score += key.length; break; }
          }
        } else if (pattern.includes('%s')) {
          const found = capture(pattern, current.get(key));
          if (found !== null) {
            if (word == null) word = found;
            score += pattern.length;
          }
        } else if (current.get(key) === pattern) {
          score++;
        }
      }
    }
    if (word === null && template.href.includes('%s')) return null;
    return { word: word || '', score };
  }

  function validateList(rows) {
    if (!Array.isArray(rows)) throw new Error('网站清单格式错误。');
    for (const [index, group] of rows.entries()) {
      const title = requireName(group, `第 ${index + 1} 个分类`);
      if (!Array.isArray(group.list)) throw new Error(title + '：网站清单格式错误。');
      for (const [n, site] of group.list.entries()) {
        const name = requireName(site, `${title}：第 ${n + 1} 个网站`);
        if (!safeURL(site.url)) throw new Error(name + ' 的' + invalidSiteURL);
      }
    }
    return rows;
  }

  // 旧格式分键存储，仅读取原始清单。内置站点调整不改写用户的保存内容。
  function readOldList(profile, key) {
    const rows = read(profile === 'general' ? key : 'foreign.' + key, true);
    if (rows == null || (Array.isArray(rows) && !rows.length)) return null;
    return validateList(rows);
  }

  const stateKey = profile => 'menu.v1.' + profile;
  function menuState(profile) {
    const state = read(stateKey(profile), true);
    if (state == null) return {
      current: readOldList(profile, 'sites'),
      preset: readOldList(profile, 'localDefault')
    };
    for (const key of ['current', 'preset']) {
      if (state[key] !== null && !validateList(state[key]).length) {
        throw new Error(key === 'current' ? '当前清单没有分类。' : '默认清单没有分类。');
      }
    }
    return state;
  }

  // current 为 null 时跟随默认值，preset 为 null 时使用内置清单。
  const activeList = (state, profile) => state.current ?? state.preset ?? builtInSites(profile);
  function loadSites(profile = config.profile, fallback) {
    try { return activeList(menuState(profile), profile); }
    catch (error) {
      console.warn('[All Search] 网站清单读取失败。', error);
      return fallback ?? builtInSites(profile);
    }
  }

  // 不把读取错误当成“首次安装”。提交前比较整个快照，提交后校验实际存储。
  function writeMenu(profile, base, next) {
    if (JSON.stringify(menuState(profile)) !== JSON.stringify(base)) return false;
    const key = prefix + stateKey(profile);
    const payload = JSON.stringify(next);
    try {
      GM_setValue(key, payload);
      if (GM_getValue(key) !== payload) throw new Error();
    } catch {
      throw new Error('未能确认保存成功，请检查存储权限与空间后重试。');
    }
    return true;
  }

  // 内置模板之外的搜索页、重定向路径和站点专用提取规则。仅匹配当前主机及路径。
  const routes = [
    [/^so\.qq\.com$/, /^\/isearch\b/, 'query'],
    [/^www\.pkulaw\.com$/, /^\/$/, '', '#txtSearch'],
    [/^www\.google\.com(?:\.hk)?$/, /^\/search\b/, 'q'],
    [/^www\.baidu\.com$/, /^\/(?:s|baidu)$/, 'wd word'],
    [/^(?:[\w-]+\.)?bing\.com$/, /^\/(?:images\/|dict\/)?search\b/, 'q'],
    [/^duckduckgo\.com$/, /^\/$/, 'q'],
    [/^(?:searx\.me|google\.infinitynewtab\.com)$/, /^\/$/, 'q'],
    [/^(?:www|weixin|zhihu)\.sogou\.com$/, /^\/(?:web|s|sogou|weixin|zhihu)\b/, 'query', '#upquery'],
    [/^yandex\.com$/, /^\/search\b/, 'text'],
    [/^baike\.baidu\.com$/, /^\/(?:item|search)\b/, 'word'],
    [/^(?:wenku|zhidao)\.baidu\.com$/, /^\/search\b/, 'word wd'],
    [/^[\w-]+\.wikipedia\.org$/, /^\/wiki\/(.+)/, ''],
    [/^www\.zhihu\.com$/, /^\/search\b/, 'q'],
    [/^www\.so\.com$/, /^\/s$/, 'q'],
    [/^(?:www|so)\.baike\.com$/, /^\/(?:doc|wiki)\/([^/]+)/, ''],
    [/^www\.docin\.com$/, /^\/search\.do/, 'nkey'],
    [/^(?:www\.quora\.com|stackoverflow\.com|github\.com)$/, /^\/search\b/, 'q'],
    [/^search\.bilibili\.com$/, /^\/all\b/, 'keyword', '.search-input-el'],
    [/^www\.acfun\.cn$/, /^\/search\b/, 'keyword', '.search-text--standalone'],
    [/^www\.youtube\.com$/, /^\/results\b/, 'search_query'],
    [/^music\.youtube\.com$/, /^\/search\b/, 'q', 'ytmusic-search-box input'],
    [/^music\.apple\.com$/, /^\/(?:[^/]+\/)?search\b/, 'term'],
    [/^search\.yahoo\.com$/, /^\/search\b/, 'p'],
    [/^(?:pansoo\.(?:cn|net)|www\d*\.ikanbot\.com|baozimh\.org)$/, /^\/(?:search|s)\b/, 'q'],
    [/^(?:www\.nicovideo\.jp|www\.douyin\.com)$/, /^\/search\/([^/]+)/, ''],
    [/^(?:so|www)\.iqiyi\.com$/, /^\/so\/q_([^/]+)/, ''],
    [/^so\.youku\.com$/, /^\/search\/q_([^/]+)/, ''],
    [/^v\.qq\.com$/, /^\/x\/search\b/, 'q'],
    [/^music\.baidu\.com$/, /^\/search\b/, 'key'],
    [/^so\.1ting\.com$/, /^\/all\.do/, 'q'],
    [/^s\.music\.qq\.com$/, /^\//, 'w'],
    [/^image\.baidu\.com$/, /^\/search\b/, 'word'],
    [/^(?:www\.flickr\.com|huaban\.com|www\.pinterest\.com|thepiratebay\.org|subhd\.tv)$/, /^\/search\b/, 'q'],
    [/^www\.pexels\.com$/, /^\/(?:[a-z-]+\/)?search\/([^/]+)\/?$/i, ''],
    [/^www\.pixiv\.net$/, /^\/search\.php/, 'word'],
    [/^translate\.google\.[a-z]{2,4}(?:\.[a-z]{2})?$/, /^\//, 'text q'],
    [/^fanyi\.baidu\.com$/, /^\//, 'query'],
    [/^dict\.youdao\.com$/, /^\/(?:search\b|w\/(?:[a-z]{2}\/)?([^/]+))/, 'q'],
    [/^dict\.cn$/, /^\/([^/]+)/, ''],
    [/^s\.taobao\.com$/, /^\/search\b/, 'q'],
    [/^list\.tmall\.com$/, /^\/search_product\.htm/, 'q'],
    [/^search\.jd\.com$/, /^\/search\b/i, 'keyword'],
    [/^search\.suning\.com$/, /^\/([^/]+)/, ''],
    [/^search\.smzdm\.com$/, /^\/$/, 's'],
    [/^s\.weibo\.com$/, /^\/weibo\b/, 'q'],
    [/^tieba\.baidu\.com$/, /^\/f\/search\b/, 'kw qw'],
    [/^(?:movie|music|book)\.douban\.com$/, /^\/subject_search\b/, 'search_text'],
    [/^www\.douban\.com$/, /^\/search\b/, 'q'],
    [/^xueshu\.baidu\.com$/, /^\/(?:s|baidu|ndscholar)\b/, 'wd word q'],
    [/^scholar\.google\.[a-z]{2,4}(?:\.[a-z]{2})?$/, /^\/scholar\b/, 'q'],
    [/^www\.airitilibrary\.cn$/, /^\/article\/query\b/i, ''],
    [/^www\.startpage\.com$/, /^\/sp\/search\b/, 'query q']
  ];

  function airitiWord(params) {
    try {
      const obj = JSON.parse(params.get('queryString'));
      for (const group of [obj?.DSF, obj?.EBSF]) {
        const fields = group?.SearchFileds || group?.SearchFields;
        if (!Array.isArray(fields)) continue;
        const value = fields.find(f => typeof f?.SearchKeyWord === 'string' && f.SearchKeyWord);
        if (value) return value.SearchKeyWord;
      }
    } catch { /* 无效的站点参数不影响其余提取方式。 */ }
    return '';
  }

  // 词典的取词规则由来源页决定，目标词典只负责构造自己的跳转地址。
  // 用完整模板关联无词入口。用户改写网址后，不会继续跳转到旧的词典首页。
  const dictionaryHosts = new Map();
  for (const site of dictionaryHomes.values()) {
    const host = site.parsed.hostname;
    if (!dictionaryHosts.has(host)) dictionaryHosts.set(host, []);
    dictionaryHosts.get(host).push(site);
  }

  // 仅校验页面提供的词头与地址是否对应，绝不从字母组合反推原词。
  function sameEntry(text, path, locale = 'de') {
    const key = s => s.normalize('NFC').replace(/[ _-]+/g, ' ');
    return key(text).localeCompare(key(path), locale, { sensitivity: 'base' }) === 0;
  }

  function dictionaryPage(page) {
    const host = page.hostname;
    const candidates = dictionaryHosts.get(host);
    if (!candidates) return null;
    const path = page.pathname.replace(/\/+$/, '');
    const args = page.searchParams;
    const lang = candidates[0].lang;
    const result = (language, value, entry = '') => ({
      dictionary: true, known: true, language, word: (value || '').trim(), entry
    });
    const query = (...names) => {
      for (const name of names) {
        for (const text of args.getAll(name)) if (text.trim()) return text.trim();
      }
      return '';
    };
    const lookup = query('q', 'query', 'word', 'term', 'search', 'keyword');
    const q = query('q');
    const segment = value => decodePath(value || '');
    if (host.endsWith('.wiktionary.org')) {
      const title = segment(path.slice('/wiki/'.length));
      if (path.startsWith('/wiki/')) {
        if (/^(?:Wiktionary|Special|Help|Category|Talk|Appendix|Template|File|Spezial|Hilfe|Kategorie|特別|カテゴリ):/i.test(title)) {
          return result(lang, query('search'));
        }
        return result(lang, title.replace(/_/g, ' '));
      }
      if (path === '/w/index.php') return result(lang, query('search'));
    }

    // 某些共用域名有 /us/ 或其他本地化前缀。按路径识别语言，不依赖清单顺序。
    const localPath = path.replace(/^\/[a-z]{2}(?:-[a-z]{2})?(?=\/(?:dictionary|spellcheck|search|definition)\b)/i, '');
    const cambridge = host === 'dictionary.cambridge.org';
    const collins = host === 'www.collinsdictionary.com';
    const longman = host === 'www.ldoceonline.com';
    const oxford = host === 'www.oxfordlearnersdictionaries.com';
    if (cambridge || collins || longman || oxford) {
      const pair = localPath.match(/^\/(?:dictionary|spellcheck|search)\/(english(?:-chinese-(?:simplified|traditional))?|german-english|japanese-english)(?:\/([^/]+))?$/);
      const code = pair?.[1] || args.get('dictCode');
      const source = code === 'german-english' ? 'de' : code === 'japanese-english' ? 'ja' : 'en';
      if (/^\/(spellcheck|search)(?:\/|$)/.test(localPath)) return result(source, lookup);
      if (oxford && /^\/definition\/(?:english|american_english)(?:\/|$)/.test(localPath)) {
        const word = segment(localPath.split('/')[3]).replace(/_\d+$/, '');
        return result('en', word || lookup);
      }
      // 朗文英语为 /dictionary/单词，只有日英入口在词前另有语言目录。
      if (pair && (!longman || pair[1] === 'japanese-english' || pair[2])) {
        const slug = segment(pair[2]);
        if (source === 'de' && collins && slug && page.hash.length > 1) {
          const original = segment(page.hash.slice(1));
          // 保留原脚本的 #原词，也接受旧链接。普通页面锚点不参与查词。
          if (original === slug || sameEntry(original, slug.replace(/_\d+$/, ''))) return result(source, original);
        }
        if (cambridge && q) return result(source, q);
        const entry = source === 'de' && slug ? (collins ? 'collins' : 'cambridge') : '';
        return result(source, slug || lookup, entry);
      }
      if (localPath === '/dictionary') return result(source, lookup);
    }
    if (host === 'www.gavo.t.u-tokyo.ac.jp' && path.startsWith('/ojad/search')) {
      return result('ja', segment(path.match(/\/word:([^/]*)/)?.[1]));
    }
    if (host === 'www.mojidict.com' && path.startsWith('/search/')) return result('ja', segment(path.slice(8)));
    if (host === 'www.duden.de' && path.startsWith('/rechtschreibung/')) {
      return result('de', segment(path.slice('/rechtschreibung/'.length)), 'duden');
    }
    if (host === 'de.pons.com') {
      if (q) return result('de', q);
      const entry = path.match(/^\/[^/]+\/(?:deutsche-rechtschreibung|deutsch-als-fremdsprache)(?:\/([^/]+))?$/);
      if (entry && segment(path.split('/')[1]) === 'übersetzung') return result('de', segment(entry[1]));
    }
    if (host === 'www.godic.net' && /^\/dict\/[^/]+$/.test(path)) {
      return result('de', segment(path.slice(6)));
    }
    if (host === 'www.verbformen.de') {
      if (args.has('w')) return result('de', query('w'));
      const entry = path.match(/^\/deklination\/substantive\/([^/]+)\.htm$/);
      if (entry) return result('de', segment(entry[1]), 'verbformen');
    }
    if (host === 'kotobank.jp') {
      const entry = path.match(/^\/(?:word|jeword|ejword)\/([^/]+)$/);
      if (entry) return result('ja', segment(entry[1]).replace(/-\d+$/, ''));
    }
    if (host === 'www.kanjipedia.jp' && /^\/(?:kanji|kotoba)\/\d+$/.test(path)) {
      return result('ja', '', 'kanjipedia');
    }
    if (lang === 'de' && path.includes('etymwb') && q) return result('de', q);
    if (lang === 'de' && args.has('term') && !q) return result('de', query('term'));
    if (/^(?:www|de)\.thefreedictionary\.com$/.test(host) &&
        /^\/(?:lookup|search|browse)(?:\.aspx)?$/i.test(path) &&
        (/\.aspx$/i.test(path) || ['q', 'query', 'word', 'term', 'search', 'keyword'].some(k => args.has(k)))) {
      return result(lang, lookup);
    }
    if (host === 'www.merriam-webster.com' && path.startsWith('/misspellings/')) {
      return result('en', lookup || segment(path.split('/').pop()));
    }
    // Free Collocation 在单词命中后会从 /search?word=… 转到 /browse/…。
    if (host === 'www.freecollocation.com' && /^\/browse\/[^/]+$/.test(path)) {
      return result('en', segment(path.slice('/browse/'.length)));
    }
    if (host === 'www.etymonline.com' && path.startsWith('/word/')) return result('en', segment(path.slice(6)));
    if (host === 'www.dwds.de' && path === '/r') return result('de', q);
    const hash = hashParts(page);
    for (const site of candidates) {
      const match = templateMatch(site.parsed, page, hash);
      if (match?.word) return result(site.lang, match.word);
      if (site.parsed.pathname.endsWith('/%s') && page.pathname.endsWith('/')) {
        const prefix = site.parsed.pathname.slice(0, -2);
        const tail = path.slice(prefix.length);
        if (path.startsWith(prefix) && !tail.includes('/')) return result(site.lang, segment(tail));
      }
    }
    for (const site of candidates) {
      if (path === site.home.pathname.replace(/\/+$/, '')) return result(site.lang);
    }
    return null;
  }

  // 只接受能和地址相互印证的词头。避免把所有含 ue 的词都改成 ü，例如 Treue。
  function entryWord(info) {
    if (info.entry === 'kanjipedia') {
      const title = document.title.split(/\s*[|｜]\s*/);
      return title.length >= 3 && title[title.length - 1].includes('漢字ペディア') ? title[0].trim() : '';
    }
    if (!info.entry || !info.word) return info.word;
    // 搜索与纠错页面没有 entry，始终传递查询原文。只读词典自己的词条标题。
    const clean = s => s?.replace(/[\u00ad\u200b]/g, '').trim();
    const title = clean(document.title);
    if (info.entry === 'verbformen') {
      const lemma = title.match(/^Deklination\s+["„“]([^"“”]+)["“”]\s*[-–]/)?.[1];
      return lemma || info.word;
    }
    if (info.entry === 'duden') {
      const heading = clean(document.querySelector('h1')?.textContent)?.split(', ')[0];
      const titleWord = title.match(/^(.+?)\s*▶\s*Rechtschreibung\b/)?.[1];
      // 地址中的拼写可能不符合普通转写习惯。标题与词头相互印证时直接使用词典原文。
      if (heading && heading === titleWord) return heading;
      const lemma = titleWord || heading;
      // Duden 可能在同形词后附加释义。只用德语电话簿排序核对标题，不改写词头。
      if (!lemma) return info.word;
      const parts = lemma.split(/[ _]+/).length;
      const path = info.word.split('_', parts).join(' ');
      return sameEntry(lemma, path, 'de-u-co-phonebk') ? lemma : info.word;
    }
    const head = info.entry === 'collins'
      ? clean(document.querySelector('h1')?.textContent)?.match(/translation of\s+['‘“"](.+?)['’”"]/i)?.[1]
      : clean(document.querySelector('.headword .hw')?.textContent) ||
        title.match(/^(.+?)\s*\|.*Cambridge Dictionary/i)?.[1];
    return head && sameEntry(head, info.word.replace(/_\d+$/, '')) ? head : info.word;
  }

  // 只在德语词典内核对真实存在的原词，不从 ae、oe、ue 推算变元音。
  const deQueryKey = prefix + 'de.pending';
  const deSearch = 'input[type=search], [role=search] input, input[name=q], input[name=word], ' +
    'input[name=term], input[name=query], input[name=search], input[name=lemma], input[name=w], ' +
    'input[name=s], input[name=keyword], input[name*=search i], input[id*=search i], ' +
    'input[placeholder*=such i], input[placeholder*=search i], input[placeholder*="查词"]';
  let receivedQuery;
  function rememberSearch(event) {
    if (config.profile !== 'foreign' || event.isComposing || (info?.dictionary && info.language !== 'de')) return;
    const target = event.target;
    if (event.type === 'keydown' && event.key !== 'Enter') return;
    let field = target;
    if (event.type === 'submit') field = target.querySelector(deSearch);
    if (event.type === 'click') {
      const action = target.closest?.('button, input[type=submit], [role=button]');
      if (!action || !/(?:search|such|查词|搜索)/i.test([action.id, action.className,
          action.getAttribute('aria-label'), action.textContent].join(' '))) return;
      field = (action.form || action.closest('[role=search]'))?.querySelector(deSearch);
    }
    if (!field?.matches?.(deSearch) || !['text', 'search'].includes(field.type) ||
        field.disabled || field.form?.querySelector('input[type=password]') ||
        !/^(?:|off|on)$/i.test(field.autocomplete)) return;
    const word = field.value.trim();
    // 只保存最近一次提交，限当前站点、当前标签。正常跳转后由结果页取走。
    try {
      const last = sessionStorage.getItem(deQueryKey);
      if (last && event.type === 'submit') {
        // 站内脚本可能在 Enter 与 submit 之间就改写了输入框。
        const previous = JSON.parse(last);
        if (Date.now() - previous.time < 1000 && sameEntry(previous.word, word, 'de-u-co-phonebk')) return;
      }
      sessionStorage.removeItem(deQueryKey);
      if (!umlautWord(word)) return;
      const value = JSON.stringify({ word, time: Date.now() });
      sessionStorage.setItem(deQueryKey, value);
      setTimeout(() => {
        try {
          if (sessionStorage.getItem(deQueryKey) === value) sessionStorage.removeItem(deQueryKey);
        } catch { /* 站点禁用了存储。 */ }
      }, 30000);
    } catch { /* 禁用存储时仍可读取词头。 */ }
  }

  function takeQuery(page) {
    const key = page.origin + page.pathname + page.search;
    try {
      const value = sessionStorage.getItem(deQueryKey);
      if (value) {
        sessionStorage.removeItem(deQueryKey);
        const { word, time } = JSON.parse(value);
        const age = Date.now() - time;
        receivedQuery = age >= 0 && age < 30000 && umlautWord(word) ? { key, word } : null;
      }
    } catch { /* 继续采用页面信息。 */ }
    if (receivedQuery?.key !== key) receivedQuery = null;
    return receivedQuery?.word;
  }

  function germanWord(info) {
    const raw = info.word;
    if (!raw || !/(?:ae|oe|ue)/i.test(raw)) return entryWord(info);
    const path = info.entry === 'collins' ? raw.replace(/_\d+$/, '') : raw;
    const matches = word => {
      if (!umlautWord(word)) return false;
      const key = info.entry === 'duden' ? path.split('_', word.split(/[ _]+/).length).join(' ') : path;
      return sameEntry(word, key, 'de-u-co-phonebk');
    };
    for (const word of [info.submitted, info.original]) {
      if (matches(word)) return word;
    }
    const entry = entryWord(info);
    if (entry !== raw) return entry;
    // 直接打开结果页时，仅读取已呈现的词头和搜索框初值，不读取未提交的改动。
    for (const node of document.querySelectorAll('h1, .headword .hw, ' + deSearch)) {
      if (node.closest('[hidden], [inert], [aria-hidden=true]') || node.disabled) continue;
      const word = node.tagName === 'INPUT'
        ? (['text', 'search'].includes(node.type) ? node.defaultValue : '')
        : node.textContent;
      const text = word?.trim().replace(/[\u00ad\u200b]/g, '');
      if (matches(text)) return text;
    }
    return entry;
  }

  function matchEngine(page, entries, hash) {
    let best;
    for (const item of entries) {
      const match = templateMatch(item.parsed, page, hash);
      if (match && (!best || match.score > best.score)) best = { ...match, item };
    }
    return best;
  }

  const queryKeys = ['q', 'query', 'wd', 'keyword', 'kw', 'text', 'word', 'search', 'term', 'search_query', 's', 'k'];
  function queryWord(page, hash, route, extra) {
    const custom = Array.isArray(extra) ? extra.filter(key => typeof key === 'string') : [];
    for (const key of [...custom, ...(route?.[2] || '').split(' '), ...queryKeys]) {
      if (!key) continue;
      const value = page.searchParams.get(key) || hash[1].get(key);
      if (value) return value;
    }
    return '';
  }

  function resolvePage(page, entries, profile = config.profile) {
    if (page.hostname === 'kotobank.jp' && /^\/search\/?$/.test(page.pathname) && page.searchParams.has('q')) {
      return { known: true, dictionary: true, language: 'ja', word: page.searchParams.get('q').trim() };
    }
    if (profile === 'foreign') {
      const found = dictionaryPage(page);
      if (found?.language === 'de' && found.word) {
        found.submitted = takeQuery(page);
        if (page.hash.startsWith('#as-de=')) found.original = decodePath(page.hash.slice(7));
        else if (found.entry === 'collins') found.original = decodePath(page.hash.slice(1));
      }
      if (found) return found;
    }
    const hash = hashParts(page);
    const host = page.hostname;
    const best = matchEngine(page, entries, hash);
    const route = routes.find(([domain, path]) => domain.test(host) && path.test(page.pathname));
    let word = '';
    if (route) {
      const segment = page.pathname.match(route[1])?.[1];
      if (segment) word = decodePath(segment);
      if (host.endsWith('.wikipedia.org')) word = word.replace(/_/g, ' ');
      if (host === 'www.airitilibrary.cn') word = airitiWord(page.searchParams);
    }
    let known = Boolean(route || best);
    if (host === 'music.163.com' && /^\/search\b/.test(hash[0])) {
      known = true;
      word = hash[1].get('s');
    }
    if (host === 'fanyi.baidu.com' && /^#\w+\/\w+\//.test(page.hash)) {
      word = decodePath(page.hash.split('/').slice(2).join('/'));
    }
    if (/^www\.google\.[a-z]{2,4}(?:\.[a-z]{2})?$/.test(host) &&
        page.searchParams.get('tbm') === 'isch') known = true;
    if (!word) word = best?.word;
    if (known && !word) word = queryWord(page, hash, route, best?.item.query);
    return { known, word: word || '', selectors: best?.item.selectors || route?.[3] };
  }

  function searchField(selector) {
    if (typeof selector !== 'string' || !selector || selector.length > 500) return '';
    try {
      for (const node of document.querySelectorAll(selector)) {
        if (!node.matches('input, textarea') || !['text', 'search', 'textarea'].includes(node.type) ||
            node.disabled || node.closest('[hidden],[inert],[aria-hidden="true"]') ||
            !/^(?:|off|on)$/i.test(node.autocomplete) || !node.value.trim()) continue;
        const rect = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        if (rect.width && rect.height && style.visibility === 'visible' && Number(style.opacity) > 0) {
          return node.value.trim();
        }
      }
    } catch { /* 跳过旧配置中无效的选择器。 */ }
    return '';
  }

  function pageWord(info) {
    // 单页应用可能在弹出菜单之后才切换词条。
    if (currentURL !== location.href) info = currentPage();
    if (info.dictionary) return info.language === 'de' ? germanWord(info) : entryWord(info);
    if (!info.known) return '';
    return info.word || searchField(info.selectors) ||
      searchField('input[type=search], [role=search] input, [role=search] textarea, ' +
        'input[name=q], textarea[name=q], input[name=wd], input[name=keyword], ' +
        'input[placeholder*="搜索"], input[placeholder*="search" i]');
  }

  // 导出当前模式已保存的完整清单，保留隐藏项和扩展字段。
  const menuJSON = rows => JSON.stringify(rows, null, 2);
  function exportPopClip() {
    try {
      const list = activeList(menuState(config.profile), config.profile);
      const file = new Blob([menuJSON(list)], { type: 'text/plain;charset=utf-8' });
      const href = URL.createObjectURL(file);
      const link = node('a');
      link.href = href;
      link.download = '全搜-' + choices.profile[config.profile] + '.txt';
      app.append(link);
      try {
        link.click();
        message('已导出 ' + list.length + ' 类、' + list.reduce((sum, g) => sum + g.list.length, 0) + ' 个网站。', true);
      } finally {
        link.remove();
        setTimeout(() => URL.revokeObjectURL(href), 30000);
      }
    } catch (error) {
      message('未导出。' + error.message);
    }
  }

  // 3. 复用 2.0 原版样式。移除编译器作用域标记，在影子树内隔离页面 CSS。
  const css = `
    :host {
      all: initial !important;
      position: fixed !important; top: 0 !important; left: 0 !important;
      width: 0 !important; height: 0 !important; overflow: visible !important;
      z-index: 2147483646 !important; direction: ltr !important;
    }
    * { box-sizing: border-box; }
    [hidden] { display: none !important; }
    #all-search { font: 14px/normal -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif; color-scheme:light; }
    button, input, select, textarea { font: inherit; color: inherit; padding:0; margin:0; }
    button { background:none; border:0; cursor:pointer; }
    button:focus-visible, a:focus-visible, input:focus-visible+.as-radio-icon { outline: 2px solid var(--as-primary-color); outline-offset:-2px; }
    button:disabled { opacity:.38; cursor:default; }
    .as-title-horizontal{min-width:90px;margin:0 10px}
    .as-title-vertical{width:100%}
    .as-title{text-decoration:none!important;padding:0;margin:0;color:var(--as-primary-color)}
    .as-title-inner{padding:0;font-size:17px;height:30px;line-height:30px;font-weight:600;color:var(--as-primary-color);margin:0 auto;text-align:center;cursor:pointer}
    .as-scrollbar__wrap{overflow:auto;height:100%}
    .as-scrollbar__wrap--hidden-default{scrollbar-width:none}
    .as-scrollbar__wrap--hidden-default::-webkit-scrollbar{display:none}
    .as-icon{font-size:20px;width:1em;height:1em;vertical-align:-.15em;fill:currentColor;overflow:hidden;margin:.25px 4px 0 0;display:inline-block}
    .as-img-icon{display:inline-grid;place-items:center;font:600 11px/16px system-ui,sans-serif;overflow:hidden}
    .as-img-icon canvas{width:100%;height:100%;display:block}
    .as-menu-item.horizontal{position:relative;padding:0 16px}
    .as-menu-item.horizontal:after{content:"";transform:scaleX(0);opacity:0;transition:transform .15s cubic-bezier(.645,.045,.355,1),opacity .15s cubic-bezier(.645,.045,.355,1);position:absolute;right:0;left:0;bottom:0;border-bottom:2px solid var(--as-primary-color)}
    .as-menu-item.horizontal:hover:after{transform:scaleX(1);opacity:1}
    @media screen and (max-width: 750px){.as-menu-item.horizontal{padding:0 10px}
    }
    .as-menu-item.vertical{margin:5px 0;position:relative}
    .as-menu-item.vertical:after{content:"";transform:scaleY(0);opacity:0;transition:transform .15s cubic-bezier(.645,.045,.355,1),opacity .15s cubic-bezier(.645,.045,.355,1);position:absolute;top:0;bottom:0;right:0;border-right:2.5px solid var(--as-primary-color)}
    .as-menu-item.vertical:hover:after{transform:scaleY(1);opacity:1}
    .as-menu-item.vertical .as-menu-item-title{margin-right:6px}
    .as-menu-item.no-underline{text-decoration:none}
    .as-menu-item:visited{color:var(--as-primary-text-color)}
    .as-menu-item{height:30px;line-height:30px;list-style:none;position:relative;color:var(--as-primary-text-color);transition:color .3s cubic-bezier(.645,.045,.355,1),border-color .3s cubic-bezier(.645,.045,.355,1),background .3s cubic-bezier(.645,.045,.355,1);box-sizing:border-box;margin:0;white-space:nowrap;cursor:pointer;font-size:14px;display:flex;align-items:center;justify-content:center}
    .as-menu-item:hover{border-color:var(--as-primary-color)}
    .as-menu-item:hover .as-menu-item-icon,.as-menu-item:hover .as-menu-item-title{color:var(--as-primary-color)}
    .as-menu-item-icon{color:var(--as-primary-text-color)}
    .as-url-icon{width:16px;height:16px;margin-right:10px}
    .as-subMenu-container{background:var(--as-bg-color);border:1px solid #e4e7ed;box-shadow:0 0 12px #0000001f;border-radius:4px}
    .as-subMenu{list-style:none;padding:0;min-width:min(90px,100%);box-sizing:border-box;margin:4px 0}
    .as-subMenu li{overflow:hidden;box-sizing:border-box}
    .as-subMenu li button{display:flex;align-items:center;height:34px;padding:0 16px;text-decoration:none}
    .as-subMenu li:hover{background-color:var(--as-secondary-background-color);color:var(--as-primary-color)}
    .as-subMenu .as-subMenu-text{flex:1;font-size:14px;text-overflow:ellipsis;color:var(--as-primary-text-color);white-space:nowrap;margin:0;line-height:34px;font-weight:400;text-align:left}
    .as-menu-container{flex:1;display:flex}
    .as-menu{padding:0;margin:0;white-space:nowrap;border:0;box-shadow:none;background-color:var(--as-bg-color);display:flex}
    .as-horizontal .as-menu{flex-direction:row}
    .as-vertical .as-menu{flex-direction:column}
    .as-vertical .as-scrollbar__wrap{height:auto}
    label.as-radio{color:var(--as-primary-text-color);font-weight:500;line-height:1;position:relative;cursor:pointer;display:inline-block;white-space:nowrap;outline:none;font-size:14px;-webkit-user-select:none;-moz-user-select:none;user-select:none}
    label.as-radio+label.as-radio{margin-left:14px}
    label.as-radio input{position:absolute;opacity:0}
    label.as-radio .as-radio-icon{display:inline-block;position:relative;width:12px;height:12px;background:var(--as-bg-color);border:1px solid #979797;border-radius:50%;vertical-align:-2px}
    label.as-radio input:checked+.as-radio-icon:after{position:absolute;content:"";width:6px;height:6px;background-color:var(--as-bg-color);border-radius:50%;top:3px;left:3px}
    label.as-radio input:checked+.as-radio-icon{background:var(--as-primary-color);border:1px solid var(--as-primary-color)}
    label.as-radio input:disabled+.as-radio-icon{background-color:#e8e8e8;border:solid 1px #979797}
    label.as-radio input:disabled:checked+.as-radio-icon:after{background-color:#c1c1c1}
    label.as-radio.as-radio-animate .as-radio-icon{transition:background-color ease-out .3s}
    label.as-radio .as-radio-label{margin-left:6px;font-size:14px}
    .as-label{vertical-align:middle;float:left;font-size:14px;color:var(--as-primary-text-color);line-height:40px;padding:0 12px 0 0;box-sizing:border-box}
    .as-content{line-height:40px;position:relative;font-size:14px}
    .as-button{display:inline-block;line-height:1;white-space:nowrap;cursor:pointer;background:#fff;border:1px solid #dcdfe6;color:var(--as-primary-text-color);text-align:center;box-sizing:border-box;outline:none;margin:0;transition:.1s;font-weight:500;-webkit-user-select:none;-moz-user-select:none;user-select:none;padding:12px 20px;font-size:14px;border-radius:4px}
    .as-button.as-button__text{border-color:transparent;color:var(--as-primary-color);background:transparent;padding-left:0;padding-right:0}
    .as-color-set .as-color-label{line-height:1;position:relative;cursor:pointer;display:inline-block;white-space:nowrap;outline:none;vertical-align:middle}
    .as-color-set .input—color{width:30px;height:30px;padding:4px;border:1px solid #e6e6e6;border-radius:4px;background-color:var(--as-secondary-background-color);box-sizing:border-box}
    .as-color-set .input—color::-webkit-color-swatch{border:0}
    .as-color-set .input—color::-webkit-color-swatch-wrapper{padding:0}
    .as-color-set .reset-btn{margin-left:20px}
    .as-setting{position:relative}
    .as-setting.horizontal{box-shadow:-4px 0 10px #0000001f;display:flex}
    .as-setting-btn{line-height:30px;padding:0 14px;position:relative;margin:0;white-space:nowrap;cursor:pointer;font-size:14px;color:var(--as-primary-text-color);text-align:center}
    .as-setting-btn:hover{color:var(--as-primary-color);background-color:#0000000a}
    .as-side-bar{width:20vw;min-width:300px;right:0;height:100%;top:0;bottom:0;position:absolute;box-sizing:border-box;background:var(--as-bg-color) radial-gradient(#eff4f9 75%,#f3f3f3 100%) no-repeat fixed;display:flex;flex-direction:column;box-shadow:0 8px 10px -5px #0003,0 16px 24px 2px #00000024,0 6px 30px 5px #0000001f;overflow:hidden}
    .as-side-bar>header{font-size:16px;align-items:center;color:var(--as-primary-text-color);display:flex;padding:32px 24px}
    .as-side-bar>section{padding:10px 24px;margin:0 12px;height:100%;flex:1;border-radius:4px;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.67)}
    .as-dialog-container{position:relative;background:rgba(243,243,243,.85);border-radius:10px;box-shadow:0 1px 3px #0000004d;box-sizing:border-box;min-width:50%;max-width:80%;z-index:99;margin:40vh auto 50px;transform:translateY(-40%);overflow:hidden;-webkit-backdrop-filter:saturate(3) blur(20px);backdrop-filter:saturate(3) blur(20px)}
    .as-dialog__body{color:#666;font-size:14px;word-break:break-all}
    .se-header{padding:15px 20px;box-shadow:0 1px 6px #20212447;background:#f3f3f3 radial-gradient(#eff4f9 75%,#f3f3f3 100%) no-repeat fixed}
    .se-input-box{border:1px solid #ccc;background-color:#ffffffab;overflow:hidden;display:flex;border-radius:6px;height:40px;align-items:center;transition:.2s;color:#222}
    .se-input-box:hover{border-color:#fff;box-shadow:0 1px 6px #20212447}
    .se-input-box:active{border-color:#fff}
    .se-input-box .se-input{color:var(--as-primary-text-color);background-color:transparent;font-size:16px;height:100%;width:100%;line-height:20px;margin:0 20px;outline:none;border:none}
    .se-scrollbar-container{height:50vh;padding:0 20px 20px;background:#f3f3f3 radial-gradient(#eff4f9 75%,#f3f3f3 100%) no-repeat fixed}
    .se-container{margin-top:10px;display:flex;border-radius:6px;flex-wrap:wrap}
    .cate-container{flex:0 0 150px;margin:0 10px 10px 0;border:1px solid rgba(0,0,0,.1);background:rgba(255,255,255,.67);padding:6px}
    .cate-name{padding:0 10px;height:36px;line-height:36px;font-size:16px;display:flex;align-items:center}
    .cate-list{list-style:none;min-width:110px;box-sizing:border-box;padding:0}
    .cate-list .cate-item{box-sizing:border-box;padding:0 10px}
    .cate-list .cate-item .as-subMenu-text{margin:0}
    .cate-list .cate-item button{display:flex;align-items:center;height:34px;text-decoration:none;color:var(--as-primary-text-color)}
    .cate-list .cate-item:hover{background-color:#fff;color:var(--as-primary-color)}
    #all-search p{margin:0}
    #all-search .as-subMenu{display:block}
    #all-search .as-subMenu>li{display:block;float:none;width:auto;background-color:transparent}
    #all-search .as-subMenu>li>button,#all-search .as-subMenu>li>button:hover{background-color:transparent!important;background:transparent!important}
    #all-search .as-subMenu>li:hover{background-color:var(--as-secondary-background-color,#f5f7fa)!important}
    #all-search .as-subMenu>li>button{color:var(--as-primary-text-color)!important}
    #all-search .as-subMenu>li:hover>button,#all-search .as-subMenu>li:hover .as-subMenu-text,#all-search .as-subMenu>li>button:hover,#all-search .as-subMenu>li>button:hover .as-subMenu-text{color:var(--as-primary-color)!important}
    #all-search .se-input-box .se-input,#all-search input.se-input,#all-search .se-input-box input{color:var(--as-primary-text-color,#222)!important;-webkit-text-fill-color:var(--as-primary-text-color,#222)!important;caret-color:var(--as-primary-text-color,#222)!important}
    #all-search .se-input-box .se-input::placeholder,#all-search .se-input-box input::placeholder{color:#999!important;-webkit-text-fill-color:#999!important;opacity:1!important}
    #all-search .as-menu-item,#all-search .as-menu-item:hover,#all-search .as-menu-item:focus,#all-search .as-menu-item:active,#all-search .as-menu-item:visited{background-color:transparent!important;background:transparent!important}
    #all-search{--as-primary-color: #1890ff;--as-bg-color: #ffffff;--as-primary-text-color: #606266;--as-secondary-background-color: #f5f7fa;--as-border-color: #e8e8e8}
    #all-search{font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,"Apple Color Emoji","Segoe UI Emoji",Segoe UI Symbol,"Noto Color Emoji"}
    .as-horizontal{height:30px;width:100%;top:0;border-bottom:1px var(--as-border-color) solid;flex-direction:row;transition:transform .1s}
    .as-horizontal.as-show{transform:translateY(0)}
    .as-vertical{height:100%;width:90px;top:0;left:0;border-right:1px var(--as-border-color) solid;flex-direction:column;transition:transform .1s}
    .as-vertical.as-show{transform:translate(0)}
    .as-container{opacity:1;position:fixed;display:flex;background-color:var(--as-bg-color);z-index:999990}
    /* 原版的标题、图标和间距修正规则 */
    .as-title { display:flex; align-items:center; white-space:nowrap; height:30px; flex:none; }
    .as-title-horizontal { min-width:auto; }
    .as-container { left:0; }
    .as-container .as-icon { width:20px; height:20px; flex:none; margin:0 4px 0 0; }
    .as-menu-item { margin:0!important; flex:none; }
    .as-menu-item.horizontal { padding:0 16px; }
    .as-menu-item .as-menu-item-title { color:var(--as-primary-text-color)!important; line-height:normal; }
    .as-menu-container { min-width:0; min-height:0; border:none; display:block; }
    .as-menu { min-width:100%; width:max-content; }
    .as-vertical .as-menu { width:100%; min-height:100%; }
    .as-vertical .as-menu-item { width:100%; }
    .as-vertical .as-setting-btn { display:block; width:100%; }
    .as-setting { flex:none; }
    .as-subMenu-container { position:fixed; z-index:999992; max-height:calc(100vh - 36px); max-width:calc(100vw - 10px); overflow:auto; scrollbar-width:thin; }
    .as-subMenu button, .cate-list button { width:100%; min-width:0; text-align:left; white-space:nowrap; }
    .as-url-icon { flex:none; }
    .as-subMenu-text { min-width:0; overflow:hidden; text-overflow:ellipsis; }
    dialog { font:inherit; color:var(--as-primary-text-color); border:none; padding:0; }
    dialog::backdrop { background:rgba(0,0,0,.3); }
    dialog.search { width:80%; max-height:96vh; position:fixed; top:40%; left:50%; bottom:auto; right:auto; margin:0; transform:translate(-50%,-40%); }
    dialog.search::backdrop { background:rgba(0,0,0,.5); backdrop-filter:blur(5px); }
    .se-scrollbar-container { overflow:auto; scrollbar-width:thin; }
    .cate-list { margin:0; }
    .cate-container { min-width:0; }
    .as-side-bar { position:fixed; left:auto; margin:0 0 0 auto; max-height:100%; max-width:100%; min-width:min(300px,100%); }
    .as-side-bar:not([open]) { display:none; }
    .as-side-bar>section { min-height:0; overflow:auto; scrollbar-width:thin; }
    .as-radio-icon { box-sizing:content-box; }
    .as-content { color:var(--as-primary-text-color); }
    .notice { position:fixed; bottom:20px; left:50%; transform:translateX(-50%); background:#fff; box-shadow:0 0 12px #0000001f; padding:10px 16px; border-radius:4px; z-index:999994; white-space:nowrap; }
    .error { color:#b22929; overflow-wrap:anywhere; }
    .error.ok { color:var(--as-primary-color); }
    /* 仅本地清单编辑器使用，沿用原版设置抽屉的配色。 */
    .editor { width:min(520px,100vw); }
    .editor .head, .editor .row, .editor .actions { display:flex; align-items:center; gap:8px; }
    .editor .head { padding:24px; font-size:16px; }
    .editor .head strong, .editor .name { flex:1; text-align:left; min-width:0; }
    .editor .row { padding:6px 0; }
    .editor .row > span { flex-shrink:0; }
    .editor .content { background:#ffffffab; margin:0 12px 12px; padding:12px; overflow:auto; border:1px solid #0000001a; border-radius:4px; flex:1; }
    .editor .actions { margin-top:14px; flex-wrap:wrap; }
    .editor button { color:var(--as-primary-color); padding:5px; }
    .editor button.primary { background:var(--as-primary-color); color:#fff; border-radius:4px; padding:8px 14px; }
    .editor .entry { border-bottom:1px solid var(--as-border-color); }
    .editor .cut { display:block; text-overflow:ellipsis; overflow:hidden; white-space:nowrap; }
    .editor .off { text-decoration:line-through; opacity:.6; }
    .editor svg { width:16px; height:16px; }
    .editor input, .editor select { min-width:0; flex:1; padding:6px; border:1px solid #dcdfe6; border-radius:4px; }

    .editor .hint { font-size:12px; line-height:1.6; }
    /* 搜索条、下拉菜单和搜索面板共用材质。浅色网页上也能分辨两种外观。 */
    #all-search {
      --ease:cubic-bezier(.2,.78,.26,1);
      --surface:var(--as-bg-color); --blur:none; --inner:var(--as-bg-color);
      --line:var(--as-border-color); --shine:transparent;
    }
    #all-search[data-look="frost"] {
      --surface:linear-gradient(120deg,#f2f6fb61,#e2e9f140),rgba(var(--as-rgb),.76);
      --blur:blur(20px) saturate(138%); --inner:rgba(var(--as-rgb),.65);
      --line:#9baabd50; --shine:#ffffffc7;
    }
    #all-search[data-look="clear"] {
      --surface:linear-gradient(120deg,#ffffff40,#cfdfed15),rgba(var(--as-rgb),.44);
      --blur:blur(9px) saturate(156%); --inner:rgba(var(--as-rgb),.33);
      --line:#a1b5cb66; --shine:#ffffffaa;
    }
    #all-search .bar.as-horizontal { border-radius:0 0 10px 10px; }
    #all-search .bar.as-vertical { border-radius:0 10px 10px 0; }
    #all-search .bar { overflow:hidden; }
    #all-search .popup { border-radius:8px; }
    #all-search dialog.search { border-radius:10px; }
    #all-search .se-input-box { border-radius:6px; }
    #all-search .bar, #all-search .popup, #all-search .notice, #all-search dialog {
      background:var(--surface);
      -webkit-backdrop-filter:var(--blur); backdrop-filter:var(--blur);
      border-color:var(--line);
    }
    #all-search .bar .rail, #all-search .bar .as-menu, #all-search .bar .as-setting,
    #all-search .popup .as-subMenu, #all-search .se-header, #all-search .se-scrollbar-container {
      background:transparent;
    }
    #all-search .se-input-box, #all-search .cate-container {
      background:var(--inner); border-color:var(--line);
    }
    #all-search .cate-container { border-radius:7px; }
    #all-search:not([data-look="off"]) .bar {
      box-shadow:inset 0 1px 0 var(--shine),0 3px 14px #20394d14;
    }
    #all-search:not([data-look="off"]) .popup, #all-search:not([data-look="off"]) dialog {
      box-shadow:inset 0 0 0 1px var(--shine),0 1px 3px #20395412,0 9px 26px #10283e1c;
    }
    #all-search:not([data-look="off"]) .as-side-bar>section, #all-search:not([data-look="off"]) .editor .content {
      background:var(--inner); border-color:var(--line); border-radius:7px;
    }
    #all-search .se-header { box-shadow:0 1px 0 var(--line); }
    #all-search:not([data-look="off"]) dialog::backdrop { background:#0e203533; }
    #all-search .popup .as-subMenu>li:hover, #all-search .cate-list .cate-item:hover {
      background:#819ab51a!important;
    }
    @supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
      #all-search[data-look="clear"] { --surface:rgba(var(--as-rgb),.84); }
      #all-search[data-look="frost"] { --surface:rgba(var(--as-rgb),.96); }
    }
    #all-search .popup {
      width:max-content; overflow-x:hidden; overflow-y:auto;
      scrollbar-width:thin; scrollbar-color:#7b899b75 transparent;
    }
    .popup::-webkit-scrollbar, .se-scrollbar-container::-webkit-scrollbar { width:7px; }
    .popup::-webkit-scrollbar-thumb, .se-scrollbar-container::-webkit-scrollbar-thumb {
      border-radius:8px; background:#7b899b75; border:1px solid transparent; background-clip:content-box;
    }
    .popup::-webkit-scrollbar-track, .se-scrollbar-container::-webkit-scrollbar-track { background:transparent; }
    .as-setting-btn, .as-subMenu li, .cate-list .cate-item,
    .as-subMenu-text, .as-menu-item-icon, .as-title-inner {
      transition:background-color 145ms var(--ease), border-color 145ms var(--ease), color 145ms var(--ease);
    }
    .as-menu-item.horizontal:after,.as-menu-item.vertical:after {
      transition:transform 200ms var(--ease), opacity 150ms var(--ease);
    }
    .as-menu-item[aria-expanded=true]:after { transform:scale(1); opacity:1; }
    .as-menu-item[aria-expanded=true] .as-menu-item-icon { color:var(--as-primary-color); }
    dialog::backdrop { transition: background-color .15s ease; }
    #all-search[data-look] dialog.closing::backdrop { background-color:transparent; }
    @media (prefers-reduced-transparency: reduce), (forced-colors: active) {
      #all-search :is(.as-container,.popup,dialog,.notice,.se-input-box,.cate-container) {
        background:var(--as-bg-color); -webkit-backdrop-filter:none; backdrop-filter:none; opacity:1;
      }
      #all-search dialog::backdrop { -webkit-backdrop-filter:none; backdrop-filter:none; }
    }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after, dialog::backdrop { animation:none!important; transition:none!important; }
    }
    /* 标题与操作区不参与列表滚动，分类过多时可滚动到首尾。 */
    .bar { max-width:100%; max-height:100%; }
    .bar.as-horizontal .groups.fitted .as-menu-item {
      width:var(--as-cell); max-width:none; padding-left:4px; padding-right:4px;
    }
    .bar.as-horizontal { height:31px; right:0; width:auto; }
    .bar.as-vertical { width:96px; height:auto; bottom:0; }
    .bar .as-title { min-width:0; justify-content:center; }
    .as-title-inner { max-width:100%; overflow:hidden; text-overflow:ellipsis; }
    .as-vertical .as-title-inner { font-size:16px; }
    .bar .rail { flex:1 1 0; min-width:0; min-height:0; height:auto; }
    .as-horizontal .rail { overflow:auto hidden; overscroll-behavior-x:contain; }
    .as-vertical .rail { overflow:hidden auto; overscroll-behavior-y:contain; }
    .as-vertical .groups { height:max-content; min-height:100%; }
    .as-vertical .as-menu-item { padding-left:3px; padding-right:3px; }
    .as-menu-item-title { min-width:0; overflow:hidden; text-overflow:ellipsis; }
    .as-horizontal .as-menu-item { max-width:min(240px,100%); }
    .as-setting-btn { height:30px; }
    @media (max-width:900px) {
      .as-menu-item.horizontal { padding:0 10px; }
      .as-setting.horizontal .as-setting-btn { padding:0 8px; }
    }
    @media (max-width:480px) {
      .as-title-horizontal .as-title-inner { font-size:14px; }
      .as-title-horizontal { padding-left:4px; padding-right:4px; }
      .as-menu-item.horizontal { padding-left:6px; padding-right:6px; }
    }
    @media (max-width:300px) { .bar .as-title-horizontal { display:none; } }
    @media (max-height:150px) { .bar .as-title-vertical { display:none; } }
    /* 收起后只有短线附近响应指针，宿主网页的盒模型保持不变。 */
    .handle { position:fixed; z-index:999989; touch-action:manipulation; }
    .handle::before { content:""; display:block; position:absolute; border-radius:4px;
      background:var(--as-primary-color); opacity:.78; box-shadow:0 0 0 1px #ffffff63; }
    .handle.horizontal { top:0; left:50%; width:64px; height:10px; transform:translateX(-50%); }
    .handle.horizontal::before { top:0; left:6px; width:52px; height:4px; }
    .handle.vertical { top:50%; left:0; width:10px; height:64px; transform:translateY(-50%); }
    .handle.vertical::before { top:6px; left:0; width:4px; height:52px; }
    @media (pointer:coarse) { .handle.horizontal { height:20px; } .handle.vertical { width:20px; } }
    .editor .icon-picker { display:grid; grid-template-columns:repeat(auto-fit,minmax(34px,1fr)); gap:5px; margin:8px 0 16px; }
    .editor .icon-picker button { display:grid; place-items:center; height:35px; padding:0; border:1px solid transparent; border-radius:6px; }
    .editor .icon-picker svg { width:22px; height:22px; margin:0; }
    .editor .icon-picker button:hover { background:#8899aa19; }
    .editor .icon-picker button[aria-pressed=true] { color:var(--as-primary-color); border-color:currentColor; }
    .se-input-box .se-input { min-width:0; width:calc(100% - 40px); }
    .se-container { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(176px,100%),1fr)); gap:10px; }
    .cate-container { margin:0; }
    .cate-name { margin:0; }
    .cate-list .cate-item button { min-width:0; }
    .cate-item .as-subMenu-text { white-space:normal; line-height:1.12; text-align:left; overflow-wrap:anywhere; }
    .as-subMenu-container { overscroll-behavior:contain; }
    .as-subMenu .as-subMenu-text { white-space:normal; overflow-wrap:anywhere; line-height:1.25; }
    .as-subMenu li button, .cate-list .cate-item button { height:auto; min-height:34px; padding-block:4px; }
    @media (max-height:260px) {
      .se-scrollbar-container { height:calc(96vh - 84px); }
      .se-header { padding-block:6px; }
    }
    .cate-name span { white-space:nowrap; text-overflow:ellipsis; overflow:hidden; }
    @media (max-width:520px) {
      dialog.search { width:96%; max-width:96%; }
      .se-header { padding:10px; }
      .se-scrollbar-container { padding:0 10px 10px; height:65vh; }
      .se-container { grid-template-columns:repeat(auto-fit,minmax(min(148px,100%),1fr)); gap:6px; }
      .cate-list .cate-item { padding:0 4px; }
    }
    .as-side-bar > header { justify-content:space-between; gap:12px; flex:none; }
    .as-side-bar .gear { display:grid; place-items:center; margin-left:auto; height:28px; width:28px; border-radius:6px; }
    .as-side-bar .gear svg { width:18px; height:18px; }
    .as-side-bar .gear:hover, .as-side-bar .gear:focus-visible { color:var(--as-primary-color); background:#80808012; }
    .as-side-bar > section { margin-bottom:12px; }
    .as-side-bar .as-content { min-width:0; }
    .as-side-bar .as-content [role=radiogroup] { display:flex; flex-wrap:wrap; align-items:center; min-height:40px; }
    .as-side-bar .as-content label.as-radio { line-height:28px; margin:0; }
    .editor .entry { flex-wrap:wrap; }
    .editor .entry select { min-width:74px; }
    .notice { white-space:normal; max-width:95vw; overflow-wrap:anywhere; }
    @media (max-height:520px) {
      .as-side-bar > header, .editor .head { padding-block:10px; }
    }
    @media (max-width:400px) {
      .as-side-bar > section { padding-left:12px; padding-right:12px; }
      .editor .entry { gap:3px; }
      .editor .content { margin-inline:6px; padding-left:8px; padding-right:8px; }
      .editor .entry button { padding:4px; }
    }
    .bar.as-horizontal .as-title { padding-left:9px; padding-right:9px; }
    .as-side-bar:not(.editor) { width:clamp(min(364px,100vw),20vw,100vw); }
    
    .as-side-bar .as-content label.as-radio:not(:last-child) { margin-right:10px; }
    .as-side-bar .gear:focus:not(:focus-visible) { outline:0; }
    .as-side-bar .gear:focus-visible { border-radius:5px; }


    @media (max-width:480px) {
      .bar.as-horizontal .as-title { padding-left:6px; padding-right:6px; }
    }
    @media print { :host { display:none!important; } }
  `;

  // 从原版 SVG 图标集逐个提取路径，避免向页面插入 HTML。
  const categoryPaths = {
    "disk": "M722.858667 234.666667a64 64 0 0 1 56.533333 33.984L874.666667 448v256a64 64 0 0 1-64 64H213.333333a64 64 0 0 1-64-64V448l95.274667-179.349333A64 64 0 0 1 301.141333 234.666667h421.717334zM810.666667 501.333333H213.333333V704h597.333334v-202.666667zM618.666667 576v64H384v-64h234.666667z m128 0v64h-64v-64h64z m-23.808-277.333333H301.141333l-73.685333 138.666666h569.066667L722.858667 298.666667z",
    "personal": "M490.261333 173.44a49.066667 49.066667 0 0 1 64.064 19.178667l1.664 3.093333 87.850667 177.813333 196.352 28.501334a49.066667 49.066667 0 0 1 29.717333 81.066666l-2.538666 2.645334L725.333333 624l33.536 195.349333a49.066667 49.066667 0 0 1-68.010666 53.269334l-3.157334-1.514667L512 778.858667l-175.701333 92.266666a49.066667 49.066667 0 0 1-71.637334-48.426666l0.469334-3.328L298.666667 624.021333 156.629333 485.76a49.066667 49.066667 0 0 1 23.893334-83.114667l3.285333-0.597333 196.352-28.501333 87.850667-177.813334a49.066667 49.066667 0 0 1 22.250666-22.272z m-67.626666 258.581333l-199.658667 28.992 144.469333 140.650667-34.133333 198.741333L512 706.56l178.688 93.845333-34.133333-198.741333 144.469333-140.650667-199.658667-28.992L512 251.157333l-89.386667 180.864z",
    "shopping": "M330.667 768a53.333 53.333 0 1 1 0 106.667 53.333 53.333 0 0 1 0-106.667z m384 0a53.333 53.333 0 1 1 0 106.667 53.333 53.333 0 0 1 0-106.667zM94.763 160h54.741a96 96 0 0 1 92.907 71.787l1.024 4.394 13.205 62.486h0.213L299.733 504l32.491 157.333h402.219l61.653-298.666H313.813l-13.376-64h495.68a64 64 0 0 1 62.678 76.949L797.14 674.283a64 64 0 0 1-62.698 51.05H332.224a64 64 0 0 1-62.677-51.05L208.96 380.864l-0.405 0.085-27.734-131.562a32 32 0 0 0-28.309-25.238l-2.987-0.149H94.741v-64h54.742z",
    "developer": "M541.141333 268.864l61.717334 16.938667-132.394667 482.474666-61.717333-16.938666 132.394666-482.474667zM329.002667 298.666667l44.885333 45.610666-175.36 172.586667 175.04 167.573333-44.266667 46.229334L106.666667 517.504 329.002667 298.666667z m355.882666 0l222.336 218.837333L684.586667 730.666667l-44.266667-46.229334 175.018667-167.573333L640 344.277333 684.885333 298.666667z",
    "image": "M817.365333 213.333333a64 64 0 0 1 64 64v469.333334a64 64 0 0 1-64 64h-597.333333a64 64 0 0 1-64-64V277.333333a64 64 0 0 1 64-64h597.333333z m0 64h-597.333333v469.333334h597.333333V277.333333zM746.666667 371.114667v63.957333c-100.608-1.450667-163.306667 30.293333-193.493334 94.229333l-2.304 5.12-2.858666 6.357334c-44.010667 95.146667-129.088 142.464-249.322667 140.842666v-64c96.234667 1.6 157.930667-32.384 190.933333-103.04l2.538667-5.632 2.624-5.845333c41.664-89.664 127.488-133.333333 251.882667-131.989333z m-397.696-17.237334a42.666667 42.666667 0 1 1 0 85.333334 42.666667 42.666667 0 0 1 0-85.333334z",
    "social": "M617.216 170.666667c114.24 0 206.869333 92.608 206.869333 206.869333 0 72.533333-37.333333 136.32-93.802666 173.269333l168.746666 196.885334A64 64 0 0 1 850.432 853.333333l-101.888 0.021334c11.221333-19.413333 14.293333-42.496 8.746667-64L850.432 789.333333 634.24 537.109333l60.992-39.872a142.869333 142.869333 0 0 0-75.584-262.549333 251.264 251.264 0 0 0-55.424-57.173333A206.976 206.976 0 0 1 617.216 170.666667z m-61.162667 412.757333l140.8 164.266667A64 64 0 0 1 648.213333 853.333333H181.824a64 64 0 0 1-48.597333-105.642666l140.8-164.266667c18.026667 12.373333 37.76 22.442667 58.773333 29.781333L181.824 789.333333h466.410667l-150.997334-176.128c21.034667-7.338667 40.768-17.386667 58.816-29.781333zM415.04 170.666667c114.24 0 206.869333 92.608 206.869333 206.869333 0 114.24-92.629333 206.869333-206.869333 206.869333-114.261333 0-206.869333-92.629333-206.869333-206.869333C208.170667 263.274667 300.778667 170.666667 415.04 170.666667z m0 64a142.869333 142.869333 0 1 0 0 285.738666 142.869333 142.869333 0 0 0 0-285.738666z",
    "news": "M640 170.666667a64 64 0 0 1 64 64v490.666666h-64V234.666667H213.333333v554.666666h597.333334V362.666667h-64v-64h64a64 64 0 0 1 64 64v426.666666a64 64 0 0 1-64 64H213.333333a64 64 0 0 1-64-64V234.666667a64 64 0 0 1 64-64h426.666667z m-192 320v64h-170.666667v-64h170.666667z m128-128v64H277.333333v-64h298.666667z",
    "knowledge": "M168.106667 621.44l120.746666 57.962667 223.274667 108.138666 215.317333-104.32 128.768-61.674666a64 64 0 0 1-29.952 84.970666l-286.229333 138.624a64 64 0 0 1-55.808 0L197.994667 706.517333A64 64 0 0 1 168.106667 621.44z m687.829333-133.930667a64 64 0 0 1-29.674667 85.546667L540.010667 711.68a64 64 0 0 1-55.808 0L197.994667 573.056A64 64 0 0 1 166.826667 490.88l317.013333 149.525333 28.288 13.696 286.229333-138.624-0.149333-0.064 57.728-27.882666zM540.032 185.792l286.208 138.602667a64 64 0 0 1 0 115.2l-286.208 138.624a64 64 0 0 1-55.808 0L197.994667 439.594667a64 64 0 0 1 0-115.2L484.224 185.813333a64 64 0 0 1 55.808 0z m-27.904 57.6l-286.229333 138.602667 286.229333 138.624 286.229333-138.624-286.229333-138.602667z",
    "music": "M515.562667 232.91733299c159.061333 0 288 128.938667 288 288v22.250667A85.354667 85.354667 0 0 1 874.666667 627.30666699v93.994666a85.333333 85.333333 0 0 1-85.333334 85.333334h-116.138666V541.97333299h66.346666v-21.056c0-121.685333-97.002667-220.693333-217.92-223.914666l-6.058666-0.085334h-7.125334c-123.712 0-224 100.288-224 224v21.056h66.368v264.661334H234.666667a85.333333 85.333333 0 0 1-85.333334-85.333334v-93.994666a85.354667 85.354667 0 0 1 71.104-84.138667v-22.250667c0-159.061333 128.938667-288 288-288z m27.52 313.813334v256h-62.165334v-256h62.165334z m103.616 42.666666v192H584.533333v-192h62.165334z m-207.232 0v192h-62.165334v-192H439.466667z m-152.661334 16.576H234.666667a21.333333 21.333333 0 0 0-21.333334 21.333334v93.994666a21.333333 21.333333 0 0 0 21.333334 21.333334h52.138666v-136.661334z m502.528 0h-52.138666v136.661334H789.333333a21.333333 21.333333 0 0 0 21.333334-21.333334v-93.994666a21.333333 21.333333 0 0 0-21.333334-21.333334z",
    "translate": "M874.666667 192.00000033v64h-42.666667v426.666666c0 35.349333-30.72 64-68.565333 64h-149.354667l113.749333 128h-85.632l-113.770666-128h-11.562667l-113.749333 128h-85.610667l113.728-128h-170.666667C222.72 746.66666633 192 718.01600033 192 682.66666633V256.00000033H149.333333V192.00000033h725.333334z m-106.666667 64H256v426.666666h512V256.00000033zM405.333333 490.66666633v64h-64v-64h64z m277.333334 0v64H448v-64h234.666667z m0-106.666666v64H448v-64h234.666667z m-277.333334 0v64h-64v-64h64z",
    "video": "M658.069333 234.66666667a64 64 0 0 1 64 64l-0.021333 33.664 49.28-38.4A64 64 0 0 1 874.666667 344.44799967v338.368a64 64 0 0 1-103.338667 50.474667l-49.28-38.4v26.496a64 64 0 0 1-64 64H213.333333a64 64 0 0 1-64-64V298.66666667a64 64 0 0 1 64-64h444.736z m0 64H213.333333v422.698667h444.736l-0.128-157.589334L810.666667 682.79466667V344.42666667l-152.704 118.933333 0.106666-164.693333zM384 375.97866667a42.666667 42.666667 0 0 1 22.741333 6.570667l133.866667 84.330666a42.666667 42.666667 0 0 1 0.32 72l-133.866667 86.016A42.666667 42.666667 0 0 1 341.333333 588.99199967v-170.346666a42.666667 42.666667 0 0 1 42.666667-42.666667z m21.333333 81.322667v92.629333l72.789334-46.762667L405.333333 457.30133367z",
    "search": "M469.333 192c153.174 0 277.334 124.16 277.334 277.333 0 68.054-24.534 130.411-65.216 178.688L846.336 818.24l-48.341 49.877L630.4 695.125a276.053 276.053 0 0 1-161.067 51.542C316.16 746.667 192 622.507 192 469.333S316.16 192 469.333 192z m0 64C351.51 256 256 351.51 256 469.333s95.51 213.334 213.333 213.334 213.334-95.51 213.334-213.334S587.157 256 469.333 256z",
    "scholar": "M306.28571469 698.19428562l205.71428531 102.85714313 205.71428531-102.85714312v-194.97142875l68.57142938-32.61714282v227.58857157a68.57142844 68.57142844 0 0 1-37.89714281 61.32571406l-205.71428625 102.85714312a68.57142844 68.57142844 0 0 1-61.34857125 0l-205.71428626-102.85714312A68.57142844 68.57142844 0 0 1 237.71428531 698.19428562v-225.64571437l64.45714313 30.62857125-147.47428594-70.08a68.57142844 68.57142844 0 0 1-2.35428563-122.6971425L478.17142812 139.95428562a68.57142844 68.57142844 0 0 1 63.56571469 0l325.80571406 170.44571438A68.57142844 68.57142844 0 0 1 900.57142812 393.41714281L900.57142812 626.28571437h-68.57142843v-177.43999968l-292.6171425 139.15428562a68.57142844 68.57142844 0 0 1-58.90285688 0L306.28571469 505.14285687 306.28571469 698.19428562z m203.65714218-497.46285749L184.11428563 371.15428531l325.78285687 154.90285781 325.805715-154.90285781-325.805715-170.42285719z"
  };
  const languageFrame = 'M5 4.5h14q3 0 3 3v9q0 3-3 3H5q-3 0-3-3v-9q0-3 3-3Z';
  const lineIcons = {
    books: 'M3 3h8v18H3zM7 3v18M11 4.5 14.7 3l6.6 16.5-3.7 1.5z',
    papers: 'M5 2.5h9l5 5v14H5zM14 3v5h5M8.5 12h7M8.5 15.5h7M8.5 19h4',
    resources: 'M2 8V5a1 1 0 0 1 1-1h6l2 2h10a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8zm0 1h20',
    english: languageFrame + 'M10 8H6.2v8H10M6.2 12h3.4M13.6 16V8l4.4 8V8',
    japanese: languageFrame + 'M6.5 8H10v5.7a2.2 2.2 0 0 1-4.4 0M12.8 16l2.8-8 2.8 8M13.7 13.5h3.8',
    german: languageFrame + 'M6 8v8h1.4q3.4 0 3.4-4t-3.4-4ZM18 8h-4v8h4M14 12h3.5',
    law: 'M12 3v17m-5 1h10M3 7l9-2 9 2M5 7l-3 8a4 4 0 0 0 6 0L5 7m14 0-3 8a4 4 0 0 0 6 0l-3-8M2 15h6m8 0h6'
  };
  const iconNames = {
    resources: '文件夹', books: '图书', papers: '论文', english: '英语', japanese: '日语', german: '德语',
    search: '搜索', disk: '资源', video: '视频', music: '音乐', image: '图片', social: '社交',
    shopping: '购物', knowledge: '知识', scholar: '学术', law: '天平', translate: '翻译',
    personal: '星标', developer: '代码', news: '新闻'
  };
  function groupIcon(group) {
    const key = group.iconKey || (group.name === 'images' ? 'image' : group.name);
    return Object.prototype.hasOwnProperty.call(iconNames, key) ? key : 'personal';
  }
  function svgIcon(data, viewBox, strokeWidth) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', viewBox);
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', data);
    if (strokeWidth) {
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', 'currentColor');
      path.setAttribute('stroke-width', String(strokeWidth));
      path.setAttribute('stroke-linejoin', 'round');
      path.setAttribute('stroke-linecap', 'round');
    }
    svg.append(path);
    return svg;
  }

  function categoryIcon(name) {
    const key = Object.prototype.hasOwnProperty.call(iconNames, name) ? name : 'personal';
    const svg = lineIcons[key] ? svgIcon(lineIcons[key], '-2 -2 28 28', 1.6)
      : svgIcon(categoryPaths[key], '0 0 1024 1024');
    svg.setAttribute('class', 'as-icon as-menu-item-icon');
    return svg;
  }

  // 4. DOM 与用户操作。设置和搜索内容均保留在闭合的影子树及脚本作用域内。
  if (window.top !== window.self || document.contentType !== 'text/html') return;
  const root = document.documentElement;
  const host = document.createElement('div');
  const shadow = host.attachShadow({ mode: 'closed' });
  function node(tag, cls = '', text = '') {
    const el = document.createElement(tag);
    el.className = cls;
    el.textContent = text;
    return el;
  }

  function installStyle(target, rules) {
    try {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(rules);
      target.adoptedStyleSheets = [...target.adoptedStyleSheets, sheet];
    } catch {
      const style = node('style', '', rules);
      (target.head || target).append(style);
    }
  }
  installStyle(shadow, css);

  const paths = {
    down: 'M5 9l7 7 7-7', up: 'M5 15l7-7 7 7', close: 'M6 6l12 12M18 6 6 18',
    back: 'M15 5l-7 7 7 7',
    gear: 'M10 2h4l.5 2.7 2.3 1.4 2.6-.9 2 3.5-2.1 1.8v3l2.1 1.8-2 3.5-2.6-.9-2.3 1.4L14 22h-4l-.5-2.7-2.3-1.4-2.6.9-2-3.5 2.1-1.8v-3L2.6 8.7l2-3.5 2.6.9 2.3-1.4z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0'
  };
  function icon(name) {
    return svgIcon(paths[name], '0 0 24 24', 2);
  }

  function button(text, action, cls = '', symbol = '') {
    const el = node('button', cls);
    el.type = 'button';
    if (symbol) el.append(icon(symbol));
    if (text) el.append(node('span', 'cut', text));
    el.addEventListener('click', action);
    return el;
  }

  function iconButton(title, symbol, action) {
    const el = button('', action, '', symbol);
    el.setAttribute('aria-label', title);
    return el;
  }

  const app = node('div', 'app');
  app.id = 'all-search';
  const bar = node('nav', 'bar as-container');
  bar.setAttribute('aria-label', '全搜');
  const handle = button('', expandBar, 'handle');
  handle.setAttribute('aria-label', '展开全搜');
  const popup = node('div', 'popup as-subMenu-container');
  const dialog = node('dialog');
  const notice = node('div', 'panel notice');
  notice.setAttribute('role', 'status');
  bar.hidden = handle.hidden = popup.hidden = notice.hidden = true;
  app.append(bar, handle, popup, dialog, notice);
  shadow.append(app);
  root.append(host);

  const config = {};
  for (const key of Object.keys(defaults)) config[key] = preference(key, read(key));
  let sites, groups, entries, enginesByHost, info, currentURL;
  let anchor = null;
  let toastTimer;
  let errorBox;

  function message(text, success = false) {
    if (dialog.open && errorBox) {
      errorBox.classList.toggle('ok', success);
      errorBox.textContent = text;
      errorBox.parentNode.scrollTop = 0;
      return;
    }
    clearTimeout(toastTimer);
    notice.textContent = text;
    notice.hidden = false;
    toastTimer = setTimeout(() => { notice.hidden = true; }, 3200);
  }

  function save(key, value) {
    try {
      if (value === undefined) GM_deleteValue(prefix + key);
      else GM_setValue(prefix + key, value);
      return true;
    } catch {
      message(key === 'iconCache' ? '图标缓存清除失败，请重试。' : '设置保存失败，请重试。');
      return false;
    }
  }

  function setOption(key, value) {
    const next = preference(key, value);
    if (config[key] === next) return;
    if (!save(key, next)) return;
    config[key] = next;
    if (key === 'profile') {
      setCatalog(loadSites());
    }
    if (key.endsWith('Color') || key === 'glass') updateTheme();
    else render();
  }

  function updateTheme() {
    app.dataset.look = config.glass;
    app.style.setProperty('--as-primary-color', config.primaryColor);
    app.style.setProperty('--as-primary-text-color', config.primaryTextColor);
    app.style.setProperty('--as-bg-color', config.bgColor);
    const rgb = config.bgColor.slice(1).match(/../g).map(pair => parseInt(pair, 16));
    app.style.setProperty('--as-rgb', rgb.join(','));
  }

  // 站点图标。内置小图仅用作加载中或断网时的替补，不写回清单或远程图标缓存。
  // 备用图的来源见“维护/图标来源.txt”。
  const { mark, clearIconCache, scheduleIcons, flushIcons } = createIconLoader();
  function createIconLoader() {
    const managedHosts = new Map([
      ['so.qq.com', ['yuanbao.tencent.com', 'so.qq.com']],
      ['kns.cnki.net', ['www.cnki.net', 'kns.cnki.net']],
      ['z-lib.sk', ['z-lib.sk']]
    ]);
    // 已核对的官网资源路径和站点使用的静态资源域名。
    const iconHints = new Map([
      ['www.bing.com', 'https://www.bing.com/sa/simg/favicon-trans-bg-blue-mg-png.png'],
      ['search.bilibili.com', 'https://www.bilibili.com/favicon.ico'],
      ['www.douyin.com', 'https://lf1-cdn-tos.bytegoofy.com/goofy/ies/douyin_web/public/favicon.ico'],
      ['search.5sing.kugou.com', 'https://5sing.kugou.com/favicon.ico'],
      ['image.baidu.com', 'https://www.baidu.com/favicon.ico'],
      ['www.britannica.com', 'https://www.britannica.com/favicon.png'],
      ['www.shidianguji.com', 'https://lf3-static.bytednsdoc.com/obj/eden-cn/ipsaulpjuh_yzj_zlp/ljhwZthlaukjlkulzlp/logo/logo.ico'],
      ['find.nlc.cn', 'https://meta.nlc.cn/favicon.ico'],
      ['libgen.ad', 'https://libgen.ad/assets/img/favicon.ico'],
      ['chambers.co.uk', 'https://chambers.co.uk/wp-content/uploads/2016/09/cropped-chambers-favicon-32x32.png'],
      ['www.ahdictionary.com', 'https://www.ahdictionary.com/application/resources/images/favico.ico'],
      ['www.websters1913.com', 'https://www.websters1913.com/images/logo.png'],
      ['ja.wiktionary.org', 'https://ja.wiktionary.org/static/apple-touch/wiktionary.png'],
      ['www.gavo.t.u-tokyo.ac.jp', 'https://www.gavo.t.u-tokyo.ac.jp/ojad/favicon.ico'],
      ['hcs.aichi-u.ac.jp', 'https://hcs.aichi-u.ac.jp/apple-touch-icon.png'],
      ['www.duden.de', 'https://www.duden.de/sites/default/res/apple-touch-icon/icon.png'],
      ['woerterbuchnetz.de', 'https://woerterbuchnetz.de/images/WBN_logotype_small10.png'],
      ['www.openthesaurus.de', 'https://www.openthesaurus.de/assets/favicon_openthesaurus.ico?v=1796763842']
    ]);
    const iconTTL = 14 * 86400000;
    const cacheLimit = 200;
    const maxIconBytes = 512 * 1024;
    function cacheEntry(cache, key, value) {
      cache.delete(key);
      cache.set(key, value);
      if (cache.size > cacheLimit) cache.delete(cache.keys().next().value);
    }
    const icons = new Map();
    const pendingIcons = new Map();
    const dirtyIcons = new Map();
    let savedIcons, iconFlush, iconGeneration = 0;
    function readIcons() {
      const stored = read('iconCache');
      const rows = new Map();
      // 旧缓存只有域名，无法区分手动指定的图标，也没有过期时间。
      if (stored?.version === 2 && Array.isArray(stored.rows)) {
        const now = Date.now();
        for (const row of stored.rows.slice(-cacheLimit)) {
          if (typeof row?.key === 'string' && row.key.length < 512 &&
              typeof row.png === 'string' && row.png.length < 32768 &&
              /^[\w+/]+=*$/.test(row.png) && row.until > now && row.until <= now + iconTTL) {
            rows.set(row.key, row);
          }
        }
      }
      return rows;
    }

    function iconCache() {
      return savedIcons ??= readIcons();
    }

    function clearIconCache() {
      if (!window.confirm('清除图标缓存？')) return;
      if (!save('iconCache', undefined)) return;
      iconGeneration++;
      clearTimeout(iconFlush);
      iconFlush = null;
      icons.clear();
      pendingIcons.clear();
      dirtyIcons.clear();
      decoded.clear();
      savedIcons = new Map();
      message('图标缓存已清除。', true);
    }

    // 写入前合并其他标签页刚保存的图标，避免用本页的旧快照覆盖它们。
    function flushIcons() {
      if (!iconFlush) return;
      clearTimeout(iconFlush);
      iconFlush = null;
      try {
        const latest = readIcons();
        for (const [key, row] of dirtyIcons) {
          if (row.until > (latest.get(key)?.until ?? 0)) cacheEntry(latest, key, row);
        }
        GM_setValue(prefix + 'iconCache', { version: 2, rows: [...latest.values()] });
        savedIcons = latest;
        dirtyIcons.clear();
      } catch { /* 存储已满时仍可使用内存缓存。 */ }
    }

    function rememberIcon(key, canvas, until) {
      try {
        const png = canvas.toDataURL('image/png').split(',')[1];
        if (!png || png.length >= 32768 || key.length >= 512) return;
        const row = { key, png, until };
        cacheEntry(iconCache(), key, row);
        cacheEntry(dirtyIcons, key, row);
        if (!iconFlush) iconFlush = setTimeout(flushIcons, 180);
      } catch { /* 跨域图片不可读时只保留本页副本。 */ }
    }

    function thumbnail(image) {
      const w = image.naturalWidth ?? image.width, h = image.naturalHeight ?? image.height;
      if (!(w >= 8 && h >= 8 && w <= 4096 && h <= 4096)) return null;
      const canvas = node('canvas');
      canvas.width = canvas.height = 32;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.imageSmoothingQuality = 'high';
      const scale = 32 / Math.max(w, h);
      ctx.drawImage(image, (32 - w * scale) / 2, (32 - h * scale) / 2, w * scale, h * scale);
      try {
        const pixels = ctx.getImageData(0, 0, 32, 32).data;
        if (!pixels.some((v, i) => i % 4 === 3 && v > 20)) return null;
      } catch { /* 普通跨域图片可绘制，不能读取像素。 */ }
      return canvas;
    }

    function browserIcon(src) {
      return new Promise(resolve => {
        const img = new Image();
        function finish(ok) {
          clearTimeout(timer);
          img.onerror = img.onload = null;
          try { resolve(ok ? thumbnail(img) : null); } catch { resolve(null); }
          if (!ok) img.removeAttribute('src');
        }
        const timer = setTimeout(() => finish(false), 2400);
        img.referrerPolicy = 'no-referrer';
        img.onload = () => finish(true);
        img.onerror = () => finish(false);
        img.src = src;
      });
    }

    // 直接解码二进制，避免宿主站点禁止 data: / blob: 图片时连本地缓存也无法显示。
    async function decodeIcon(data, type) {
      try {
        const bytes = typeof data === 'string' ? Uint8Array.from(atob(data), c => c.charCodeAt(0)) : data;
        const blob = new Blob([bytes], { type });
        if (typeof createImageBitmap === 'function') {
          const bitmap = await createImageBitmap(blob).catch(() => null);
          if (bitmap) {
            try { return thumbnail(bitmap); } finally { bitmap.close(); }
          }
        }
        const src = URL.createObjectURL(blob);
        try { return await browserIcon(src); } finally { URL.revokeObjectURL(src); }
      } catch { return null; }
    }

    // 仅固定来源可使用脚本管理器的匿名请求。自定义图标一律走普通图片加载。
    function requestIcon(url) {
      if (typeof GM_xmlhttpRequest !== 'function') return browserIcon(url);
      return new Promise(resolve => {
        let request, done = false;
        function finish(response) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          const bytes = response?.response;
          if (response?.status !== 200 || !bytes?.byteLength || bytes.byteLength > maxIconBytes) return resolve(null);
          const type = response.responseHeaders?.match(/^content-type:\s*(image\/[\w.+-]+)/im)?.[1];
          resolve(decodeIcon(bytes, type || 'image/x-icon'));
        }
        function cancel() {
          finish();
          try { request?.abort(); } catch { /* 请求已结束。 */ }
        }
        const timer = setTimeout(cancel, 2600);
        try {
          request = GM_xmlhttpRequest({
            method: 'GET', url, responseType: 'arraybuffer', anonymous: true, timeout: 2400,
            onprogress: e => { if (e.loaded > maxIconBytes) cancel(); },
            onload: finish, ontimeout: finish, onabort: finish, onerror: finish
          });
        } catch { finish(); }
      });
    }

    // 一个域名只解码一次备用图。网络图片始终可以覆盖本地预览。
    const previews = bundledIcons();
    const decoded = new Map();
    function preview(host) {
      if (!previews.has(host)) return null;
      if (!decoded.has(host)) decoded.set(host, decodeIcon(previews.get(host), 'image/webp'));
      return decoded.get(host);
    }

    // 页面声明优先于猜测的固定路径。只在当前站点读取同源图标，绝不把页面提供的 URL 交给 GM。
    function sources(host, custom) {
      const urls = new Set();
      if (custom) urls.add(custom);
      if (host === location.host && location.protocol === 'https:') {
        const links = document.head?.querySelectorAll('link[rel~="icon" i][href],link[rel~="apple-touch-icon" i][href]') || [];
        for (const link of links) {
          const src = safeURL(link.href);
          if (src?.origin === location.origin && src.href !== location.href) urls.add(src.href);
          if (urls.size >= (custom ? 3 : 2)) break;
        }
      }
      if (iconHints.has(host)) urls.add(iconHints.get(host));
      const managed = managedHosts.get(host);
      if (managed) {
        for (const name of managed) urls.add('https://' + name + '/favicon.ico');
      } else {
        const rootURL = 'https://' + host + '/';
        urls.add(rootURL + 'favicon.ico');
        urls.add(rootURL + 'favicon.png');
        if (!previews.has(host)) {
          for (const path of ['favicon.svg', 'favicon-32x32.png', 'apple-touch-icon.png']) urls.add(rootURL + path);
        }
      }
      return urls;
    }

    // 每次最多加载六个站点，优先处理新展开的菜单。
    const queue = [];
    let active = 0;
    async function withSlot(task) {
      if (active >= 6) await new Promise(resolve => queue.push(resolve));
      else active++;
      try { return await task(); }
      finally {
        if (queue.length) queue.pop()();
        else active--;
      }
    }

    async function fetchIcon(host, custom, needed) {
      const managed = managedHosts.get(host);
      for (const src of sources(host, custom)) {
        if (!needed()) break;
        const fixed = managed?.some(name => src === 'https://' + name + '/favicon.ico');
        const image = await (fixed ? requestIcon(src) : browserIcon(src));
        if (image) return { image, temporary: !!custom && src !== custom };
      }
      return {};
    }

    function loadIcon(item, box) {
      const host = item.parsed.host;
      const specified = safeURL(item.icon) || safeURL(item.favicon);
      const custom = specified?.protocol === 'https:' ? specified.href : '';
      const key = host + '|' + custom;
      const prior = icons.get(key);
      if (prior?.until > Date.now()) return Promise.resolve(prior.image);
      const existing = pendingIcons.get(key);
      if (existing) {
        existing.boxes.add(box);
        return existing.promise;
      }
      const generation = iconGeneration;
      const boxes = new Set([box]);
      const current = () => generation === iconGeneration && config.favicon === 1;
      const needed = () => current() && Array.from(boxes).some(el => el.isConnected);
      const promise = (async () => {
        const cached = !custom && iconCache().get(key);
        if (cached?.until > Date.now()) {
          const image = await decodeIcon(cached.png, 'image/png');
          if (image && current()) {
            cacheEntry(icons, key, { image, until: cached.until });
            return image;
          }
        }
        const { image, temporary } = await withSlot(() => fetchIcon(host, custom, needed));
        if (!current() || (!image && !needed())) return null;
        const until = Date.now() + (image && !temporary ? iconTTL : 15000);
        cacheEntry(icons, key, { image, until });
        if (image && !custom) rememberIcon(key, image, until);
        return image;
      })().catch(() => null).finally(() => {
        if (generation === iconGeneration) pendingIcons.delete(key);
      });
      pendingIcons.set(key, { boxes, promise });
      return promise;
    }

    // 仅加载当前菜单及搜索窗可见区域的图标。短暂掠过分类时无需启动一批请求。
    const iconItems = new WeakMap();
    let iconTimer;
    function scheduleIcons() {
      if (iconTimer || config.favicon === 2 || (!anchor && !dialog.open)) return;
      iconTimer = setTimeout(() => {
        iconTimer = null;
        const panel = dialog.open ? dialog : anchor ? popup : null;
        if (!panel || config.favicon !== 1) return;
        const bounds = panel.getBoundingClientRect();
        for (const box of panel.querySelectorAll('.as-img-icon')) {
          const item = iconItems.get(box);
          if (!item) continue;
          const rect = box.getBoundingClientRect();
          if (!rect.width || rect.bottom < bounds.top - 48 || rect.top > bounds.bottom + 48) continue;
          iconItems.delete(box);
          paintIcon(box, item);
        }
      }, 36);
    }

    function mark(item) {
      // 已有预览的图标预留原位，展开时避免闪现首字。
      const initial = previews.has(item.parsed.host) ? '' : Array.from(label(item))[0];
      const box = node('span', 'as-img-icon as-url-icon', initial);
      box.setAttribute('aria-hidden', 'true');
      iconItems.set(box, item);
      return box;
    }

    async function paintIcon(box, item) {
      const backup = preview(item.parsed.host);
      const generation = iconGeneration;
      let ready = false;
      function draw(image) {
        if (!image || !box.isConnected || generation !== iconGeneration) return;
        const copy = node('canvas');
        copy.width = copy.height = 32;
        const ctx = copy.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(image, 0, 0);
        box.replaceChildren(copy);
        ready = true;
      }
      backup?.then(image => {
        if (ready || !box.isConnected || generation !== iconGeneration) return;
        draw(image);
        if (!ready) box.textContent = Array.from(label(item))[0];
      });
      draw(await loadIcon(item, box));
    }
    return { mark, clearIconCache, scheduleIcons, flushIcons };
  }

  function navigate(item, word, newTab) {
    const href = targetURL(item, word, config.profile);
    if (!href && !word?.trim() && item.url.includes('%s')) {
      if (!dialog.open) openSearch('', item, newTab);
      else message('请输入关键词。');
      return;
    }
    if (!href) return message('无法生成检索地址，请检查关键词或网址设置。');
    collapseBar(true);
    try {
      if (newTab) window.open(href, '_blank', 'noopener,noreferrer');
      else window.location.assign(href);
    } catch {
      message('无法打开目标网址，请检查浏览器设置后重试。');
    }
  }

  function bindAction(el, action) {
    function activate(event) {
      if (event.type === 'auxclick' && event.button !== 1) return;
      event.preventDefault();
      const modified = event.ctrlKey || event.metaKey || event.button === 1;
      action(modified, event);
    }
    el.addEventListener('click', activate);
    el.addEventListener('auxclick', activate);
  }

  function engineButton(item, getWord) {
    const el = node('button');
    el.type = 'button';
    el.setAttribute('aria-label', label(item));
    if (config.favicon !== 2) el.append(mark(item));
    el.append(node('span', 'as-subMenu-text', label(item)));
    bindAction(el, newTab => navigate(item, getWord(), newTab));
    return el;
  }

  function closeMenu(immediate = false) {
    hover.cancelMenu();
    anchor?.setAttribute('aria-expanded', 'false');
    anchor = null;
    bar.classList.remove('engaged');
    hidePanel(popup, config.mode === 'vertical' ? '-4px 0px' : '0px -4px', true, immediate === true);
  }

  function positionPopup(source) {
    const view = screenSize();
    const side = config.mode === 'vertical';
    const rect = source.getBoundingClientRect();
    // 根据最终停靠位置定位，不把展开动画的中间坐标当成菜单边界。
    const left = Math.max(view.x + 4, side ? bar.offsetWidth : 0);
    const top = Math.max(view.y + 4, side ? 0 : bar.offsetHeight);
    const right = view.x + view.width - 4;
    const bottom = view.y + view.height - 4;
    popup.style.maxWidth = Math.max(1, right - left) + 'px';
    popup.style.maxHeight = Math.max(1, bottom - top) + 'px';
    const x = side ? left : Math.max(left, Math.min(rect.left, right - popup.offsetWidth));
    const y = side ? Math.max(top, Math.min(rect.top, bottom - popup.offsetHeight)) : top;
    popup.style.left = Math.round(x) + 'px';
    popup.style.top = Math.round(y) + 'px';
  }

  function showMenu(source, group) {
    hover.cancelMenu();
    if (anchor === source) return;
    closeMenu(true);
    anchor = source;
    bar.classList.add('engaged');
    source.setAttribute('aria-expanded', 'true');
    const side = config.mode === 'vertical';
    const list = node('ul', 'as-subMenu');
    for (const item of group.list) {
      const li = node('li');
      li.append(engineButton(item, () => pageWord(info)));
      list.append(li);
    }
    popup.append(list);
    popup.hidden = false;
    popup.scrollTop = 0;
    positionPopup(source);
    scheduleIcons();
    transition(popup, side ? '-5px 0px' : '0px -5px', 165);
  }

  function groupButton(group) {
    const el = node('button');
    el.type = 'button';
    el.className = 'as-menu-item no-underline ' + config.mode;
    el.append(categoryIcon(groupIcon(group)), node('span', 'as-menu-item-title', label(group)));
    el.setAttribute('aria-expanded', 'false');
    const quick = group.list.find(item => item.parsed.host !== location.host) || group.list[0];
    let touch = false;
    el.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; });
    el.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse') showMenu(el, group);
    });
    el.addEventListener('pointerleave', e => {
      if (e.pointerType === 'mouse' && anchor === el) hover.leaveMenu();
    });
    el.addEventListener('keydown', e => {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault();
      showMenu(el, group);
      popup.firstElementChild?.firstElementChild?.firstElementChild?.focus();
    });
    bindAction(el, (newTab, event) => {
      if (touch && event.detail) {
        if (anchor === el) closeMenu();
        else showMenu(el, group);
      } else {
        const word = pageWord(info);
        if (!word && config.profile === 'foreign') openSearch('', quick, newTab);
        else navigate(quick, word, newTab);
      }
    });
    return el;
  }

  // 先按原间距排版。放不下时按整项分配宽度，缩小内距，再允许横向滚动。
  function fitCategories() {
    if (config.mode !== 'horizontal' || !groups.length) return;
    const rail = bar.querySelector('.rail');
    if (!rail || !rail.clientWidth) return;
    const list = rail.firstElementChild;
    list.classList.remove('fitted');
    if (list.scrollWidth <= rail.clientWidth) return;
    let minimum = 64;
    for (const item of list.children) {
      minimum = Math.max(minimum, item.lastElementChild.scrollWidth + 34);
    }
    const cols = Math.max(1, Math.min(groups.length, Math.floor(rail.clientWidth / Math.min(180, minimum))));
    list.style.setProperty('--as-cell', rail.clientWidth / cols + 'px');
    list.classList.add('fitted');
  }

  function buildBar() {
    const side = config.mode === 'vertical';
    bar.className = 'bar as-container as-show as-' + config.mode;
    const brand = node('a', 'as-title as-title-' + config.mode);
    brand.href = 'https://github.com/all-search/all-search';
    brand.target = '_blank';
    brand.rel = 'noopener noreferrer';
    brand.append(node('p', 'as-title-inner', 'All Search'));
    const actions = node('div', 'as-setting ' + config.mode);
    const fold = button('收起', () => collapseBar(), 'as-setting-btn');
    const settings = button('设置', openSettings, 'as-setting-btn');
    fold.setAttribute('aria-label', '收起全搜');
    settings.setAttribute('aria-label', '全搜设置');
    actions.append(fold, settings);
    const rail = node('div', 'rail as-menu-container as-scrollbar__wrap as-scrollbar__wrap--hidden-default');
    const list = node('div', 'groups as-menu');
    list.style.justifyContent = config.align;
    for (const group of groups) list.append(groupButton(group));
    rail.append(list);
    rail.addEventListener('scroll', () => {
      if (anchor && shadow.activeElement !== anchor && !popup.contains(shadow.activeElement)) closeMenu(true);
      else if (anchor) positionPopup(anchor);
    }, { passive: true });
    rail.addEventListener('wheel', e => {
      if (!side && !e.ctrlKey && !e.deltaX && rail.scrollWidth > rail.clientWidth) {
        const before = rail.scrollLeft;
        const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? rail.clientWidth : 1;
        rail.scrollLeft += e.deltaY * unit;
        if (rail.scrollLeft !== before) e.preventDefault();
      }
    }, { passive: false });
    bar.replaceChildren(brand, rail, actions);
  }

  // 位移动画使用独立 translate 属性，保留原有居中、旋转变换。
  // 每个面板只保留当前动画，旧动画结束后不能误关已重新展开的菜单。
  const motions = new WeakMap();
  function stopMotion(el) {
    const previous = motions.get(el);
    motions.delete(el);
    previous?.cancel();
    el.style.pointerEvents = '';
    el.inert = false;
    el.classList.toggle('closing', false);
  }

  function transition(el, offset, duration, finish) {
    const leaving = Boolean(finish);
    const previous = motions.get(el);
    const current = previous ? getComputedStyle(el) : null;
    const atRest = { opacity: 1, translate: '0px 0px' };
    const displaced = { opacity: 0, translate: offset };
    const start = current ? { opacity: current.opacity, translate: current.translate || '0px 0px' }
      : leaving ? atRest : displaced;
    stopMotion(el);
    if (typeof el.animate !== 'function' || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      finish?.();
      return;
    }
    try {
      if (leaving) {
        el.style.pointerEvents = 'none';
        el.inert = true;
        el.classList.toggle('closing', true);
      }
      const motion = el.animate([start, leaving ? displaced : atRest], {
        duration, fill: 'both', easing: leaving ? 'cubic-bezier(.28,0,.54,1)' : 'cubic-bezier(.18,.79,.25,1)'
      });
      motions.set(el, motion);
      const complete = () => {
        if (motions.get(el) !== motion) return;
        stopMotion(el);
        finish?.();
      };
      motion.onfinish = complete;
      // 某些嵌入式浏览器在后台或切换文档时可能不触发 finish。
      const deadline = setTimeout(complete, duration + 100);
      motion.oncancel = () => clearTimeout(deadline);
    } catch {
      stopMotion(el);
      finish?.();
    }
  }

  function hidePanel(el, offset, clear = true, immediate = false) {
    if (el.hidden) return;
    const finish = () => {
      el.hidden = true;
      if (clear) el.replaceChildren();
    };
    if (immediate) {
      stopMotion(el);
      finish();
    } else if (!el.classList.contains('closing')) transition(el, offset, 115, finish);
  }

  function presentDialog() {
    collapseBar(true);
    const switching = dialog.open;
    stopMotion(dialog);
    if (!switching) dialog.showModal();
    const offset = dialog.classList.contains('search') ? '0px 9px' : '26px 0px';
    transition(dialog, switching ? '4px 0px' : offset, switching ? 145 : 215);
  }

  function dismissDialog() {
    if (!dialog.open || dialog.classList.contains('closing')) return;
    const offset = dialog.classList.contains('search') ? '0px 6px' : '18px 0px';
    transition(dialog, offset, 135, () => dialog.close());
  }

  // 5. 搜索、设置与本地编辑。只在用户确认时写入整份清单。
  function openEditor() {
    modal('网站清单', 'editor as-side-bar');
    const head = node('div', 'head');
    head.append(iconButton('返回', 'back', openSettings),
      node('strong', '', '网站清单'), iconButton('关闭', 'close', dismissDialog));
    const content = node('div', 'content');
    dialog.append(head, content);
    presentDialog();
    head.lastChild.focus({ preventScroll: true });
    return content;
  }

  function modal(title, cls) {
    closeMenu();
    dialog.className = cls;
    dialog.setAttribute('aria-label', title);
    errorBox = node('div', 'error');
    errorBox.setAttribute('role', 'alert');
    dialog.replaceChildren();
  }

  function openSearch(word = '', preferred = entries[0], newTab = false) {
    modal('全搜', 'search as-dialog-container');
    const head = node('div', 'se-header');
    const box = node('div', 'se-input-box');
    const input = node('input', 'query se-input');
    input.type = 'text';
    input.autocomplete = 'off';
    input.placeholder = '输入关键词';
    input.setAttribute('aria-label', '关键词');
    input.value = word;
    input.addEventListener('keydown', e => {
      if (!e.isComposing && e.key === 'Enter' && preferred) {
        e.preventDefault();
        navigate(preferred, input.value, newTab || e.ctrlKey || e.metaKey);
      }
    });
    box.append(input);
    head.append(box, errorBox);
    const body = node('div', 'as-dialog__body se-scrollbar-container');
    const content = node('div', 'se-container');
    if (!preferred) content.append(button('没有可用的搜索网站，打开设置', openSettings));
    for (const group of groups) {
      const card = node('div', 'cate-container');
      const title = node('p', 'cate-name');
      title.append(categoryIcon(groupIcon(group)), node('span', '', label(group)));
      const grid = node('ul', 'grid cate-list');
      for (const item of group.list) {
        const li = node('li', 'cate-item');
        li.append(engineButton(item, () => input.value));
        grid.append(li);
      }
      card.append(title, grid);
      content.append(card);
    }
    body.append(content);
    dialog.append(head, body);
    presentDialog();
    scheduleIcons();
    input.focus();
    input.select();
  }

  function settingRow(title, control) {
    const row = node('div');
    const name = node('label', 'as-label', title);
    const content = node('div', 'as-content');
    const width = '74px';
    name.style.width = width;
    content.style.marginLeft = width;
    content.append(control);
    row.append(name, content);
    return row;
  }

  function radios(key, title) {
    const wrap = node('div');
    wrap.setAttribute('role', 'radiogroup');
    wrap.setAttribute('aria-label', title);
    const controls = [];
    for (const [value, text] of Object.entries(choices[key])) {
      const radio = node('input');
      radio.type = 'radio';
      radio.name = key;
      radio.value = value;
      radio.checked = String(config[key]) === value;
      controls.push(radio);
      radio.onchange = () => {
        if (!radio.checked) return;
        setOption(key, value);
        for (const option of controls) option.checked = option.value === String(config[key]);
      };
      const el = node('label', 'as-radio as-radio-animate');
      el.append(radio, node('span', 'as-radio-icon'), node('span', 'as-radio-label', text));
      wrap.append(el);
    }
    return settingRow(title, wrap);
  }

  function colorSetting(key, title) {
    const wrap = node('div', 'as-color-set');
    const color = node('input', 'input—color');
    color.type = 'color';
    color.setAttribute('aria-label', title);
    color.value = config[key];
    const apply = value => {
      setOption(key, value);
      color.value = config[key];
    };
    color.onchange = () => apply(color.value);
    const label = node('label', 'as-color-label');
    label.append(color);
    wrap.append(label, button('重置', () => apply(defaults[key]), 'as-button as-button__text reset-btn'));
    return settingRow(title, wrap);
  }

  function openSettings() {
    modal('全搜设置', 'as-side-bar');
    const body = node('section');
    const reset = () => {
      try {
        const profile = config.profile;
        const base = menuState(profile);
        const latest = activeList(base, profile);
        if (JSON.stringify(latest) !== JSON.stringify(sites)) {
          setCatalog(latest);
          render();
          return message('已载入新清单。');
        }
        if (!window.confirm('恢复当前模式的默认清单？')) return;
        if (!writeMenu(profile, base, { current: null, preset: base.preset })) {
          return message('清单已在其他标签页更新。');
        }
        setCatalog(base.preset ?? builtInSites(profile));
        render();
        message('清单已重置。', true);
      } catch (error) { message(error.message); }
    };
    body.append(errorBox, radios('profile', '模式'), radios('mode', '方向'),
      radios('glass', '外观'), radios('align', '对齐'), radios('favicon', '图标'),
      colorSetting('primaryColor', '主题色'), colorSetting('primaryTextColor', '文字色'),
      settingRow('PopClip', button('导出网站清单', exportPopClip, 'as-button as-button__text')),
      settingRow('图标缓存', button('清除', clearIconCache, 'as-button as-button__text')),
      settingRow('重置清单', button('重置', reset, 'as-button as-button__text')));
    const header = node('header', 'header', '全搜 All Search');
    const gear = iconButton('网站清单', 'gear', editList);
    gear.className = 'gear';
    header.append(gear);
    dialog.append(header, body);
    presentDialog();
  }

  function row(title, control) {
    const line = node('label', 'row');
    line.append(node('span', '', title), control);
    return line;
  }

  function selectBox(items, value, action) {
    const select = node('select');
    for (const [key, text] of items) {
      const option = node('option', '', text);
      option.value = key;
      select.append(option);
    }
    select.value = String(value);
    select.onchange = () => action(select.value);
    return select;
  }

  function editList() {
    const profile = config.profile;
    let base;
    try { base = menuState(profile); }
    catch (error) { return message(error.message); }
    let draft = JSON.parse(menuJSON(activeList(base, profile)));
    let index = 0;
    const content = openEditor();

    function commit(makeDefault = false) {
      try {
        const valid = validateList(draft);
        if (!valid.length) throw new Error('至少保留一个分类。');
        if (makeDefault && !window.confirm('保存并设为当前模式的默认清单？')) return;
        const next = makeDefault ? { current: null, preset: valid } : { current: valid, preset: base.preset };
        if (!writeMenu(profile, base, next)) {
          message('清单已在其他标签页更新，当前草稿尚未保存。');
          errorBox.append(button('载入最新清单', () => {
            if (window.confirm('放弃此草稿并载入最新清单？')) editList();
          }, 'as-button as-button__text'));
          return;
        }
        setCatalog(valid);
        render();
        openSettings();
        if (makeDefault) message('已保存并设为当前模式的默认清单。', true);
      } catch (e) {
        message(e.message);
      }
    }

    function visibility(item) {
      return button(isVisible(item) ? '隐藏' : '显示', () => {
        item.data = { ...item.data, visible: !isVisible(item) };
        draw();
      });
    }

    function fieldError(field, text = '此处不能为空。') {
      message(text);
      field.focus();
    }

    function editGroup(create) {
      const name = node('input');
      name.autocomplete = 'off';
      name.value = create ? '' : label(draft[index]);
      let selected = create ? 'personal' : groupIcon(draft[index]);
      const icons = node('div', 'icon-picker');
      icons.setAttribute('role', 'group');
      icons.setAttribute('aria-label', '分类图标');
      for (const [key, text] of Object.entries(iconNames)) {
        const choice = button('', () => {
          selected = key;
          for (const other of icons.children) other.setAttribute('aria-pressed', String(choice === other));
        });
        choice.setAttribute('aria-label', text);
        choice.setAttribute('aria-pressed', String(key === selected));
        choice.append(categoryIcon(key));
        icons.append(choice);
      }
      const actions = node('div', 'actions');
      actions.append(button('确定', () => {
        const text = name.value.trim();
        if (!text) return fieldError(name);
        if (create) {
          draft.push({ nameZh: text, name: 'custom-' + Date.now(), data: { visible: true }, list: [] });
          index = draft.length - 1;
        } else draft[index].nameZh = text;
        draft[index].iconKey = selected;
        draw();
      }, 'primary'), button('取消', draw));
      if (!create && draft.length > 1) actions.append(button('移除分类', () => {
        if (draft[index].list.length && !window.confirm('从草稿移除此分类和其中的网站？')) return;
        draft.splice(index, 1);
        index = Math.min(index, draft.length - 1);
        draw();
      }));
      errorBox.textContent = '';
      content.replaceChildren(errorBox, row('分类名称', name), node('p', '', '分类图标'), icons, actions);
      name.focus();
    }

    function editEngine(items, at) {
      const current = items[at];
      const name = node('input');
      const url = node('input');
      name.placeholder = '网站名称';
      url.placeholder = 'https://example.org/search?q=%s';
      name.value = label(current);
      url.value = current?.url || '';
      for (const el of [name, url]) {
        el.autocomplete = 'off';
        el.spellcheck = false;
      }
      const actions = node('div', 'actions');
      actions.append(button('确定', () => {
        const title = name.value.trim();
        const address = url.value.trim();
        if (!title) return fieldError(name);
        if (!address) return fieldError(url);
        if (!safeURL(address)) return fieldError(url, invalidSiteURL);
        items[at] = { ...(current || engine('', '')), nameZh: title, url: address };
        draw();
      }, 'primary'), button('取消', draw));
      if (current) actions.append(button('移除此项', () => { items.splice(at, 1); draw(); }));
      errorBox.textContent = '';
      content.replaceChildren(errorBox, row('名称', name), row('网址', url),
        node('p', 'hint', '用 %s 代表关键词，可出现多次。建议使用 HTTPS。确定后还需保存清单。'), actions);
      name.focus();
    }

    function move(items, from, offset) {
      const to = from + offset;
      const el = iconButton(offset < 0 ? '上移' : '下移', offset < 0 ? 'up' : 'down', () => {
        [items[from], items[to]] = [items[to], items[from]];
        if (items === draft) index = to;
        draw();
      });
      el.disabled = to < 0 || to >= items.length;
      return el;
    }

    function draw() {
      errorBox.textContent = '';
      content.replaceChildren(errorBox);
      const line = node('div', 'row entry');
      const group = draft[index];
      const select = selectBox(draft.map((g, i) => [i, label(g)]), index, value => {
        index = Number(value);
        draw();
      });
      select.setAttribute('aria-label', '分类');
      line.append(select, move(draft, index, -1), move(draft, index, 1), visibility(group));
      line.append(button('编辑', () => editGroup(false)));
      content.append(line);
      const items = group.list;
      items.forEach((item, at) => {
        const line = node('div', 'row entry');
        const name = button(label(item), () => editEngine(items, at), isVisible(item) ? 'name' : 'name off');
        line.append(name, move(items, at, -1), move(items, at, 1), visibility(item));
        content.append(line);
      });
      const actions = node('div', 'actions');
      actions.append(
        button('保存清单', () => commit(), 'primary'),
        button('添加网站', () => editEngine(items, items.length)),
        button('添加分类', () => editGroup(true)),
        button('设为默认', () => commit(true)),
        button('恢复默认', () => {
          if (!window.confirm('将当前模式的默认清单载入草稿？保存后生效。')) return;
          draft = JSON.parse(menuJSON(base.preset ?? builtInSites(profile)));
          index = 0;
          draw();
        })
      );
      content.append(actions);
    }
    draw();
  }

  // 6. 全站边缘短线。只在用户展开时创建导航，不给网页添加内边距或位移。
  function screenSize() {
    const view = window.visualViewport;
    return {
      x: view?.offsetLeft || 0, y: view?.offsetTop || 0,
      width: Math.min(view?.width || innerWidth, root.clientWidth || innerWidth),
      height: Math.min(view?.height || innerHeight, root.clientHeight || innerHeight)
    };
  }

  function refreshLayout() {
    if (bar.hidden) return;
    fitCategories();
    if (anchor) positionPopup(anchor);
  }

  const fullscreen = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);

  function setCatalog(list) {
    sites = list;
    groups = sites.filter(isVisible).map(group => ({
      ...group, list: group.list.filter(isVisible).map(item => ({ ...item, parsed: safeURL(item.url) }))
    })).filter(group => group.list.length);
    entries = groups.flatMap(g => g.list);
    enginesByHost = new Map();
    for (const item of entries) {
      const key = item.parsed.host;
      if (!enginesByHost.has(key)) enginesByHost.set(key, []);
      enginesByHost.get(key).push(item);
    }
  }

  function currentPage() {
    const page = new URL(location.href);
    return resolvePage(page, enginesByHost.get(page.host) || [], config.profile);
  }

  // 子菜单只跟随当前分类和弹层。主栏的收起计时独立，不延长子菜单的停留。
  function bindHover() {
    const menuDelay = 160, foldDelay = 650;
    let menuTimer, foldTimer;
    const expanded = () => !bar.hidden && !bar.inert;
    const cancelFold = () => clearTimeout(foldTimer);
    function cancelMenu() {
      clearTimeout(menuTimer);
      menuTimer = null;
    }
    function cancel() {
      cancelMenu();
      cancelFold();
    }
    function keyboardFocus() {
      try { return shadow.activeElement?.matches(':focus-visible'); }
      catch { return false; }
    }
    function leaveMenu() {
      if (!anchor || menuTimer != null) return;
      menuTimer = setTimeout(() => {
        menuTimer = null;
        if (keyboardFocus() && popup.contains(shadow.activeElement)) return;
        closeMenu();
      }, menuDelay);
    }
    function leavePanel() {
      leaveMenu();
      cancelFold();
      foldTimer = setTimeout(() => {
        if (expanded() && !keyboardFocus()) collapseBar();
      }, foldDelay);
    }
    // 收起后短线可能正好出现在静止的指针下，避免布局变化触发再次展开。
    handle.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' && !event.buttons) expandBar(event);
    });
    // 进入主栏空白处只保留主栏。回到分类时 showMenu 会取消子菜单的计时。
    bar.addEventListener('pointerenter', cancelFold);
    popup.addEventListener('pointerenter', cancel);
    for (const panel of [bar, popup]) {
      panel.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && expanded()) leavePanel();
      });
    }
    shadow.addEventListener('focusout', () => {
      // 等焦点转移结束，避免用方向键进入列表时提前收起。
      setTimeout(() => {
        if (!expanded() || popup.matches(':hover') || popup.contains(shadow.activeElement)) return;
        if (!shadow.activeElement && !bar.matches(':hover')) leavePanel();
        else if (anchor && !anchor.matches(':hover') && shadow.activeElement !== anchor) leaveMenu();
      }, 0);
    });
    window.addEventListener('blur', () => {
      if (expanded() && !dialog.open) collapseBar(true);
    });
    return { cancel, cancelMenu, leaveMenu };
  }

  let scrollYAtOpen = 0;
  const barOffset = () => config.mode === 'vertical' ? '-9px 0px' : '0px -7px';
  function collapseBar(immediate = false) {
    hover.cancel();
    closeMenu(immediate);
    hidePanel(bar, barOffset(), false, immediate);
    handle.hidden = fullscreen();
  }

  function expandBar(event) {
    if (dialog.open || fullscreen() || handle.hidden) return;
    hover.cancel();
    handle.hidden = true;
    if (currentURL !== location.href) {
      currentURL = location.href;
      info = currentPage();
    }
    if (!bar.childElementCount) buildBar();
    scrollYAtOpen = window.scrollY;
    bar.hidden = false;
    fitCategories();
    transition(bar, barOffset(), 150);
    if (event.type === 'click' && event.detail === 0) bar.querySelector('button')?.focus();
  }

  function render() {
    updateTheme();
    currentURL = location.href;
    info = currentPage();
    handle.className = 'handle ' + config.mode;
    collapseBar(true);
    bar.replaceChildren();
  }

  function routeChanged() {
    if (currentURL === location.href) return;
    if (dialog.open && dialog.classList.contains('search')) dialog.close();
    render();
    refreshLayout();
  }

  // 不替换 history 方法或 Node 原型。DOM 被替换时复用同一节点，并对反复移除做限流。
  let remounts = [];
  const guard = new MutationObserver(() => {
    if (host.parentNode === root) return;
    const now = performance.now();
    remounts = remounts.filter(time => now - time < 10000);
    if (remounts.length >= 3) {
      bar.hidden = handle.hidden = true;
      return;
    }
    remounts.push(now);
    root.append(host);
    refreshLayout();
  });
  guard.observe(root, { childList: true });
  function restore() {
    if (!host.isConnected) {
      root.append(host);
      render();
    }
  }

  function bindControls() {
    popup.addEventListener('keydown', e => {
      if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const items = [...popup.firstElementChild.children].map(li => li.firstElementChild);
      const offset = e.key === 'ArrowDown' ? 1 : -1;
      items[(items.indexOf(e.target) + offset + items.length) % items.length]?.focus();
    });
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) {
        dismissDialog();
      }
    });
    dialog.addEventListener('cancel', e => {
      e.preventDefault();
      dismissDialog();
    });
    dialog.addEventListener('close', () => {
      if (!dialog.open) {
        stopMotion(dialog);
        dialog.replaceChildren();
        syncSettings();
        refreshLayout();
      }
    });
    shadow.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Escape' && anchor) {
        anchor.focus();
        closeMenu();
      } else if (e.key === 'Escape' && !dialog.open && !bar.hidden) {
        collapseBar();
        handle.focus({ preventScroll: true });
      }
    });
    for (const type of ['keyup', 'keypress', 'click', 'auxclick', 'input', 'change']) {
      shadow.addEventListener(type, e => e.stopPropagation());
    }
    window.addEventListener('pointerdown', e => {
      if (!bar.hidden && e.target !== host) collapseBar();
    }, true);
    window.addEventListener('keyup', e => {
      if (!bar.hidden && e.target !== host && e.key === 'Escape') collapseBar();
    });
  }

  function bindPageEvents() {
    // 以每次展开时的位置为准，只响应网页本身的纵向滚动。
    window.addEventListener('scroll', () => {
      if (bar.hidden || bar.inert || dialog.open) return;
      if (Math.abs(window.scrollY - scrollYAtOpen) >= 100) collapseBar();
    }, {passive:true});
    function resized() { refreshLayout(); scheduleIcons(); }
    window.addEventListener('resize', resized, {passive:true});
    window.visualViewport?.addEventListener('resize', resized, {passive:true});
    window.visualViewport?.addEventListener('scroll', () => {
      if (anchor) positionPopup(anchor);
    }, {passive:true});
    document.fonts?.ready.then(refreshLayout);
    for (const type of ['fullscreenchange', 'webkitfullscreenchange']) {
      document.addEventListener(type, () => {
        if (fullscreen() && dialog.open) dialog.close();
        render();
      });
    }
    window.addEventListener('yt-navigate-finish', refreshLayout);
    for (const type of ['popstate', 'hashchange', 'yt-navigate-finish', 'pageshow']) {
      window.addEventListener(type, routeChanged);
    }
    if (window.navigation?.addEventListener) {
      window.navigation.addEventListener('currententrychange', routeChanged);
    } else {
      setInterval(() => { if (!document.hidden) routeChanged(); }, 900);
    }
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { syncSettings(); routeChanged(); }
    });
    window.addEventListener('focus', syncSettings);
    window.addEventListener('pageshow', syncSettings);
    window.addEventListener('pagehide', flushIcons);
    shadow.addEventListener('scroll', scheduleIcons, true);
  }

  // 其他标签页修改模式、外观或网站后，在重新激活时同步。编辑中的草稿不被替换。
  function syncSettings() {
    if (dialog.open || document.hidden) return;
    const previous = config.profile;
    let changed = false;
    for (const key of Object.keys(defaults)) {
      let value;
      try { value = preference(key, read(key, true)); }
      catch { continue; }
      if (config[key] !== value) { config[key] = value; changed = true; }
    }
    const fresh = loadSites(config.profile, previous === config.profile ? sites : undefined);
    if (changed || JSON.stringify(fresh) !== JSON.stringify(sites)) {
      setCatalog(fresh);
      render();
    }
  }

  // 7. 需要站点原生表单的检索与页面初始化。
  // 提交前移除一次性标记。即使浏览器拒绝修改历史记录，也要完成原生检索。
  function submitNative(button) {
    try { history.replaceState(history.state, '', location.pathname + location.search); }
    catch { /* 保留片段 */ }
    button.click();
  }

  // 网站异步加载 search_form.js。仅在原生提交处理就绪后点击，st 由网站管理。
  function enableKotobankSearch() {
    let cancel;
    function start() {
      cancel?.();
      const page = new URL(location.href);
      const params = page.searchParams;
      const word = params.get('q')?.trim();
      if (!/^\/search\/?$/.test(page.pathname) || page.hash !== '#allsearch' || !word ||
          params.has('st') || params.getAll('q').length !== 1 ||
          (params.has('t') && params.get('t') !== 'all')) return;

      const script = document.querySelector('script[src^="/js/search_form.js"],script[src^="https://kotobank.jp/js/search_form.js"]');
      let observer;
      function stop() {
        observer?.disconnect();
        script?.removeEventListener('load', submit);
        script?.removeEventListener('error', stop);
        window.removeEventListener('load', submit);
        document.removeEventListener('input', manual, true);
        document.removeEventListener('click', manual, true);
        document.removeEventListener('submit', manual, true);
        window.removeEventListener('pagehide', stop);
        cancel = null;
      }
      function manual(event) {
        if (event.isTrusted && event.target.closest?.('form')) stop();
      }
      function submit() {
        if (location.href !== page.href) return stop();
        const bottom = document.querySelector('#searchAreaWordBottom form');
        for (const form of bottom ? [bottom] : Array.from(document.forms).reverse()) {
          if (form.method !== 'get' || form.action !== page.origin + '/search') continue;
          const input = form.querySelector('input[name="q"]');
          const button = form.querySelector('input[type="submit"],button[type="submit"]');
          if (!input || input.form !== form || !button || button.form !== form ||
              button.hasAttribute('formaction') || button.hasAttribute('formmethod')) continue;
          const type = form.querySelector('select[name="t"]');
          if (input.disabled || button.disabled || !input.value.trim() ||
              !form.querySelector('input[type="hidden"][name="st"]')?.value) break;
          if (input.value.trim() !== word || (type && type.value !== 'all')) return stop();
          stop();
          return submitNative(button);
        }
        // 表单或隐藏字段尚未就绪，只在相关 DOM 变化后重试。
        if (!observer) {
          observer = new MutationObserver(submit);
          observer.observe(root, { childList: true, subtree: true,
            attributeFilter: ['value', 'disabled', 'name', 'type', 'action', 'method'] });
        }
      }
      cancel = stop;
      window.addEventListener('pagehide', stop);
      document.addEventListener('input', manual, true);
      document.addEventListener('click', manual, true);
      document.addEventListener('submit', manual, true);
      // 异步脚本可能晚于 DOMContentLoaded，也可能在全搜注入前就已执行。
      if (document.readyState === 'complete') submit();
      else {
        script?.addEventListener('load', submit);
        script?.addEventListener('error', stop);
        window.addEventListener('load', submit);
      }
    }
    window.addEventListener('hashchange', start);
    start();
  }

  // 北大法宝使用首页原生检索。只在带全搜片段时监听表单，不等图片等资源。
  function enablePkuSearch() {
    let stop;
    let lastField, lastValue;
    function start() {
      stop?.();
      const url = location.href;
      if (location.pathname !== '/' || !/^#allsearch=[^&]+$/.test(location.hash)) return;
      const keyword = new URLSearchParams(location.hash.slice(1)).get('allsearch')?.trim();
      if (!keyword || keyword.length > 1000) return;

      let timer, filled;
      const observer = new MutationObserver(schedule);
      function cancel() {
        observer.disconnect();
        clearTimeout(timer);
        window.removeEventListener('load', schedule);
        window.removeEventListener('pagehide', cancel);
        document.removeEventListener('DOMContentLoaded', schedule);
        document.removeEventListener('input', userAction, true);
        document.removeEventListener('click', userAction, true);
        stop = null;
      }
      function userAction(e) {
        if (e.isTrusted && e.target.closest?.(e.type === 'click' ? '#btnSearch' : '#txtSearch')) cancel();
      }
      function schedule() {
        // 合并同一轮页面更新，等站点的就绪回调执行完再触发检索。
        if (stop && timer == null && document.readyState !== 'loading') timer = setTimeout(fill, 0);
      }
      function ready(el) {
        return el && !el.matches(':disabled, [aria-disabled=true], [hidden]') &&
          el.offsetWidth && el.offsetHeight && getComputedStyle(el).visibility === 'visible';
      }
      function fill() {
        timer = null;
        if (location.href !== url) return cancel();
        const field = document.querySelector('input#txtSearch');
        const button = document.querySelector('#btnSearch');
        if (!ready(field) || field.readOnly || !button) return;
        if (field.value && field.value !== keyword && !(field === lastField && field.value === lastValue)) {
          cancel();
          message('检索框已有其他内容。');
          return;
        }
        if (filled !== field) {
          filled = lastField = field;
          lastValue = keyword;
          field.value = keyword;
          field.dispatchEvent(new Event('input', { bubbles: true }));
          field.dispatchEvent(new Event('change', { bubbles: true }));
          // 给异步启用按钮、替换控件的站点回调一次执行机会。
          schedule();
          return;
        }
        if (location.href !== url || field.value !== keyword) return cancel();
        if (!field.isConnected || !button.isConnected || !ready(button)) return;
        cancel();
        submitNative(button);
      }

      stop = cancel;
      window.addEventListener('pagehide', cancel, { once: true });
      document.addEventListener('input', userAction, true);
      document.addEventListener('click', userAction, true);
      window.addEventListener('load', schedule, { once: true });
      document.addEventListener('DOMContentLoaded', schedule, { once: true });
      observer.observe(root, { childList: true, subtree: true, attributes: true,
        attributeFilter: ['id', 'class', 'style', 'hidden', 'disabled', 'readonly', 'aria-disabled'] });
      if (document.readyState !== 'loading') fill();
    }
    window.addEventListener('hashchange', start);
    start();
  }

  function initialize() {
    setCatalog(loadSites());
    bindControls();
    bindPageEvents();
    if (dictionaryHosts.get(location.hostname)?.some(site => site.lang === 'de')) {
      document.addEventListener('submit', rememberSearch, true);
      document.addEventListener('keydown', rememberSearch, true);
      document.addEventListener('click', rememberSearch, true);
    }
    render();
    if (location.origin === 'https://kotobank.jp') enableKotobankSearch();
    if (location.origin === 'https://www.pkulaw.com') enablePkuSearch();
    if (typeof GM_registerMenuCommand === 'function') {
      GM_registerMenuCommand('全搜 · 打开搜索', () => { restore(); openSearch(pageWord(info)); });
      GM_registerMenuCommand('全搜 · 设置', () => { restore(); openSettings(); });
      GM_registerMenuCommand('全搜 · 导出网站清单 TXT', exportPopClip);
    }
  }

  const hover = bindHover();
  initialize();

  // 内置站点的 WebP 预览，仅在需要显示时解码。末尾集中存放，避免与检索逻辑混杂。
  function bundledIcons() {
    const map = new Map([
      ['www.google.com', 'UklGRiIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSAUBAAANgKLtn+LmF4aS2gOUuYETlFky+qwqt4qZSW11x5dGBo6Q0SEdWSa5NP8bRMQEwGL5cGeoqgxvBRHnb7Bfvz4Iw/LKUFcnP8rYCO72w3JgcplvfFupY7Dtnh+dzppFbyGzVVPTRnW3kKswNasruYdsRZv+BrAD+a0jm0B9PwEWnrNYB6V7+ahigASTL0OgDbZ3EqEzRBWqoqoqo6oA+Vs50WuhkigvQkQi3kUU550Bkq/UG58kYcDRspvg/wLI8HmCcwDYHG2RJh50X9N3iqRiDIZZlSlSinMwTataqwQRg8Xs9MiC28b/+QMsf28+L08GLXyxC9jOHr20d4aqKvCaF/EULAIAVlA4IPYBAADwCgCdASogACAAPl0mkEUjoiGYDAYAOAXEtgBWF+F8l4sN2OAB+ANEB+u285dQB6AHlW/s78HPlAXIBBAcn7ne+ldQATDzv38s9koaJxVl5uC2+CgyM7W3CYwzWWIr+AAA/v9BmoENwoynNantA5sESuBs60nctriiuof1I26AzBqoRQJKIMp4Xx/hvf7SPuCacj0ZtM5alCQ+i0nOVPMZrLPVHPzaa2Nvf/xi/9AFl73Kqd6HkrAU142Zr6pcxo/2r3GBV0Tkb05fWnF7YyYfuEVdutzktX8ISrTa9rbXxL+Z8H5s+JaA85L3hOzIZLm1QU5FKD2kdEfLJ9t/p+t3/8Fs//ss4P/E+7t8Xu9DYlDfUWBzW3DDXEBCkXP8jpLvg460PHwzl7/UZAfw18Z/Z4LOyX7Ramr8h1n6JGNotD5rbk0jJdgIIdZdHVtbf9EIDvzFCT/jn+vmxoyHw29IISZjXvYiAlqOFlnkvsBatbakbHz2gPaH/Fvit/yodeEN29o4pMXHHT1vuIywzy9ILUCwP9pCYrIef5XW9J0ye9z4Wjs0sjJpXVcTSefFXie+UYwMjSI/Nv0E0K/JJ5M9Ugi9f0de4CrtXOHO5N3wJn4JKqyx3OMhuPkNOqTvwbu8JGpOPtl/ze0j9XYfHZ8H7xqNAAAA'],
      ['www.bing.com', 'UklGRqwBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSKAAAAABd2CQbeTgjWBn8GfyERFp94hccXAb27aq3I+7Q0hMZBHZHyr48ypAOrCcErSQX8IvBXc5TVzue2ge0f8JoP84engVrR4AlDQyd+ZZUhduvn5BSNoiSKRgS5cJEdF1LN1stltKSLENNMpsrfGw2c6TTi67TKQdAkQtVKU+Jv7GFTEpcwN3JBqwKwISLW7LpoKj8fSAgIGCY0AHmKi2yY8GVlA4IOYAAACwBwCdASogACAAPmEsk0akIqGhKAgAgAwJbACdMoR/EL8iBkgcADxAOkB4gHUA82b+q9YB6AHld+xF5QAViV8RaRGAGuAAAP74vz//Un//1Gt//1CKGe+u6OSP3loMfX/Jtk7FyB0UmanQp4ds5EDX4zL3/4NjSct1xELSZX+/AXH/CB0X59btqL8d7ccoPChebIR6ncweZmYOmvSkt/0zijJpF3SwBhq+nPdhIdq2Lsya26KQ1K2UXMVmW9hUzL0CALrv+mmFhRHcSFEEIWoVrknXLIp/XJHArvQSuaY7q4imYagAAA=='],
      ['search.yahoo.com', 'UklGRuQBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IMYBAADQCgCdASogACAAPmEqkUYkIqGhKAqogAwJbACdMoRwN5X+M3McuF+A2wHiZ+hn6gN4z9ADywPY78oygK8mKuUOe1zT/O//E9Uf/Q8CAtbW+vC1keTtGz9z1Oldj3KfAAD+/m09fpMXf4ef9v6AuL3UVqd3A0JmhFLH5F1mlP63wjalVL9UC1Tlsst8ai4DD+e19bT9MehlnjhF/r6etl/EUK/d/+lwaXBlxtdu263/OkcD/4oH8R+c904MSX/8zHlkP7MNs86ahQ7mTpcaVPpW9IFCjxv7Ok2HU3/QrJ/bKsC89KTafIBhUmcmbcdHhJ3HHcuKFm3VNyx/1/MsjrZ37Z7kg53a+YjHfj0DluYLgx/T2zatMjZCuT257Qh8RjTY7XLuZEF1QzlWQCtNDvvAHSCRzfQQmS6bBG0v+NPCgsr27E/nYwvyjyDO6zp5/grCuD43Mo/5AGrWXIeZJTR4HEG71IsNf7ySPhP7roR8YOjf50y6b90D4j/RPytfa7+7fcPjtfQ6VLfe/sNHf3A/ZifNO62R1jWrhfttD3oMZmwexK8+zrSlc52FTJfYAM0PvMPfKykXs34H6nKnSXOHRxFkAAAA'],
      ['duckduckgo.com', 'UklGRqADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSK8AAAABZ2CQbeTYHcHX5D4iIvj1OgBubVvLootL7E4EPZCRO7EWoKlFNOFO6rnb6Otq/u+9NR1E9F9h2jaM0vkKACDR/z21HFCT/yUiopgiR0qcGpEf1UYPAGtiEue3shbExge8eQVESIi+KTHfJf6XJPkp6X5LJr+SE/078vMtmXxJui9J8igJVCSWiESPD14VWPLsQOSHs9EDWHPiALPUDVRULmjT0zhFoSYx+D21HH8NAFZQOCDKAgAAcBAAnQEqIAAgAD5RIotFI6IhG/QAOAUEtgBOmUI9P8d/GD8ZufNcN4E4l9LHKS+YB6gPMB+kv7AdgD9Gv059gDgAPKi/Y/4I/8V/wvSFwARpFnW9k3wjFz8ZnHt0HgBpApkfjT+ovYI6In7SewA0wM6HUH9KJ+tpU5SS0hBTzsyzsFaaZ6snSr6VYAAA/u1YUi343R8UPaI/6Y/xut7BSLlnyFmQvfXTKYebbqFpBd7m300+Ib2FhxsXWDZ3byIX5jdYMpL3p3+/6sS3/XnkIvVMCOsldPXOv/ksd/P4cc2K+MT4s77B0hcOjUzSCPv4Gm+v/7dssxTDSZ47v6U1yc7b8VD+zf/2msE1TKKMp2LkreNZXFYH+//dZbXltaa1bz2U5vRVPSdjLkTJx//Q7tfd6/C9yoA9P8C2cSKC1UYGW2GDnyCFSvV7otneMF32JvgmFA7in2Q81128128fuJvvfcf0tkjzsYZfMK1RMHhOUIe5sT0g5b1CEV4odhnkZFOi4ae1SJd5m4pScisPoqdZXFoPZcNI1yiFf4nXqk0nIs9KsEgYgbDoOieBh4yKJzPu1SXK6ESVACgZ68ANbaSt+Ld1PzNLN4ao4kJrJjMePDta69ttxF37ftKc3P9wgR4R+YXFiFC4uX9CGP2aMrq3M3QKrhAh8Ugaufets8lS+k/VShb7LE2hksNp6rAeaDp1W4NjbDXsxGQ//p5OUBXi6naLrda0URkKGqkGVVwTMePobDEG/xKn133YFQZKEiD1cVg8Ap5QRSb9O2PY3W2nXvi2f/s8F7xwuOderjd6oQ9EplsxmJzKGhq40w1R3zWvNF917sr8ZttwaXmhATPjTguX3VG5NYgTK2V4fEYog00F0gPjFUud51g0Mo/xSngsa5pKfDmg/MKaMiylJB7zMjg4b7CIL/6CHTzi16TpP4XZnw4KAAAA'],
      ['www.baidu.com', 'UklGRjIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSD8AAAABL0AmbVNZdTi/+8dsRETwzkBNJLmNE4EIIDIQAAcEEn88+tZlRP8nYK+olkARfBXhhLT4/RPSKsKEvL10EgAAVlA4IMwCAAAQEQCdASogACAAPmEokEUkIqGUBqhABgS2AE6ZQjqD138Sale7AeYD9Vd1V9ID2M/QA/Wb0tP2O+Cf9z/SFuwKp89Vyw/1i+o7ZX5Fv7Rkn30D/HfZnqzPGDQnftA+KPNj87/8D+4fAN+qP+q9SXogGvAeCqMEgfKnSYAJN0+w+Pn07gDv8Gb22fYjrQ0RXugAAP7/+SCNx+JQ/9Ns5ChNvCVZuNIr/ltSj4OteQf1Y3JisuK/y5Nq1TsOmGP8pDgLT035z41gmZrGwnbKv/zTFuH/tmH0InXl+P8rmeQCf+eX9Cd8hJOBUYCMYP3UnR51UdXjDdTbJ1sBk7zkb5r4q/+Msya4qX/c/uw6ZpCkqSMCaVl/dbT/OSsDGxrb/8NbfzkfKiffL+9ML/MgVeVdOMPkdazDkdknJ+fy+VzbIjcw523MPjVcdg0qKYciWjWcJMc1xi19xdFOZbQu5ZVtT+nq3uNy6Jlv4G4nn+etxT5d3R/jlHoCAPEg+KYzmP+v89VB2JBPvw/yvQnNB9OsnFZlYsQyx5TU3/C7WP6tffxx0I/YhW2/uwoP5SWuuKt1/69lfe9kHatCR5T0UckMdLdNv73M8/Lr8E6aOSC/z3FLI8NEKhf/lWx9ckLKJVr6vIuOp/vm9Wvm1zJieOt3T+5hLBL4lMH4BQCtGOoANrT6Ktc519/PvrMADXXmXf1xKy10LAFEXC/Qn4AK9PwrHYIgmqvYZK1AMwmiYb95cSrNbF4snJQ6Ta7uZyy9ugAdDdvIOCo6WtQ883BepGm+vJcbtNnS+cX1/5b/8d3/qycE/+Yzaos5DEvEDc+f5TLOb3gusSaNAp4betcGXAH5mGN9OBcuEG2C2FhaANGX7NctbrSaLSnepOQ1kOZfOxZnfD4od6Nbv3LsDLzmjldwP5hV5E1j4yK+z8gl6nWSQX2dSYbUYMocuhSIAA=='],
      ['so.qq.com', 'UklGRggDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSAsBAAANgKpt29rm7ZjZt3Vjni67zZYPYMxMNnGpj07lmHlHkFaON8nMjP//f2cQERMAxuw6e7kp/fPuILI6cwX+wn4XfhvSzOUO54K8xZEqWcCc5O1eHHlgydfAHdfqDez8VxOCyCK1Sf8rPwSxeeHG3V+pGkTnqf5HABLEF7tHgUILAdpmd9EPyvhuKcdJAu9sLWhTbHYi2MqpKkxUxnSqnE8DEe7SiM4PzERHkXIifdVBtDbjTCK537xa8JJogNwdR/CiAFuLrQQKAIx4i4RFx349BNQ8Qcf1+HOnKZwn5DiIf/VGtVhAtB6Mu353WzzHizIO5sfR2S5fCsO9poB7V56x2SqMOTg/0tc2wQgAVlA4INYBAAAQCwCdASogACAAPl0mjkUjoiEYBgA4BcS2AE6Zapgb1z8cqnD3Z9IDwVepf5gP1m3TnrAPQA8pH9wPg68nUwAWDN6hmcrUA/Uv/X9c9ilLVSFWxcOh0H/ya5igcBgt0d/AAP7e6IqssGEvAyDWej1YzurT+n+F/REyugHJXFvM9YnsMN/g9Pe365iHINxC3Ro4hJCH9Vr0p9PX7/h29o9/j2j67nS/+1eiPHoZgEWJiCipeP+/LPF8CvR8t3umnxv/2v/oBIeHyOsZYKXb/I7lWndKXvk/hmVT/Ws/MZUjif/jh//yK9JyMLi9Zfv/TPz9mr9TcJypV1r2po1c4m6wjuVkfaot4mq2H+R/Ps953+3+gYCRxw/0W7WRTCH7mHAxcua0xs3lAlEj+9Qed51HkOMGeFcUc+KX+bQPaeRnoKoj6u71+iP+Q5sOa4VLPatTZWlHTFZ42yL0BGpwbQwqlnEcy/bDDZglRnpFWhxei8nmARw1x7I97RIwz9qLMzfCZ0gC0/DP63fXAhiVFyw6p9cUcfP86vzlDblKeVxeKfb/YN7deWRuhz5IXsCvm6trqfFY7LiWmllZw0u+nMoux/UA6Y6MdiZCFP5q8AtzULyCQZJAAA=='],
      ['pansoo.net', 'UklGRiAEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHoCAAABkHbbtunI2neclO1q27Zt27Zt27Zt27Ztd5eN+O0P79ZLR8QEQKExR/WOk5atmNG9bn5P/EdNg+OfEu0k6Uj5frGX0RVdyS0WKnZcqWlSNuSHRFfj1xkUeC8iLU+vZ8reH7/6MUUiyTPhWS3MoH1SRMRdWXujd/YGR2S2MyaBbggZ1R5APwfJupC3fSuR3OouK/GD9nY6AKabCtT5z0hkcgMAms2SeRyEzTPI0ZFeKgDI9YTkM0+gvoUPQ0XFo8jUD5cGagCoyqaT0kSYjtPZH0LdOieFVwsBwHgbedc/xye+NYm6Wih2vMoLIN9XMqp0jSTnBAhDH9H8fO+W81FO8oI3YDpKWtt2sac1EPU1p40N1ao8qr4m46sBGEhy8VRGlxLkiOFBd3V4HiPqpFOaDKA0yRPr+SufzG03WR5lNi+fBNUG8ioAI8lbG/gzr6x6LNOAvlV8r2jQm/wDQEvy2Vz+LQJAc91JsxptJtQ9rcJg8gOAEJKnezoTqwGa4STZSuU1bfvJeoYbpDk/UMdsMa+tm2LvDuR+J7sdAqg9s0+ykzzqAb8WrVpkz/eN59SYaJc5jlYIDcgzKokk42tC6HGe1hqIo1CKffHgu4Vy6aYInWw87XnJIXBxlEagP8jkZrknrF69YceOnXvE+6JIvsslQNk//FVSDRdDlr6z2MaJ9NPIN6VcgTZnr0+JZQXAdgv/tfBSZqq+uEb26UOz8N9JppyvoVZQcG+cM2G+Tp8FVPNjSOuZjpVz58iRo1TLDelk6pEAKDVUOesgbfE/vn//Hm0mpbdNPeGiofeln2kSSUqZUfemeOM/ehZs0HvjsWP7hjcr5Q+FVlA4IIABAABwCQCdASogACAAPl0kjUUjoiEYBgA4BcS2AE6ZQjgb1X8AOWF3CMHeqqcB4lvSA8xu6Af2P+wdY16AHlYfuH8Ef7OekyTK3kh9SAB+/3MdgLFJYAAA50Yt3KX/c0JIu+8v10fQtc8AwNamb1LTsu6BjdmkYv7yJLdP+Ef+e5S2OSZx8IvyhApgdNwctkIVSGOoQGM8SyR0s7EPjYNsCcd4LL1aJv6Irh79m6ftFgZ7YOOE+O7zDTot87VGdey10ONWkUvcMWnTkxBcQc/b50if2312xbUOrhC4/UqMFmnnOCvbj2geSO3ZyZ0POAzKvlOvzVnIHX+IhcLp5+DUFqNqjAwS7zbxlqMzJkolso5RRQoM1RwTazSY295LYIGuhKO5dK5Bfn9XNQvuQXE6JxfH3/5z2cTrtNh1AZ96EfwB4g04Gyb8Ryk3FXJNnvWzCxw4q/kHxI2tRkFhGYK//Dxt71l8MopPoCnBdBpoiu5Cjz73XfeBmZzCJQi6oSdAAAA='],
      ['www.bqg293.xyz', 'UklGRhoEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSOwBAAANuS5E9D8gsbb2tGG+/xfaTlJmZp6o83WVdgRm5gZsx5Zl/YWARoiYgAlA2PmWG5544oknbrgF8pJS5YUHLOMea+GbUsUyFKXRCHqFHQipHPXWWgGsUu+HoxKtZFnfDFZWjthCSKXQe2mpUwEhDlkSnUDMNVglCJxtSumIl17plOC/K774Kjrit59qxx1FOhuIUvLWnqlFEwAQtSyrcMzgAwfAUgzYqCilw555JvIAAAbgedZxEQBAYIEAAKYVvNpjNcWDzVGHEQ8ABGkFDgBoWmnmqY8UA3aAjSRZWpoBxXC8uVbNsWD/Xk05yAPDKRRWvjtIg4xB7YCDIs+amJvrHaZBzonTRi2lREorC1MMss6c5P3gnfDEG8kBDPL2WtZxoxMWfmEEMke1qRN++41NEBCEiP0EESRqJb8YHhAAAfsTEEnUiR4xSt7MoJdkgKQXFAqjh+4zpioLwJL9EtFbKjW08wYrByUCEtifCSDWRHJBpxEIEbEMoCwIr9SbMpzRQo9BRpI4h7HGaIIo0RzJIsBhowQARgIIZE4AGAjBBGQWAAxAKYgBYSwHYyzoaGA4ZG2CQEYiNOe3FQeYJiIGeYmifJcAMSCArAIUK/kmgWBJtCItB0BQYw0DghGUCOQd1NhEAsAI5E6YIABWUDggCAIAADAMAJ0BKiAAIAA+VSCMRSOiIRv0ADgFRLYATplCOBvGvxy5M/VxsM4E5S5wHic9IDzAfsBkl/oAdKv+4non4AJmf4G+AFHO+B3YWJGVo2rQ1zWER7GNTzdKsKvu+YSrW8w4VxjOkB9VwjAA/v/roJXfOPjKQK/5sSfdP/E6cLP+IN/h+89HVTdlKDTh9jKAxma4cxC0B1+Uuzl1WPno79/tFGc/6qEYoLBtrcq+w3cfz/ieJVs9woyOYwvK/sZ7CDOPQsL0yn/Fyz//86KtBOkGO+VDEB++LXVvtB/O9CJy9DyzwaM8XTWoF5gP0rD6YUQ4Psf9x9PH1A/r+h8l/HJk1n53A1p9dGL9K5KPR6qf9JFBZZphtxSFUVZTO7zFVDGlXzvkycVxS8OpfwAmPyGZQqhPuH/YRKRvQtsdQI3Drzv98FAfP7mjurSu+d3KDpPUdzAhS791VquvbAfaksjH/YaBmi9UV2FE7ab4hddVLkzHXvYNO9eJsKOXhhj6kVUd66CXkJnFHw3rcNpF4M8g6v0yh6ufqHxEvZ2+VkichEfjrZ/z0sHXMsD43aGWYN77fTaCmoqHkkji3coyx0DBaeeDzzt9ry+4i0mQb1vEyTFWlejQg3m1ZgZMCqkTewU/EeXLqHCbRNP6a+5ROcJuDjHnYl0KPzu06bnMwW1capL3rDufAAA='],
      ['baozimh.org', 'UklGRjYCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSKwAAAANgFzbsqLqVOHw5mhEBNEJICF4BpYAQXREPWJsXwuHQscRMQEA5XoQbt+tkiWnuW4TXCCefENubPhqaETS+6Zr+GtLJuUm99QornPfBuFOAZH76I4P0/Re9/9P3SuDu+mZa01vuL9eY39ZQG+5WtM475AzsENcbv3N3CZXCJDhVe52eheTFeEuKxIad0lYxpHewRYwkZa62XwH3z2JGkEdbJUsdgDfkxh2DsJZVlA4IGQBAABwCACdASogACAAPl0kkEUjoiIYBgA4BcS2AE6ZQj0/ZnGANsBdgG8SfuB6Mv//Kgr4qfk7/QDCQciOdKrBepr9O4c2Nmt2frTyeI2AAP73AKDv6dyvNzI/4P7ypEwv3v+WZ/D1CARbsXWFPf/vyKLqI9wbR+HKfDlP5uhv1RRiIan/8mi4KgbCMI9MyGmAeOxtfmmoF4svlK/LSVcq+o85sCRL7X/3X81suqHesSA7ZfMakvL70BL9QUGXzNKeA767d/64Y+/83H/9mpT0qn/FO825FfrePC+9UV1WX+7zV8//2n5Ux9ubIdTl8eqf96ttKz/pzMH0MMAWXiPCWt/Xif/EB/eH5NbkjWnt4+/Z4CLfnI5EoKnvf5c9kmeb+JO/IHslfSDawXWfz4r/9/6D6cTsgCc/XCcO5en+e7StuvldxiBIGtVt/MB/EzM8rABzy6lC4/9+hHxyavNZwzPr6JuAAA=='],
      ['www.xn--kivn76b41nnhi.com', 'UklGRmoDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGEBAAANkGtr27FH96fYtm0blW22tk8grZMqY9uezkZl2zY/DD48K0cQEROARc05e9nj45NXIpFZdl2Q/BNm/P0dR75RBI854X9Tt9Syb5NXjKUMQ6dFSe3CESNhg9Af0bf8kj6LMRgNbZn+oCvP3BDyzPfq4WthXKjd/V2HhxcBYj881OH9k8LB5oEOV4nC1P6FClefK18HaWsCe3KzCKdOsKDNjIHLkld4d7xEIALEgybA7wnLboFIXPIGAL5OOHTzJNLCc6h+XVvpTvJ2JzQtFJCa8581nL7TmFm/1nCVaQTHFxruIHZ/vlgYNyq3N6KKqT2Vy6cfKhYWVA6/vqjY8FR2ykcVTvlPfv7Z3Vbl8zNLdw4Ay0gqTx9kAl+X7JccBnIZ4MzUa7agxxo4aQnVH+PuUa8OmgJXl/tlMWduAp833Cpyv/wEmvfmb/H4/9macwr+/314x2sWOuVf0PwFTUmEKgBWUDgg4gEAAHAJAJ0BKiAAIAA+YSaRRSQiIZgMBgBABgS2AGFZQjgIMA3jP9gHIh3Zt6yxbxAaQKZV4682DdM2viY9tBEyLRFYkg8rt3gKLQgZ5DCC1FS1LtwWOAD+8dA/3ivurazfjhnp9vDj+3TOfI/dzY47m3BtV/jF22tnx8Igi/AYCKS4Znpp/QWQxXiv/Lh1FPNJ1uV/ukOe2hJ1yb+a/5uMF3A+i1XID8WjQHe62p1OC1rDZp9V1J7usGX/oB3P9MIk+cf/SY7nPi9VzKY35/OaQvjfM2v/y5P/LnrhdGx/8PqJ4fsNqv1qs2klo3rS3X8vfVTZ2/M0lj/a24fai1R69Jm/1PA6feXs+narhXYN7D2DiGkgGTG1qj3Ym9aL7Vn8rGE8PzOhGntpc4FMUSMLr8MzTxo9yj10KyX92v/4JPWB/w7Mb6j9SM4yzwmyntAxj17SkeS5VeWgQTA3a8+tcc/9iS96VtDsoRg79Z5Aq7GHOLXH1fkOY4ya3BWXskY8TnG0R0jFlBZKDFx29lLvrJFkVTaZksa589+hhgqMcc8O8iI7QBM38/rvGDFeo/Ym0WPNX1l5tY7Lmyash+hx8ZE40oaF/tv5/sQff3tdKYEtxTh0DTrGKp7axIjuu64vAAAA'],
      ['www2.ikanbot.com', 'UklGRj4DAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSPECAAANuTJE9D9Ay7YdRXJ1paCEzm5nmRm//On5z8KPmaEhM4sSIiMksz2EiAmYAIRPDILnXvjG1772jReeCwL4oovVz35E4KWXlCLwZZkgLAPIGBHsyyQChGMYloAEvmwmMrDAcJIIPpUAEwDqPYMQJhJnZTlKvKcABCEEiBDwPgMiRJYI+CgRAozH/mRkCSgC78+igATBYvEBolgkyGN/slYZgQ8vZgVmFT4ChGQJy2YzZ88JBAMAYgXRpDZzFAEAJgKn4Rxlk52S5TmGIESpwMmYkRgeKEKE4Xiet/e3+xzLS5zMIAmIxCKJAsPJDJUQ4a2cgPzpCVXwkoKxIiITjgUAicdAqUyQRXYiIMorCchgFHkM1GrPA6d0MAIBJ6JRJtSqIMCqbICajEqeUduaeeJUcHTAJo0zbC9bTQwCzCqprd5tSh141jXkaGtnL9orVMhRcMtoK4oMYimS9F677abJiFhnrumQg61ztaC2s3XXDQeLWcKUYx2MFrdYdy0WO4PaKYcJcV1rUEtgUCncNRsxZcCoc9sd94xmWWdr7xbLW6mNVy71xOLoP3fcUTgAxpJaRUyiKCi0GqueQU555/7TcGonlDAKrKEgU8yZ7CTJCeJUOsJzmJWMamdKBjByVDAykmXMcNTeXsMLgksDp1SpiI41aTWORtleKchACAhIcG7rTMPzehdqQamiOg470RrtwCoIMmBkstpoVQarTq8XXVqoo4PHkmjSuwSD2V0HJUMZxs7Ea5U2OtDb6tynDNh74oWdveiI/eC2W7ZGQAhMoBN4gcNaEC1GbHWwQyATVqPitYgiwIhBev9oVByvtjGZRKMo2/vZqYw5DWujAxkRpYITGc5MCbY48iyLBFbBWgFjkbUwkkEjKwUZEUQIlUUz5hQsZhje0chQUUIgY9Z/WqLEgkQJAKWIIIwpACAChIpW54zkXMuwClEkiBKEZAyUQUARpZQSOyvPcu76xQIMhxAgijBQQACEIgQAmFdQ1gwAVlA4ICYAAADQAgCdASogACAAPmEuk0ckIqGhKAgAgAwJaQAAPaOgAP78XNAAAA=='],
      ['www.youtube.com', 'UklGRoICAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSDwBAAANuS5E9D8A2bbd1M21rGiFmcal//8ennIb8HrxcmSFoTSPmIAJQPgHHYeQLGNMqUNKMZZlhDjOHsJYAqwsgiOiMsgSxggACOGVFAKAaAKOLAMAAYWJkkCAqBPiWSBEFJWVHVEWRUKYCSHq6oB8mSJ1AGVwrIoUZEmbmZqDugL5EMHJKgLIkr6+nkdGLXwScO7CO+hjakGVfYPoS9iKgW9cMSvfF3jiO4wygQffA/9/0OJl2fmMIYEnEvgGxdiKWfmGFbPyfWphqaWvUDhPoQB9Si3MOH3v4EzvLvRN1AH50EJElnmeMSsr+5RiLMvIjZaSoC4gX26NjSXgCaUMHIjKIEvGxkoCAFGXLZEAIAngyDIAEFDxJAMAAcaoQIgkYYyQA2VRJJzEwF6HMOGBJwhxYH80AZDAYQd2PfilVlA4ICABAABQCgCdASogACAAPmEsk0akIqGhKAgAgAwJbACdOUFSfhn9N/CXkDNjzIOsB/YPxm1AHiMf5n/Ae+3zsHWAegB5W/+A9yD9o/1j9kAIpYclzjRJVJazFjYRrA4AAP76WmdpDvlOf2c/91OmRaDQPzBv+H+4yaT9TI2qbMwRxv+vxf/Ppd/5ViGcKAaqyBn9PJF6ebKd7SP7bBejMptpAI6sHTqm/ENhEGtmwXiT6qckJdOQEsVl8x+Wjc8FS0CWpeD8uGLcLe5yvC7RoIYYnN12ynSA52/h1bm8ZP5Hgjfjo9p8tOX+bf70rj3t5DBjs/8mpALweCmxVGXm1gfgUOFgj2wroPb1Oxo6CPmFFF3iQL8CU2UpZasS0bpTfeXDAAA='],
      ['search.bilibili.com', 'UklGRmQCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCEBAAANgLJt2/LknvtWra0J7hAhubvD9C/g/hv8bbg1tkYczS0RJxV3h1eQHhEM3LZtpO7eUn2/wM8U+WzRlu+CinG6YNPzRKFZjvyO+gtaWwaKn+YpyADk9b9XSvtyGFo3Z8/7rA3n1BY+ox3zobz/s/Y1ntPa2PcdZaAx4atBXtD0ofrdQXa0OPkA2Da4w9QnNOZURZQbQnmnjFf5BX9IcnYTgJA7xoWFFAJNaQDcnHfE+giQqvw0AG+1ACr8WCkkcIfoDkwIMOamO7BTAiwxhgN/EQgpTndg4xl7HqA7sAm6GQ7/qDwoBUI2A7jaSQNm++Jc2EYAHC02AkXEzL9enMpJFrp+sH1fNZ4iwH43EKnKbXHouLg+nQt/eXhi7vT693IHAFZQOCAcAQAAsAgAnQEqIAAgAD5hJo9FJCIhGAQAQAYEtgBOmUI6S8A4hDYMwC6XPyO0GbgD9YP8B/Zvf/6QD/Peib/SfYA54/9s/gX/cT0YP/+CHvD+AP7cUf+lF5CwGJsSPYJSOfUTozGclPMesnCH/T//O9tZjedRB33oSFHkiCu/DmjPxi+ZBaBD513v7u7Y85KJ9oNUoS4C2uy0gFE9YJTLHHxOxBtQvUm+D1l1AVT5Oyedx7ifNxhU785igBKnf/+q/tApdnWYDAygUQcdVCDqp/7fR///lBV9vflzZjziVbQ3oCHxR6bx/x+cQl2q//ytdO4AgTIICKZbF7qZf+HjPfaRhlfFxK8skW5zgL4J8kenLZYjMqwOPuReFPkAAAA='],
      ['www.acfun.cn', 'UklGRlgCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSFYAAAABZ6AgbQPGv+nuioiI1IMEYFXbNiAkEGHW1UCGl0EDXoNHAx000EEDva7f+Yzo/wSc0el5lzbatiTQWeAdHVEC91V9sf+pvFR4LkIS6CxLG237jE7PC1ZQOCDcAQAAkAsAnQEqIAAgAD5hJpBFJCIhmAwGAEAGBLYATplCOBvFvwv5NzWgwC64/w/SA8TnpAfqr6gOgB6AH9V/gHWAegB5YHsi+UU8f983bN6yGRc3VzZ345M4gJNTRRUTLRJNXFxp52AA/vQWdyj/YYDzRNcVIy2cZbytKuxe9cH63mydc9++8rcfgl4soAu7923UiFu+w3loZD/e9+HdrYnPEA+W5B746Zgn/61yeb+GKHMi4U1SGIOMzkvEfP8o0MDonV/+xOpKHG2cI4hzzAfrz/s5YuUzLb8WKM8fmilZiz9VVHQyGnQnitUh7uSnKDu+zU6IoIUsciC26uQgcvq3duZvesQDBasSmVSqGeapxpt+ZIglSrvx0toOZNnYna0r114t5+QYR2Y3BQhsxqY23x4fHf+0R/b3ycnG9zlevM/9vhsu65qRREqgLqHMvrPfJSwqvreja5X5zwIP/VbL/GEIzQAiAW4n3UOWfjmwX6N5eoPu7ll8hbfWBmnyqqokf7CDPS2jeBfxYojQdybkepnD8md+UrzM7PuPG4NFHfTLE0FhTbpA/gdTzKwJM0ID4iBs4/4ZR1RmbTwJztrpQ1Zub3H5dVPJD/7ZVKxDTdGX2/qY8McLzekyAAA='],
      ['www.nicovideo.jp', 'UklGRpwBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSIwAAAABX0CQbRu6wYuwiIg9SQJGtW0r+VLgRxBg7gloAB2sAQl87g2ggKVj8W3IMKL/Ctu2Qdox/gEMSHwLqh/QukC6B1VoQeLHjQhxV1x923Iox3L4xvL5IAiC9Nqi74EFad22bTvfR/c9KJB7PkoO+H+AjnvXSpz3EpFkiQKJ6eJAQDMERIqzhEMR4qyWAFZQOCDqAAAAcAUAnQEqIAAgAD5hJpBFJCIhmAQAQAYEtIACiARy1r7T4CayPEV5VQ6xigw3njrpPty0AAD+/wi7PW8vHyn2ineCf/ibn/+umTIf/zuA0Yv+lf2d5od/VvEr/rH+p4UYIFkqCnKvb1do72Sf/PyvvUOthzlIoXWbbJHst2eldTnWk7/pMQgsfxmG/fpV1bkMQFTuhPgvzgJ1+5oH5tAkbz/vpcDr/AoikH1jxx5S5tKCOCFWBanVmD6/N47P/JpqTLkm5Y2QYFUqrkyx94jed75AZ7wHuaAhThBQZ7c5kCj4CnjFlK/cAAAA'],
      ['www.douyin.com', 'UklGRh4CAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSD0AAAABN0AQQJLypqM8QRoREbjeQElsW5H7fg3A6qEBEWjw5/fPwbPIiP5PQDR+vjQZTEcWI4W/v0CKnIlk+NsmAFZQOCC6AQAA0AgAnQEqIAAgAD5hJo9FJCIhGAwGAEAGBLYATpRAxGaDAPQA/YDrKf24/ar2e6OBjztEEzJ+u6vms7uBXGLnQ2QrVG9YCfbiNPZDbUEgwAD+//4YWLbmHshCakTw25nR+BP+3V/1CP+jVv8bu7MmRET1jzif0uPX+R2skxikN8/z3/8+lhtF+86DpkrRhaz0DDcRh03uWzifzi5nzm3qe/l8/8RTd1PGG7j9cD/2sEBrfnYC/1c6Y6Ombwm18sk+Uh/DxjzAWbg3NelCWb/WJnXT7r4XN3IvZ2a+2Amt+/+nN5oDuz2mMZWLATmXQC8eXcYEI3c44YCuun82OdDvAM/g76eX+WL/9lj1XbN3cS/997/BmfwcMQ/0wI2uV78Td2yFfqGLwnezM/4CfaX3J9wLwjH7bqwgDyM44GX8RUycowWBXVE21Vp89fDlS6PmvqfdTCgDS9JIcaYyqnfc34Eqk9vZwQi/e41ebZc7a0pu1bUpQgE/+5hXzO0k29x82LsGfr6oeE0wLm07nhY3AJ7rFYStwqvw3bF66QcAGFduqmWfDj/0bv+GWD+CGand3zJHucLp2aAAAA=='],
      ['v.qq.com', 'UklGRp4CAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSN4AAAANgBNt/+LoNRD4T2paA4mFPQHc89XBflFBoKd/f2iADJCAy3/OwK4H/P1nIiAiJoCDObppmt/tt5zfgl7/phF+GqEbcp2wbWJTaTRx9hQ77vB5mZbzW+CUADU5nutSN1R3wtrMFLmInnt6bgflN2KT0xeC28s7k2mK4TzEz0BPDrV+0tC0ALvNO8oKfozlozdbX5AoK3NImzYiLE0BTE8suSD735H6uif33RVa7CgYKIn9HcWpHlVLli+UDdW4ymZFxcmil/6porcYQYMe5SR6jnCorlTy/PqD/EQnHGZWUDggmgEAAJALAJ0BKiAAIAA+XSKPRSOiIRv9VAA4BcS2AE6coJwH8Y/DPk3Nm+1eS380n6LkZvUb/pf5VcAD9MP9j1gPIl9IDrAPKA/aP4Ff209GcIng2mLHXVwgsiX8IS+6idp546FeXumAAP6u4DzwxzSHl3OjNxGQ/c74WP/V8TEx0MeRCgaWg5nrf8b82KQ8l62InT//4ZFw6O4b8T6U8ZDr1JaZFPZ/Lb9XONxDnXGv05BJ598s23h/kD9o+h12F9k3O65+XUq//7s7wIQpV5xZNPpxK7BEB/O2Vvh65yK1a6xswyYH7qCCJb+t5LpEN8Tf40Dz5FaAJBzlpI1SDz6Z1gZz7p6exJtpWgmWEKd53ojin+0/D0zX4c4HlGQWm7fhaTe/0Nox7XGPfaGefkxf0Uw4P9gkmWRZpj7F2lrZQ1P2tZdiwzslrNLj/WbxpUFA97HpKRBzbGmT/rqRNrRWgVL5iwyB/tcc94X/QqCWPKjY0jcYegXT8LZQP4opSPFNioXlorsFGEu4nOXXCyoHn9E0rrrp37lYAAAA'],
      ['www.iqiyi.com', 'UklGRoICAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGcAAAABT6AgAAg0qNlhRk4QEQEYn0J1Aaa1tTf5aL5P0HVcFqC4sEMfAYtDdwYmn0VG9H8CANENn2UMoH1ezS2Ce7/ai6Fe0lmZYmfkwTQXM/8PB9PsjFyZQjGOe+stBtpHZ4sAiG74LGMAAFZQOCD0AQAA8AoAnQEqIAAgAD5hKpJGJCKhoSgKqIAMCWwAnTKEeZ+Z8Ofq53m2hEm7Yz/YD2AOkg/bP0maPIsQ7+5ak3/SemVmqekPYF8pX1QE8BY6Kw+2pP645uKz8PkEcYYFfBgAAP7nQhEtgcsBeUyXMr1YNd92S6Vb3E+PmCM8n7KSVbFSftdvs3BcpfSTb5v1f290NUk3IIClXKi5ZXHdEgf/n17ULmFvZOAH3P//fFTAm0esyf/DD/9wMk5pgVrn33t9kfOf9bQ0IsR8pybXdGRP/HLxn/Hrsf9vVifdGj5fc+Emr/DiLCt/blgCj8q/3U5M+EBeiQ9PsAHneM+lIgDhmriGqAnYLX1K7M8b4u3Ck1KmHLC/Abist0fFdx1SjT1/Ofj/tEIr23SItZnWz+8+iZEEG2++NGTLiJ+79mB/z4iOSy3X4pvPve7u+FddO+IE63QPQgGBIZeG/y1h8fLIh+KT0cLZF+j5003fVcVrcg8HtM/7yArXU71LtJtD1xvvZBRgJS/5gT/TzS9eqTQCjbnPx/ykUb6599F/i/OvpRSLRKT1zf/xr43gSaT9y/3sLlro+hAGHMEQWc21EJ7t8wwOjgh9iq6X6JC1vt2JWAPpGNbu1duOyDn4QYJZdaZsLw336VgDDvpXvjZIjYoyXke4AAA='],
      ['so.youku.com', 'UklGRiADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSJIBAAAFkCzJtmlbY+Patm3btm3bvs+2bdtoXbWebdu2td/lxsMHRMQE4D9q6Ch56+zXPxC0RoP6dKj2lmC2p2kA+DRv1V2Bxo7BkL1P2jf1CjK7YSgAB6b1/BCgZTqH3p9dWR/4aR4wYgPwonIXL4gec+CCF3rfeEEipcmWA2Y18wPIKTXiBMt71R8CwGyfEUUM9VP2Gz/Z+nHAV1GSGHTUq5dXVZk1AeA3Q9DAL9ez4EmPHgVWppckllSBb9JOcH1fue8zrxnNHD4dK74P/jOb2I5WXmQgYMbmIXovb5jzE4KKrskE0Dt64TsITTX6iD+ZdRF/kiKYXvybKdcuUu2Thvk0vg3ZiBnLMybotx7f/0bfaxNL5JKpWWdVpc/Fls13xsuRca2Lu7WWn0kKqmSBT9eOxpfOZ7ZeiXXCy5HZursbF606nRzIAd3pP94kdHVsHG2h3T06945xwvDn82b9aOWwL+9d3uRPL4O2OVH7tjYkznUcu/WNRPJxDlbXGDirnHgt7/DtlIjZWVnbIyYG1+/ivwhWUDggaAEAADAKAJ0BKiAAIAA+YSySRqQioaEoCACADAlsALsyhEgHJucA9s8lr5RPrv2k7wBuAP4B/MN5y/mfAAfpn6NH7SfAp+1/o2kyeeimjk4+2N13KklC5gLvJS5iAAD+/7mgrIGkdi4XJLnMuU1bDXVmTUSwhqCImZNK8RVYT/2/kHWjUtL1//fqD/P6cWlq7f2SKvI8HJM3r5k0FJf+r78C3fAYgShlwmAQCc1ZO8iJXPz4r4xmzdPfQe0B/DXWOIwi9MEv0xLr8Tn3LrH5EqUceVt/6RmXR56oQIzBSH5YiV/avUp80D10D9IBwO2m5R40TuDkyZ9w9sXMwvg6xF72hQ7HREvfagPqAxzJYjLpDxc+Er/rZUOqD+17ENCjmZv/hhdjXIplPdAEMar1ZfWnGNymMHrANJMnJi7tVG89CvTbfiNNaFGy2vLs37oSq62ed5mpwHV7rPfToWMhcQzxQncl9HCuIgAAAA=='],
      ['open.spotify.com', 'UklGRnIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHYCAAANkG1t29loT1i3+cZGMf5t27axaezaOgHbtm3bxtgzbYZVko3yECJiAhCYMqa0bmsliv3P249FIkInk4ZonDJAEXOLlKbrJx0haAbMlRCQ5knmhPSt95qDEZbFIkSm47ziLWKgpHUII5nRclWpP7LWGw5Qo3qvFn00SxFmdkzuFieA/nHhAmYV3QOEeQC8DaK9xtHgobUmQkwGDe2HzNkmYrIE5fv+742sTsWxsrOx0UVFtujTRgcAnZNPm4YA9Svgl6Iged1NjvxXT5QRw9I4sBOupmgAivUw0ea0OAMvNVeX5BfXwfXhzMeuSwRkNbR2AoZNkiXeDQCMNio+mvpz70W+WHzGMgYkuY0MwDIMgNvplFm1htMltulhrTl2U1IDqhwbfB0f374vapAAzmRu1To9PqHddKqpCaDNgo+y9h0NX299+e8vf93ZEzsZB6oAQICfemNiUkqcwDXVlhaXFfx7fD5+TlvOB3YCgN7YQutySoqiEaIIU3rnWv6FK0tb+tj/mGkAcTZFcja4ZVplINF5Q2znzxbKNAD539sWPADp5+uvxfUumeZNlo6d4myzWzk9AOD69jFVAJC/CIxGIJzXXvjhVUX3SW3yePjai4oaswAYOya3SDKyjOR1/L538vA986poP98N4rWJDBC9VgVfVhuX11V3Zs9Raysf70ngVFpHADSC5POmZlU44PusDHBsm0sQKp9pg2/tTgC4WzIzpMD71T7NW1qMZsPiOfsLfsVVvUdTYVDOPUHA0tV5M0lItQd+IkhxS9HcTmxQ3uc71AjaeW9ryvjsCJ4GILvs306XIGTx9LX6pFwzUez/vhUbECRWUDgg1gAAAFAGAJ0BKiAAIAA+YSyRRaQioZgMBABABgS2NaejDKBAAHygP4BcAHWAegB5R3sEfZn7SADUUFYdWaIAAP5Rys7Nh/rwXlwMfHmU7zPAB3GllzelHxP+2T+wvkXOoYkrBaWLra5f8iveS07HOJlwuPsEewR+utBBKkqzd8SHAACa2tWfzVF4m8CwItt0HpxcQNS9krKOhx7XXloNHjlYAcDUVbjgh/j+33w/9AN3/1m4zvcpMeKNR7MJxqMdPdIgkrqElv2Y3/Ufd/9amDbxmf3nGsQAAAA='],
      ['music.youtube.com', 'UklGRiADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSH8BAAANkORse9tGn5kfv3rcTRnZJdNnl/ufIbvpZRdYgtIUqhIUM8VFvEFETAD2Jxdvrz9cpuce+ufs9+ebb7cKR4pwmZBRTaeNhSD2w4SMum/sPnG2fiODbleofrAgjhfrrd/m34vB/ieSdMrQODgh9qM4ZOgyUxYQZ+nHIHs8Yn8kZdp+ygaLcD0NTI2TOZouqS2LBss3nNXmNMBLlqn+fp8kEo8YlbypRK4uKNB6HCCS3Jq3psPoHIU+XavdeEC8TT40hYtoHV52yoW/8FPdu+CYz83ggpg8a11MSMB5L2ji4MXYZ2JyYLTJOGYHutK//YXvoHvoPofryEFdNDfJNnZQ7dQ38sOIR9J105lb07KMRqpzHZBSOeTUoxFMX+aQwP13nS4Tb4Re3WccA01RtrScRnyCrst7E3gCsEP2qU2ljE6o8zwL5gIArMpKDQ7jyGea4MXorq4aDfYE9tqh+J63/na9iJlgdPVQ7LpAxgIHbXOvDCWhzyRgje4aZQj7AQBWUDggegEAAJAIAJ0BKiAAIAA+XSaNRSOiIRgGADgFxLYATploP4vdKYu7AeJzvgH9A/lfAAdJV+0vokUsivDoM/+5HydsWCNiyoP9vnmiviL0RDAAAP77Cis7jCTp7tg3WL0w2JrqwbgUNMdkwk5o5YL5rFvcYrP1iC5vnszv1LLYcPLwA2vW3xQX1gM++rPvav2Hh577eOf4a48tCvv/vSD+o/u/PJHOwiwIUZj/32fcXc4VZg//wwnPY3mw+Kum9/+vfg37JyTRjhYkTxQ+dFg14GRnfCU+80E3rP4/0Zn8yRfCHq7cJzuu9Ovna3SAc/7idSPOuncxReadeAHp+VzU+Kc84HFZ/wA7IxlhtzCefAYTtJZ3XYAxMhFAOleeqQs68x9KmfaddSLbrGQMErH2uHCYIMxweffrMCE6lzlAjdXL1ANPcKWQj4pPFrx4l/i2gYiE6JNP93o6/F7OeQs6JlIUeAX2PL23tXE6LMxQfb3/Wlpvuvx1fglhmAAAAA=='],
      ['music.apple.com', 'UklGRvQBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSMMAAAANgJpt27Ls/lxwJ3vV6D7FF2lEhiDCAjR2IGlkBFvA3eVPyNP+GBETAIDzlHJBh15i8P7veliMOu3pAwDUSuGGbxlJbw/EQ73GEVCrDH4sujW5duQqDH4vlpW6pwBKUeuXbiRwx3KgFZJBIgQcVBY9lSpRiQwVg3/PP4bo7yoR3Q56otPCTrQZBYjGnbhIch+0Q26S2XDa00SCe0t4NOSy+LN7cw0ca4rmFn5yn7XWAHCs92PJgEUVmQ/+bqfNeDAUAAAAVlA4IAoBAADQBgCdASogACAAPmEikEUkIaGb+qwAQAYEtIAGZmzJLYTeIHrHrsf++eSZeZr/4dUvEFv+5cbjwbm1R9UyEAAA/v/pBn9uxSobKx38WH/tEM6PwtHbhzPgxnpP9/+PgbuK/6Qg88vTX/VO9o4/xT8Gv+MX/46vJxH6waFui/1pQ7Enz/CDZtkR/7N+G0gBNK3RY24owY3GPo9j/44Puy+czO09LOV/7/NVLlZvB0LOYHTa/wZ2k+RbRFUM6rui8A2qaYDxav5iNJOpMBhWQUOCfgW/1Oqurtu+PurtROtPdZXwG6Lq20jm6x+76xRmmxkOJVA1igCwP2R58ouqz/t8IZSKwa3f2m6AAA=='],
      ['music.163.com', 'UklGRnADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSP8AAAANgGJr25vopbkOK0hxnPPrwRE9vckgE09nBdPHgwxyetOJC7q5toIObnr78387iIgJAGdqR2NSGKtR274fwzurZfFnWGLaunPU9hA5zYA7tF91y0uedBOefaah9/5bu4RI1cq3/kpfQmz0Kt/7FWlCdNTSlwBOIV41ygDLEMB026iB0lc9SmVJsO/sgDa0rhFBY1RMopLCVGGQr8JEq5FENGozoratEdn36yGS15exs09yAxxVfQSfx0DbNQnqAFA2VGH9xq+lbkUFLXL4s5e/igpZHOLfVt5SBfRz4Ozphunz8FlvgHtZdqv7IY7Xm2N4bh856xqTwliN2vYLOAEAVlA4IEoCAADQDQCdASogACAAPlkijkUjoiGb/VQAOAWEtgBOmUI4G9N/Enhs3dbjuoBkAPFN/QDhAP1N6wD9APYA8pD9nPg+/aj9ivgA/VyjyY8v9VzLW8CzbvTuzkPRfoe/7T1ZvWqyq0rZ4ZLzXBHnyeKnaGRk4PzP6x0AAAD+/hR0mfJq27CRhQ793EYtVX+hbF9H/oSL+1/Ufsg/eHr1ir9OpSE1Tf6Y+7aTIAyBOyVP+abIZ+Tr+Jj9Rq62fKWVao72J5HWcBU4rY63bx/5V8qUamLfC3/T/ZDpaJdNON6jWM4kK9P/4IH+/7/yHax7USOuH38J7xdzTe/mcT8Kuf5P+QcPB//3wxFSrlIhGCPuv3SD8fRO6DTe1OfeWsI342syL8tAExfk6H+9gj/SoahLafDRpVdM6TP76S0zW9yx/5b9WmsprquRdn0uW6p/QlpcLh2I/PoiRz/AJCXWLKKB6Fj8RvpWH9wjcu9dMHU1HcYLnK31p164goEP787pOFP16Bdfd/caaL38uNY2sT0QY70sAuV8cZ7OMrA/H59WmukiY9rcWp+Nu3qua3xP96hzFpUqy+ScUq9JnKfi1UdFJWivC6cfF9AGjPQXs9TlJCMcrb5vZR2k3/xvxRoipQm4PXVBfqtlt9LVSV/hlt/a2n5/L9yVei7508IKJgUF6vFa+kPn/lRS2N4MuGcGxy71leGsKyktvvTfJhU+Itnqd9x6js0rowQIaomJNySmrzk386aGsfTOd7S2niV/XtPUcnSXUPpfDNyuRIAA'],
      ['y.qq.com', 'UklGRiADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEYBAAANkGTbtqlnO7Ztq2TbTkpmA6x22E4tNdu2bRu/ERv3u7cHETEBIOUSVFURxd/jk1tAXnUWnIoZ+xnyPD6Cl+9hpV00crTshUzAO0ziBR+FFDTN7K6xdPFApJqoBFIucUDr6ZDEOO0FHBvFFa59ZR4HilzewdnLn2klga5dSMbxB9F00PawyroBEP5CDbF/6wClQNAXia75Bvd7BrAUHOLzBkshz2YtcSYw/mZ0zUZLQPGRjZCI2AsbHkEeMOa+5edm8vLwQ5yXydP/A0kJJt+uV3gMmaxxf9+yYTIC1DrJMjibBOaOghjU8AF3hX4G1BYHAGC5OV6M0q9CfFp9Hi9A5TqX77P7HMQLU/iXJ4Qv/2f/TlLlaD+HH4S3VQOxrkJE113VXCB+HivkCbRR4v3k4WS8iQcc/+pu+Kegpyfz8n1z+4ofhFZQOCC0AQAAsAwAnQEqIAAgAD5ZII5FI6IhG/1UADgFhLYATplCMS/hX+M3OGas9wMMC+Y/dBvDH8z+0/hAfsB+kHYA/Tn2AP1G6wD0APM//yv+9/w/wD/sF+43s+kzmrZTkHSxabPQDWLNzIDstWw89+J8LgAA/v7CxWgo2vgrGmI3si4yTLFKd8gTKltCcoUdBExcuBxNbnv/uU/BrwMHf4fJUSCgzpn9OaK5C7632vojp1ofj+e2H3N1/x0hor/T21dyi61qfyXxD3sjXKBPInJd0HbT6Jm7Ko71l6cthb8brnw3wiYJl4LH9iUlUOxwytUPDi6fOYzP3n9Sx2muP/+mEgHoiIc5q7PfsmUity742Z8P+SzI+6kqKi/bpVJw38ssraDhIBc6krCoDzYHCpCUnc4L1/lhvABLu4/Kg0vnmT/UX23ohxFil5xS6ULkzj1FmxfVW/UBQ30tnhigEM8c0Atk9bJNtlqleY/WeJFhzctEa3iZVD2MGHyL1+PaMUiLRPhhTyXWvJF6zbggnb+N+YrMc49UEs/i/8OWCAK62srynHrJkkPl2rYU/b0Zgjs2r3j3yUAAAA=='],
      ['kuwo.cn', 'UklGRuwCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSNIAAAANgFtr29rm/Uwis+swMzMnpWfQEtYMgdq7uHMX0gZhmMDM/o++TtHXpYyICQAQ2cqfTOd0gl/uV74fSq4CgMnraK2nPIZ/LTW6c2Y4n8Ck02L8nRCOaNacffsRuW4hcNKX7cJWlIMDtI1hvgZJ0q5OeyKIHEwrmdBk1pOhrM4y0AmyhP9vBokw+hpk+5VUWISrPyMREe/3flcTUW7pzCIBHpRdc1YXGL50lGMvaxQQD9+LwMedvaFFQgTyxWBPDV6KAPBRGF4dTGZ1+O9Xf91yBwBWUDgg9AEAANALAJ0BKiAAIAA+YSiSRiQioaEoCqiADAlsAJ0yhHw/o3FiUFcCcReljXAPcB4qv7AdgD9AP0A/s3yAfpXwAHSQftZ6S1MBkamAOXOPF4uGvzxjwBb9SpNz54r3kaefXZ0xx88ic+AA/vw2I+dtj7G9TWxyJn4XQllwLjl9ug6/F8RpnkPciki8RRiFDaLYv+P84tkLPJDKczzqihCgDuJu5ljEwmP/+d98tW2MWzP9aJAmQx/z+jrIvkYe8Fs/5/VV4GGBP55f+rNRvnrCvbBqNHNPdXOVqCG3EF5b8X5Bj1Owh7A2ZnkjIjl/smvMhtS+Et6iEYsE6koUC828cMTPwgtWydiRIoPp7m8IhvVYt8tWZ72x9XljmZ8bm59TjoXJ8OOif0v0X3N7S54Xng3lEzVxvEGljtSP8mq+D1Zi6sm/Wo2rvZwF91pPfjV+yzCrruksLDmZrljH7amZ9R5rGz22pC+S+ZnIhY2fX8vd2v+uMcl+gj/aOXlsSG56/h0krIi8QPgeV367dDCbz+feH9LwBvkT4oTRsz340YhkDnO6L5vLVHM6kWoV6Zp0GBtEacxR71Q2lteBMXPjBZc9B+kBcN758t0F4uAg1AhXjgzcVMVMi0U1Z47SxK1S/Q8cHUDyzDKjG2PYt4ppYILNoAAA'],
      ['www.kugou.com', 'UklGRtIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGcDAAANuS5E9D9AybZttZH09D4Iw4xZzMww/25l9osrOTNAaFsf9aF4DBETMAFwZy+XqdUkKRGB/x0lJKlWy+T2dnp/OBMojko4QeBQCBEEIpAXUKBCcJRwxuw8lAs8AgEQOIZDcQxAHMU4hgMoKle6puRyFx4HokDoWKktLvC8KAg8j0vlUhNLOaGOvNyFB0AUaYONzNrWSJDQaKRIK8bGRmegBHMLgzspEEWSsPK1REV6yIucKLcURI70FFhbkwRHmDQIFERCZ+Fbvc5LNxgmxaRSDHXnWqsx+F4DOYKnEGhkrXyj8NDZhTYhOIQCBRFUdDIy7ltaMAxHIaLJ4CvfeugRAQkZrsRFlhMFa3PvkH7zQOtrPSeIPC+1BE4EKTUKLva2NEk5m7kyl1G4wlrUMogoiiaplYXeKCMhTwFzPaB1XlHIpZhEZQ3UUpwDvElqR3nJ4UbgSgBqvVbpS6WZsx9RDOdcNIw1DXhWbuuRF/ZAzuM4ULvV+tKnAuuiYaDK0UMtjSIAwTiCx4F/1c4qH1hBt65JKQpwBlGiHA8kqECK/sMYvOsta8ad1gICINKIK2gSAILzBIf5R5QpbUUNIhXNUQAAz0kUqIkHCAAEwAEQAZQqBYHGMYADAIDAIQIiAoBIWFoq5wSJKEEQXDCgWhsrkpSIAidzJTFhAGIcYYmiLAAQymSiAUFEW7VEBByHyBEOAIgJBCcjAZCIgDXKnA0GJ69AM4YWGKhCWAAQjCMFFAX+aXi51z1kda5t7QyAY1AFBgDgTVIbwTWutETkDGG0tbHRcqTeFc3gjkodLQVAYOW00TXrKFeo1VoJ5V0bb7v2QufOhXVwJHQ0ACLKyWw91jrTJhMvcZaiBihieo7GZGbWnrqDQBR5iNtAnQvN8CIvQOCC4piFk16Fm9kBCERIIdCks3Si/W5pgZixvCiyBEPIvG5hTnughbzI0xBldba+94OHVp66Z88xJhPDEqyDg7ds3PcEQlZA1JiCAoTGUiuKRo8hAhE5RKCS8gToJQggKIUaUxoEUmvhG7VGo1UoVKJKJVfqNBqJBALAEZYyo2vUwsSxWlZKexOiUILoUMgyEPAmI4c5IlIj5WBBGCkThtuiHMsBimOBTARAECjSwZFwQGWC3sTzQOAoRBA4gAP/ThClCSVoAFZQOCBEAAAAUAQAnQEqIAAgAD5hLJJGpCKhoSgIAIAMCWUAyBKAfgB+ABlfImKtncdyQAD+5fo//qC0NfL8aL/9GC4Dge9+NMyAAAA='],
      ['search.5sing.kugou.com', 'UklGRsIBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IKQBAADQCgCdASogACAAPmEqkUYkIqGhKAqogAwJbACdMuN5n5n+MHJn6xdt8lP5pP0WIA8wH6u9QD0AP1V6wD0APLB9iz9tfSZJlgk/YF9w/LflDGKAv3BLdSCYMFwd35j18AD+/zKa0fP4fCPRWL45T7PatzdJdUHTXw49+b1361ZvqX46nVWSA4lK2vBMGKiyyg+3Y9iB2Z3QB8qX4fASos6v9fUnCp9084Dsa/1jkyBS98vUb9e5/YITAwDlAQP7/nHJhOgoJd9nRbh/olzoK5JxZqL+zb5rOYNsiv2ky6uF1fInw+GuG7wzKD62VVrYruKaE4VJqacK3Kw5InfajDiuSxqWJXDX/KaftDXxnHw+w65EUho5CE86CcXxP/9avPLwyggH7FiXRwaM2wax1bVJ4tLwDYRvhsB2bPcG6xKzh2/wY6HvufCz0UIeC6OGj37LBfr50kS/N4t4XYKAHNLGO84B7XwHMZWG5MrzD4UFw8eLoDwWQH9teMgoc31dRRuhyYEP6ajojfxV/mdpG7rcz/7B9J4biRumGqdHrxBLsEAAAAA='],
      ['www.ximalaya.com', 'UklGRigCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGEAAAABV6CmkRQ4e3e8LXLokEJEBJr7x2EZ2MS2FecPFkAAFqiosy8SqHEQCUHFr9l9ktemjOj/BJDxrQ95k6RD/3yIqYPqQWxE7oy4hnD/PRvCGXERuV/ETojS4dshyPg24l0SAFZQOCCgAQAAkAoAnQEqIAAgAD5hKpBGJCKhoSgKqIAMCWwAnTlBfgH4ga77YBy42vTYZwJxt8oGQA5kn1I/pn6GfWZ+g9+m/WdeUk8QGq554dbAJ3WvJiz8yxKcgHwg+sp7jKfAAP7r0Fr3tNSkBCnnX0dmj+UZkECXdnCGC1E+Gf/qNVjXzh55I+rs7M/jF//VVvUW8VMOlOP+S244+6/uAkLUL7yAjvPGRiL/5Mn+N/nNtPDOv8EBxsnnN/OaHPe3ej7w1OndYEisJHtGtJsX1Hvx2IfX78Jif+SMXQIlmDYaIuuoP8wOy75P1Il8Xwu+36iPuFQ9pZzpnZIWxInBkXbTCzVlYxo4zgGb5DqIIdQp79tdhUz+uFLrplK4Nt1BdQuWOkHjLZdQSKSN1OLaOXzdAW6VUy0BKDJnaR/nWRlr9Gwya37BZPe8SsaUEsZd7WCzEMtm67L/+dYpXh4Z8F7nSXNNJ6yN2ozKeHC5N/dJwjpxrnUxs6fQegYuocZ40bZ0OPMj8uTf80xrzz0331V7vfjmhfuOOE7Lg6DnNV2EwvItwAA='],
      ['commons.wikimedia.org', 'UklGRtgDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSDQCAAANkCjbtulYM2jbNp5t27Zt27Zt27Zt27YRJ21d/UFETAASIyMuoGy+QQN/K9OKLhOSlIjKRZPnjxRQ9QSfbtNT5AsuBNQ3n5SvpQFsp9cessgV9aHKLnf7S3sdkPvdTj41UY8+fT1VLmB5Y1+nNV7r9yXIdvdCN2eXIt0ipp22SFG56zKlzn4wPRRVwWHmvnpxHrsTu3wBSDo0oUHDeAfHuu1a6kQNTUwa3OOPKhX4s+iyz7RoipWdJaZ4WVJdl/7YeZ3MsREnUuLtB567KWQ/DL4OXT30/cEs6oYebT0nWDtqWoJAtCdsCVJ/af63aIXUcze97/irzzenwP93AtmTSVjM2DcFjrijKqUreB629LPz93ohUBiuu0V80Nd0Bewr6Y4T8vJxMU3+OwLx8K117+NLWpBZ3X5LtzqLdgUR/1LAD8oUSazy+FMW+MbnSaz3Ffx/CryM5+I6v3sqp2JZ3LBMKfCrYxleIvgwj6rI+lMwv5038Gcj33Zq25P6QOhOdpfoyLPOFfVN+2Xn+cJJHkd1FVOxvBJ6p45QDdu9I3Xf0InuqQbVuJGxrZrA+xShn5caUdL/huYCKS00mzlWLrm9DXaphFLn1sjpMOlgpyBy5k559uTI0pWb4NkRROqHTvFRVcq2zux+jRJ6l/YW+DMS0ZdudfJwrj3m+YQTVBsfD/xfjcRp9+eE4lSrKpQE+DxIJSX15PjuVYJUZE79emo5Mn4e/yayWtGQ5M93jn/UIhJWUDggfgEAAPAJAJ0BKiAAIAA+YS6SRiQioaEoCqiADAlsAJ0y3r0fpvCGbZmAXRN+e+4CuK+hm6wD9ZvYA/Zn0tP2V+Br9hvSxMAEylu61YKLsk47/zgtQo2eU50JPcAA/v/YuqtDrmTAMEQm3S8BAqaQG4blPhGw09T5eLb8NIYKApzZmy2JsiZwEYBgXF8UbXDHOMIlcd+RHpQ2OEs1Of+vId8kV3C2oSzVbHoP0ht4fqm9uCTqxv3GvUr+9cjL8K5S9KBBwFpqudWDukOFEDvBaE/51GH29yAp3j95zO5zFYXjDFbOJeor2UDDztx0MrgpLvgV5oopAVJGqC1GmPE8/7PJcpBLrTXwfqSY213o6O2gMSynUCCS/mUxYE3zamqssBsUoNiLKNwqVpz+AuvhRLUD2ee5+QF+kRIpuvqts+pONDom0w8PsvMR0I+jtlZ4Cfe3dcugihZOYNmr6VlOnIiKkP0GMR3BAd+q8yyRU2ziEBxxFWIT3oBkYpI9wrGAAAA='],
      ['unsplash.com', 'UklGRmwAAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSB8AAAABDzD/ERFCURsp0ALCsI6w68s4iOj/BKhT3P9FHYcfAFZQOCAmAAAA0AIAnQEqIAAgAD5hLpNHJCKhoSgIAIAMCWkAAD2joAD+/FzQAAA='],
      ['www.pexels.com', 'UklGRpQBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSFkAAAABT6CojRQ4u8uNGF4YQAEREVjO87wJprFtxfkzFEEDm6UGHBZHByCJo4EsnrXh/2xkRP8ngPx9mFmTW4fdxHVAOZAwkbKR7/y+G/kmUjqSKmLd4jVB8eZkRQBWUDggFAEAANAGAJ0BKiAAIAA+XSCORSOiIRv9VAA4BcS0gAJMB/bvRtzgfPn+l4MDKrY0bFGYr3e4r6hcN8tjsOUkXl3SAAD+/7ltM/Mf+Hn+Nf9QzuKuk/raX/SewJGfXK1kTF4Q/kHvzdivz/Jt40lbujob6lz/8DBoX/nz/8Fj4P+/vAEar4oP/PJBGMIv1VejofLVweJju8DXcDAL6QDpD1N/oe5PMD+HQy6Gjpvy4gf025O3uIxMbTBp9eZn/+//zq7/L/dY2nBpB/mfuqIjbdcjcyHL//fku47/Qbkvjp/d9QAg3AbXEeAn8IbqGIa7u8zIRVtFWVvpz3Kt/qOqVmJNTD7I8nsLcZZoL5KNYfb/fPNbYAAAAA=='],
      ['pixabay.com', 'UklGRuQBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEEAAAABHyAQIDa0i2UjIuIQCiJbiR5gABKYhQp2NYDh7iNARP8nINOt1mvSC66MwdB7haFAAuegk4BgnAZ/ll5Yr+VeBQBWUDggfAEAAPAIAJ0BKiAAIAA+YSaPRSQiIRgEAEAGBLOAYm9OD9M8ehmScZ2pqP0uM3f0R7AH6c/7fr1+gB+mY7OIVmT4GI1unHgRvPYJCLDJWaxkjw2wAP79VWrKWp46sxeAtuz/CtTgXoGy44ypBJsPIrWmYo09ixH7Jrup3db2eTfGlETr6aejiPqJrTtG+7Rwq3/eH5BTyhNVq3+3n5WrrNk7EkwlfzXdSvv4CBr7lajkQTKOnkvPqtM6E0dMEg4n2m0xL4A15/8oXv65i5HldIG7me3IC6S9+DQ2At1hv8q17wo7jBeHg4S7CW9tZwKYIgPv8U9bb+aL+UcxsyrhVrhPA319726XN/+own5L1/jH5pP+m15v1/0P/q8Xa+i/znyxkVaL+U/y75HdRmnhr1/2//Pv6+/UodYrZco2yczzrVniz733wEn7m2C/c/2j4/cM2b/PfHHmRGfpzGY3/4LlpLPMiJCJf4A0VMHst9kWnJWNOEEleh8Fj9fb4AAA'],
      ['www.pixiv.net', 'UklGRoQBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IGYBAACQCQCdASogACAAPl0kj0UjoiEYBgA4BcS2AFiPmhqDwD8dP1V5gzQHcA8QDpAZ8d1gHoAdJX+4P+Z9Xh4q0fW84K+a5Ow+TnHQo095eGd474apjvLAAP64kTF6nHcs2Rasosv0xQqzaJJ/1d/3k7VWhJkivi0YRHJ/z/VCO/SRzBhWs8Z4az10S2zrH8///1NwDUpEAbFPet7Ai36Vf/9jAzl6TVA9w+v0HNtXio5dc/B8lIFisMlRGZ8t3HF4YRf61iFk0jd2RCqTDW9lasC+KkG/eb7m7rMdalCMKkFZ4OHF/ES1iuBH3WXg8yTihN0+rze3n25azfvUaVKWf+h1LKoj8wnR5QuW2TXrQoPfnQqnyhmhI56L/GluZx0Cuj3vx95My6fPPxD/x5/jRNRi4owDJa3N7GSgTnzECzSgXDMTZQK5nPCHZbLFT47nfi2/wuUNsc9Q3XQG/N/EuSP0rRSuAAAA'],
      ['www.pinterest.com', 'UklGRjQEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSB4CAAANuS5E9D8gy9r2tI2+X5IhjjNlbm8H97+PuWJmnjFbsuAfMC0hYgImAGE0sXHqVKXW6xiGYXS0SuXUqVQKZm5kHO2RjiQRhQgbRIGI1GhYP2xtTGWONVqskErFAgFIRIpFYt8Nap1DMJ7LGW8MHLhBgAED5gg9RZKODKzeZzu5kUvPvKVYCQAgAWGCB8CEzLFL8MIX5wAgk9GeKWg5GBVglASDhiLtKzg/ZCBz7I1XtBRMMAj+g0EjkdpzxyuvnMgYNSOVg3ESEEZg3NM2vNiexFalNAhgkgGDaQccFvstduohSyJTS41W7JR1olW5AWtbjQN7CgUlB8AEYMsYk4ilOQUlxQghsCIDBkHPakjAPJC8FUgAxLGClgSOACB4y/73BoEDJMIgCGA5AfAIAUsKBAKOsIbgeYIQOBGJEGCwMvOIAxIjQNYgDAQPgpaieA7zmMTYkkAAAEvpSBEjYECUABYHQAwr8Yuy0QKJMQKLCWPE6uV+kzIKEIUwsogBAUuzjmjfkIzjAIEVLYsdip1oBLl9rQBWdTo7O0FOqzlKLOZ5yzyvN0hc+Cz3zW/GbZHYAFZwNCNWAcid6Dyyb59hWdYcRiyrZxzYNwCADHzySeGBQU+DuYT1epq1T4LRnUuDpyIKE7YynQ4LAvACp6LkEhELJuCbp/aVEqmdEz985wA43sDQjtxyoQQzt84kIhJUvmp5AKA4KceJOJ/BKFZQOCDwAQAAsAoAnQEqIAAgAD5hLJFFJCMhmAQAQAYEtgBOmUIyT+Gd0HaCcS4UDPgOtG9CvpP/219G7ABGkWfn4DH93wZXYQPXjHmorqj/PQB5A0p1f40x2Lgb1Sr/FTS8DfdQAAD9Y86RUYGl39dKs+h/zzIJA/AzRQF142DjmNcl49NcM1v9N3aDvCPLUgzGbiHjBjb4fbU31+/xty/XxgL4qYtfJRef6oFezuqeptEn7nJqK9Mf5ZxaSfoEhf+/i0H/T4aWh8HrLa4DdP/31f77LTt53r8tD1/5HrSXcnyfvrjPIRq5/jWtvtfMyiqyYtG59Tl/n8Jdby5gQpPR9yBLo/Y214Q1fepk3snAQ/ntlzTC6LYNKy2dQ4wnxzUm3cv/TZrAmVKGSTingIAL4PclenMyTxhSe8zbhph95YrAVE/5v/I4QKe/9n0rc10aqXoXsX98r+ljHhEB3zHSQs16rAokGveIFK7Fnb3QwirWlfLjqEF4ZzkIZFBIjtW10F7ZmaXWXCmhjYLe5IKBj3YAPdMuNPAORkv4lFepMXEzV/5cYoKhISIMZwO2joxDsoWHnrzz2YZDv9JdFgvTo0GE1eEZFg29sIHZZKeQ2wdkZDaUMJs1ZUAVlLTt8Sr2wpymYXnsnjnXhmM7y//wOZKnC4AAAA=='],
      ['huaban.com', 'UklGRg4CAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSOUAAAANgHPbtqnnfIptO6ls22aVys5fsG217NLZttPaLm1rR3VEMHDbSJGXeQ9e8Uhvw8PV5cn2UuvII5FQiLuWDC83gz4OTB5eSSU9b+2ewQADQoKoqz39r+EWdnHNDdo/5wctH0uButbVMDfN84aYIepyw7TQuKYkxKXnod0bYj9EtTEMhKAFTd9aQUUAUXoSVOgR9dx4IeSJKC5XGCBGRLs5Fcyve/PXNJ3Gfh37zbpENx/w73gMDkXjbbB3JAOsxtyWCYGddYWFrmDndjQr1RisdKTwxLuJYpXRqm5dPz0lSS7udw9AAFZQOCACAQAAcAYAnQEqIAAgAD5hKpNGJCKhoSgKqIAMCWgAsR6EgAYUnyAAU+BCwmyOrDocyN37r/AzRmskh5f5rpOAAP74uX0g/S90SSW6q+hc5Arf/NQbBdd10ZQueqb9hsX/+Op39PUv0l/DWPs124qqKzQjmYjB1eWZ8F/oVqFKfjUN5JxyVhTQegwiqES9GEKan8U7A8ZptuOmB+IsrIOnXIxdBi2jPRNThfsMsdAPGP6vm9b19Yw+AbANB/v0klc8flSGJ9C9Bfj+cmX8Kt9SVt5qQycQczF7ipsAiNLNUgvbVU+qWasXx/FQWJDnrAuw70kZ2Jgna1ViSl0r0ajNFKSPaCAA'],
      ['www.zhihu.com', 'UklGRgYDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSMAAAAABT0AgQJnUAh6YZIKICGU8xQBqbVvTkyQLfErA4igBNTksfcx++q5lvLve7yO0ENH/Cdic3LVKwvVus39RmppvtzeRjI6E6tEnYm7K6VeQznBtriKVZwa0Eo1QjXUrDg1DDlFF0EX8u4aBkiAODS2CkDSi/g5TFxFzahAhZJRUlVZSGkIsq5ZtJ1JNBUOpA9PA+CNGp3TRRFSEIPoT0qRGUv3CsEzj6iN0ZBTq9LyWFeV4/6rSWF5tN2cv5jBc7DZWUDggIAIAAFAMAJ0BKiAAIAA+YSaQRSQiIZgMBgBABgS2AE6ZQjgbxb8jPwz58x2eABts/Fm/TPsJ+Td1gHoAfqB1mHlIUebFj7ZXGumQyZyHnz2B/1S30AtXMnF8iBthub0NzubxR6VySXKuLTMM28dQAP7Y3gZNA4yusXbq6HRPYzYX/sgwW1ZsCaBBfCN82PXom77QfYUhzQOj7b/xUZVHRzVxWg/J85nDVOv5qGO9zODMvWmii4H8hUJrCJ3p3/3rQeKSmJvov6zBM9dJDuZ3AVvjs/FTTQr//aqFljn9JYUeqUr1NRvkXXT+bQxrCPPq8zbQi3zuhFxnGm2iTZH/KHaC0rX/6WnP0af72f/9hy2g1FwAw+P9K19oRyhzWNU4RoEA3/mbIb6IkwVcn8DXU2cKEX2bR0gRyNZ5/8q3HjAOE0yZNsF+U5fkIbrBfb/5xkAi6/bKhgnkkFdl7bfQqP5SKcVL+8PU5e9FQ8oAgJekh215Yy7Sqi2IRD/G1MBVEjI8vPOLuu4SnBpOVlfkGP+kbQDjd/m+DSqT2oKmBaG/wo7NXE142Bt7/mM4odIznHLsHBsonCJC+UveYBrBPyAf/wsUn+61x9LfwsHW4WvCPIOv/iPw2KefZ+hDnHblFCw3Fj9ujUwXs/M0U5K2rv8pUsUimLLBkp6CcwTlE6lepzzZZf/7/znZwdRkHRat+Y4X83onE8eamFs1jV4uKalKgAA='],
      ['www.douban.com', 'UklGRvQBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSC8AAAABL0AgacPCrvtTfDUiIloXKIkkybk6BZmnV/IW3r+exc8i+j8Bh8DLSNH3ZUQSeQBWUDggngEAABAKAJ0BKiAAIAA+YSiPRSQioRgMBgBABgS2AE6ZQjzMXHkEGA2zHmA6CPnM9QB6AHSl+UBcgK5OYAf1WlAPWj/L/uO9pZBv44MZ+bVg3QByFxVsQl7YLTq6AP71Z5/7eb/81ZfwaSG5pQ6rStt0p/2xKajPn1oFbPA8+zssq7A/kzn8QoJoqozcgCQuhe//lWEKmxZ3Y8Nn1/ob/E/E+Gw+Yp+H6WXX5bVlv36zUlUFlDxfhIYAf/3V//vyWpvIHP/3IgrdJMg0r0r/wmy/wlT1wL4/pf1f1yK7n1kjqw1WPP7mfen64cqPc7M9x/jmc/dlnt2L//o5ipZSZifbz9Yfn8Ihl6Ukl8mVyF+e1uP+fd6RdmYxX/gfgxVSpcqeCupv8S8Vcv/5lH/+Xp6N1Red7wA6u6NiguqEGmED15KbMZ9fJAhIEa+9ZzFV2JJc4yLk/iFu5T9p26lvHD7PISTKNA/As9g1w/rW8NBgxPm2fpCirbfvmh87Pvy9Y4d6lCjCrbiolCUHh/ndwwdQbegSFhOmBZfNFG5onU+AAA=='],
      ['www.xiaohongshu.com', 'UklGRkICAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSD0AAAABL0AQQJJViPsO8BoREbwzUBNJbuNEIAKIDATAAYHEH4++dRnR/wnYK6olUARfRTghLX7/hLSKMCFvL50EAFZQOCDeAQAA8AkAnQEqIAAgAD5hJo9FJCIhGAQAQAYEtgBdl5y9d/ElQgHPcexf+yU0mkgP4b/c9F04wYsX/RfaT7Kfn72Cf1WUinFZBYt1WoNKEyZlzJq9dZYTIPdVAAD+7nLbjau89Rbb/kx9n0tuh25b96XHhLh886+D+AL2+Hv0XlruOG4JID3t5v/+aJSZen/j/9x20/o6z1wJiYX2Q22ks0XOaYPcUBcf//zX/Z8U+PNyPwT3X//AX/gL/sR3p8At/8//s3Py1cL/9UZf/UPlzzFiSZH85QjP2PRVUsXAr5zIpZFhn1pGhq8cWz5o/tC8D756u7/8VuHtmX0eXpRB+QH6l+t9w9A9tU/+5rf/vUL/ZpVftw/oVGAhdt9xs2G+T8sliTGlMMIA0x4X/u/g8HL5Kk2nfU/1V3fOHQr71rKQIXmeKmQfhvKf0K7U280Q2prFy4bOwjyuAdEmKGLrvuuwPGFjllQ2FQYKhLXWvo7fZIm5xrDrvjnIryvx+KK3warj/6N/i4VHbZgi8W1ztPvAitsdF0sFPPduv5xoT3suoxbOT7j7CCOM9rLH+Df9tPq7qxnM/aQrJv966hW86C8U6x4MRyD/X8yFkJb3Ddx/Fkv0eGWJ8JJDf5kh8uAAAA=='],
      ['s.weibo.com', 'UklGRtADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSKQBAAANkATbtmk769u2bdu2bTu2bbdsO+natm3bNnb9nIsT9SNCkdu2jdKTk7ZZr8B/aUaTvVRfHl13kp9STSKjkOKHne/zsl7l80ebULXsoS1npFF21Lj6iXGvFbh7f0Cr5bzGpxLY9SwCdIsFxWq0mJ6ZO0h5qk33vr8QZDKsgAhk3jxW4Igkf+fiPgblVfuFeCwBEUvA4hFj80PlrKhRFSOHKGUJSBlJom/uQDXC3/iiz9XLO6NVF2va+jPyGwEoCHSV6Xms8akdF74NcrjxxEIXQFIzERQITC80FuSgXjvPlB7DkD4BLmNBHK3/gV7qSkZ6dB6qi4lrNLux8Sw+XjU/hB7sBoee8u4Q8DXuMfQ7CG7I6xVdnzc/w8+fqG3vN8/smZjdOf8zgELi354A72UAggRJcurhhwBosxu8+hcW/9QUAuP7gbEljZ/rFxiTe6iyenn0bx0FV88tncQpf2sRPTv15mQVHu+TpvYUxGfdlDBZvi+eKpnF0R4GbanqwhvM+2D1fLk0f26ZcyQwzMNaA/Tq1rkDz7ia+ObAkUv3P+EfNABWUDggBgIAAJALAJ0BKiAAIAA+WSSNRSOiIRv9VAA4BYS2AE6ZQjqDy/ihd8jDvqJ5APdLhgP1V9Z3ooPOO9gDnt/2V+Cr9sv2d9pVPA6Cdq+ZV9ABb3FpBqoC1o0qtuarim+ekEQ/60vpRiAAAP7//hiu+pmts2aVnfH99kNcaO4HS+pVp/45/xqjptWys4P/ZULxjNQye9mZZcIhdUmzAVx1/8NfWY3f/jVq3762x/MZBs1/68K/6XORc4HWP2UMvZc5ArLxjx62Ktj9I1ZATCEtEltKxj/NOkHrimmqq9A1/X7Oo+jjwW5emVGD/4PE57iZ6GPB1fYF7WKyzXmRTQCLRQ/vCvKGCkwfT0IjRs8FMKjusX+/ki6uMBx/98TD77EH6/2jVca+PeEQpCI35H++vBL9vzI2gLNi689n0//AmmKw/iywCf/NdX/jCnl62PDZzuNpafBvcAk64D78XjOjux42bxYV/0N/7wP8JB76Qf0bYK3eDp0kU8/NpgRUQ+48Mv8lXuz9pW2okyH/Q/pONMmjpuwDOOmGv/M2RcYvzz1c7//YmnI4VAz+BHkV6laO6QhT5Nfkc6bSje4PQFvtYEY4SWML4+viSPbV3fgJs54/Mo2ZDlRg0czvF3cXmAAq/mHK5L7OSwu3nnn7+v05DLof//AgaggWoeSt+d8kVJsU2v96QozEfQAA'],
      ['tieba.baidu.com', 'UklGRvICAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSDEAAAABL6CmbQPmLuEyXiSq0oiIeCcCahpJgQAFf48IHKAA/4Kupovo/wQMgcuI0vsK0oUcAFZQOCCaAgAAUA4AnQEqIAAgAD5hJJBGJCGhoTAYCACADAlsAJ0yhHVmgzgQYDbX+JB6QHkgeoB1pPoIfqb6ZPsc/uB7AH623KjntEVf2PM3vJy9Hz5Z86fzJ/tvcL/VL/icCB+lYdmxpWrxT7BIdWNWg8u8rhmUVxksHHK7VyGWWm4gAP6tv6Vst/h0Sje6gpczB3a0aLdfebcr3sWjfDFinX1b8LIb20OPiCH8zyH+FoJ9408jkvvYda0LY/naJiRfkUYNu+YLnhwrp6FffwjqN7e/mpzXjPEb/paB/mX4fryE5pvPv/jt2R0Yttn5KBP/fun+1W7duDuy/zwGrpY2WfRscgiWM+wpp0qt1eZPM7YyGd+aLIeAAHOSqPX3V3/W6cMhn//6utFwrsdGe/Y6uPdY+xXrz//Ovq56sFb7/w/MewcH8sHzKUAU3ej/tGOqfv7DkjkPblro3o/VdCA0x7sM3vZjiO4eope2iwGg70uBA//19+Rhn/D8G+ilIPtdHzV66xa9G62RUfnb9RsqJ/+R6nMNi9WBDh6OmYTQWf+H8qC8lMEW2dZR/ThJg2XDkvjp3HZZ2fZd9SqDwFz9MMwHh7q8zGah9/DC0HFEZP+/8QheLVV9m96F/x33SUL/jV8TefaZoqIWfloYU1n5rZHpF1jiraffp3/ZeRxup/5elnDeHk25lj2I9PAFFen/rv4KNpa8aAoR94d+lP+se/7jPaIkausPUKFXk6Axs0VajZo+dfdipO4eKVLQt5OZWG4wouQH/SFnuNdhPXrJkcEkJDDFcrAAuS72xrVNWJgL//4WV+a/NcjjzV3sPCH+Po0UTLpr9UKV2af1ut/3QBjC4y2Jx8gy3DRj3fg/xtHw67JW1pfRBls2S3u4c8AA'],
      ['www.reddit.com', 'UklGRugDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSIQBAAANkJttkyI5f23VMZgM5nkMLo0S2ElALFlHGexzISxYYkWgjeDIEx2Dr5UlncU3z1RPGUs9GUTEBKAmZRxGVoLZ0V7c/Dnc3qmAE0ODrMnU6jxq9ozNBJO/iwdgV0+izq1FwIGIYGboy77dz92I1pLH8c+AsqCaiGCuay18cSFaJY+zecTSgkaJTRdKG99FAY7G89AONEuig183L9iRdn5G3AGPokPFFzeUSbYQd8KrxAthLuOmFiHwLFjbP8AqtMUXadeb0sg8GN4Z2V8rcOKPXP/EE6QczIDSIMyOpTXak1YvUr/uNUrB6LoymlLlYDalg+0A6W7vTPQbeTO5Ov37K+vYm+MyUHrTZeTJWqJ34IP9NRVPKgVwgly4oOJFO47KSIxvXhSHVDxo+781sMLJxcbXoVioCdOO/08hEQCVH+ulBShTA+Za5GgV8ohqlctn4XoXHIgIZgbhqPgN8ojayre53TdhP6qJCFfl9wBHqO8oc1j6MRnMjvbiunKwfQpwoqgGVlA4ID4CAAAQDQCdASogACAAPlUgjEUjoiEb9AA4BUS2AE6ZQjqD0b8AP2A5gzVkw16qvFu2HbgD9ht8A/bvrAPQA8rj9o/gt/Zb9ofZ3uwFJHoO2oKZr4qfqX2A90a/VVrbWBSEr1OUUrluA13SHe+BTrvTh1CpQAD+y2bc7SSXUT/ImGhSiv3h1yWADCvDwYE3qUPo9bikXNur9+H9R/z3+TZn+xzgeoJPxtqog8U8UN4JZiColMUvKx/+D5kUsunJtrC1o80ILhXXC8nUGEr/+sE/VzeHu64vW+fTdJGLS7I65zmevyCt+TbvElyX7dyCu1Xom+DY4fKI/na1Iftm4NEaV9qzqrgSJFrJad7GL4BaP3XXGaJYnaAwKNg47CKbn/lqU/ULdJxfFTYyN5rOtjfPHgusAmTxO5exJZhdxcfAR1uLbzQRwHdFeYR57s5C0n/W1vB+uzw25qPH+ae0VGUinDQsuosD9Qa+8fCthgw7tXbi3ompG9i+tBzlVgL8xU//IOkkJTti4089wOBevFojC+Whh1Cu5sx94F1micZj2lHnD3yylRjONdRQSzMIEvoxLYkGvsXnE3blmbqNXSSeafuNuMGUkpML4sJ7kp9OQtMofSfz+/HBZ9dp2V+fbRm5r6cTm42on+FlS/mMmzUt0kpwNYE/ml4KxTeCgciMRxkw7r8GYJMFjhxp9EAHVMtuRQyZaWsnT5u4MzIf9r1PRd9Y0byzcCe524+Zh2S0gH61uXE26vH3SZUm8YvZgAAA'],
      ['x.com', 'UklGRp4BAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IIABAAAwCgCdASogACAAPl0mjkUjoiEYBgA4BcS0gAZyB578wGYZz8BkJ/6f9qvsO+UP89+WH0Bfxb+gf4z81/hA9UHoUfsYOzYiOQl17FHlTmga63KDlDmjDlDrzYAA/v712f/Y5xTfZvVf3od9Fsqbb/zRD35VYMp7sgQQcaWmnIaMMSjXwwkfFOXn3vtfngKzH0Plg/F4QM579mV47WDzFvd5t3adUr/zquB/Z2P/oJQH+ydmL5EPM88w24fZ8qDEMcA+uEDV0AGkQKS9caKDniE9VLTkWMiZS6ga69Y0JLlH0I+Xauojo5EapL/JN4el/z3sr26q5Wre5pirZoRxX/hfYZc16dSH+1IbdCifu70TKTR8lhPCuJXwIv3TgqIfKhGJbkda6GC+0wVAzcSkaJiRfAjUzfCD3xbyjNStfBQJK79jdX8/3P2ee3LkY0rWzhYvPOeiGqdHFScEr59q0uhdrFwjxrJ8WhOPdm+fqD/obnMNLX3JIzfz9C0yd4tAAAA='],
      ['www.amazon.com', 'UklGRroBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSF8AAAABV6AYkiQ2ufs8gRw8DuQiIkDu0V9DwCa2rTjPA0jAAB0SaFEBiYC1ZTDxBbD5hNemjOj/BMBeYy4lKqDMbY8wSZ0ZV5mzMd9gZP6eg5HGfJU5M+MCY1D2PGCvsZKoAABWUDggNAEAAHAIAJ0BKiAAIAA+XSSORSOiIRv6rAA4BcS2AE6coJwH2q/gB0EyAPUBtgPMBjgHPe+wn+5fpAGcAarnmxfJSVW26JF1wTJ8Gw5zAAAA9g53N5SOvb7+UuqUQwDqwYNOoeWS2X/b2vMkhdFXtOvGGfofMf7U/72zXztbXr6+x+fmZllfff9KRvNh6+ZtlXKFgDj/CPdX+N1/lWD7utH8P8eUMCm3+V9+kuf2rCdrJx/y03MOgOl3TdERlmTnVz98shqUkLd6sofIHzXpmt+7kYOhUHUNVpZMXhXFFauVxOgLXnKG2TOT4GFu7Vn1QUb8lrv24HNFimphyUvbJY1Q9BDzHNsKf8IG2LHrncC3hOaB42qRhZzpoutCGVg8ZFIdobzUwLcRMGidR2BZmLgXqGc6AAAA'],
      ['s.taobao.com', 'UklGRtoCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHEAAAABf6A4kqQ0fH4HPClicImIAMRuf5WKL1piBNta2158ji1URlCrjKFjI5U6hy0YwSA5Z77K/5baiP5PABnZw5+5KRGtLKyTzWKlPDOobIh1It6DFIx0/PtfpLuQYkecBbECRNFusVKmSEwnUt3qKzclAgBWUDggQgIAANALAJ0BKiAAIAA+WSCNRSOiIRv9VAA4BYS2AE6ZQjzPxr8VfyA5wzhAw4hAbYD+I7oD0AP6J5gHsAc+D+2PwTft96RLxnKvpnDeeP+P7g/6pBraCcEvR3VNMqw0tRQT4Y9Ajy2SgAAA+daHxXBIL+QzH9C47rxPaC6bMSLbcDaMC2heNzphZ3+edudFnW6F43JKaCtporl/1v16CSvJTLBV+XW+16NglTVPZCBVwLf/+fZ759pwovORXQb6HtJli594CEHff/YWv3m4vKqWTgafVt5vc0ObjZoOLWl69e9+r6RIpa8yww9N9Y5kAWAQCy1zg4f7UP/TsQyrvEavlY2KNoSfP/UVn1XvngMps/wS/nIW3v/6Pp86j87JJDzzqnXSqGL/YtW3r/JlwTn+1Bf2j0kwCMY2p2k8/3QyaCxcV8HbOlwTaQFCnRNGPmadt9HE/fI7JFbEF9+73vqJ1SAz/aARcBflc3snPBAZdRa2Pe7ts1NKezHZ7ODtra5imUhqTPj750U9HCsfA9yWuqVRI4BFpUpeYcuTzGq0WvPTTdu3jejejBlcU8BjO4nqNgAwF//jvHNRk/BeHYzN4+lPsED3/pvpS4ELBuMgN9YUlUFGYGrN/km8H/1XaOeF9SLnM5G5trGidC+6j+eiLPTMUZ3mPxWS4wznKdgQzkqCBh7BAyk9PYWVm9m4aGk3m3zPkxop/tsWlDaOIL/BLHOcZVINnH43/Bciuo6s05QV4OhPOmNkJlsOuAyPCyk7AAAA'],
      ['search.jd.com', 'UklGRuICAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGQAAAABZ6AWABA22Ibo2hRpFBEBS3HyaOiEYFJr25PvnL8Cq8B0fwU0DksDDgk2aBwWv5G7wCbX91lkRP8nAKzmQ3oq8O1DV6z8iMpMsQ9K9FDG7/d9KONJ8SeKm1NMvuMKBk6NCQQAVlA4IFgCAACwDQCdASogACAAPlkkj0UjoiGYBgA4BYS2AE6cwP8z/EDVCuV/jNUxVwD9M/8B1gN4A9ADyu/2A+DT9pPSeu1P6XXZ4kBltNsCmX/8DyofPPsB/qr/w+BGa9/mLM87lbMjdw/mIz/jgzT27+ckrBuGUZPAzsAAAP77i6IqSzcHdm7fvPjnwaoWnMd7ymLSQQ1o8Z7kx2C7EKMa+F5ltmkYuzaaq6O96k+P9qxAtFXnfhn4F+a2/+Vf6B+c62pG57N//C0CmH2EnYTfr/CP/0sP/nzh1DavQW3+GpnL1lMh2+fkPHAWXILh5SZ80K/I3kE5/qB/0mNhfoNc9194VV/HTMEWPBzkix3pfgc4YRoedzghjtXvf7blu9mJOPapAMDDmM/vb7e9Jfov2QwTOyTU8TpyJ8hUCNXZyGfN/Y/Q/cBtXqhRV+8LDOMmZ/xU9jruL6tiK6FPGbAUQo7I8eKn2HiUNqjy3/2L9cuuYeDz/jFl3vs9/HuFQritwDN1iO3nErtlHvRU+7nDTRHE7ucYpOM9r1mockTSyFpEteQ4wszGlo9UCb1vX55cGd2H5wGYvjIS1xcBAWiihPpu/sFKyl7NkuClC/zcBhEVePoSkhn+gGywj5r8z9Fye0MWh8Cxi+xemB+8cQ8bUdNSjuVeDMZ/AtPph0VKQhbI9jax+6rFlFSrqluAJqqvk7/+EB0v+/WmoNsGTD6SosuuAh0EV7EzPc0dTgcDz0oG8gwMqHaKVjYDr0xeDu2Uj9tcH+a1/53iNC4nL/uJ/qAkb9zGs7Exn/HkAAA='],
      ['search.dangdang.com', 'UklGRm4CAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHkAAAANcFvbthK95NtbuIwVQEQRtEGFtEERRBQw7vMFaeD9dKKImACo26YqgPY+9t1QL1o7IGYqCHirj5+VCvPNIWj0B8gZxpugcisdAOaqAK8MGfw93xkyD4teRpWjB33WfbCJkRGt9n21XXDY5EhkH/e7GXgQKEa0OmtWAFZQOCDOAQAAEAoAnQEqIAAgAD5ZIo5FI6Ihm/1UADgFhLYATplCOBvRuHc3O7u5Kd2A8wH6k9QDzdOoa9ADpR/2+/Yz2dLs8yFpQb32eCwMqpldEGvbpJDM5GIlzEL+nAAA/p9kOdd+/R4n2XR1umc/tJX+K/qMvqoxgYMoElW16L3MC6vMHIYXEJbOCm+5YFvgqteYcTJVVH/7dWA6dv5fqKEvE0pO//90EA3LHcx/odI2g288Mz9+7ZBTDzULO3v49eMpLMq5LW/WbQTBxwKUYHiYNODiaasQAAkStEcUGhshD7FtFqXT3SV+xt/NpBLZyTLU4ZPO2GbnTJfnox8NbYlpM0lwGLY63ABesSfsAm78suWNFHB+KvnjXZKgGgln9y00agIiwSpwREnTWwl9islMJ01ikfcW2uVlJI37VH5DavbBb9N3TswznDa1mVmfFU/voL7BNJp1H5wKTiHr/n/zjDK//nAMBgwb+6+hRrAZ+mU3UCQzj9+3XWaXOjG8wpUSTNXxh26ftWotlapp1igxp6DEYFgilJNmhNnKXd+Z6SyycFBk2iTbY8m/YC4jBkpkROux1adz5a/ydxbiKgkD/KeH3/+auI/ocZ+xvBYVgAAA'],
      ['search.kongfz.com', 'UklGRvgBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCkAAAABHyAQIFa9+2AjIuIEZgImAWpQxmiGNcp+34j+T0CFF1rT6J2mCW3pAABWUDggqAEAAHAJAJ0BKiAAIAA+YSaRRaQhoZgMBABABgSyAE6XoVwOsBtr7AA6URvxfpb8AY+Lz383fzt6jfTc/Y4ONrq+1T2b+kTiWb0JygZaY8b+8P+0iCyuAAD+93KkZDvqn/A/utxI+3V39EM3v976xm79vVO9/dR/OLHNTGdu/0Ugy2htXoInd/MvCSaBQ+IjQzW/Mie1/qVwem//ziX9+QP+1bzZT0e5k/uCGLbn8mNYw+ef0OiXyVbyJ9hBf9V/B43zKyPcoNsTO2xpMUI8mfP/pVgp3hE8vFI+IrCTDLANCtk3oRqBvzO7Sc3K+mJvvGUvFsWKVk/+G/6nlTYfP4epxY/sf8Gv/jFYVqZS0Fqzeyqz6tjVbjGKYSWqJLuuwHysa71H1ZHOTmEF810kC39XvpZ90KWmbx/MOcVcJO6ku8V82N134f9ZEol30bcD/yim//nfU9JJ6tbv/v45MXc/PLT5f2DomQCVzJeBAu1AaH7AIcBWckBv3JkNVHl2MfqNXVG4LGHKCAvguX3Ecr37v/x/xAfw7AGlzCr/P/SUOuZaTCwmqXUAAAA='],
      ['s.1688.com', 'UklGRjoDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSIEAAAANcFzbtprcJDj0EKmBIv76TeAzlybc3asgdEALrj24TflvyigiJgCAFuO6Fb9KeB/mjS0ARBIQa9FZuNcCwl6Id+aWbTUFSjnfiYLWGWFEYDqVbqGy4u/xbSF6HXSiw4wTmS2fh+Q6PJcqMsE3C4wXFY+wSxYAxiU/N6wCXgdzCgAAVlA4IJICAABQDgCdASogACAAPlUgjEUjoiEb9AA4BUS2AE6ZQjtHwD8QOWF3ybDOBGgPUB4gHSA8wH69frl7xXSAf1XqAPQA8rr9ivgZ/b/0d2iCZKWrWY34xPpX/pe4JzQHsc/rcV1PrGlI2BeM////7bZm9E2K8ldZCiqGt7NVegAA/m7/fkdy5XqCfAX3FXr9L921RGlrT82oQfDP9glkOzNEBAHBFCfYT/TOj4Fuzusg7A6PzPLQxx7SGt4xXuR+wRIUuBP73/6mCGzfgc+makg7sM0JYAd6LXus+PP/99UcEHP8fPyWXWeJ85ehhdp/n6DED1le4X+lFwuahy4u1V8DaG+gDDp4Pz8z2LM+znsgf89B0XTMWRY3YVdMiKk0K2F5BFNUW5b4UMdf2rMeVZwaGkwqp/clirUUbkR1obW/57f7D/+HnwnNeMbdzV/yg6PaPwILDgcXcUCACrzeW1aQuPD6SOXpRR6IDAKFcEC63vD9/fgaA/v8yIs+InKD/xfhr8iK3ATcUKjoPfbVv/YGcCxAdV2GfLKx884ebxP/W//PSyBoqh6MuSkiX8ncU7hpSNmz/5yTrSoenEgQ+GkKOyzLfpNir3deE5/v5lm3f/vklHl+k+FHsaTaUdUzqsldrYGIegi9U7hVx/apX8vlKcq7SlQIEZ+r6vUCFY18hrG/T9VimtbzjAtqmo3Rm6DkNTpSkBwu4yDkEAGNT//EVMWri29Nwgf/vPHurS+hklTX/p76bsXpjsE+J4E2L6XotHUDPUJ0eU/+9PCUFA2Jfd/tvnf9CuFpk7DQaYuxd8vx6MjDsnb5tX7MslIVtlHtZXn80CuJdQWVH/yLkseDy/xAyobEA5BnV2epMpoZc+y6gAAA'],
      ['search.smzdm.com', 'UklGRooCAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IGwCAABQDACdASogACAAPlkij0UjoiGb9AA4BYS2AE6ZQjq7zP8QLoPrp5J4wG2AuwD0AP0z6yb9yfR0o/dSCOBCJ+DD/O8sTUI/kH9Q/3nYHZVb1wNql2S/nK8S+P822LeFEnC0x7KFijFBgmR8AAD+//kgXs1LMeJ0iGxPomPvRB/319/Fwoe12rvtbfjlqgN+TRezInP9hpL/P3/13zu2FUaK+Z7IoeX1VBJw796Ms4f/bxzdvTfWmfcvnGg+I+ZmsiCWBfvkwf+lrM4bR0tdmqIZ/Tlh1/Q0pHy1fFf/vz/tmEi8Wox//Qh3VALvxBv3amfnJZ19xSn0KHkwDLvvYenLD9/8Ym4x/jPFtBP8YfpnGclk7/+/xXfkEE8mXz3zu/7NOg+B/cv7rY0ho/Aalisk2wmImK8KvZZf27xlp0LZeIjDlYcB4Xy9YAHHrnaPqQ/czePqM25tghJ11lpF3Gsqrkh0S5M8XYDoZBaXB424Ee3q4cP5vUW7lG/3TH+3ANuD7CTI1+vygom+uLTRUQqGlxezmed8f3OevYKUEO4z/zjNNrKv9X0/7J7vtKhD1p9DKKnOVDDwm4s3/JZCzEQsEmA4Xr9puHt++J5chJACEladwR24vZEDWY1MEvTt6N8oH9i7gp/ktjrjSpg4cXW6GLePcJ4af3VGCvyUEAnY417o+X2bjocm4xj+snEfR2C1shZU1dd8yfUytYekffkBvHbEmx5ZqBLHE38c4RUsY1QmcocpxkcHqrmBNxKNIa0Ux7szhpaGZsE5WqqpGlXs64K4Kc0Gn+lLx1XuNeTe/aNBOB20/nt7KZ6AAA=='],
      ['en.wikipedia.org', 'UklGRtYBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEUAAAABL0CQbZuawVWK9IiIxoFRG0mOGsNqCUQIA2DDEZjAn830954R/Z8ANIukFMAj/WEHWZVZxkj83saIMmszFZ77gGYZKQAAVlA4IGoBAACQCQCdASogACAAPmEkkEUkIiGYDAYAQAYEtIAJxn9GdnH/Nsx3+Mz0ef7H0cP8P7M/Yj8r+wL+pH+V/LPuZ+iAmFq9cJO19gUUHX1RV0GhkhqPXfdAAP7/T5M4DbnvjFSj9X3W1MqZB1/+W5yEUzU2Ui3/hTad9b8+aU7P88vivT/8mJHGdpz7t2I7jdomlIjF+2thCs+lVG6X7O+Sv85+qDH7tL/O1qMAMs9xK/pkv/rNdSdIxdQOqf3f5Ou4v4VIKJoNEDLB7m2/sXxb/Gcakl2CqdArvndZ9yZfenhnpzGfCPhl/b/7F/d+Kf+JVYn3g+VCqVzOkmpJvmzQULfhroi1Cw7iCPCdRKCPkbtLvJC6H409OLn3oO3iLo49uis9CjaOH5OL1lZOICJJabOoANGN16Xfwf/pWhKD3zCM3EPuGxS08A8//bVIj4gS/dCp802ccd386wxJLXP0A13Q79IDFYyOR98AAA=='],
      ['www.britannica.com', 'UklGRrwCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEwAAAABf6AQkiQ3eDmfxUG80kdE4BE6fRF8xNsONLWtBLWFKQhiFyPYwAiGsIM5mCmgE4eNvzpG9H8CWD08y3awXqQbIv79DZGHjIM01tgqVlA4IEoCAAAQDgCdASogACAAPmEskEYkIqGhKAqogAwJZACdMoR1B7p+Kt0GcA20F2Qbyd/qK2ryZZ6/+EnBGfDcYNGb/t/Yv/mPFf9Ef9b3AP5P/Tf8j+aP9y+W71l/tV7IC5f+9Fy6ih1LD6ezsgbrTQ95cbz/H8TrpqWG5zQAAP7+ptWzz9Cvuu5NrkV2vWRo4EOxLt9ODEaSLrE/6+l22jDd9AkkRuE8Y937HRE+nQnRlnyIvv2FKX5hwqfqnqf2hwEqBeth5EEnu/rqcP0hrUTX2ET0rBOB3hjw3gRB17uC93+e6zr/+cNA6V6tRqmmltA/+a7Zh1ymDX1gkgqyHtmalJoPu9JXV5Z0XSHmjHlTr/sb02PXd1EC1hUh87bDgYHi+5+kmT7/+m1QavU2sWOJWUZ/2qWRCq9//jbKl+vN6W9E/GoFOMtt8YVmdIkfxwgjqRlFzRqwf0Pyn24+L7NWLullfbGIer+jHyd0jXNpQVLvDr/dQgfMuuufUHl4XyvS0tF/oQ6+V1dP77KrsGUIPijwaYZOIdCkYYrFN+XQUoJYACTazRz9FZ7Cs11qbs7+Fmy0fcjQ/qjQN047tWQQ/fzofYRWUHpx6rcM3cP4dNsNl3+lMbhmC9GlaTuUWQNkBhkzaVnae2WOY5F2Q3MVhzjlW+V/HNSLxNeOZzPBvydHIFAu++slw3gVU/VUZoGHPy43xSOu6mxx5Kp5FQHFS3b2PfntU45Ag2ll/CsZ36yHmVRd7I3uvv71gwGd427y5ox1U42ZFsid28AA'],
      ['www.encyclopedia.com', 'UklGRpACAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHwBAAANuS5E9D8AQQLYtI3qqq7qC951zPD/FzEzB7xUda5LImfwgIgJYOC2bSP29gzivgKCH49Y6s2bPjKZiTGEGqldZ0AvdxIJ0qrgzZk3vQRWEYI6QD/g/w3LIkSiaYwxnzcJIApYlv9wQIAQIQOMWZomq0kIIUPMysj/mUIzAIC5uUolFhrRclcYmohUHgQkq+7cAWCukslsMhB68CAQmHDuPFgmPtI0wmFkypjK5ZxE8wkjoPUQCASUT3dWAcAUYjyRMIu1+olY6QOINJXMFIAxIln0uaE0caCI4rT5c0MaI4VCLVap1GqFwtTUEzm3VscZczI1o6A4oPAEhHy5NR9StDHy7ohhVBg4FHvnya2FZNC7Fy+2IcCmpoYyntxaH7K0kpZYxc4QZeZGZZGrJ7dvzR81AG7cWLVqxjuv5IlkTBnA+SEEHOWbnJtoSFOURR99gEyqhyEEWsNjyHGcTr0EdHhOFvkLefq15o9lCf3qh33ptD20KtDLi04BAFZQOCDuAAAAEAgAnQEqIAAgAD5ZII5FI6IhG/1UADgFhLYAPAP5n+IH4q84ZoF2zwUGyAbaB+wGoAewBvC/7T+kYYAJnhAPX0n/CdW4S6l+gAD+98Rf//1A/FtPb//+i9TeEHYvr4/n8+gNdwu877OnW2lwUAq64KYS904WYrkxruK/FitdiiCSfewSXn6eYdk3Px/um5yPlwTs/oMUjhdrnHPMe95zi52Y1oUgRLGcnkKfQL/ezCsL1v4uNvskfVtPaIiMg03Ypt7bu11kc+gPkp/JvVzwG76P/gZ6/lrLe/Z1O++D/xLOrvjh62lkHmlr+kAAAA=='],
      ['encyclopedia.thefreedictionary.com', 'UklGRmwCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSPQAAAABX0CQbRu6wYuwiIg9SQJYtW23jSSbQAoB139JTghMIeCCITGBKQTS9O9KoBFQYWc9ayqAiP4rbNu2Ubp3dQb6o9iwENvxLmfHun/zVHcxtu333vKxhFUm+2PyfGKih1Wj5vvtI6JihpU2wfep1Ny1EVZqxdyque1er42CE30h+2L8PGQSTvBEmJ5LhF6qL1gq0OHJUDpEzO3ixizhSRNjIvpicWM8lOzmIiJ4WHUxzmQfU8g+HUvHePTeoi2Yq7qj8bx5OgVm2SYd70AuaQppNBGhIUOr7HiX2+3sIORVCrBhSRJihDapROtYnW1hdTb6b4EAVlA4IFIBAACQCACdASogACAAPl0gjkUxoiEb/VQBGAXEtgBOmXG6g9G4pLgEw7hAbYDzAdADeO+fU9kjyMwNSWUyb0aagvpOd68R0QU5rEmbVM+0gAD+uSvuYkWLAa5/2ESZ318ALeVB24ZZ4nAfwnXdf2h/N/bBpY/lUpo8Z8mMr/EM9dgnT/X4kJpIyQ3e8dP7BaPopzpD6Dxu/Auv01IMGxx1ALSEq8Fw0plv9yOv9GnoX/GqXpC43BuzFIccKsvdylcE0XRfNbpkbk6RAZj9XZWRo3W/3P8E/7Km2bVndIQVSYaF8ROSmwYU1bbN7a/58SY28kkcnH1+2OyNOfitU0a8kX8/G66f+kHTczWi9g/rkJOTIlVf/n1vVWxVTk8pUzX4dl3hhO4oumGwLgO+V/ASY3qsiNiwgA3EhewJ9/0MwE46aHZtpS80IBJgi+Cd3ZJNvoAAAA=='],
      ['plato.stanford.edu', 'UklGRjgBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IBoBAABwBgCdASogACAAPmEqkkYkIqGhKAqogAwJaQATwD323md2AnNDTiffrQYk1eicDXTDKD/aPICR7h7IzAAA/v+9/aCza7jHbY4CMJc1q9w2m9bv3xuuxnATt93Aiw/57HOe0v8o3uNDd24b0WdMp/qcfzFwC5C/tH1zWrg18mp14Lw+ykodHwCjl/vlwo/evNvyL62fvwx8Ok/gj4puBJXJhcBLy7wn1yiOu8YTJ/GpoeTa/b9EYL4cgpjXbtcL6z9GtjAtdokF1+r/exR5hES+Vg0f9uWWfOgvvHUMVy/nsx5x52zIh9vamMnRfDzkFYSfdt8fxAJqSe+pX8H+YqZvBR4gCGyZkP+UhLmYlHYp0/Gt15M5EsE4AAA='],
      ['www.shidianguji.com', 'UklGRtgCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSLcBAAANkLtt25m/E7reJN+vtm3b2NxummzbGG3b7mautm3bbj8meYYkb3I0IiaA/9Gs0ib/i8N/fQp0zHbv0W/I3rXi35P3Mp4cE9vHFxw08P3zZ3L/2KJjkjrXaVqLKzP/gepXXLY9INA+t3Vqj3E7TsintZXH9GKtS/4+/NyB7vvdY0oNXJUgtbZP8YF7v1LvHy9cLU5VLdH43Qd487VB8Yrnqetyw9RLvKqep+YlSNxrnK3cY3LDO/TTX0rFCn0EktlVtiQmOCEklV1lpQBRGC6K0OKaKNGIUBxLw7JRICGwAwDTIUrbwlcUlu2RCJQEOJ7QojRM1yNhgl0D0/FEqQRtJeEEwADH8ETpo8BWHiUhTPwVOERqgQTYIAolEeETZZACB0SFUqaOC46J4YawEFfnTy6j2FdHK1YA9y+g8iJJuFEtZ8OHca3s5Yg/BnLWJvkC7uYtW0WeapWz+fAHKJeLD6/h59YRxYaujmvEBoi9Q0G2oZLeqIDdL4YNbrXkreuXp1v6355/qCLD/37amhMgtfxo47F9Lsd98ve5Me90dsjW8vD0Sya+zrPj3wj8veUW3uSh5/gCAFZQOCD6AAAAkAcAnQEqIAAgAD5hKpBFpCKhmAwEAEAGBLIAZIagNKA6wD0APKS/Y74FvJuKWr/t9AArJyfDSinfxf/NQhh/fwG/2/3AAP7/8Sy83fxDc6DFO3QT1ptDZ1qT2hhhuvTY94/GgzMzAxYNoydgIIKxFMYvsf029WMQjx8Iov6wOr9qqxbG02fpw1lNlUzTL8rFU8CX2lkGV51k34Nk/rewrPT7ygT11wVd97/EFggfm38CCpnBEHVlsmQ3vqSvwR06vrsLumAzclnABAAIT7sFd/OcUpGkeEraLSQasNHmnZFMlpUk/esuxbpsGJF6aUpZBl1u+OPQZ7AAAA=='],
      ['www.onelook.com', 'UklGRqwDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSAoCAAANkLNt2/K0q7q+1IsmNTQT7u661W0t3ZDIcXRXXH5BDJlgrrcZcXevC/rV3ZAvCfAlJCImABeVF7j/FXfqYpgxuiURIsbdIoBg24X9eYHtCzs4qy5c7lqTyS1b8yl/tk1SIO0QXr122NwjE7hGkrbhKdAdz+S2iOvg4bEk0+GVTKq2fAlanuABBFVLMPoT2YUKTeredKXVLz1phYCxodVTIA2bcfJZgy7t64eiq39soE5RtZUfVw4ZcfrpbdWHaxq2C4dCtOaC419wcclapAHb4gQJwYLndXM5LvtfgR+mOyBe1np7atpEl9L+gOETIFqO6glVDcoodYkCUk9zko2F+2z/13RBfShlrDhHgW3ceD4WUMRaV2FC2AFRTBDU/qcAIWIatz+YjhCQpj381UKCKO7g54ftnWiNVWB7qvxqHLcBjKUcUl9o+gccLIW/ozT3SDg9qApFf9Qi4lf2A158wWWxVevprb0s4meDXybBpaBTFabrnkJwAsCvhvxS65JzETUcLzBpQw8J2P6+NOW/RnX7qTPh1yWUxytaVSlqFkY+C6WQpmt4JqeuAmnwK+LgWKBtBbAq0/emaioWZArWYNgEUHxSeNICS+XaVJK9OmSWPDzGTGzPgfhu4GmDJvn3b2R7TB7f2VEBCgngWYX37/1ya91LuL7Qzq7aBGw77fZ4BE/dY5xB6QpWUDggfAEAAHAMAJ0BKiAAIAA+UR6MRSOhoZv0ADgFBLYATplCOBvAPxV5M/cLtXkgfgH55zgPEA6QHmA/Wn/Af2bhAP6P/hvUA/sHsAegB+jvpVftp8Bf7n/sv8AH6+EyARvMkQ/Dk9bspDnLYKaZaHxgAAD+9MkW8/7/xnqcHn2Yyu+HcnK6hpN8qDT/CH5z2ZxRMELLSWAxx35Buhg78KM8c+FqUkZa0kElJUAAPRHMsg08nwefKmu09vP+wu2yrMdGhqGpPDoDoVdCwc9Moa9oS7xYg/oh0dttJnLpMfdGQLICqWamsqjky9oXIhVkNg/cxzArdd81rMi+v9hdtlWavoviB7o00itrZZSKO2kqCG6gHvCfyiZ9hlDyXj/GgxcK4g5r5CFj5h/qRkFb/BmPCNfmr6I81qv6v+DXF4965CX7AJNFTF/Gsm5lkmAWwWsl48s+zUeVRId1lvsRSov2y+akbzjltKlfsEnwpstAj6Syg8GOH4Yt3CXN71SjMwAA'],
      ['zh.forvo.com', 'UklGRuoBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCUAAAABFyAQSGwj32ONiIgDNW0bQffjKsSCzn5rRP8n4AKdpHhvko4MAFZQOCCeAQAA8AoAnQEqIAAgAD5ZII1FI6IhG/1UADgFhLYATpygvwDj+DJ4qyEu6gtB0gPAr6gHic/qBvoHAAfoB6V/6Z/B75OWaATU62ss5WZ9vlaWmkxv3ZhEssFaDvlKf61WHkIAAP712UQJvkcjD2txQ0mj0PDlTgTaZjBZUv76ztxStP3KkxcU7HkwCW4cD7Bvfz2QVoSMrB21ZLuv/BA+LetHAfmpajv/bO/0j3cdvxf/+2zax+88r/Q1g+5sMymLQLTWeuTCrXb3DiOPIKOnUE54iDQPn698oy1vWBV1PPFIPc5qLAsXlG3hX/CcJc7Idupp6qOydDCxJy8BrgOsOjs8Cx9JaZJNZ+vcn4hlyePqsIabQq5wls5C55uFfrzFnVXH3Uvf+CB20I/cyB2/puDWTi34RZXHzK87OOtSCb8/IUX6pf3YMOtUNZCKDdDwuOpp8AqZRlemw+b9J5zl17xyVlT/JewY4M/jcq7dFf9H3HQ2abCsMtaUJ/fOCKH4oZpP3f00P7FqqEzsVseis1xusrQx4BXyV/MzRNMo3SAA'],
      ['scholar.google.com', 'UklGRhIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSE4BAAANkGtr27FH9/t9sW1bp2AnHcqktW3bdsYzrW2jtG3b/H6/z5s5goiYAPzvXg6XV4XFdnzetPOvOOOGSNX7qc/N30S51vwBVNY50a0PxER0K9CVMopHjwkwTm9QoF8OGt+1+TtF7vJRwTAz7XMs+8LnN/8b/JYplZUXeJIrFVCNotr2rVf0meYmQCDzq3wz80nHfvi3SgRgURva8BQsolOBYCYlNzefz8pTIF72mjoIsgOX7rblhhiZi//f0wpZdaMjM9uECVEph/sB4EO9SZeTkG9D96D315ZjLWESSfVoksHw4cnqOJmgutgN7odToxT0ghj4gxR6i/DbBNQ/ID7wY4Rfjyi3HB0Z35+zFIzW8P3bBPKO4AjG83IH7cngiDkz9LtBouH0wEiYxHSUx40QemooosrWiP35uXCKicHjreOePtKLm1hF1bX7/0AFVlA4IJ4BAACQCgCdASogACAAPmEskEakIqGhKAqogAwJbACxJUF+AabVyXixtAu582Abg/n/74/vwDsd/sBz7map6Y9CnfKP0vLY6uo9dxdp7oN/2uOBUJiMUxQoA4dMwzTPFgAA/veWV6dXKzPWj+nUM+pfFmpwRWrNp0eZSt6AqIhaEsQJHnq1JVU8vAsyGIpr88bT7Jf6MvupBWxIKw09E0V/jt59LdVkbPf66/894K8jsIjkDTX+q8IBkAtV8YfSwTze3fi/4Am+OBAuKcCNmOby8ux7Pl/TsICA9SPn+JsYa8tHswMZZwxEtm/Pn9Qz33Vn9Jr5dzhG7hAvbw9/H+EOGdMF6gk+Y2VyOjcS3zbCSaKExAcmHkZS3s9B/zN3/+n/34XS57Q0d4XU3SS0l0Bp0e6F+/apRpRPbHa5FOZ6qKX/4nQz3ABH8RwFDMnfw+PL/gCD0VMdZ70x8YZtku56ma4M/D63ZCu5ldnH8mYuVU1MDUjHf5J927Wuo4SOX/jU/C6zjccUq916xKA4mLPyg1QbFi5GGaPTrLaXvjwAAAA='],
      ['xueshu.baidu.com', 'UklGRmYCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSKkAAAANgFtt2/Lkeb8/7u6uuNsEHEZggXTIMND+bOA+glurlTtdPF+Z7y3pImICAJEYm8jZCN3K6uPZ1VMbwGyl3oFCsmYGTfoRtLl5CcXC0re4vp+oSKgn79LaSA2cVPTMdFhgHUyBV8QtTLASF+HfWxKTrFmY6s9RwdJ5PR62slRvzu09xCBvv5/1BS8pk3+rWvtga7lgEUo6tYcVANjTQ1MhA3UlW59n7xoAAFZQOCCWAQAAsAgAnQEqIAAgAD5VJI1FI6Ihm/1UADgFRLYAPBpaAuwDeQP2uiwDuCMAsKcME2z/sFZv/2fnRzSUAi5mTSQoTNgmUTzdBT1GS3fs12AAAP7+w/NLei5/wC+SD8DpKY2lpudSqp8iIDodriVVG2N6MEIGtFye+a9nPrap1L/3b1X05aHXvDqiSjNN/7PvY6CYL/1Bf5O/dVY1/boIplSw8K5KxvL1WfIyfzGiezOhH4J+bV+eT7ySTI/YwdQwRO9mjfuej/yHiq2ES/rNgD/5n097lbJ4wB7rj/IvySdT/qpFf/zIrrgs1/h1g1WnlcUItN18y8Z/38Qj+P+95ZjNBqBHgSF4U/+sYHMCdtq4f/h5fRjBB97/b4ytJ3iY82mXT/GLDxDcjdFAHqQfT19N1tu49HmrVbJp54OzzZKUxNvoMhBI9hM9Zu4jc0G8iz24DvnQtWPBY/I077OKm+/Mni/XiXbTMFO47VB3sntLdDgjJb1TmgsfwxWifoJJQ2RGecV+0xlCtgE6Pg/1vddq7GHYFtwAAA=='],
      ['search.worldcat.org', 'UklGRiAEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEsCAAANkC1JtmlbtY7ta9u2bdu2bdu2bfPYtm3bxt77QQdfEBETQN1XbaArUBFXVY36JUVSKp0mzeoKoJYxOV+hLfPK1iWC/oX2EmT3N7BQpPFcjHrcx+Q28iUZ6SjaSgSZaFwFiDANzhApqWeh8Bgo/8VgQ0g55A4grkDxWeAMu6FquSB07t3RuMDDNkeReo2R/KZBL3gIBxYDev37fXgQL68XVAQyEsr+whZk6mwad8JVTnMoFNMfssvBciR55WpGKkptj5+OkKUOVaAPuRLYHVgpQIPT7Wm1c6dERkZ9tIWix8M1nYB8P6Ai9Pq1AUoT6r2R4d0HnSHmHvsFZWTrdfJKP3qyIVvf5UrFZPUX9tu7p5Ugu6Ep6UtdEqbQURIuxYXd6rrPP35D7lgYU+p0ab+yzsi/MqzLJ9P0hso5L1kuPbQ1tl6Ljh0jLP5UJVW4Z/ZEmLFhV7iMGPNNjMoIfr1MaGHgD/V0EtK3j59pIJgYRoC6uJL3U/SVx5v6Nq2HXgFtnggBRxMOpmye+F8Thpwu3JSaSiM6hUaZLvqnATNgyrhT3q7nHQXosxv9fqfK0MA4u+LyLYCA7gijD/hdzipGmL1YAmXoCJCJXKsvJxtRb9lGa1ftiZUg9jKnRxl4yePpp12TBAwXDELa8wr1DkGxqQLi0BMdV7VQQbrg70sa3QLRTRQuvWHZZuFQDXJ+flCn40URhNsqBok2bz3riQpBdcouIPUoNVieCKgcbw8k76LGGw0Fkd9har6wypAXX6nFvNVNw6jdxJ9UFwBWUDggrgEAANALAJ0BKiAAIAA+XSaQRSOiIZgMBgA4BcS2AE6ZQjzP2b8VeWS1oMO+kcIx5gP1j6gH6c+wB/Y/7B1gHoAfsz6YvsM/uB6WpgPmT9IALw4QLTu5HTyJuLCo4vwP4OdGp085Xpa8AAAA/uvjdYoTDMXgeCDp1QtGzL7CG7NUi0bkGRK/5LJmv8M37+7f+erxcvwgejAiQsIDS4oP8ZfE7B8v6YgDc6WwuewhNtDB/P1CmhqegT/f2fxW+mK5QJiZ4ZSeQ5UWT3u1DQS3Rfz/TS81fjoIxwIbp+wX09Pd3RiH606Iv0ts0o0z8R6+e8s8SKqUd4N/eBqMBX7r4IrfIX3rVatOpYAZ4qARhxu/XfxWjHfLsK9lOPxoi6l8yJeQQXXdrd2y3Nctomjr2oHYgPd1s4kf5QSMEp2GPhZGWjz9CmJdsaoaTSPLE1aYC8Lnt/g8sPuRLR/MrD8KMpWHgFH83QgmaTlhLFXA6QAMxJgZpdxbJMyLwNPyY//pkTlRC8lsWho6Gt+v9Ia1mtn6fZPJ///7+Axu56b1CckDPZfmm13Y8hiKnuB7Y0esAAA='],
      ['www.goodreads.com', 'UklGRoABAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IGIBAABQCQCdASogACAAPmEskkakIqGhKAgAgAwJZwDM13gfx3k3T2v7zmNvyIyGD8mbkFMI8Zvz16J3+Z65PogJa1+nSyMB4iC5UwfLgQu+UksixBL7AAD+/uwtud7lZXw0nwAWjI73Jjog0/+L4CDVw1F8ff/oyx4IkDv5OYw15Kh1pjKO4lj/07/1DX9wyjXS+wwnI2LVFFGC3qnbU8gf9ktL0MvYQqgk0f787xeSlPdzmPkoqtPj68HFIbEx6l6Z9//fpDdiiYEkPtj4EfdURpf0jx5z7saas2aoAzP70iH3H8YdqWAwWIHjuJqgR5hlpGuzVM2ecH0XDQgRfyoO2jq6ZpYdL1TMLXPitqTcAp/t2VuXfs6jZE86Ag1MCUgKnKTdlQOve1irv5qe/ts2e3/4NOEy4uUu8AJSn65mML72qD0YwiaEprH+flfvF0fePJWrWZXxTsoGKC9nMuKDtZqAAAA='],
      ['find.nlc.cn', 'UklGRiADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSL4BAAANuS5E9D8gy7a1tW3O/QSWHOZkCp3/DDoQfgsnJsn6/1swFt4jJmACiP/4sWNv3uyjUEjeTUzUdieFWuvAN++O7KgQClIIr6YsKe0mFAqVksmTZ7VbgxWFilliZiYmIgGWzVnS6Z0biKyoNJIs6QkkAxCCZElnaarTCgcaBgmNRm8uSwwmmcBCkkmSDXAOABJBKB049mQusVAAAiQkNpjrDGoVCFDIsjB2aOarTicAJsHEEKzUAAQGwJIstM598tmLERREkAX8LvhdAGSCWw++e9drYb0YxGSFmcDkzkedXg0bGgDB7wYBYIMsaWFbsd8AscxkyQxbG1YbLAtPKrXtVpsAtlR6VmrtSgAkvdaDSggZILaNiRgwGCSPSo3OAmDYVmAArJe8CKFQSxITsU1MxIClHk7VXiGUaj0IDJsKDEBv6tix5MpEcubYxDvssNcb1FqXnl2beLVw7EHIdjFRqx1YSlo41DnQWygFCQLAJDOYJVkmFxojhQlrJUdmvil0Kg0pIJhJJgCSpUHv3KlLC1MJEMLIgSAVQ4YlkQEAk6SSZeg8yAxAr3Pv3gfHgKRjBgQpVQQFbDqC1QX8pVZQOCA8AQAAsAYAnQEqIAAgAD5hKpJGJCKhoSgKqIAMCWwAuzlAejl+gFUufrp6ToU4AUm+FZIwwJb+X7HbENXUtamwuAAA/v/Yge/UhEj1UfmHRXXsha+H8xx/a9yH/4xfpfv72ggB9h3JOP/jxo+Ewmf/MB/GokKm///n309rT33HX8Iy5rFFpI9J/1SI+j3l8LpS79RfBr0Avr8w3gNdbgv0tL4Kmd1LvFvF4xId4+KvKq9//2Udvj+PpBdyro4iT/DTQfOcmTsXm150MKUKA1jdn70tptE7GZ6GgVaSFxgKi/0OP9902onp9d34I1zJY9VB+X87iI7KEgIvxQhmwBYdTqXpu8HBfdh4P7PucyglR9n83ah2mLVNJQ/16wyYLUeU7vTDKyd5CdyUm4aetPWuZ3U1vCcVGyJnKiUtCoAAAA=='],
      ['book.duxiu.com', 'UklGRs4EAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSLgCAAANuS5E9D9AybYdRZL0JZOZQ3AUV81qAbX/pTQNuZMzPdzdQFJD8QoiJmACEL534gBIQAgo5QxjX0aAOEJYBKQA5xwxn0EYYcSBMUYEzWw26/ScIMA+gzEhHGlMRQio7Mq1505GAoz5hBARU4VSzgFTTMHZe2BWGQTwqVEQTdRiIbIIYNGws60b16JFZMhHoighk5lREQAAYaAYgdELk1lPRB/bcjD5w14P/u8AItZzgxeSRWekAIAJAU8m2UsCDDQmiERimmLBxNbq4mIDAEQUwMWtEwYAqsoGEPUKaIwQW+/8aqEAgEVF0ewJcG6xSDqRSxbJ2cUMmtVGcisBgCC5dQcEgHOreycnwJx77plroJxaRWcOgJmVIR0AADN6aTBQ0Kwe/aEIFDQFdApgoKpmAQDgyCBKRtmsqe6ITsRUsxokAUDgDHxUkI2eygqIRPVo1AAAGAVACBjn/heIjZ17mQHSu5V0DAMAZxSJktmiiv5nijtRYcABDBZZzzDiTANEjGAyEv9rTFF0esCcGxyRAMCBU2qkVHWlAx9XRdMEDkgiFAHnmHKkd6GaLfiMSikA1tmZzBQwZ6rm4BdG9T4WkEYVi4HrRUHWKAcOsqx3MJu8QD7GxEF05S8V2drJskoRAlBN9hogYFRAmDNOgdibORdcyTIBBIrG7PUUjIxjRogGjAJxBA/cLPvbTkAcUbPRnrsWQaGYI4OmMlXxhAjFsuQ1IFCtCtI7GlxJDBQKYCvLMshACMMCAgRALQAGO9UPPjh5cqHUxSBKgoFxYBrHTFUpZ8RgK3mkfpIcPRg12eI3Z2eCuUYVzjlwhVKBONq718BJcY8dJU+CnnoUJMo5Ag5c5ACSiN1QAGfZg6OTvzkxKB5ETwwIQQgBwoLoaLUyAPCCYat7RQJu0AQBmIAAceCMyW7ARwFWUDgg8AEAAHAKAJ0BKiAAIAA+XSSNRSOiIRgGADgFxLYATplCOoPRt6nfCuBBgNsp5gOgB5KvWq+gB5ZnsuTGmiWeTBMA/UBrn8GaiJR/MyvNRUNl62buTJsGhYrluo5esZWAAPxOvtMfTWte2El8x3pulIvzvoRWC/c/rxG8kCQoVf8zAqazmOlmoOblCfNv7aOb4VrBLXBRbzWcZy0M8agwzFIw2ed8tVRlj+22YgzmNOLZz81kclKWxDx/BSSOIJGJRDeCVpv/Hcwqf9/+NddJb6Qh0e5h/NqHaKIqTmd+13M59QctBb8TNVVa3KAJ6YvbObssWrX3YJr1nwrip+y0DGMpyZkvIOY7ZyiCxGyiknpF3Pnnop2YeLrPpn8nRJLkUi5kDaWYPc/mFkXXz9Fe/TdsTGjCFN35g84D0SxZJg0uQ95JoH5jd56qpOL6sEa3HWDkW4u/m3toLvBoA94xpzQCk2m/SDjDeTpv4JmDx8exHrK/U7yhzoE4xd7+2u1M1g7oQFadQ7+5IZlh/II5k1AV58fnXCNJHf3MZQ4PWrLEyF1i7ItY12WpMP8e95tCWQt0FOvPfGMWgQhldRhGGG/ZX4stYaaI0w5xxszGh6WH7//uNV8O2fuezpmZmxa+bVPkryEH8LpTIkihYQC12duoAAA='],
      ['z-lib.sk', 'UklGRi4CAABXRUJQVlA4ICICAAAwDQCdASooACgAPikQh0IhoQnLJAwBQllAEmAszn9JeEA/1X9A05f2HfJupW30PHc/vfyzT63/KfZBqwH45cwNGJ/kvtm+N/+m8q30B7BH6pf7oxZQn40S7/YK0OpO1y8Gk9jYWqpseLN+rXVrLe4rVIAA/v/+lCRZPzYJ+kh2cXXw8DD/eyH/YWH6+5qHGu89pZemr0gW1fvfxhF/5iHLdQL9yhbti2ri4gzvX6CDfVeHDxaHQfq+e7C7Z9FkpF7vjBdiIuHgKC7PYDZlu1Aov5sY/3XD+nXKq18vxeHdrhb/w+3Q44t5vNBGiYiUZH4//IZ//obSBo8DQAxXZWiaHq8CFcKjheww/jNr/DflMdgQmlU2xXnRnRDpq0qTvoEroAheToE0UJHe/iSw/8cLT9EgKMJPv85cy+OqgB8lPvX4ydds+gcyUqK9IqbnoAPN6kLa4jYRBv9yeOnI3iWwa5OMLkkoGsALYZst92N0oR/EOXDP+9ADPA/5eZX8r6r+/Y0gbZ7KjkLnMAOkQXsPoNacdQnvx5LcGmYoiyZUQm0Cj95fwbQOMrb3D4fXfmCp9CVJVbXH+zGeXCnscoCcmN4WIsusyp/l2CuvHuv135d6+DljCJ48Y+jwAwhIcYpGQc0JM9fw5HjW4T3pLYRi8npvJn8zjK+ns+YWIv3861dlIcf//a66p9JE/4nekjVPse7lx2EyTM4tSREobCuYAAA='],
      ['libgen.ad', 'UklGRs4BAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4ILABAABwCACdASogACAAPl0mjkUjoiEb+qwAOAXEtgBOmUHjrUAXZzvKJ7qftunwHjc+i/Ug/r/+jXLrIInf9Cv4zUEIb5DgmpnRnCIta6+AAP7/tVQD0Mq+9jRfD1P3h/6FN0L3SLHCav/jtqBjunR0CP6z3+2f/7QGJ+DyHe/pa8SL/wkbW/n+aeevtEgcxkBtFIhXf/4rz0wGvx169b/VNbSvHiUeGNbLnZ+1eK/5gO3h5FtdUVBous+YrePzs+pw0g2ZN39jVcl/ylYym3XxrQB2BwWUT+kDJ0U3jDuj6kccqTqVUSKIUK1oPX/LXlRVfrOsfJN09/Ouci51lOARutTdTg2/DgPrL7xwM7H5//9Fv5oLYzqr4qakwgUUMZtW1kkvWD3697eTpd/+6EP8rZqfR2oNVFbl1dQil9YhwkW7Ff6C6KLZEXlLLC7CY0jVh/23hcVMsvssdfHFcwAQkFv/jgqYn2D5QvBpEp13YOGUXlt9stX48v0Izbe7U/woQ4RI2Dx//TdmXjydIdWmlYqbJ7XOJVd1ptxccr/yzvWdebeGDLLSVUBvTpsdQ0pVAAA='],
      ['sci-hub.ru', 'UklGRoACAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCkBAAANkINt27E3d2zbtm1rss3JxobNyWjbSTvZ7aTJtq04+f2/7/cVe0RMAP63Qd/usiPd/72Ny4q7pMXde6ykATkLbKinAqWrP1moAKBf0M1CJgBkLzLnyBEysz7HiISUlGoHhKUmJne2t7e29rkcDkdIUVE3OdUdhEZzCoqKSkqyEpJDVQC8pvXAMKccwjfrWyMlGDlKgOhXJS1hMgx8tYJ4bpz+DN2jdBAv9Z1XIeMuDYDyRvwxXwmSq8Og3qoZA+knMFgHYrdbHDoXMt2Db1RyWmRKkr/o1EVcPtMuBUAie4HKngvgccdTrDbmAxJ1/VS9wNbxXgB3um4OBUppyr6nCcD9dIi+WyF1QjbmNIXtXs01iD+6kppftkXBNQP5rwkpUD4C9RHNXwwAVlA4IDABAAAwCQCdASogACAAPmEoj0UkIqEYDAYAQAYEtgBYkqCcBwheyXc/Jl+BXSA8QDpAeYD9Od0A6wD0APK9/Ub4J/2g/aT2iiZJJ2+CdbJ1BSTggV6AAP73Qf/9yn/+3mf/7iYAUhOB3uz/5RYPYxt3WgVGbw3LOc3gKp/xK69ZWNBWwv8nl+Ts9Oc5WzH7kP5/alsqKaJIkkQe/rPVhJ6t2cW08mUqxUdXQ88WmUiI7khqDnbRPYHXUX/JSfZJGLmPGkJuQJ4WzvgEdnxKgiMBMzsz4xh5+fh3kxVYtzTUcJbrr/URIVs3bG+zfH/cB9f8wHg5M+N0nv4Jb0/nrnyVYTNeaCOjAwKYVsMZ6pJ4VLYyMkNPGOQEl1QZC0vlJvvWL3glzQkmiJoefd0y3fBqAAAA'],
      ['kns.cnki.net', 'UklGRpgEAABXRUJQVlA4IIwEAACQGgCdASooACgAPikQhkKhoQnLJAwBQlsAKw5QVS99Hyf8PP2K/2PRJcn9+Mmz5s/vf2q+yr7APEn6S3mA/YD9gOwB6AH6udar6AH7Eel7/tPcu/vH+59GG7sPrXRD+ZPVr9sct89m/E38ntYK/kX9i/Hz8qs5N+bf5TSEf7X+UmyGfzz+y/dp8Vn9h5Jvov/LfmB9Af8Y/ln+R/tf7n/5X///Td7APQr/WY3n/thuUfYRV6SWY5sz4zrVd6QlHQHHuoq0kv8XsMqmkszRUSgQ7wERE7lugcJbq4ZavAD+/VDwQPAu4CgNnzWRO98gLAtXS9afAfPNOpQqQ+H0ShhrEGiEE2l64l8ddod0VdgXMG+PolYVwqi+ioSlnegeZv/QHr/vkDxvOya1h7yuoR7xf+px4mjTyK5vrbKufT62//xnQdJ08Ysngeyk+4YfWlGtxIf8MGDnfhbxPmk+0Iin6x41x4KQgF4bIq2w/SlToC+nU9eqScVSsqeyph6zfGzpA0KNRXjtwQcmZoHptmxGeXLaOpcVS+r+T+5CrKMuwPfO/xv/OpnqHLaHWB8GXeG1k8PzlRfuHErWSpPySBGm7bdkM1uwMh1IAJt/obM8ckDodukNQ2TYNChhJ+68Yr//l7R12R5ajwU7TWcnuk+dtooU8X76SRWXts9Qe+JwdqsGpYzsL3cI65DVIwFbXCuZdLgv87kNk0akDIZKvAFFVX92RK3ijavJ8t0012A99O3b6ruLn/dek/5CSpl3158LSYHCaoOiPaAyLhnb6hwx0prh8HGovLPozDu7lqEUh1XtfoETH5L1zP/POAso6xs1LxjpMuhcaR6+zb9p3y7jZG8CU3O/veMkvqmuuLvVkRGB92LdyV3Ow/GvsR8z0wCZo28+z7uGuHaGRts/PMTHk/eQ4Ql7fk/GkLEl91qmHj+LsUXO+a+peNW9dmYqXXGxJGTHDKXIMU91emrH/9k+sb3jq6xCC7j5Pxy8NPf/m90n99KPL0PPg4kbMMRsfjVz03bTui+2B3Hy+1bhLNsyjt5vYGCi3IcoUCcbjBRQzAjS8LDs00qekMXk6dd3GnQefJYCX9MvtusHwgm2c4mfOoqbpzCIEbstnZHnchrOTDUK9EE4qKRRi3g584/Zmd5JKKnZJ+vfwif0TUELc/m/8BNmAtQzV2rts9BNh1n42l3530ZAY9X+f8tXNeWyCFzAQj2dBBj8o0BaZf/1gx//kUxw7msbcxfM0nscjyay1qVpWDlADTm3hOaqIGXH9Mxe7VggKyWalrcemwvc61oyVOf+D49lpOLFeM6Dp0bi/FpbXm5Eb+fMx7Hw5s6a9n8k32RikaHM72IFCy1DuIUS8u+EdM1H6bqd/HWIDlX2bI86V8A9jyMqCAjo9XPQzt+WIql9orKeENhLGGwxZwJvX6Q3XRAmRRZLuy35ydQNwVJtaOqvVZbzWw1X2GMnie8pWrxWCi7DpXPHJrn8Lp4b3+u4pzrL6tRIDmRFW+BQ+igZXL5rFaFYBU/GVJY/n/Qx/J/nlM/NR/tqgAA='],
      ['www.pkulaw.com', 'UklGRiQDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSPcBAAANkCjbtmlHM404L7batm3btm3btm3btm0jtm2fc0/yCRExAeTS6WQJB2LOjU4hrwM+DwZdN9MtecYq03HA2O15x+Sh5aCQ2xO1cvWsvM6lyNJO9wU6X1SaNBQKFegpI8kQaHFHqSlAJ5t9MmkZ/SiIC5NN7F0L2Lg2QIWPFqDf+4nEo29S5x6lTJdPVBL1J66VwKeLZwrYuFFvqRUEKBCH6JQQBXwLg86ofojQ190VDN8b93yDdG5S23I2+STjX5ASg1gETo/0kiTtuP4tbNpq4QfaMTostvaXSOsjrq8WdvVIhuBXwIF6JQ5o2VSQVNLZtP+6QWDwxCIp8/en2JgKpRai2PCx5NZsD4CHhQT1byi76ci1z2m1Nqj/u/HSIwn1zsR88fAJDGOnFcfWJpDrtRkDryHuhsFpYGEXFqG0k31Ie1hwJAOMPbH5M/WFRr6j8FxSYiZsBRJSLKi1cuQf4GA+CgFpgvFxiPsDcKcF6I/dCDRxQfEg8AsKFCt1B2BUxh74VEniBSwHsNlfqhCaG1cH8bCxkPIFOpQTClVA0XjkRi50Ee4Aw9HO8Pty98HpMtDtHD7vugDr0Q669PSND8DD8VDEAyZOdUubDbB7JMTMv4TmsQ46fgB+LXVeiNfmtwq7h2LciREZMwHiviH/dAv19R2nAwBWUDggBgEAADAHAJ0BKiAAIAA+YSSRRSQiIZgMBgBABgS2AE6ZQjgby+3DtchgNsB5gP1d6gHkS9YB6AHlmew9+zPsAfs2BJdW6AD+9+SdHQbA1WdKPWMGSJ6XATFP/az65iLf0KUCAfASwCyzFe5Mc7NrY/DuT+XU8wgf/pWI8gvHiCQdUsbelesr5dePW874deFLHnHEJP9CYamv3NcY/4NB7ybKVD6Qc7kHkrCQpZe0Lm15qk0Y/HN6v07pCtpZZdQu5ucROR2yLff/1YXB8CHwq/g/+MV998TSqW1s5fnigXkJaiE3g1TXs465R5eEFPT/9eH+ucVgTUWfF91LuFU8LUH2v3GMUzk4AAA='],
      ['www.airitilibrary.cn', 'UklGRoQBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IGYBAACwBwCdASogACAAPlUkjUUjoiEb/VQAOAVEtgBOmUI689VtwzgG2A5oDJIGVK+wVwB1rCn2N7SQ2Gsh9rhJBry0gQRYSMcAAP7J//r9MFpyCV+xA+AP97iuFdcL2nv54XkLgKRYIzgBVPGsyls6BBNjxxN2ymIO/+XCrN/9y9fzBQUjROa0FN7Rz/8h256/rv2SYBZusJZS/10VaU7ScMt1Hf/C4E/qVQyqsLtW1fTyY5N1UONe0FXugfUMs7Xiw/5dubLqYvooUT3b6ifcqJ17Rf9hAdyWr6QREt6Achf+qphfj/iG1/e/xHibWD+MC850D1iArrCP7CDCPqHevdHRwPLN3vbFX6G/+oOHzoyNy7Ow/4Mv2+Ffi5D/lbI/TZctOezK9grripdttk+PyIb8F+qFLHt7i58SfhRg7eWI6jr8iZSfK6xBLyG6HYvwXs3AkXhjTLFoJCorJYtbmaRmdCDf4AAA'],
      ['lawsnote.com', 'UklGRpgCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCIBAAANgGNt2zHnmTOx1Y262DY3oE2oHdsug02wt20n3aiLjXHwf98OImIC8Debl9dVl5uBh+v9mXNPAIzz5Xw/fmbkVnake42XDHL6+/DfGE6DdHr45j/Fdj+YxgubxSd/1ahBMKZcY9j+rUQdIgHwnYaTHzk2EGbxNeIbAEN+UkB54yhQ0A3yMeLJS7YCNOOlRh6HCup9BX463JQu0I1praGE2lxauZm0MkH9PpPS/XUupeudGkrbc20xVPzLF6lcKt4Xj6+eyiY7YJTGU/iwApeT4hhifgcAjDZUEDvY+HEjVgtYREIuHX491TsERNxC/LmjU1fGMPIfavHPM1GdJIHBp2MN/74dGxc3cmP+8Hs3rWB8ZfIktdfmZeD+en/xiY2/AVZQOCBQAQAAUAcAnQEqIAAgAD5hLJFGJCKhoSgKqIAMCWwAsR6EePe6NQz3QDgAPKc9hwiHEn6ae86C+oSVCsD2O2rQ42dLHEHuAAD++mNo6UF0fuBmauHzqCFT9P/IY/+yX15f/+tfp+q44yCd9Yze2sXrP2K6n6/5L30f//Uaf8ueHz/xc5x/0dnjXf8zHL+JJd9n0zPs6MZ27dBfbDyNxwCJQeiRVMOSvfyYeOH2R2PzSHvpHAj/oI39tCfZRBWBEKDO5dshGtZCsSzaz/sLjLXIAI6won/LHg3sTZLGGVRLr/8PyduNIJYr7cO5zcg3i7f1lzeO99rBsZp7lD/9SJYTX5P8kZURq6xGjI7ZnOajVevFew+7GpvdFKiB17//UurNi75IAlZcs1cRdzB6u9UbKXuT7x+g6tTRFUItzvuK99v8NiL0aWP3Cno96Vi2a1RfsAAA'],
      ['papers.ssrn.com', 'UklGRvoBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCkAAAABJyAgIfLZZzPciIj4BGYapkEDDggOkDD/vnrvi+j/BFRwJtH7mqTkAABWUDggqgEAABAJAJ0BKiAAIAA+WSSORSOiIRv9VAA4BYSyAFiPcbqD3S6OpAXZBvJkwiWenwGZmc8XmMeYPYE/UP/bDJQTLP7ex+Q6vosMnNkaN8klpncQAAD++EgfG2S/Nk7a3OVIbOBXl2VPYbudsxHgdU85XfzDntC8MBGj4NTed1VaPrhZCVS9bYrQ/sdqOD6VUfdhBxO/iB+183/43hKiJwKRYilcv8YZGEVdbfndv9R++sH53SOg5OAMPEZfTJpE4Ya7yXC3YJ7+2OM+9V7hyyCgEuMf8664R+WXq6MERt84vgc/1UpeqY/BsOWrJbA79NlcQv0/AecZp5AoOSUZSRIsR5+qsEo/eRS51nd8w3v755EoPqdwBgv9zaszlFQeE+Sn/ZI+V307rw4qgGQZ1d2mjIxIZCurDBUC2Vxh4Ralq1hoKrdyAunTz697wUijurqA46z5L/4ONrvj9l8lHaL5LBqojDban/zM0qJXxFFQ80Tld/PptavuXf/riAYyYfqfsqYaeA7jNur6HDIyLgnlK2/FZ/3z/riDuGYcW6JRXvmJFRcO9mSIcUAAAA=='],
      ['www.jstor.org', 'UklGRlgDAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IDoDAAAQEACdASogACAAAUAiJbACdMoR5n7Ncb2gkFXoW2wG4A3kT0AOksswTLPwB7rXjE8m++5xL+zY6X/R8YHcOf4zjBuq/On/jv6J+Rn0YftX/X8kfzB/xv7h8Af8Z/oH+967/7aex9+rx5NCLMnWPLjN0jwMQE/GMP+wWRLs8VHlcUwUOQYaJZC3cAD++//62BO3UyOdPBePeDgBnHRctwLmi9LgKBz//+eL2tetavdE2Coq7/Ee3PpOwMrYQv+9gOH4HJVNB/lc3ecqodr3f8k0A9BXl6IvN2Q0HGWsOztlD2ZYCxFlz5H/eeyl7COb537ks1Jc7k//YyHsvJy9C0nM8RLUBaKwvVVn2vNjq3p1OOah128/nlwBRAtJ6B+dIouNyNZDoQMv//aUyXH16f/+cvsT8YkSz9hiu/Hlcs/nnfxfsjockRm2E7cQhDOv8RYRSnal2M8g42/4DL6xrPo2blbaKkJmKm3k80Av54+RT/krxshg1icJrJBTWQgc2PixM/uPJ4lRA4hijxWhh4qf+wtZ0VX/pwg/l/LLQParjr5hk15HOCV3DHyOAZrFymsKHJs4EJ5m0w/OPnLP3AfyocL/A8P7IecJrMXW1Cshx4RVMukex8C3eHPW+ybY/LTW9//KtL+O3E5TdriGhFu0I6ygz2Qd2vF+wwJZUTKeeD/R/r8BOY/oWJNeHmS9HsNASEklroqFxKBPJYo2qsaEmCe4EzdA4IsgjAFXVu7H1RVBrp1dZgu48eun8TfiLjkqDjeehH683IEAkJ4m0M/lNdtstYLTRmWH0revgykgubLUT4Hl2ADSQZ+FXyN6dXo1asED3ntEM79/LCi3S7lwanB04eGvNNmZI0514nb9v3xPX33+XVE8oSjl0BgBnAqPW3+0fF6A5ggzVKvvIn8VFNJUct/XSpa8Aqy3W/jFo/KDxkgv/zZAHy2ZF98xW1cnaOcr3RGOoT0a44/0+PmZYYh/yZp8eoM139A/KDveLlcscPdxTdK8a1POWisBlxKvnQULvP9tBT7auV97tCNQiKc2M1fB0vVeE49sjfvIHLUX20X5jqSottSrm/j/Mhl6vpb/6JSoAAAA'],
      ['cir.nii.ac.jp', 'UklGRsABAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSD8AAAABL0CQbZNhDfC+zwHOERHBOwM1keQ2TgQigMhAABwQSPzx6FuXEf2fgL2iWgJF8FWEE9Li909IqwgT8vbSSQAAVlA4IFoBAADwBwCdASogACAAPmEokkWkIqGUBVRABgS0gAZ2j7dnAI9iigPUJzgfSnom9XD9VVkwoOH0d7p03zcpmv6W/nH52SX9dkeuuAAA/v5YYVJVYemOqP7jhl/17/kn8SlIhsaTLkR/H/Xos/zgG3cT0Tt6xsomBGQMUVusdXc3ECey+VbxjDO3185pHpsSGEvLemE25/+Vf9hcWgOK5VP3YUpv+SNHt9UDT4bSH0AVgH3nFE9xz6J4dX0sSAEfdEcxbOBSKRj637xO5q0O3g0nZ1YlPATtZbNf0/SpIa/AqKEXmJbrAME20Slx4DviWcOF9thKeUj9PW0+UejMhFV6FWtxi8dVsp6HVn9neu9FV4ia0LLhsOt11OqskZ2AhqhWrZovef5DvwP8nMuxOAoBEDmfanO+X5AkZo0eSR68Yqu/4q/7l1aLKD6WvTftI8QPpmSRvCAeSJ9uq+AA'],
      ['www.jstage.jst.go.jp', 'UklGRvYDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCoCAAANuYzof0CSbbuJJH3JDkiGZmaGBfSCeo0962kPmZkhkjkibGkQULCCiAmYAIRDbTFQAIIQAsrzPJHLxeoxKyJAKSUsQ6nUjuNsrQ1UEWCgPAGEEAAAxiIxJ5PyoJKAAQBrSwYzDMIcLxA67qhcTomlilLlCQIATCkFxAj19K2tpSoUeKAgYgihoOjkVlauuiYxoipAgSDAoFqIVOqooamRpqp9VIqxqbmevTABCkhJKDQxZbHYHhiAB4KRQkfHBx8dcxyrxQzHIUAIAIBhGfDDD5dcMlErYG2lCDNKIrG1jZH/7ujZqGCWEE7GYoQpADACypuba2qKKKgMWZ6aWurpUKIQi2xsJBK39GxBeSiU2hGZALEIAIBhOblcDkgLVLd1JEZyYqjBgWIsNDNB1HFWpqKhYWlGqUCIAQAhQBzPA2ABqCRDA6+9MzDUoxwAYAzIwkJXm5UTFU0tcysbaz09HgAAAQVCeAEGNY8ZeO2lo45pEwXCcspTESag5lmJli8+O++cDShXCpQBtU97wkmMXHXETokShmIK6rPHdjxvKCJKQAGBvbJHMpEuJQgp2c/f3vHajkkkIjHGCoQQEJ4iQEjZHzvqhGPeea+jI2AVmAFGKkMUA0ZKnrkv0tIyM+dkAAhTiggAZkHdpx7qAhWL/ZNIeYwA5DzldTQRJVTFOQ8oKxQKbaWUBwCglAJGoO4ZfTNNLZYRCzElFABjIuNA7b7YTshijMG+A1ZQOCCmAQAAcAsAnQEqIAAgAD5hLJJGpCKhoSgIAIAMCWwAnTKEfjeAfjlyBnCBi5Wr9QG2A8wH6LbsB1gHoAeVp+1XwM/t1+1XsoHaBpAmW+eA9ZqNh9uDIzQhyKlGC25p7vra7WAGq/2aAAD+/7m2+2RyoxQpbSbPBZVeRYXRqs8c0ZnBfIGNU9QmuCAK0M2gLijV6ccXOYbG3xEZfWXqr94fQFwA7Y6/vhanIpRKNTj+UBf/huSBN6w1Mb1nzrM7KWIQEkW7KyWolBdlTj8tyFdivQvboOrB1IuPt5O6culNu3SqilZAuekhMOSVxtMKAmXeteTkJ6fOe7PxjnOt3g9hmx9cy6IIdywD/4mN3yLOuX7DUGd3wBUwFGmlh2Amf67lQM1UOFTgF1q1VVXnNMtF1R6uoyQqCi/X8aUiL1c6T58F5PQ4rlSFteY7FUNN8O2122ruv/4NfoG8AH1mKCUd98/mA/Cf5avvwbRUaOoW5CZing55spa1T5vMs4cjGjR7IT+Zu1Ug9QXwC/N7e8x/FHRLuZw4zakbOOt6z2bYI0ne00vDC31qAAA='],
      ['beck-online.beck.de', 'UklGRlIBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IDQBAADwBwCdASogACAAPlkgjUUjoiEb/VQAOAWEtgBj+AiVYArEs0Amt/iy+d/YE/VPqgehX+syYxZCoyTAx0uQH5uHVTvy9Sl7zAAA/v9QAfmOt/8TQWrKZF2kMrCnYuM9b+LQUPVDX00H+qy2RAhc8YjpZVqSRLLa//S8/NEP//PfV//js/k1A5G3hqWX6u9tRmOD3MSWC1/KWdf4V1kXyAY+m4XynD+wt/kM4FUetxhthrqUIS37lfCJKElfb2isfVFeeC/pa3dDt/19G0X7BZRUGFXfykNR8q1LEj2XhLO/qqmZvMszU91+b8iA8f3hBtbItXMLEoWLDEIbl5o/DeRDpQq65zzqRvgGX0WDmQLzjMJjK1tP5L1e7NnnEBaSiLIkpnGbzun7/xjePqr7jsw+Fv5AAA=='],
      ['www.oxfordlearnersdictionaries.com', 'UklGRgADAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSFIBAAANkGPbtmlbc9/zbNu2bdsvslUGheZnZNu2bdt2dG2ffWoQERMAo81tzAlUIr4MdB2bc53MCZTiXydPCtmRwPoOFXQZx+AqjzVnf7Aw7ayXwkgmYcB1zWmlMXZ9fmBpFT98aq/UkO2oWMUGcB3/uFKmj9dGQJE49Dw9ra80V0UDcBlb/kHHZQCUSXD7jAhAipwWUPj9FUDaVPQ8o88CPkmgz7TukKMMHJJo+UsmkQvwMq6buXCCyFeMCTe2fKgIJwpGJrHh5A+RfgvkQvUYqiu5hAPRfeBiqDc91SUA/N1dDDXxPgA4kupB7d0vnWc/SmiptpjoiCZaInlUFKfeQO/X6VFPKi82wOCV08NehJXi9WoYVmw7NxLO6toqGKu4ON9Z5MozpFJ8238eLD9O/Mlrd9On+rj+kTlYC57sOxqXGWCp4r+7+BWU/5+99V1GzAmMB1ZQOCCIAQAAUAgAnQEqIAAgAD5hLJBGpCKhoSgKqIAMCWwAnTKEdQeu8UE4HAl20F2AbxX+4Fhc/YG8TcsJMS8HjjmfxfmbaFd4cxEKeziF4i0AAP7ZJs88/cFf0gsaJajKfB92Z7miNi4FTRbeJ82J0RhelBrpvnwScIjJGVYWdpVY5Niua/fpsJvbjSSYZzuHMEgbI9M+maqTCSYZco/NTiwDiexGEFbfOKqliygOwzOwMg2OhXhWH9onTL+I/EqXijGqd8b6fsuRPZzdUnsbnIkET8K4jUDCeyu8bMA5Yif38rVHNVsG7u9Tx2e0xCQdnHve5mgVGEH+I4aI3Ur1GdkuBqOPUlyViHJxITixx9qxSLyrQ57c1m3L+qJfiHmxq/J3MI3WT3pucSv/IPnEkrZexQb9xK7SL0jSg1K63DYu2JJEj+JbI3x8gSxW2Ia73D3LsbLO9y6XwueqPYylzFxQRVfQLtsahnZpas/ViKp+2EY+oPOEGOh5a5q7X2P/jMFR4rJZpVodYKWAAAA='],
      ['dictionary.cambridge.org', 'UklGRooCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGkAAAABT0CQbRu7wYcwhEVE7JIhYBTbdpMXYiASaAKqAvAACqqAKiEGypebumYZ0X+1aRswzlA/aRQldfL/S36ZFHLJxKhTfDVDbKEDsUWOlAUeWPQHDuTrbYjkPlsPEN2kib6hsh6pUUQn9wkAVlA4IPoBAAAwDACdASogACAAPmEmkEUkIiGYBABABgS2AE6ZQjq7wD8TeTP2JMAusKcBtgPMB5JPUAf6DqVfQA8sj2TP2jtQTYF9c8De5h6dPhvzuceqyZYeKds+mBy/5H8ZE0r3KOzsw9j5R9mSP5gAAP711YJJ6UD0/NJmrW33qaBtr8ArMDWzPczgGLHfg7W37GuFq/VjQ2vw1IN+7KtPm3ZsFsTf3mN6ziNEf/FnexBT1cQ/qwL8VlN1/9UzP2uzNzNQP/lt961drQlmbQu11ev/2Ch5CecjN3ecyCtIOT9lBzw5o0r+jb+bN2nmNCoHGdCTmt4yIZn0/wbW2Mk42OYx3j+hMLnvruiW9vn6uCyp1X6nCV4ulK7576ZZSVQb+ghoDC9w94+uv3Xhe/8UocIG8BlvUKsbz1BwRmfyX8o/HbGbxBL/Y3LqegBklG7KDO6rZlnjFGpHcTgoeUrPzzOHRBWjOWqnwEyR6UVNr14QwtMMe75IXYj8LK8zT+wCElInHW/SpG9+/mG4fhczqruHrzbNdf1R3qDAWLzldIIk0tM/jrAGHF6fDeWRBiah2+Kq6yAMZjM3W3C45EWcAGLoXKqD5M/rb9LuTpTfpkX2Z+p2PUFkxbZb7411oHBEKojX/144Zux/mTX9UMHPBzAkIaqp+wHlMs3+sQgAAA=='],
      ['www.ldoceonline.com', 'UklGRnYDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGUCAAABuTJE9D8gzdn/tm1+pimaYViBdQUje3/rPEAO0mP2Y4+w9967FYQMQqEVSqJoJJIpHyFiAhS2bdso3btOrkAI2HV3HdpBpZ645wUNFNBK0G8DRMMCTlmxzJsBI2UsAEFVNFB23DHheJB6IbVAJqBWKDmxHVcR545MeTMLtMFxnFzKUSRO+4CYgIWGKcYrHPtjihlwJK4fzyE4SRGob+77hhq7hiPCxLbEvDP/5DxKEIRSqhaLOLVKI8iWQxucf174xXAoQUmsWLHC+uCHnoOkFQrnaDnDcjxgJCXBWFoPFYNKjCmEYZQMrXVNYgX0MOMRjBCrpU4VzlkjExIxIoFRCUJxYBGS8UXGcmDiBuVirk9vqqadKQxIkhTxCAYquUyJWxYLt7UP/jFAOnBoB8VJmQfe+MFSJtaEGGIIr+FYBpWIcRxXOWI4BBchagUn4PHEgQSlffHHEUfiOspLYKQyRwoBjworriC8Si5jMRTBCEu4CEEQUxeHBlQHiQGp1brzC8/yKGUD/JELqA7EADDSUKVSmX/FSAxypaDq7QWMBA0AxyIkasaD8LbCP2eAkSjHMkCinIbneUAIYxDYduSNDEgriCOawayQwNKsVstECOtIASICFGrtMR2fU9wSgfDmoSgCvE5MVVKwgrMcYCRPKzjdFBEEIQIz3gwMMY3OtAfWZWv+AE5RFA76LPPGCY4IDA8RAzDERKjuS9obtFTtInICrygYFWAkgaO6dMYuHxF4haa1jqG4ZTFJiADAVKYmBf44FyMVw+PGNqxICACQ+wOCcVczpgo1aFQ8aslcUcrB3DwAAFZQOCDqAAAAMAYAnQEqIAAgAD5hJo9FJCIhGAQAQAYEtgBdnKCqBRgHWZ+gB0nnkwAbBqnGKrPeMA7A0Y9YhDyWgAD+/dsGZRfw/yvuXPD10X0i3LxjTGteUMc6y6anW31tHFSSlDh8O/03/F2/4tMN7+icP3npCjajX927X1OiniDmmNUqpY2vzS9Xm9TsOXNrSeZa6tLy26bz/9lHb2v/h2c58Exv2h/xA/XKfODVg3N5a16tEvdduPPg+dK+ynmFd+Pttfmra3M418kOwTeS8PZ/QMdaRS2942r+Q7081KZMCX+2Z5Ka/a9iSAAf4AAA'],
      ['www.collinsdictionary.com', 'UklGRlABAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IDIBAABQBwCdASogACAAPmEokEUkIqGYBABABgS2AE6ZQjq7023DOAbai7L95tRoAmaJxocsZcjBr/MiHLhR5b4+UfAQ7hcAAP7r3cmUqOfnhiv6gsdlHjdZjHJfDywMcZxqs2fvlzpacg06//dvXyflKVyJ/+wd20eajkKfAQKmJop02o3lWQdCpJC/+vZyw73v6O9e+JvvCDe7I/j9TYGyOl+FDQQNdu29CPp52yRbErN/sjzBgrn/WRD09/n/8x+3VTZ9SZ8mGj1PhPnv2HZ5obZdCxGp7Nf94e7vTmicq44Xcbw5/WIRuL52A08l7Kx8igQv8HuMJ3geZ5tpvs4W3+qCyikr288F2JTxfM+k+SjUcaDKFnnARJxUduQTCS+DB2/7nqYOdVu9r9f7tTcbD1doAAA='],
      ['chambers.co.uk', 'UklGRvwCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSLEBAAANkHRt2xnJC7qTdFePbdu2bdv21trN0ubKtm3batt2d1KTUvIlg4iYAP6rcomy5UrkpuVkaiAFqLqVCv361i2qaX4OZ8qvBx8arlr/U6zY+AmFrvjLz8Lrd+3fs3UHLTD/a7xQ9VUBFB48EwAxgZl95jXsLLkqRYnUXKuj7o7GVw05HbqiDZLiFCizTofLgZj+fnhyaQuqxpvJi1RIO47ohzPLKlWPNWvRA3hWRIjb8bNqJRcayTNd4LqPuPNg3865BUbVWgMFYRYIC52sZRt1VIGMHCv6vpAAjLsAqLoVfoZiLFfy+ZMBf0xSfALkfNtcTn+gdMkY2wqSagFFagfa5oqsA0jdX2t28bJ1MaB7QqhtH4s0Bap3uOKyK+XVMBnkOc8DxaRusRFGrhOdGgINJ+7NEOq+4PIlI0KuLi4G0qSWO5PMHEOGP36JqetY/hwHOOZ2P/BW9SnWZlrxD2sRzNtQZkFJ8Ou/OPtNELUaNVL0xzsQztqStKSFApX6da+NC9J3vcRi4flTDUc3L6MgBaDGPbgWgGVX9MV7BVVKVKuUE56S4o+9WaG/MuOS+NsBAFZQOCAkAQAAUAgAnQEqIAAgAD5hKpFGJCIhoSgKqIAMCWxruEYWIfqDZneX2oHFv+S+0DtAbYDzAfqT/mf8BwQH8z4ADyrf10+CD9jvRiAnHDWAAP70HOPwTlnIIbFmXkX7nXWekUNAyn4jH6qvDJcMLRN8uqA+/v8vfzjJ1xqC/3rv5ycNNRuQ7f+w8L8JhRe8lpbfGE67yepHviiZitrkPIakr8Grba8294ChL0XJIN8SfBSoae2uDWPYJHvAIvNgjReAD0SUS9Z58VS4R52MNcTMcu9dqkP+0fjvnAV//8TFTn7h4DZ8OEHM/ntE2Nv03B+ID/iMHuh+9H/9yn/+uyf/7oLHHnpBqFPN58r9NjZLvjaOIn6RKSaAKC3+lSWvpytmi6EnkasAAA=='],
      ['www.merriam-webster.com', 'UklGRgoEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSC8BAAANgGNt2/Ho+SZ2ldIoxza3Eacd195ARqWxDdu2bdtx8n07iIgJQGiRKr0oSSvA19Fc3/jRByIl6S71pwcABJqEbNN52+h/eKriaIRJ+Mp061bTURgkvfIXkcqs+e4xT4g8FyhyY8s6BjxBMpweGoCmqn08QFUBykRT6j4GSPEvLSA+q8WDtGjQ59pXJoUusFSYW9UaJsg+TPtko9QXetgIshLBliRoGUEnZiUB83cxo7dDLaPDuQTCxLPQlyVg8jU6aVAyudk7Ps5iMir6bDUrGDz1AhOrdi613y4CeFqy4qktDQLAsbtES6h4jhsQdLy9SkPlpJ4E8wy2l8ZxI/pdbiAI6Rlz59plEbx29yHs46Z1W4aST4J4vm8nO6IQoWes9dSUm6jm4+d4YWhLjNAAVlA4ILQCAAAwDgCdASogACAAPlUgjEUjoiEb9AA4BUS2AE6ZQjzP2bhCXA8gD3AeoDOAfrt+mfsq+oDeAPQa8tT9jvgn/cX0RLuJ+2crCfH/e/w3sQZYGkCmO+LX6E/WP4C/1m/33YA9EBnypqeaIsU9UZxDb+DkfDF7rQAvbXEKuAD+8dU4/5q9hGvayT4LiOfGlz/1H/b/y4Srgl3ayj5Zxn/5SdN8e/2X/+R5u41v8mGsvfWFx47fEUbkHaL1/YIHtV5Sk2BezCPrbsWx2SO504zB1/3+1IWB//rqfBT6r/Hb/+wCZKokPhah8i+hRVPTj9QA/OkOCf75EYI/5dfPDbpHyo1TbXrFesVUf9pUaQWIfpnn/+h5Pj/kQfj0+IJr8P2jsHwy/9m4aDmMBWJMf8TDDfw3raHD/6B5y708EDyEiCko8lJRvvBoke3PpVOPF0Q2FI+LKo2LAJek640mEyOLyswuK4c4JdeHHE1+Qo1efygWwNO+ixgtCq75hX/KqwXvQnHsUt/z+xyx2SgCMLr5Lfhcwf3PWEgpONlL6v/VXlrLxKx4w905e0dOU34s906yFSzmjdK2137uvCRIJEpItMdwDTvjj0zGTUsFE9bOo/Xp4zgh3Uv/EmqPhNJGVE+rMXRalv6kPyZryPej0TSRRbwv3f1KkK0sUeSCX+swASEDgTV6+ScCpWlY/j3C1UvUaJC6/k9Ix//Y+1eJltDvwmCvYkBHfo0Z7y1KEKCR0XSmVU4c3/A+feY29Tj1+wlUit773wZFiZL235fTmBNUAYiVmvDLJ5sJx8464bhuxut3UyclvfUQ1OrNpHBwI2eKVOxd9y5mpmbllisTKcgl2qn4vVKrAcf0pd3I21uXgLAp5Sgtek2DIRG5VoDE6XWHqqWNC0ZXhmGA5T3sAVvt8DPXbUAAAA=='],
      ['www.ahdictionary.com', 'UklGRkwBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IC4BAADQBgCdASogACAAPmEmjkUkIiEYDAYAQAYEs4BfrAxTOP0CutrAZYFT9kO10Fj/jS4Ok9+bolWLuzuoMr5otvAA/v9PmDs/Fj8eUKvwJibG6qiUoMJZiVleDSNoAPKJGdkMAXe5aKCC45BqCQ0bYKk8tHPkPhon7aT6mtiWhBtWrVylUNA8tZJRIcKiNaM+7fb213Pfm9LQpMrzhann7UH5/12xvCj8F/pZV9hBrPhWMd+bMs37bxlPC5oCHOIZodHt3zzinKeBlXgClSUk40gsn4eZOQes9XqsRHYCpSyxRY4nwFdQ8PvoIJknNNVSdCbMHGiH9JYClb2G/Fe7urwyUdRfrmLz7CMCmXxhiEIRQxeECA8vF/zF2prbBacBWHO0cCKifQiTvsf83MAAAA=='],
      ['www.dictionary.com', 'UklGRiACAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCgBAAANkHPbtrHnynds27ZZ2WmdTmVGKttWl8q2nVS2bX62bd77PjciJgC+Ye/fv/3xk/zt1aO7L0Dtpy0pKS3ATxaSUxF9NDV8SfFdELzyK1sGeGyVXxE4lgmPrqunenuir0QHKJU8T/tF8Wuq7JW1pbmBhgwJSBHJp5CJsypIPDy+913WNNaWgKztcRJgmmZWPPrpyZ1TQw+SQGn+OwrAKf00DYAgKM2su6kA43PwGtH2k+47eHZ4foeOQ3H9Q0bQu2El94oV3y9Wr8H6ltXnK1b7Aqw6wPjeHKtsMG7kYzQwjX8FOataxX87tVw42c0DcTvRMF2XShh4tdJ2B5TfmupCYiQpBtcO7oHXp5XLCYGkqT1wuZf3M8fuf5wPVzqnaX1igQ/VPT7gElZQOCDSAAAAkAYAnQEqIAAgAD5hKpFGJCKhoSgKqIAMCWwAnTKEeZ+Afhn+QHQB7Z9msNKYALmq0nT9gPgd8k8Ci8gxAAD+82mX/tnrjIHqsb9//g3//NW5MjZUt4lwrEcLbPLEGO2FHgnNTtv5j6C/0AwrnxJojiTXiztxY0lf347M2DTGs1iRBAF68H6CP+B4n83iNXrMidsH15CNDs7ldIMcAEbLnEelT74uBv9/X/8ZgHedRuW/4Tb/JDyl/xhk/yTiF21V4akDz1j39RH+qf5+8RQSEAAA'],
      ['en.wiktionary.org', 'UklGRjQCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSG4AAAANcFtr29J8uNsGbKEdTEErLQPAAgyQ1LSZIql0C9gg7tb+b5sqIiaA5LQOPJ5Yfnfb6eIpdz6x5r2wGNrMJ6SeDzVh9SIBUWKhHA7F0d/rjwP9jjbosI5Bq0mlQa79fMx1wHUmP5uxTBxGh2UvE1ZQOCCgAQAAcAoAnQEqIAAgAD5hKpBGpCKhoSgKqIAMCWkAE455IP0zydv1LOAfzb8d8h2/G7gM/M7/JnjAeUB6S/9p5mNQf9P/9B+WpSf/3jqRxAkvYZp15Q+tUEQrxr24vgAA/v9S52bXA21oQepYNQcbC3CIDHKyJ9kgrHhrVH+A/kUQI1N5e/l3Nos6mgK3dfxw7iLWf9U3xXrF5Hi9+m1GLFS+ppHg2rVv+tzSzvrTOf5eudUJzs5z/yVvb8ahyErc8xv9XjRZhkU4z9fsg3y82KYSZsWKbvcn8+PI8zFf+0v4NiY2EfblXuL4UOH/m4BPDvWf/nLeOtOF8GSe0w30/8wOu3Nj68l6AFbNTcuwoY+Vg1hCg//kZdQlgsOvMP8YZ+qGVjFb7h8j80b2v+eThkFZ7//13MN49l/aLcK77/uNj8L/8299GXjiG4C1on9Dey8DSUeFPEdbv6DSqN/29qXGnZvg38fXvi7OtkC+7Iit/ZqGaer6u8PxUkPHzBEQarZUxv/ytcym88pgZ5hu48YkwWP9UYZvcIKT9HH3MGsk4AA='],
      ['www.vocabulary.com', 'UklGRpQBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHgAAAABZ6AokqQ2ezmDDoo3GoiIgHqHPt3YJgq2tbU1+WECSkpKFnAEOzodgwXMYYk8giNQmnUsD19pG9H/CSARdc/76ZKAEbWvtyZ1+y28eUG5ImZH7IHkFzI/iHt/74O4C5kPJN8RuyKmQaS6/RZOrZ8mEnH3fLkkZARWUDgg9gAAANAHAJ0BKiAAIAA+WSSORSOiIRv6rAA4BYSxAE6coKlvA+c3kA21e3wb6TvMpETbqU4vaQbKg9BnQUCcVYiKjiYf5zt3mVAwAP7yWwyVLDdQLUz6ZWX2ZjYI9MDB8SrJ97I4tF568vGx4PZHFkjUsTS89+C62q8PpwT8pnBKXBFLoEOr981D41884Xb5p5oMzrpOoq/WHbQqTDm3v3Pp9XIn277aDtOiZfc+n1T+EvI1VEcpjOQXtP66drekYzcpzFEkmCkvPs9ZWytRy9wO4mItobjtku2O6mzA5gwNl08o6hwP4czJBIJUckPjTmozIrNbAAAAAA=='],
      ['johnsonsdictionaryonline.com', 'UklGRvwBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IN4BAABwCACdASogACAAPmEmj0UkIiEYDAYAQAYEtABOmUJAf8AmTfAGrdqGugWS9mneIMtt17IBxFWFrtIMNHNY6I6PR1/yhsBIM5KU2KroAP7/2K5IBj5KioztY92eEbA4hI4zmTaaeN+QX0y1+Wu/Dk1dhMYQyuP7OeS36SP5j/ppt09/5/S0n6YSpPv3j+ImP/gAGs411uOOJOvj+gcrqjoKbuSYEyBeP/s+N0yu1+9r/jgvloV/zTmHJ7C39BNrNbEMIRGxbfD9XhjzpBTFAZ591EODk87s7eCZePxVJrJq5MMGbGjFbqjjYoWFlgS3y1kqqcjtYClq5D0SanIsHg/jq6L3zliFcfp55Hr5SqFWMNx+2XM+qrvljJXmPPsyfZueuixRWvIegP+Jaux/NAASGcLo34fMJxqK3L3x5WfY4qYLJcw5OH+RSvzevBpkTJ5C87Pj44CzE/gcHVkWW093qm9YSjV4qONDA+9BTc7BP/vyyc6yeWsh8QlnEsGDep3trnvEVtJPwEBq2DIvBk8zd0DtwVp5Hcnd48LLHfSq0IDgVRHcwob56OAOPR3ZzeK8KdPQs2zryHAzfaz8UST2h7MivB45VKiabtipc9Swbkey9E3ReXfZNI/qAAAA'],
      ['server-66-113-234-189.da.direct', 'UklGRnACAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IFICAABQCwCdASogACAAAUAiJaQAUYH0B/SfAHwfrBOILk1+hf7DvWf4D0A7jP/JcYNHJ6mP7R/1/I1+Wf3P9h/gC/WD/nddn0Vf2wPtoSWSAFCq1/RMSZLniHWApo9BWKoor9AiDAAA/thPL8ruHJG9f9JikHtA+gmXHjX35YsKKEL6Hem+X9qwUyDIharldQfk+OgIG4vOGntem+HPZzd/KNSjOvjCp/9Pwtn7K69ogRP4kBpqeP6o47eRtQ+nU/9OuEVPhZQvZgXpkem5j4MYoM3s7OCFLpA50QUMoELhaufnq/e4XkBcCiESLIEnCHJIFrxEDbrBFvM5LyUlch40t7CTVjy093RbQj1ob61j4dU/keT94B2pOxVS2lNXN3HARHugjAI7Er7WPEF7d6fAUoGYVSXxct4Bo28iRPKE549k33M52fXgEbEcseC61+QvpqypBTSJilOyNavlfrTL6V+W0O10/u479gbO1Udfa1Wc0fwV2vGnOvqFNPoAlAzl/0i8CoFu397QtDgWPsrr/iaDKO6KbX/G4eE3THuLzxZqPZ8eGnHaZBN5mI/0o2iTCav4jU7oNuzxUH2vB8Mj4Wp22jO0HugYNwzE/q3jZtQpYO+tZePg4Vq/R93paAXesfFSM2Pd5WiWfXiiCFQ44afJsKrGAxDbaxN095882JJz6SAGRiHKUyEHagtYlqDQKZwQ/p1c4eb8fxNPJm9QptpHlwO2tR4ovT+xJv1Qd+d78/cDDskYS+5nE+F+n0lnTqxTFHBcfV14Lvls51i4jIT8AAA='],
      ['www.websters1913.com', 'UklGRoACAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSJABAAAFkAMwAAE2qW3btm3btm3Ntm3btm3btm3z7RkRE0A7oGnl/IO/6aQ4CH/+eHLj5f9R3ZN8CiB0ao9571HN7zBg0L9Jjpi1B0CvQ99HnwDkGywb7vyLYdBIhCqLCyPrhR43rQIQLDZq+5eQvYcUVvqQkxsC36YOuQRIzip74xJp/eblt2fzzzl0uZWyCKqty4Fvd3rN/AJp0t6x80c+eCfl3FwiX/KwdiTM7n9QBuDbkZlXpbxL7tZuQkH4Menib7peLZsAL51zO4jw+/f3J5yuJ1zAdTThzx3Kzm/dZ3dUCO75RDYoi39/9+z40gL5vqsQuGjSvRdhedtcRgiPLQXOTzklLCWnpG7uvmSdXyPiD+TO1n8ZOOXctNzXossiBfjr59tNKwdMuQwrI4X5uifpeUZC/jut0jK1P3zfu3j5ba/K3K8gU+rzfdfcR9Dl80CQyY4xFbizat598Foee4B/Fu8oPekifzdNsR67h/8UMhx/aejV30TcW/S6bPzE/4v4hYi8ExCTVbi/Yft72hkBVlA4IMoAAADwBQCdASogACAAPmEmj0UkIiEYDAYAQAYEtgBdl0A/ADkDNAfAD+ARgBz3H6k/AiBEr5a6hysqAAD++GRP//aFnArQ//HOKGbVrUKZre2D/+jqtfYdP+ssCroUiLSyYQU1Rt+XxhtSTTWNMQAuR+Oc9+7AR67PH/w0iTWjP/FPb/89XZcRcKfpl/+306tqySomCCXD2HJOHz8O6v+Pvxo3buSWu2pbw77yW0hm9aXpfDKY8xfddr5oUiIjbrFX49KixW79GmIXgAAA'],
      ['www.oed.com', 'UklGRsgBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IKoBAADwCQCdASogACAAPmEqkUYkIqGhKAqogAwJQBOmUGZQOe20u4waQLogyaT3piqP7p9s3wG5r3lf2BP4v/Nv8xwCn6Vh2a9GocXqc72jRn5RGQzc8DH6kHdgAP79mgzrQl0KKaUR3/klUvCl7lh1STonT/o70kqU/hZ/lPJ8byzwhFvp7Z3ikrOe37A4Rb1gzh6z1XsH/jisSHHv6ib8LVx+qD9yE69ObE3SbrtqY28w8y6wCmwSnfmO20K0yWyJDcfq6MZWRRCXJv8zsJZCmO3XtlYgVOZMc3VVpc5p88djKhlqFeHnQ92eI6/bLIiGXgAEP/EzH8IUaxEt4dx/ToHSEhUVhx+U8H7Fq755VtMU5MFy1tBn2EQjFBdqQz0UbkPI2c+l2X/B+RH/9H4kuOxMGMLCPMam0xU0UDHdGhHHVR/4FVY9bHO7biB9Hxl0BI+pPztml6NmHVFO2gWakxB8o2NZdlvpk6Gb/uup3HapH/ybByFWX0eTIxXxbWaJ/qr4sTtCljPhx3r+yNo5bk+B0VCdmrVTuHAIvLiIRFPs5TaRdtVh7jeAAAA='],
      ['www.freecollocation.com', 'UklGRr4EAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSL4CAAANoHZb2xlJX9B5qtp299i2bdu2bds2Xtu2ObZn2ratpKuTPB8qw4iYAF5Za/0BA5rUdCqL2vKvdHQHq1NZ8TO1nNu0vFKX0ummu1ez1cGgX/rZLSr/Kf5z+1Nw6b/oXFEasLtKCwkUVdni7/bdhymAqL2oOPHU7y51ghwrm58rEgaAd22osaDTcRANp6S//1njnv7/iGpTB/GcTdYgqoyJ2Og6svAfRI35zpjqFmFWcQWXAQXr2077qgLcp+vYG+UOzmbajevU7XikyrivBFBvCPalpa7+mBbdumlh6D/X1n+pAnQFkBlqQF2kkqWoxbFxDvh2nDMn+zqIbnf7AEacbF1FgpFz51Gun4Am4aEz3wK8F6ekghEph2KvhcdXb2XVodPpYerfQDetnw0jrnyqZpf9ml/I1FGfPYSmH865KsBtcEWAlOkJSzSA1BOeVbqmNshJM3CJ63sNqOMloezBVHeg8q/TjgR4JlJF0VBl7TTARQc9znE2EH1KBazOBZqnlOT7uAkFYl1DrIVfRSOzL15zBnDyyJU2K6TWLqyXY6D808fj5n7AKVTBxKKppUBUh0cD1FTG/5Znu/A+suyrUuwdvdN8YiQQ0fXisEYXjOAxuX+9B7YLWZgGNv24zSMBpFULrTciNKuhonx7QKqPQjG1tFIvdf7VBTASQ26usER4aal1pR5/xWpWvfvO/iUXsE+o/VvdjsXXG2WslbbHOqYhM775afMHTiaV2cqldlyolrfUSPofe9Fs6r0FY5P/wFSW2eLdyHQqbJfznrALHNokdFK3nrssZhiKAcUxbePOe+BWo2a7Ogm/ruw0ZasDT5cStMtj/kvCdfCsvPw7GxImVNlu4XlT6+6CwJq/3f5FazP9o/uC567IA1LfiK3asl38nxZepH++RArX7IRSXmy5zRGkWsYLV/7iBQNWUDgg2gEAABAKAJ0BKiAAIAA+YSySRqQiIaEoCACADAlsAJ0yhH43qvGd7nNhnAgzG2A8wGOgbxbLVWEBpApLfyTagH6kb4B+maYKTrwpuqfecNtA/THNFpwrwXsS4GAwAP74UhvJuqLLrmhSKipsZ2mGbcu+fXYB/WVvqonagg1P8jwa3pwCpnqxijlW6OONxeItR+YiriZoh3lyDVk6QIjOVKH3DJHwitpvfCUJvKOrUcQld5VRZ7H93/7W01OmPmBrZN+qODTgifUL9tp3PeYQ/3eN426FEVX8fOQ2Kd9FA5avfTHPeyK6kirKdabQwPh4CJiqONRi+u89hIfrP8a160H3ta723HaGce2dSn3l7NPTuLaf+ZYf680D/H/eUc9f5s3pI2EPC/7r/w8DdpyOpoyT23H+ZKcys30S9DjyXIutx3tq9TcPziflTFROLf0llHYT8qiru6BPmgabStREL57kdW/k5CCddaS9LgUfEbP3Y+y/y51+lY8nYvOr/WO07WJ+fHTTmdPUfmpATrRhYrJBsH/p3VV5Wiop/Oh7CIC2EBLEi3rTAxeDWcisklDEywgARLToOwc6jJ6demQd98wEUgl97CcIhxQ+LvvcJhpRVCjhmK+UDdvZH2AAAA=='],
      ['www.thesaurus.com', 'UklGRsgBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSNUAAAANgGvbtrFn/7Ft23wBlnZl27Ztq3Llh0hl27ZtJ/emShkREwB9M1Bk9A/A1ogGRjrwxELlEX9+70yBg85lTaeQgbaavBgbKdWUw4DG6YVzVlntKBEigHnyRsH42fbytJMKITA7hZZ1A2ACeW7pBVB+wk8ZRL5kAsB4xS3j9QsGx68uWV8ZL0BTDb5qNvyN8yTAD1zuffUizv+D50+7V3jFj5nw38lOrcFKmlJzvYsPJxVsF47Hm1MBBjO403SoAJ3lJlEiVHBZ0+fvwf5IAVjJ3TPGDwEAVlA4IMwAAABQBwCdASogACAAPmEmj0UkIiEYBABABgS2AF2XQD8QP2AoEC5QP6rvEvAAfqr6IH7AfAN+4vo6BQ7GTNQAftM/px8AAMkLSbWs249P/0lYeca/4j+YjvI//54BawzW8cbyv/+1LCGodW/84/Y23/2Iza/3gYsFRXF33kaId8y+Yxn+WLTVv1S/0GG/1WMn/e8fZzjcZB9m9EEpOzexIBB/4CP//QcqHW9f5G6EN7vszjeN35jO8+4uuj/T3GkcjwJLQqY/CqP5DA7BAAA='],
      ['www.etymonline.com', 'UklGRrwBAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSBoAAAABF3D0/4iIgEiAhGmecJqP6daI/k9AfXj+AlZQOCB8AQAAkAkAnQEqIAAgAD5hJI5FpCGhGAwGAEAGBLYAWpCgqizwXBnUFn2AexA8Vn1zMyYzXOAPFB84+wB+qnVA/XJJNsjCeeIgZ7VThWxLY3txI1RfsAeRYAD+/kez9UOhfqL8S8yvbJmPz4OyTp314kIjmg99fuZMzIT91MH/m1ZDZ1vRBo4+M6+2vqeOfwQD336LVgl4c5qP+9gv/626Pj8292M2/P/30AOYX7NbfVe4LwSdtRNFtjaUb5/0n6vn8cM1N8lsmNrBE+b8u86BypgBTc8sVBTtKKJMr81IIe09jHRkNVfNDMRvth4dE/X9VksOmHS8eGv2Ie//ncwO6FRjePchW5FxvBTa8z8B36vfn/t77hnHMJ5nbOSmRh98nXZkQ0tXV/N9KPE7hfKm9u/Hv2eVtbk206h5s6s5bC3MyXTYY+TfbatBSvtx99jdM4sUxX9NjZhhf4vZ1eI8/aTEVYJZCXz+bi4ggdyW8zjIg2WxgWWZfNHcJ0IAAAA='],
      ['www.urbandictionary.com', 'UklGRvIDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCYBAAANgKPtn+LkFzfcffIsV5hd3DlGUuFapsTKpMO1gmO4w8oVcHd3iCczN4iICUB0S4HUIJIEvB4pS/LpF+LV0Vbhww8ACYRWOPenVX9s+R0SYtRZs6rd8sRZLKLnB/GmtEheJVplFxiaaO/YZiSxy88CEPrG5bB8DxjrhB7fGYCuH1YALRkDKAV7U5OmWFrBM9U1XVDMBdX74gefLNLo52OtFMFXRwknkAReCeD+msDp9YhwOlKojotfXay0cvncVEgWl+uj0/1qLmuWr2lXKoeHBUDRmkzMfuYAYKyEMlP3ws58PYKOiX9/GBHl8T6Byf4Qom6O9VJTXD/qMGJUvFJLShyPMzJiPpuQ3dVZVl0E/+f1+rwOcfrV6X1nBSUJeD1Stw4tiA5WUDggpgIAADAPAJ0BKiAAIAA+YSySRqQiIaEoCACADAlsAJ05QVReKgQV5/yffa8Q14sH9m3mbrcvQA/Un00fYg/aT9bvauuyb7FXgUx3ul7YFjg87L/C8l/zT+vHwBfyf+pf731TfYh+pPsLfsYkYIT2iFvcUWxNMjkRknJn4wv3rCLL9LaQHAAA/t7uRCtWeu/+3NGgxOv/+mN8UyOtR/3P9WU0eg92y/WhyuKu7EoHuPuU5k30tozVWN0PgdwjUgx5M3P/hjeYQV/xvlJLIfKLfeerGl+6lm8VDQj7Uz+LXe/W4vA558x//w0mxRghyP5s1E8fh8zpECxm+W9d1dGXv807LTrzzs8iUMwQ8D/MRZa3ton3lhYYtPtMtcwVwNHn/fxmCfC0A75/PjepiLp8OoOIniH8LN30aFqGDIN/NMYndiJG7a51p9gXTdai9wxO3RC0d5d/01xd3Fx7TGTEBt3DYm1pUbuMapfncUf/m4//DsaYmWjZy5R/7fz3vw+j72tvftS3778PY6kv4AUwD2myGkWTTKOGEsXQCeuElTWShQPC1k5hQfoiRTJt/XNjKMjviJtI5TF3Vy3Z1DXGSv71fyk7tBeVbHArX1Qf/9URfvWX4ZvedfD7FgD6UVX2LVIkpJDoR6XcTlgLqMdl1JZ69Y4txR54JVoa5MuO7AIkL/BFrG6TNQATNt1Ogan/wmvl5NzM3y5RF3YxADyCYPLnorwUWBEmnDSguSUM4CqxuyCexPIC5oJ5ci9yFxLKw3Hrtrl7Sn69IfWzIW/G0uhDOdRLk6JGA2FqFeMPVeBJ8D63y8lu30x/TWvLbOinOuLS3gmS201JXta/Vdwq3JB5V5Hy3t0fV2dS/W/fhgG/lcxHPAdMj9rvdkg7hIo+Loxzw0lBWgAAAA=='],
      ['www.weblio.jp', 'UklGRpQBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IHYBAABQCACdASogACAAPmEmkUWkIaGYDAQAQAYEtgBOl9iTDCMepnvKfkAUut7tjw/4VyDGq5Ne9WOEpUPwmC/D+xlJT/bNXGq5whWXYAAA/v6zpdFyVLO4hwjo0crJEigV++O/0r+GXybAc/APO8IEl7cJ/8khdQx78nWZeMjcMQGBwHRIvansfSJSeAs/w5/UT+IKf3qJjt2z733CSy+lKmAaR9XDrO9OkvduyIVnsw9+aegg3w/ObecaTNZzX4p3OKqaYd/N8ENDUp88TssAWA0E3/dhHYEhHfoyUpX+Jqp4E+v/X6D5s/6ACd6Ii//q2Vxqjc1+qxeiCri3z26lM8rtV99S3cXGdxbWeXU6bT8FGqmf/C0J3uOYtDxBkriz7HhxTNfF8qAAflxCqPQRQrfz3MdlgUZAjknzsPkRsQtPdwcqQNSEiBohzIP7bFHuc2wAVXOF+CjXozK8sEakI23qSPXmFd7SHHd4nkcScMu9KAVlkYAAAA=='],
      ['kotobank.jp', 'UklGRvwCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSEMBAAANkDRrmynGE3q6qyu2bSfLjG2sbNuepW3btu1ZGcssx7YnuHUrvOqaiJgAga0qbls/I0Zhfn7+6OYTE7dBQ4ZhrWIy6rf12733r7NeM7E0K5EKKBrVcuFxBz7rwwADKZWsNE2JlKQt/TnJsPLZD5RWRlBXSmxHtR5kWGwGfkf44b5L+3F1BikojcPTYeZ+iJgEpVF4PHf9d0aAEYLXaW13+vQDhfdDDjeESh15Ya1BorNtQzS3TNNVFKUrTOlC/m+Vf4M0fX+apankQUNNT2621XT7TkqKlrcv/17upeWoYHOfCA0/DwteHpwJldKj+ULA2oReyFIf5cXx9wJgWI/OBBiGj3R18bSgbumA9mPwkSbSxdabwgpjyseVGSicP58hhMD+7NymY4oclWy9IwSO/+7f6de+flqMwvz88tH1ciEElgBWUDggkgEAALAIAJ0BKiAAIAA+YSyRRaQioZgMBABABgS0gAnkH6dXW/5L8gPyAswfBncgpmvjB+k/RaT4ieWBoiRyMgNyStNZxBPqDvq8gDj5n24KAAD+//FTxVxkMt/2fBa18hexJksx/+huBF134ubBV4JcTY+Z/9X27+ezV7OfyL7cTK9N+aFjNbHEG88zVo86Ge3I8H59LxiSsoj/+7uhGv0m/+cx+Uv8unyW/ntzCL9A/+6T6hro19esWNocMliE+bI02EagZPIY2QkfGU+XnMU5xJ/F90QLvfegIo6BrcF7xBq//g1sxFFNGEApec2vKQ0gtAD4N1R1URx0QZ6i7FhecapOT17vhQRWCuJk13zJoaLJqXnvYmBf9zY7f38Ex/+aL+Yv8lfyXOeB2AqgUsZMobbNESvdq07z9kCCpFN68s9ylxTfGGwrCe3I4YbA91rKdvP/vxq/6P4yxW02i0QUsR3r/fOWgGvDOYW9vk5ZcTjuhuL2a5sog38Ntn3ikf5W/FFAjyHLbDGFcqfnBVzYbyAAAA=='],
      ['ja.wiktionary.org', 'UklGRloDAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IDwDAADQDwCdASogACAAAUAiJbACdMoR155zbh2ggwG2A3AG8AfrN7AH6zdY/+6FqCbAvoHgD35vBvtJk5nxP5M6JPGR/5jvcZSX8U/yOsFfz//B/cP8NX+d/ZfNT8v/8n+6/AJ/Kf6t/uevl6KX67nZwkZc1DM2T0KCCA0ZG0brp2SS+0hnkEDvUAAA/uJBh8aoyU3k+NsjDviF1ndP37Yc5u1zzhS0lIV7rZf/TSe9cu8XRuk3dkdvuss/v//Iq0f90JqqByAKTd5rsKIt+4Xi6gBMZ79wMfZUt+LlfjPf//n8YQ8JaLMqMmedVoFHPh/yCT+/MDKs6Myonablib6nog8FuOhiSz3fouinICpwQnwHN8eBQ81//iQwQjO1+dJDW3EyDzvnQBE03/8iict70Iy+4yY+rlqk29rhdk6+Tkn9evGAH/oFowBWXGIJv9A9ATQFoUBw2llww9eyNcZb/0wlY3e2s+PeKQLA7G7qq1X0Z2UCEHZj6LKZPJ42kVE9RIOAA/sQzOZ70FdpqWA2uL99oI+hXPwKFQ7Sue35vAQIkT19RlYA1X/0x7SvC3ofZgKFwQ3hjkZpwBe/53AIzyNvsKB4i22z1sz0O3qhoQ/6NewuXfOuP4N+B/ly/GOjjegPWNOw6LxfUp9YF0OHkbGJhRENd7vyCTXaNTsRlnGL8lP/GBA/qrFJtSSz3yFPucu/3zyllKiT2n+zq2jl4zoHeeQQp7eNcWangRiAV3YPHdUtHydquidxQNm7mZxqw9ior/3u7LuYQNlFnZzT71LsxzMJ94bhOypvY9kn+zOQ28rOicDmcrJ+BnxA8q8fZINtPmuUfqM+xxGmht3zxZVdpI777X/J8dQLiOnHgL+GnLQQSoWW9cw5NPt/32Fw1ZlbnzhLsA/zXMn1JxLxCaSeaAqTS3rLNwk7zqfCYfUdz7hiRAiYjs4GNR3+2ujksn+1Gd1nWsjni9cDzutFzaLtCTjjNztidEPHOfNwIvHZf4QltnBvjLjXin1Brd2WANb9qowXi6KEwfKvwt5h0N8SnWUVaGyAX8Y6TNIb3xCobHj2P6gukKK3BmSwdw7Ok8k2bh83+mXjc/RkAAA='],
      ['www.kanjipedia.jp', 'UklGRjQBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IBYBAADQBgCdASogACAAPmEsk0ckIiGhKAgAgAwJaQAM7q+Gzhf9kcticr5I0ByFkuPzMLHxPfyWzfJ8sc/Nob8NcAAA/vm3c1HTwMC3PukqcfvJEkKhkibqy2+qfO5jn7gColJx8V73f3w0UC4uDjLWm768N0QB5GEP64BwOCDguy654VPzThHnSkOKD138GRYOdpOzJeQ327+S+rfCvZTGo3rkjjjW+ZDDnpqI1V4V1DnrVMs5ml2UIKmk2wMdPvxCv/CxhWIvUsYuYDGRAkYr4LGgfGnbwhVBtzHawPlH1UmJCOUgCj3jNzUG/rxiO8orwn+G1wR7Msj4KZDYMq35NwGAbesNTamZpjGmnmLysEvGFCzva7wAAA=='],
      ['www.gavo.t.u-tokyo.ac.jp', 'UklGRjoCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGoAAAABb6CmbSQ2+ffr68dOoEVEkMAY5xOvrWAU23aTAQXNQFMAIsABGKgCqoJERCRkIqAhIQaanbdmGdH/CaguF0Expz3xyHe0qwyIZRP1Ef5eFTDL4++tAmY59dj3LjIglg0d8ch3lNnpEDEmVlA4IKoBAABQCgCdASogACAAPmEqkUYkIqGhKAqogAwJbACdMoRwN5XTAfJT+i+4C7AfsB+oHCAfrt1gH6gewB5VP7SfA7+1n7Y+zREukgBAUWUjJSZx1AiS8XYm06C2iggAAP7+nyIPkVPOxxZ3Pfb/7g2Q2K95/zQCRZyP5f/6bV71B5YpqImONf+w82bCiZAffn/yH//5LNRLoPZmFiH7mFUv5jL2/4DK6UelJavAZvJy9/jJN5y3umLZIKOgICFk+27bHMb+vwIKBQ+7TAuPxP//K1uiostaH3ewdz5h9Qjw8rf/qA4v6ucGf/68IPJnK063HHuMSjyG2WkKPEg++sY2mx7WwR91qjNnJ+9zYM+WZnPVW3OLEtIs25TQuW5UKAMuWgQ48XbsXjMDr6rUBQPHS0vbL8RNeR6Oeuo/62f/jtNcXlHvvL5dGK/gRNRE5KVb8rm7K7pDAAFQ8Rld5k9pf+E9leIjzvIaoiE9KO4b/rtNX7UNbso3Yo9SdUkObJ3//yJA6pxv/xEY20fFCF+G6va8gQVd+zU8/Fz//bn/+62dsq4oRQJSzNdagAA='],
      ['collocation.hyogen.info', 'UklGRt4BAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IMABAAAwCgCdASogACAAPmEokEWkIqGYDAQAQAYEs4AO0NlpuLVmmW4V+gfqgH8+/tn3AdKD8i/zf/L9wD9Pf9R1q/QW/S8tzWfEy/uEtHcZA8vjT6NR6lOUwF6gLgAA/v7sLSIsZp2rK1dGbLNZVguEFpXM/xI04//f/MLO1+hvZ55l2r9FiPX/0sb92oH9Q2ABqZ8HXuOaXe0lqLdus4CmOgYf4G3Mok1m3amuT+BgI0ut7S8xcWre2zUyPr/WwdWc3XXMuO8i/Sa0ok0fEgCljGElj/udRIHf/KpUMlEZj0vcVY/rHDCi8Ne/lNQTAUpEGOiVASz+DjnJAgKHzjT5bGJJLf62lUuz8fq84iSfarEYeMhNvATMrWa1Kv8NKtiy1jhQ7h4sPeA0PnYZXf4pM1+o01R0ecwseAj/8xfHVd4usaM6uE6wXyHiY64GeAihXlxdUSd5krHX+aEv7GMh3pGN0EraA5byIXcMdGX/Og/pzHs0xJZ7s7UpS/loxf3EfvHIQGVLBi5V//rbxVa/5jPH5z0wIpOrwDZnMj/+YtFxcXVn+/n3pf3TGvXC3YhmxLiDPt9vlqfCBPr7j7lc+lAA'],
      ['hcs.aichi-u.ac.jp', 'UklGRpACAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IHICAABQDwCdASogACAAPmEokUWkIqGYDAQAQAYEtgBOmUI4G9A/FX8gOiF3x3ANsB4kH9u3jPrAPQA/Wb0t/Yo/Zj9mfgA/XO7RPo3JhHuP4DOGf1LGgLYFmAf1Xzps3LzZ7A36i/6frq+gB+wC3tegrPIitmpu4HX3rJ1fcLAvOkOHuxhyXAD+/2PjGguO5fwwFY8HOy+eIYUZKDS8KbILu0mEKI9Af1v7ItCq/fIvY3zIzsgaGdKxcdYMP7PwaxCKfTB39oRTeasL9r8z3HYDtWFupfYP6BzGxzC45ugB9lVAxC9rn+8c/4aZBmg2//ErsSi6QYD+Orj/8fhnZ1O4v/DyD+y2r1b/wz/hNekOM81HP/8U3btYjAJHNs0BRmy/LgvA6X7uTepGlKrYpD9vkKC6/hU6HcxArZDy2MmxThSUSWbx3LT65ns6AuTHh7V8YamjVsf/5U/hG/kud9I988eQ1bYiOjfLCsE/fYp1OWjSCX/k1FUcEU6DBqSqE+J3J3I/14V/gfhIEsThrq/qVu32hx65ezfnO/9E4pvnGDw90bDUMnL14s2ZXKSgpmvdaZ4bTivxJ4iVX1hLceE47Slf8OHB2GXolFYJIOVPDIXVIemf/v23rh2Qm2R1e900nlATzVfcxDd1exGkmso1BKgQDA1Z71C+RR55P+f+lpW0+gbUemPf2f90HS8l/HlH0jCm1SninBjNLKV/96Z80PfpMGV0jIXzsJII5oNCd4JI9ZG4+TQut5hl8fhV6+GkXW+84b+H6f/+MWFKPmaNBl4dtqdkgYTT23dY1PNm0m4XHe99HPXwzMn3VLWxwzT5/L+AAA=='],
      ['cjjc.weblio.jp', 'UklGRmABAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IEIBAADQCACdASogACAAPmEqkUYkIqGhKAqogAwJbAC7MzQ5n41whLwcADbO8wB6kd5V9ADpW2/ctRx/fHWHXUAjpixmhvsGKbGemF4bPmJ9E0nIAP7+bHvK/X0OXEAwg2X7JcJ9JLfXwxDXIFnNmbnCQSxA9dynaDVmoG2ruSCqA3VU0jeb8bL2Nzwx0zW/YoK7lxDS6V2xt+uJerDbV7av707GzUfC/rP87N+kOV2Ef6XaYNxEq2ZNtfpO0Kjf6h5M7eeSNERnMpdP56G2UqQZVquR+tXR85aB8J6yPKIXbC82JoVweR/3L8MQGcq9E3rjm9eQ96eXsv5jXyxA5BpT7XvvXueuMKPG9pKP/nYLD615QsqBTK36qldIKIMrqp5twY8Ey8ADXGU+tbrmubKCwEh0i05xFtp/NnmD+I4WCNSAAAAA'],
      ['dict.asia', 'UklGRvYCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSB0BAAANgGPbttrmyszM+CunZoapaWrBMmmZzOwvrW9mC8MpI0KB2zZKxsfwC3x/ccV8NqMmYp7O5gpiG8Rj0yR/9TaeyTnlMAeH2YzmRQAWly/kwJwDBgLtDAC+UmITYDZ6u84DcMfIWgiZA2Jm+ffnjvImkitIbs5J900fEZOBmww7VcbH19WbWeX9rik5iz8dC4k31TOtaSNGWz3M4YzE4iG/HXOdb1246uUyoYCHrMflaL97YRTyOOw2b9yF/7cYzL6kG7067U0GQoXpwGwnOynU34UxE99uK6esSgeAweBLe+TKzTlppUGt2ekDfKXEJoDBQg4yMsa9d1FCKFSbHhfAKsJgIrmM3M3GtCTKljVZAfD69/Rm4jYAZ9/9GwAAVlA4ILIBAADwCQCdASogACAAPmEkj0UkIiEYDAYAQAYEtgBOmUI8z9Ntw7QTkDCAeYD9Xf7d/APfA9C3kgcAB0rHlVGAzhvoYIsSu9NPmOw3QIRdehlizKFP3hPUxIcAAP7z8VbvQjbrnCgEknpuDSszHgnp/xe511i86d6pfIeU0260Okpc9+A0Z9PQPRzFxfvsAOoZGPxN0v/xffdxMSfTi4cRC/AiqCv/GEEwZE66FX+Sn+FbYQmu9FJoiv4dR+TxxSTKFHvL9tYeooFCJVbdLXUBrv4zKHnX33KVIp2nNp7d27Dr1g0eReL0plPGX1rZaVaxOOl5b74L2yligap4bIfXAdFgiwpe/pIlZPabYJeKQYX5PbqcasxAyiusBVZ/Yp55wG9QX42bdt/V/ufoFaa3ummj4bbLuyQ703Yg8L2yZ7V0df2vp/Z84/HeUjujfFYapkm6v++n7N+8n8XNtwn5bz9Te7yEjLjf88NK+305Skb0tuwIQ47mlboQsrqcW0sh/6QKPKruS4nL4r+MIYy2eZ0irCjkO4KvpUrDUSbbxTvWGcWASkCcr7pulo5Vkn2fHOwAAA=='],
      ['www.mojidict.com', 'UklGRlICAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IDQCAABQCwCdASogACAAPmEqkEWkIqGYDAQAQAYEtgBOmUI4G9d4cxyvlZCiZ7d1jvoAeWL7HX7d/szNdcfJUV3oT0O98d/YBbu4WUhsqew8ASWQTDl9CaNs3wqUhBf49GxsX7XtpoAA/v/cHvtLO/EHrfaxt9jyfXZn/YWa3N+kNe3Gp1onfadquuu/FycReeD7oSdAKz8EkXZClXSoCKI9t6pf75y/l+93/U7RzBbRemH3douat38talp6g/J92DoNW11nmhe73vQvE+ypfwA7fv22UGeU89/jUF/jF/5OIuIDiTWfrb/vP2BwfYtf8hhO7CeBI1NFo+rgkqeHbfXBxkQlIfw4hDHveVpfZatCo6UDesE7gwbNFDvU8rRRi1Qt6x6Q9Mfbqbv8CXBWH05NO1W79n5uk22+3n/9bEP3reaZ1y2m8y0T22SFbs+b0/xq5eGnqZOyWgLAQvsKck3VpLVfdyilZrMNjWSiC93G+amYzAcm5tmmX+KyWD/+QuZzUrwgFTZdf5MY9JX1RhDE3LtesbK998iaeevsM46jOq96dQH3NNYREG1W/127rj0nar2IrWPE2fuCNV/+tC4PufrL6TGDZuhBj6P//OX7vmujWU1fgHt3Pefqu1uycHH76c17zcgAxMt4eHHjVX16deLRoTsXrFET4255+e5ve8n7R8l209xYBEI98af2X2tHXwrajTPh/6LQUo9RZhhZj0GIljIuvQNDemImt9KRdVUgw76DAAA='],
      ['ejje.weblio.jp', 'UklGRnABAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IFIBAADQCACdASogACAAPmEqkkYkIqGhKAqogAwJbACxHuOCz5BwhLl8ADbgcwB6lN4A9ADpX2/5OgEKjUSe0+QdQVtvoOL3k9En4AOAgzVlTL+AAP7+holYaBCiHifTBovzfbn/ro0SbXrYUgZMp8y+xlZ/6Kb4WT3cGP43jHXrRFbfC+Fg93v6Nl2BfXjmNfyoM1G6OQfkMOnrpxAX1d9soHrID/+96hE3THSxR1vLs4WhEQzWLPTkn20IC4N9dwvkn8SPG0jC8bIEV3Eu3JL5/RuVOWlQ958oBbajSgw765tx232qXmOqx1uxsAgZNb4VXHXLhTx07PjBTD1marQCFt4mIlgfl2jSuH82DOEvB5K/5cf8HzPmgvziOUQ0z+uDse15InTWnvqyDxJCEs4lURoHZ1kuBWKkEjv14bY/qGgkakb0dDvVxfmZqxHT60kmMeAAAA=='],
      ['www.edrdg.org', 'UklGRhoCAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IPwBAAAwCwCdASogACAAPmEqkUYkIqGhKAqogAwJbACdMoR1d6bbh2mzQHqa/AHQZ9ADoAegB/bvQA/rnsAegB5V3sQ/uH6W8GAL0FMp8rw/ogk35T9Ug63zd9tKXmTrrI4aFnJcAAD+ub8CUAN68VU8zEd7W+r/+zt1uZBFw+thSafsMW7drcmhbJ2OPSokWnpZ0BO0P4y8b3WJ11u7NdKs6LqP3uje3/+rrdcSN/X/SYXBmXfR/B4vkHzHKlX+uT5Bm/2//pypqjIhf+kooFslngIDnHF1A6f3lvbtd6B3dy1ozZoz2oJ/wJry+qh2s/ss3MSWCtP94/xQIVaIt6FlQht0vgxuDchnTzT4GE/e0YyWnylZopQSXZl9OORvDt8wMe61xllHhIxSWWkcf596y7YJIGN9Sbl+bNMVtEWnLeqIF9inuKqttLY8wo1XvctvPFeN2p/qO94F2aA3cJ7w1/xreUCXdFz6ZoOqZXHUs540lddNnrphvT8Lus3w9fbqRKp6wZsZ+BwWvuJPI3t8rv3q93Y9gHa1UAVBOwR9ZF4KN/s0VckyEyKwGE3M3Oe/zULZuBGQFZ3yCJVAgVv7GQteeBt5aXHq//k3wsgjPWLR98Wb12cJWmZrJHzsNMrKwCF3sf+FfLk01dct4rSt9mrXY1s2f9wxsP+LOHAA'],
      ['www.duden.de', 'UklGRh4BAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IAABAACQBgCdASogACAAPmEkj0UkIaEYDAYAQAYEoALv/bbOeAvyvbAOdwzwpRS6FWBfvM5GJ8jm1cDDbn2zP0HAAP7//hhm3//Nr/+/94H//te4/53//5ye0+GH3PG3wZ8eY3B09BbHiW/gZO/+7Pv8jIF/zUA8s2f4eyNTbTdVnRZi913x5bTYZjAf0yuQXf2wVjHTl2TEwqfH/otkPb5TNkAaGIACqkoWgbt97e0IE2SF9gS151xv6bkuZQGXbcNcJYS2r++pyGtcjrJD//4igf/fG7+Tf/XLX/vjd/JU9P+nRkX+e+vAU49S/FSvluG34feft2JYY2S43kDsWDHa4AAA'],
      ['de.pons.com', 'UklGRjgCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSBoBAAANkHLb1rHtqvdr22hWNJOTkWzbtm0bzUhPfJ1s2/5s3s91RcQEgKGIi4W2+o8PL/Ms1gMIKufaAQCnoJixpdlY8Rk7nFEBYMrvG9OX/4MRXw/Y5Us18LxjwD8MgtZpjo//qwZRrWL3T/9yFycDM+eYf/Dkg3Tg8tJfHiDOWRf2VyA56PHPACLqFODVA5iCptvwNyhREZU6giAVaG6Dm47KAQ5UqHwD1nWpvAMOv6tRQrc3jXUAHS5i5M7fAbipyyfHwt+NqtbE+v7xwzVZn9Dcp3/gnVOII5k8/PfZVy5TgcAQmDaX2tibirCxWcUIn7rHFkX5fRMZ3IWA7W8Xn0QV/nfoAbrzcaD6mLoOmsd9/SD+7XB7a/oMjAFWUDgg+AAAANAHAJ0BKiAAIAA+VSCMRSOiIRv0ADgFRLYAU6bG/wD8QOn6ir0D8OYwB4i3SA3AH/M3wDn1f1J+BX9yiNJI6epGx0ihrBaQAP7LxwkxmHt3f1NGtFo7CiPoMH3g1AOxPk+uz0+imSpo2/bZm2jbeLsWui74jDYGen5qFU/GeQq1q5XbqMhY+/5c0ub7/2f+i4CWgDSfB5/4/5Wmjz2jsTSaWm3KDy6rjww8TMVNV4uYvSW9m43ETx52BUA6XVD1SbeO1bVaqzZjG8wGLlg/BPn8CL9A3FJEGTONtG3DKqD/o5FrUY/8KAOLOAAjQPfinsiVn1tNaAAA'],
      ['www.dwds.de', 'UklGRqABAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSDkAAAABV6CgbRs2p96N5oAsIuK5vCGHgJoAIKRNBZ1EMKqghAoSPJfTM98W0f8J0HfEuNC78n+JyRsSOwIAVlA4IEABAABQBwCdASogACAAPmEkj0WkIiEYDAYAQAYEswBaiGa0APwA1gDpSG/LyG4h2Y76dBAWv9wlS17cJJ/CvT5iI9eenSLAAP7+tk4iZirB7zH2Cs/VCe/UvtVroCsOFoRmqQf0t8AJU0sWB+dK7pxLXeexsIOfKVv3ZFQf3xRJo3+8d4JP5p1aLSTguv5iVB4P1QCZ8qF6OlySvURQsjhQxeZe/cis0T6d1PdnobBtzzE3X4/5tuj2A5DSmv0/z/x1Ewwgs5bTz8RLRVELszXPr/WXgDLX/s6yRk8Trol+pw80ZPRhpMFvSErmQuBf3WvGkBbXb+koI4WHWmk58b3+bhixs9L6sNbXYkTJItTXR+KDUFOh7L6653QI8Z8AXwMs/kxDBO1X2cwq/L1focVsgdz4Dv8dg9mTBCx4uaORsiAAAA=='],
      ['de.langenscheidt.com', 'UklGRmwBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IE4BAACQCQCdASogACAAPmEskkakIiGhKAgAgAwJbACdOUE4D+Lfhf+uXMGbhEJdgA3AH6wf4DgAP1r6wD0AP1y9Kf2KP23/ar2eQiliAbFxNkjJ5gS2BRg4AP781P9LVod+RWVGQnTUrqZHZRFAZpHh/WdYISwCoh7Jf+VU20AVCPKLEc/81Q/8Mep/PZ7JMkeUDl/26zYFKeOZNhf/t5l9JQCv/3l/YBu5grtDosVNpfs3FlPbE9+wIU/X+YKhxDzqL9AGgzVStE7GlzUK7TEgCTMURJIRNQLp5wAIT+ditj/ybfyaHA9BL8+qV98YzxXvcxv7r/IEj/PczpsYSFEMvGftXvjzihh9BCsoHxuaSL+ILjBJ74B87p5l3Y/pUNH5WM3VvXNRTDDZFcbufosc2VuK5Hqo2tmfkmzTZeHFDnBHMl/8kV5eVsSG50pVGwAA'],
      ['woerterbuchnetz.de', 'UklGRp4DAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSA0CAAABkETbtulKO3bZtm3btm3btm3btm3r27YVJ7vxXspV7YiYAPw3yvuf3z67ezXdz6sQSHtKwPvhUOZT/pyzFMZUlTT0fHl4ekPZDw2ziaxQac7RaTOl7fsBta7JxsfJ6eb3xVCbQltdoOisUcUMaoFu2/v9E+vUGLiimwZX4s0kb2uhGGIig5YBkPcNJGl2O7e4ig4txu258ymgoxR5L5DkUABlr9spmjRt5vB25TNlrtM9C5D/yNtwa2ghINPcJIpfXByd4nv/4OLexWRF1bKCdXtOHa6AtJkvxUPn3baRpNGnU+m717YOr5tJpgFyHXG4OL0qnqLvaiw0O42xgW7np5aHJEeb9Z8sJH1m3HKKrSzyxUmh3bQZUn0mjTxPrz1uh0ZEmuxOkl+bj4qjuKMeKn6LPjW6RiEAutpTz7uFJJn2lrhqd+Gu120gSeMuQFuxSj5ZjhYzt7Xt7EeXsxTtkwVp7SCp++j1oVk9a2YFmu6875YiSK4neUfhATUyLbeRDH8+BkCm8i2Gr7nibbpbANNP+JDBtSWo7E+hcRRQaEC7PDCUqNe7sRqa3CVbLR2WCep9dhGvTMBg7zCPq7MbZpLJIJQo5UB5K0WHAtmPOEi72a0Dvltaf93HFKMtBkAbL5J0Psj7fcISIw5NALTLKMzYiJ+dZ8GLQKOTIc1/GlSleiw+9uaK/uf9YwEAVlA4IGoBAAAQCQCdASogACAAPmEmj0UkIiEYDAYAQAYEtgBOl9De0CoVwPUBnAP1y9f/0YbwBvJpXge2h7B6ADV2uy6mlhYAjaNWQ86KcLemeNFVqLIg0AAA/uplRvfA53Uo/8sdS4b6FPskhrHOxVyX+cbV6O06X/MKL5duIclbOOdR5GXbx+G+xonpja7ZvzLckrNy366EvkOy/j4Xdz+ijgY/0MFAp9rPzcP+ZYf/+FqNBv/h9o2zQPcKbywmeeJ7b62PMEftEhJ4xH8PwtoyLKBcp+BUXxcOQy4k3PxRXGw9Y8SdsXClFFZ4zWFAHq4OLfxslL6ki6Ols6Zy6T8XBgHi9Mk6MerxFphx0J9bdyV/Thf/tBKYDdBVzORmUEbCwEAde5X2N0on7r/zvE6m9jWKhjkVIDDpUNq67CuusoU7meGGHS3IaRvJkEvRzdoA0IQvj2gBWWcNrWT/PholJkX+6dfe20I+v8lHtgTQAA=='],
      ['www.verbformen.de', 'UklGRtABAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSGMAAAAJcFpr29N8dFeHAMsOVdYBkKDwHBSkzNC7azZbVJWTEaKierX/Z6MiYgJA9AsNSD/azZM0HGhAXMimaugxgGlGGQOodGIAsg7YPNr/8/OHdZwhfVrl/ofxWS0Pbn4hdl2n8RkAVlA4IEYBAADQCACdASogACAAPmEqkEYkIqGhKAqogAwJbACdMoRwN5f+Dv4wc4ZoF3HhQGfAdaB6AH6q+mX7MYSj205JiZgtrfggwqDyjMLp52+snPFgAP75dtPwdBTG67/9cxB/q6pe2S7o0fKhHjLq0v3FpswXoyR/+0oZYK+Jl+9eO7Shm4aDOD/9WWqxjOsDkPzluwwWZcSgaCzEIYMMMetqvg0K0D2d5TOEssU/Z6OglyM2NbTtz7m/+W9x2vcB7dv6JnU/8GAWDcZH74BF5v01ldjwckBPrVtQXe6RCcJkHgu++3ZyzQ0yGbUY6379iEOKEdQP+1PmUVyJxZ1dPJou14LigDx0Pha9anzJE5M+/6eq441buT3VPgPfq3r559N4175NpbI+E8FDI5MxFf2iubTubyV9fqTQ8+pHRzut2jpg77k7RxAAAA=='],
      ['de.wiktionary.org', 'UklGRvYDAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCsBAAANgJtt27Hnen87tm0bFSdJ7WSIzJAqbarsYNu2bRvvs0FETAD/Nji8XFazJz77pWPqhb+bItKTfX28va3qnYc3jDVtPT84453Rmal+vs4H/q5CmlvfAGN7zOsLelPeF4C6N7Tbc/pA5SEYsQ1Gf4mAY7CbJYIOwcsgcn3HPXaBgOcLru8DBTzv1zydBwlY1CMcSth4gFM/AYv3ESwmKn3GxHmYSDfpU7mjsOnr1kfoHjxfBAgEHgHHEgHnL7AXKuD22YLxbKXPnD4OMylGfSQuwZG3RcD/BB6xCviewYOSML3ANW6BI+DiKVBgH7g/idB32Q28nwRou+nie2+R6X93FxcXxzNDzh86fSqMwOvz89PT9eHe+fnp3Potf32vLc+/P1uZ2nxUYFP8EwBWUDggpAIAAPAOAJ0BKiAAIAA+XSaNRSOiIRgGADgFxLYAWo1BlJ7Q0HXoaloj0AOlT8mbABGgmer0z8lNwCvg/r+cj3Qi278qvICXAOMP/pf+q9E//F8vvzr7BP8r/sf+5/rf7qd1z9jvYrHWNnp4/MU62EVlxC/2wYwfQrjJxZsEQdmqNZAAAP6jdpGn5ONNHku4Y4M3jtD+nzBsa3VWfH8yO9a4Nc9y4egkIZM3MPxv7sETWQcwZpN31HU+vQORx+bTvMK2xPaGc4i9ZhmDh+M+BNBFauiPBV3t2YC1LdwxFpNEwjrRJtJUU2oq/ntE6zx3r6xns26giNBtKMq3/yBE5NF/7hJRLfmm7co057/iGyOFfsL1u6hn31a6piZ2kt1FvePFlu7QOwL5gRX/84udKx/B7C6+E27/QiuH1QuMLm7tnZSTLXiDzN0Oc9vSV54LEUUvfnwCkZ162fw3Eifmm+PFp7b2nuTQQAfq0ttCkQ+fX+z4Y1LgFzendvjlBbhr7AzT1fz1l6Jj/LkZPHz2/ruHEQDXk6UXwlMFs7X/ulyxoef42406exfEYBs12Gi7mZu2Sqyf4xEmNMUoqdv4leRcqB/cG1BSFUGgZeidrY+sRhqTadGfb13mVELNM1RBcTCyRET/+boP+75wl61uGTLtIpUDVUDXo0/UvZQEk7rPxpuzWOW+jy8SMLJn2s/bppEru6LRhkdMNCZi/7URvF5C5azfL8Zz3//PYBrmZNZ4q93a7hflES5LdbOkxf/9dM0MrYGbWRf/ioReYtYlrO3/Wb2mZQHJvBHVlk1kfhsMT3JZ2agdeH8gv/GKKcQueBe9106KzcnGg/70/e32PBj/qJyvAbhvgVMDe/e5OT9b8fiqx8NP2Suee5PgsWLeGmAnBRFgAAA='],
      ['www.openthesaurus.de', 'UklGRpYBAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IHgBAACwCACdASogACAAPmEokEWkIiGYDAQAQAYEtgBOmUI8z8A/IC6DtQBgNs15gPP/87e+S3AJiG+D+1baNt94KGvUtJTElikuZb0PQ1aIQoAA/v4yUi908KtPK/7Lul403NMA+q4rnLHpK+vT/xTKMseQvq/7Bl//fiqqIp7uWJPv3mMl3MpQ9Qxja7Zb9zdcb+OjbiCKC4jpbN9WRXxFlrFglzMvxSZ2sXzUC3zrdrYnQy5IP99c+Sq3F1j+VelpEeLzbf9dKEp4jh2xQ4TVUatTyiIg4g9YvQbz1kpB4TOk1ShE8b11mswWKOnS9ZzjhsVhdby07wpMpnzwq+WVuJXCwLdtYrQy88PSezgVdp7buH+nVU78P3jNKoWzi8VM3R0BIGjyg/b7KQa9dMfALTLPadw3EI/Z7BpjkCJ0j9IrT1dPR2TIpZOvR44LmD+8UsHdP79TtsMGaASibNaopTwhaOcVfTf22J2TCIrHk2tkkrrv0E9iGyAA'],
      ['www.dict.cc', 'UklGRt4BAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSK0AAAANuQpE9D/guLbtVLlJvuIydeuAKiiXOmiAAtz5Lglv+jJlFDEBE+CdWjs6ymSANZG4uFgbOdjZO0kAb9fExtbSklHRDI1J8TgE6Q5+QiEPk1EhHuXBIMBuVMAnRVwePgAjZ0QUnw2tooFdgYBlAn+ABECwQAAEAGJBIPDmCjgs1Aq1LylkQ8toL1oE2nw8pBSRhgIfhRR0eAQOQgoxqSc0JzmMSOVHYAAp0CKVCgBWUDggCgEAALAIAJ0BKiAAIAA+YSSQRSQiIZgMBgBABgS2AE6ZmhgbYB+qvNucAkKcIB4nPoAeoDeAPQ58rQK+aLw8/BTkTVDUUc7NWxwWT8EV/u2VAAD++je2R6PoGO38Q99GJk2l8AXpg0pwVf/9RrkHyEOx3HgulIbG//8SCbET7q9mn+F1HK0TjkLicyXguk6OcaUR5LGh/kVc3hJ27zCPGJOwP9XZlx2ggzPnO/nc73F7bU0kJNApZjIvEkLX/fr2kwIehHRhEdmURDq1v33GnYq4tHwnocridoY94TTiBiPeeDqhgzwRc+67k1rPMywzZaehYQM8/+NYwZ4V+x2E9TfJQ4/7Fat9fupDwAAA'],
      ['www.godic.net', 'UklGRo4BAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSIoAAAANcCJb27LcP+IJqq0CmrtkhiZRFmCVYQESGRpDdpfIKixKciKR/62kiJgAAFchqef3Z7+5+wKY61ZU1Sczx/IVLA1U16VCxbNSQ9IdqDodIqT3eWQ1ubgQCZOUgb/Hm0noMYwLDVpZjcinvdunRbrKtxJ0C2wXcCmEUjqVXr0ZwLV0yiT1Kjz7HQBWUDgg3gAAANAFAJ0BKiAAIAA+XSSPRSOiIZgGADgFxLYATpfA/QGo5VCmBlPJgifSJhm72oqgFFPSqnueAoAA/u+mSVZZha0rkDyFyjiS9KU5Z6IotNErhTqdL/vae0UZLzFv0/uP+f6cKfy7+98nH6MIfDp4vf6vlP80XmbJIHGL8P+6v2nOIZ1gI8kYLdScubJ270kl8ObO36KLtmNCOmtb4OEn+T8cS66z0NaYdr+pfe/Bv6PLQxL6uxGthx2wrp34t5LG57N1zz0hjNJJvNGeaXyDz/fmenKgsYA/LulzDdYgAA=='],
      ['w.zhayadeutsch.cn', 'UklGRowCAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSHAAAAABf6CokSQ1urx79OU7LxcRAV2w9Ld6+49MEGxqa2/yUw1gIDs2mom6YwEFXQJrNjp2IiFrQp3IvzJG9H8CgND7/WSl48H+Khde9qjxcH6RkcD0B2a4Mez9PW8MOzCDwHQzxs0eNW7DrpYDEHp/sVIHVlA4IPYBAACQCwCdASogACAAPmEqk0WkIqGUBVRABgS2AE6ZQj8bzn8Sfwz5LNsNuT5AgwHiW9IDzAboB/QOoA56n9sPgy/cz0X7uBrejOP8gCpFppUKE56tkjIxUV6Gij1Y0bv8pU39o2JgAAD3B/O4ykorUsLp/UtFrbwNN2tYx/9guUaAZmde9Ud89Yi8jlu8w95wOmTPmikT5F9k//XiEYqbFt3i77u6GwYjb/o2/+06DuilqkYQXnoryeu9lEVsxIKWXx3U//gu/v6KPMsY9PTWxqU9v+lf0l6fiU4EFQnM3L3rlqQehlRoZz/PCs0XZnZRuLhIlvZmZ+rut5JyckzRi3h0T+cxhe04ONIv/IJ8BU/bJhmGqE7i5/HEYmDDwJUF9s8wbTqYDb4/xJiPp76z/v5P4d2pJvwjIMZiyJML+ky/VdlHRXhdrb26Bf/EwU5L/oexUBrh/BkMD9eD9S6w7sv87Pufh9Ohe/5fMehr10QCMy7X/GZo8N1dSsx/IYBiP05y787kkLQMvDsD3ASf/umX4TDTNJu+y6owOOmbS9BraZtMzPLPyT/Tw6cqe78/yOTbdxsod0cAFN1se73bhi7Twe0+WDfPqVux28PlVp08EJ/50fSYJ/7gCOf4GM0yNjqNue/rqDr+911ZJM762c3yHrGv4AAA'],
      ['www.mydict.uk', 'UklGRuIEAABXRUJQVlA4WAoAAAAQAAAAHwAAHwAAQUxQSCkCAAAFkHXbmiHJ0m8gc2zbtm3btm3btm3bxpNt27YzouJ7qOrIiogJgKXUKJlMbedECHPORUUBYGE3qcMzp6eWQZ7bZ3Y4RK8ZsLySLwwgAwYK5T3P7EtkuPvB/ZP0NwvSMZeN/OL5KVRhDIghwvIHXUZ2waQl9tWkIJhWW5SdyH8O8/IX1Kt6KkAq6JOV4CPX5ZqRtgHJ3q5OfrU/wXDmJ/3CgWXzNG6+re+IKOeL0vjh8OM2XIfi3ZpG+k/tP+2J/rN+89rR/xornCqW+T7VerQle9tVmY7/zLqxiS/aua98581VGYDr43aAEOeHlUjzEMDsPgid8FYcWfBKwMZpv4ABWh79StCsTNKAQKWT2obP6uwCoAABp0sZAZgey5SNnNLdheGGG+3mORnnv8vUyi5k4zRcD+91jl/0c7kYUCZpjj6E73FhK9LdJyNJfUncuNDg6jkPP30LCCILgOgHF2buzU3IvT09GAG1Dmqrz7H50P03hq2O9BTBRKzJDmV1qPT1ovXWdAjM+9ak7LBH+QgofVrbuCMGul/a1rm6b36SwSm7bFr5CScqGbJxmq4Gw19e48a7SE66wotfVLkDe1l7W72eDzvNaJQE+Pr51IbjyHvFjsUa2C6uHDcSoZ0e01pvVlbAk0RRYfj1q1HctCZxEi0ZIzvu/v3P4BgDxsAYS/NawaejRogoXaMrB4CWqd558M0cGF18eCUAHzP8UQiz1Mga6dlXEUDEAFZQOCCSAgAAkA0AnQEqIAAgAD5ZJI1FI6IhG/1UADgFhLYATplCOBvOfxJug7UrivnAbZ7cAeUB1iPoAeWz7En7h+kBS25gL0B2BOM7UF7V81fnI5nfnj9bvgC/U/qgfrl7Fv6uCjspc/KRiZMYm/mcbDAM/jIskXkLiTgAAPb5v2pODw9erj1NT7/4q/A2T4xnM6JNnoA0SxLfF0yVSzaOozgd2SrMl/guOCCGM90Z5mTh25XFQIZRhYoERvN+mcMIKOX8pwWqBv6z7GGZ6uWYqX2hFlQU36q5hT8S/7W/gx+b1+AE05eqIPswxp22Hv35CcG19/9EkfdvfRJOnfl/0tvJqQPy8qEb/+VtgGQNg2U+H2rsRlqMLqodaKR7U/YQN8Sv/4kF3TMv7d/zHegf/f0G0t6QQ4LZ3Ew3XyfwciIZ2YJsQmfl2K0PuRF/DxvRXfRHYNxHIQOvllHuToeacaD+ZwFGTJ/D/wSt+LXx7Kh+vfd+sdS0+NerFj/1MaJd38/7600OYvQGDFuMzv7YIb0BfI9l5btBHrnba9ajKmYLQ8ImDRDLQcw5LbvcbahpkPBEhAob5xyM2MvJz+oQKg3BJiRp5zF0hqNqVvN1cJyjDu3J9KMBn8XX98X6BgRz2eqn3XXiCNvevH4iU7AgKdgy/orVJ6z5Zhs0EnnOq+HUE5VFJ7+jKr1i9dacDDLP2tleMzqySfJGRfltUdiwhc72R3ICiORkkO+pjr6F1jG6S4Fw98pyLCTdiwqwBCLN0G/Gf/v0apnB6qssDU1SsUR1ukC8h98wx5UOfqrvm/EUanKO26lCg/Hd/TtuRaNXYil4Ogx8AP/w52Qh5gbd05GlIFk5HYC93NQGD3SkpomfkQPNHEAAAA=='],
      ['dict.leo.org', 'UklGRigDAABXRUJQVlA4WAoAAAAAAAAAHwAAHwAAVlA4IAoDAAAQEgCdASogACAAPlUgjEUjoiEb9AA4BUS2AE6ZQjgby/8OeQM0v705IHzGfkeQz9TPcAboB+y3ogewB6AHlZ/st8Dn7fftB7QF2BVRfon495Nn8hnCP75jwv7fotP5M8wNFz/kvxV93n/I8onzp/w/VZ/1nX4/Y72K/1Na23H6wloVNr/4vQ16tysFQOoCD3/5VJ2xx/s9wzgA/v/+GQOz2sDJrXKfbQn1lM1ppnr/B3PkQx3a7Q5tiOBecx/wvx+jmnaFSHPf8h7EL1iWDW+sVOkn8sVXwgqeRFFcXY/1/5yOL3pBqX27GiGAwxsRT/+zVS1cUT6cIeoqzMwP4sovgex8c6a96mGGsLWm43/SC/2OeX+5Dt/Nv8k7+JOwD/+TPMr3ZNkWQlGmK3/6eof0vEKl4v+sE8CtbqnjXf9+KyySJzAMPFhp1860KBCgQNDS83g4TxQmqWv/mN0Nr1qT25xKS/KEkaQY+pgIjK3ClkMMBP/6PN2CtsCNuPf479yP5FOKGot6WHF+jh9H988jyPIUDBjdE7X+mwnA3T0Vs1ZRDhP1q08EO63XYa1TzR/M2aFqL7+m9eJdZuB+ML45URwkatpETuH0kRBR4kmgjvaPFnkdcX5TI3ObDagDyypZ+pY7bjbwq9n/sJHlgLfwU0x1ge1hKqzQLp3fl212fKwnkLAn/7BpTdet3qZT8nGZbIRryTukUz2YO3uJo2eUP/9iXEk6/uxQnU2cqq191E1EoFFDe+J5mqi3kB7XTIl/+YerXGIIom3dBY+ONJ112t8dRL/jGZBUBbZbb/xGeFS5OF9Ylhej4hvyJoMMyvOwURVyhrhtU0EId4taEx+I0ECDxwH/4Bckqk2vXCibeK2pDmhGP373YtQY7s5bes1ZC58No7qopfdmS9VseIMm9H4/qX8QpZjMrKbovgUeDFHaO2JVl//kP5uyloVFib3pyzmuoRKK4FUqvVBeD/lb7IcpW+dUKwc2J3i+PY6epUFkt7sie0xiGAPjrNKQNHvMJfyVb9QoYAAA']
    ]);
    map.set('image.baidu.com', map.get('www.baidu.com'));
    map.set('de.thefreedictionary.com', map.get('encyclopedia.thefreedictionary.com'));
    map.set('search.douban.com', map.get('www.douban.com'));
    map.set('www.thefreedictionary.com', map.get('encyclopedia.thefreedictionary.com'));
    return map;
  }
})();
