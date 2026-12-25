{
const TODAY = new Date();
const NOW = TODAY.getFullYear();
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc = encodeURIComponent;

// ===== 语言 =====
let LANG = 'zh';
try { if (localStorage.getItem('us-lang') === 'en') LANG = 'en'; } catch (e) {}
const isEN = () => LANG === 'en';
const ZH = {
  title:'美国历代全史', sub:'从原住民时代到今天 · 时期、总统、大事、地图一览', dark:'深色', light:'浅色', lang:'EN',
  tabs:{overview:'总览',timeline:'时间轴',periods:'时期',presidents:'总统',events:'大事',map:'地图',graph:'关系图',people:'人物',laws:'法律',parallel:'同期',media:'视频',charts:'图表',sources:'资料'},
  ov_h:'从冰河时代的猎人到建国250年', ov_lead:'点任意一块即可打开该时期的介绍、在任总统、相关大事和同时期的中国。颜色代表历史阶段，色块大小大致反映时期长短（原住民时代按比例压缩）。',
  eras:'九大历史阶段', st:['任总统（45人）','件历史大事','位人物（含国务卿、首席大法官）','年（独立至今）'],
  tl_h:'时期与政权并立时间轴', tl_lead:'纵向从上到下为时间。左侧是美国历史时期，中间斜纹为同时存在的殖民地或独立政权（如新尼德兰、得克萨斯共和国、南方邦联），最右一列是历任总统，颜色代表政党。点色条看详情。', tl_note:'比例：公元前1000年以前大幅压缩；前1000—1492年每百年约6像素；1492—1776年每百年约90像素；1776年以后每百年约450像素。', lane_p:'时期', lane_x:'并存政权', lane_r:'总统',
  pe_h:'历史时期', pe_lead:'按九个阶段排列，点卡片阅读详情。斜纹标记的是与美国并存的殖民地或政权。', center:'中心', figures:'人物', npres:'任总统',
  pr_h:'历任总统与副总统', pr_lead:'共47任、45人（克利夫兰和特朗普各有两段不连续的任期）。可按政党筛选，或搜索姓名、州名、事迹。', pr_q:'搜索姓名、副总统、州、事迹', allParty:'全部政党', byNo:'按任次', byLen:'在任最久', vp:'副总统', count_r:n=>`共 ${n} 任`, none:'没有找到匹配的条目。',
  ev_h:'美国大事年表', ev_lead:'按年代排列。可按类别、阶段筛选或搜索关键词；“中美关系”可单独筛选，点事件看全文与资料链接。', ev_q:'搜索事件，例如“铁路”“修正案”', allEra:'全部阶段', allCat:'全部类别', uscn:'中美', count_e:n=>`共 ${n} 件`,
  map_h:'领土扩张与各州地图', map_lead:'选择下面的方式看地图。点任意一州看首府、加入联邦的日期、领土来源和州名由来；点圆点看古今地名或历届首都。',
  mm:{acq:'领土扩张',year:'建州年份',today:'今日各州',places:'古今地名',caps:'历届首都'},
  allShow:'全部显示', play:'播放', statesBy:(y,n)=>`${y}年底时联邦共有 ${n} 个州`, today_n:'50个州与首都华盛顿特区，图上标注州名缩写。下表列出每州首府与最大城市。', places_n:'红点：殖民地和建城时期的旧名，以及近年改名的地方。点圆点看今名与改名经过。', caps_n:'金色圆点：独立战争和邦联时期大陆会议、国会曾经开会的城市，1800年起首都定在华盛顿。',
  stTable:'五十州总表', plTable:'古今地名对照', capTable:'历届首都', th_st:['顺序','州','首府','最大城市','加入联邦','领土来源'], th_pl:['旧名','今名/地点','说明'],
  map_note:'地图按今日州界着色，领土来源以各州主要部分所在地区为准，跨越两块取得地的州（如明尼苏达、科罗拉多、怀俄明、蒙大拿）只按主体着色。地图轮廓由美国人口普查局的公有领域数据（us-atlas）简化而成。',
  pp_h:'历史人物', pp_lead:'开国元勋、国务卿与内阁、大法官、将领、原住民领袖、发明家、作家、民权领袖，以及与中国相关的华裔与亚裔人物。下方附国务卿与首席大法官全表。', pp_q:'搜索人物', all:'全部', count_p:n=>`共 ${n} 位`, sos_h:'历任国务卿（共72任）', cj_h:'历任首席大法官（共17位）', th_sos:['任','国务卿','任期','总统'], th_cj:['任','首席大法官','任期','任命者','要点'],
  lw_h:'宪法修正案、法律与判例', lw_lead:'《美国宪法》1789年生效，至今只有27条修正案。另收录改变美国的重要法律、政策和最高法院判例。点条目看说明。', lw_q:'搜索，例如“移民”“选举”', lm:['宪法修正案（27条）','重要法律与政策','最高法院判例'], bor:'前十条修正案合称《权利法案》，1791年同时生效。修正案须经国会两院三分之二通过、四分之三的州批准。', ratified:'批准', count_l:n=>`共 ${n} 条`,
  pa_h:'同一时期的中国与世界', pa_lead:'美国的每个时期，中国处在哪个朝代、哪个年号？世界上又发生了什么？明清两代换算到年号（公历与农历岁末可能相差一年）。', cnSame:'同时期的中国', wSame:'同期中国与世界大事',
  ch_h:'图表与总表', ch_lead:'任期以实际就职、离任日期计算。点击条形可打开详情。', pop_h:'历次人口普查（1790—2020）', pop_s:'每十年一次，单位：百万人', c1:'总统在任时长（年）', c1s:'按任次排列，颜色为政党', c2:'各政党总统任次', c2s:'47任中各政党所占任次', c7:'出身州（按任次）', c3:'每个时期加入联邦的州', c4:'各阶段大事数量', c5:'大事类别分布', ptab:'总统总表', th_p:['任','总统','任期','政党','副总统','出身州'],
  so_h:'资料来源与说明', foot:'本页内容由 Claude 整理，供学习参考。政治内容力求客观，只记录事实与各方主要观点；重要细节请以弹窗中的原始资料链接为准。',
  back:'‹ 返回', close:'关闭', prev:'上一项', next:'下一项', prevP:'前任：', nextP:'继任：',
  f_center:'中心/首都', f_fig:'代表人物', hl:'要点', inOffice:'在任总统', relEv:'相关大事', relLaw:'重要法律', admitted:'这一时期加入联邦的州', cnw:'同期中国与世界', polity:'并存政权/殖民地',
  term:'任期', len:'在任时长', party:'政党', vpFull:'副总统', home:'出身州', age:'就职时约', sosApp:'任命的国务卿', cjSame:'同期首席大法官', evTerm:'任内大事', lawTerm:'任内法律', amdTerm:'任内批准的修正案', caseTerm:'任内判例', stTerm:'任内加入的州', alive:'（在世）', inoff:'（在任）', days:'天', yrs:'年', nth:n=>`第${n}任总统`,
  presThen:'当时的总统', cnBox:'同时期的中国', capital:'首府', largest:'最大城市', adm:'加入联邦', est:'设立', from:'领土来源', nameOrigin:'名称由来', bornHere:'出身这个州的总统', mainStates:'主要由此而来的州', lifeEv:'在世期间的相关大事', amdN:n=>`第${n}修正案`, borTag:'《权利法案》', whenRat:y=>`${y}年批准`, judges:'任内判例', appointedBy:'任命总统', later:'后来成为总统。', profile:'人物介绍', usThen:'同一年美国处在', formerCap:'曾经的首都/国会所在地', nowName:'今名', coords:(a,b)=>`坐标约：北纬${a}°，西经${b}°`,
  read:'页内阅读中文维基', readEn:'页内阅读英文维基', ext:'打开网站', wikiZh:'中文维基百科', wikiEn:'英文维基百科', search:'网上搜索', loc:'美国国会图书馆', brit:'大英百科', yt:'YouTube视频', linkNote:'前两个按钮在本页弹窗中阅读，其余在新窗口打开。检索词：',
  reader:'维基百科阅读器', loading:'正在载入…', readFail:'这个版本不能直接载入维基百科（claude.ai 预览会拦截外部请求）。请打开 GitHub Pages 网站版，或点下面的按钮到维基百科阅读。', notFound:'没有找到对应的条目。', openWiki:'到维基百科打开', photoCredit:'图文来源：维基百科（CC BY-SA）',
  gr_h:'人物关系图', gr_lead:'谁与谁共事、谁任命了谁、谁是夫妻、谁是对手、谁影响了谁。选择一位人物，或在图上点任何名字，把他放到中心；点中心的人物打开介绍。', gr_pick:'中心人物', gr_conn:n=>`共 ${n} 条关系`,
  me_h:'视频与延伸学习', me_lead:'嵌入一套完整的美国历史入门课程，并为每个时期提供 YouTube 搜索。视频来自 YouTube，在 claude.ai 预览中可能无法播放，GitHub Pages 网站版可以正常播放。', me_cc:'Crash Course 美国历史（共47集，英语，主讲 John Green）', me_per:'各时期视频（YouTube 搜索）', me_open:'到 YouTube 打开'
};
const T = k => (isEN() ? EN.ui : ZH)[k];
const L = (zh, en) => isEN() && en != null && en !== '' ? en : zh;

const G = Object.fromEntries(GROUPS.map(g => [g.id, g]));
const P = Object.fromEntries(PER.map(p => [p.id, p]));
const MAIN = PER.filter(p => p.k !== 'polity');
const col = p => G[p.g].c;
const o = (t, id) => `data-o="${t}:${esc(id)}"`;
const gN = g => L(g.n, EN.groups[g.id]);
const pE = p => EN.per[p.id] || [];
const pN = p => L(p.n, pE(p)[0]), pF = p => L(p.full, pE(p)[1]);

const fy = (y, ap) => { if (y == null) return isEN() ? 'present' : '今'; if (isEN()) return (ap ? 'c. ' : '') + (y < 0 ? (-y) + ' BC' : String(y)); return (ap ? '约' : '') + (y < 0 ? '前' + (-y) : String(y)); };
const DASH = () => isEN() ? '–' : '—';
const span = (s, e, ap) => { const a = fy(s, ap), b = e == null ? fy(null) : fy(e).replace(/^(约|c\. )/, ''); return s === e ? a : a + DASH() + b; };
const pYears = p => (p.e ?? NOW) - p.s;
const yrN = n => isEN() ? n + ' yrs' : n + '年';

// 中国纪年
const cnum = n => { const d = '〇一二三四五六七八九'; if (n === 1) return '元'; if (n < 10) return d[n]; if (n < 20) return '十' + (n % 10 ? d[n % 10] : ''); return d[Math.floor(n / 10)] + '十' + (n % 10 ? d[n % 10] : ''); };
const ORD = n => n + (n % 10 == 1 && n % 100 != 11 ? 'st' : n % 10 == 2 && n % 100 != 12 ? 'nd' : n % 10 == 3 && n % 100 != 13 ? 'rd' : 'th');
const cnAt = y => {
  if (y >= 1368 && y <= 1911) { let m = null; for (const r of CHE) if (y >= r[0] && y <= r[1]) m = r; if (m) { const n = y - m[0] + 1;
    return isEN() ? `${y < 1644 ? 'Ming' : 'Qing'}, ${EN.era[m[2]]} ${n} (${EN.era[m[2]]} Emperor)` : `${y < 1644 ? '明' : '清'}${m[2]}${cnum(n)}年（${m[3]}）`; } }
  if (y >= 1912 && y <= 1948) return isEN() ? `Republic of China, year ${y - 1911}` : `中华民国${cnum(y - 1911)}年`;
  if (y >= 1949) { const l = PRCL.find(r => y >= r[0] && y < r[1]) || PRCL[PRCL.length - 1]; return isEN() ? `People's Republic of China (${EN.prcl[l[2]]} era)` : `中华人民共和国（${l[2]}时期）`; }
  const d = CHN.find(r => y >= r[0] && y < r[1]); return d ? L(d[2], EN.chn[d[2]]) : '';
};
const cnRange = (s, e) => { const a = cnAt(s), b = cnAt(Math.min(e ?? NOW, NOW)); return a === b ? a : a + (isEN() ? ' to ' : ' 至 ') + b; };

// 总统
const ymd = s => s ? new Date(s + 'T12:00:00') : TODAY;
const yf = s => { const d = ymd(s); return d.getFullYear() + d.getMonth() / 12 + d.getDate() / 365; };
const PR = PRES.map((r, i) => ({i, n: r[0], zh: r[1], en: r[2], b: r[3], d: r[4], s: r[5], e: r[6], party: r[7], vp: r[8], st: r[9], note: r[10], sy: yf(r[5]), ey: r[6] ? yf(r[6]) : yf(null)}));
const partyBase = p => (p.party || p).replace(/（.*/, '');
const pc = p => PARTY[partyBase(p)] || '#64748b';
const prN = p => L(p.zh, p.en), prVP = p => L(p.vp, (EN.pres[p.n] || [])[0]), prSt = p => L(p.st, (EN.pres[p.n] || [])[1]), prNote = p => L(p.note, (EN.pres[p.n] || [])[2]);
const partyN = x => L(x, EN.party[x] || EN.party[x.replace(/（.*/, '')]);
const shortName = n => { const s = n.split(/[·\s]/).filter(Boolean); return s.length > 1 ? s[s.length - 1] : n; };
const days = p => Math.round((ymd(p.e) - ymd(p.s)) / 864e5);
const durTxt = p => { const d = days(p); if (d < 365) return d + (isEN() ? ' days' : '天'); return (d / 365.25).toFixed(1) + (isEN() ? ' yrs' : '年'); };
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const dTxt = s => { if (!s) return fy(null); const [y, m, d] = s.split('-'); return isEN() ? `${+d} ${MON[m - 1]} ${y}` : `${y}年${+m}月${+d}日`; };
const termTxt = p => `${p.s.slice(0, 4)}${DASH()}${p.e ? p.e.slice(0, 4) : fy(null)}`;
const presIn = (a, b) => PR.filter(p => p.sy < b + 1 && p.ey >= a);
const presAt = y => PR.filter(p => Math.floor(p.sy) <= y && (p.e ? Math.floor(p.ey) : NOW) >= y);
const perOf = y => MAIN.filter(p => y >= p.s && y < (p.e ?? NOW + 1)).pop() || MAIN[MAIN.length - 1];

// 事件
const EVE = Object.fromEntries((EN.ev || []).map(r => [r[0], r]));
const EV = EVT.map((e, i) => ({i, s: e[0], e: e[1], t: e[2], p: e[3], c: e[4], d: e[5], q: e[6] || e[2], cn: !!e[7]})).sort((a, b) => a.s - b.s || a.i - b.i);
const EVI = Object.fromEntries(EV.map(e => [e.i, e]));
const evT = e => L(e.t, (EVE[e.i] || [])[1]), evD = e => L(e.d, (EVE[e.i] || [])[2]), evQe = e => (EVE[e.i] || [])[3] || (EVE[e.i] || [])[1];
const catN = c => L(c, EN.cats[c]);
const evYear = e => e.e ? span(e.s, e.e, e.s < 1000) : fy(e.s, e.s < 1000);
const evIn = (a, b) => EV.filter(e => e.s <= b && (e.e ?? e.s) >= a);
const ST = Object.fromEntries(STATES.map(s => [s[0], {f: s[0], ab: s[1], zh: s[2], en: s[3], cap: s[4], big: s[5], dt: s[6], ord: s[7], acq: s[8], nm: s[9], y: +s[6].slice(0, 4)}]));
const STL = Object.values(ST).filter(s => s.ord).sort((a, b) => a.ord - b.ord);
const stN = s => L(s.zh, s.en), stE = s => EN.st[s.f] || [];
const AQ = Object.fromEntries(ACQ.map(a => [a[0], {id: a[0], n: a[1], y: a[2], c: a[3], d: a[4], q: a[5]}]));
const aqN = a => L(a.n, (EN.acq[a.id] || [])[0]), aqD = a => L(a.d, (EN.acq[a.id] || [])[1]);
const PE = PEO.map((r, i) => ({i, c: r[0], zh: r[1], en: r[2], b: r[3], d: r[4], t: r[5], q: r[6]}));
const peN = p => L(p.zh, p.en), peT = p => L(p.t, EN.peo[p.en]), pcN = c => L(c, EN.pcats[c]);
const LW = LAWS.map((r, i) => ({i, y: r[0], n: r[1], p: r[2], d: r[3], q: r[4], cn: !!r[5]}));
const lwN = l => L(l.n, (EN.laws[l.n] || [])[0]), lwD = l => L(l.d, (EN.laws[l.n] || [])[1]);
const CS = CASES.map((r, i) => ({i, y: r[0], n: r[1], r: r[2], d: r[3], q: r[4]}));
const csN = c => L(c.n, (EN.cases[c.n] || [])[0]), csR = c => L(c.r, (EN.cases[c.n] || [])[1]), csD = c => L(c.d, (EN.cases[c.n] || [])[2]);
const amT = a => L(a[2], (EN.amd[a[0]] || [])[0]), amD = a => L(a[3], (EN.amd[a[0]] || [])[1]);
const plE = g => EN.pl[g[1]] || [];
const wE = w => EN.w[w[2]] || [];
const wT = w => L(w[2], wE(w)[1]), wR = w => L(w[1], wE(w)[0]), wD = w => L(w[3], wE(w)[2]);
const PRn = n => PR.find(p => p.n === n);

// 链接
const wiki = (lang, q) => `https://${lang}.wikipedia.org/wiki/Special:Search?search=${enc(q)}&go=Go`;
const yts = q => 'https://www.youtube.com/results?search_query=' + enc(q);
const links = (q, qe) => { const ytq = isEN() ? (qe || q) + ' history' : q + ' 美国历史';
  return `<div class="links"><button type="button" class="lk2" data-wk="zh|${esc(q)}">${esc(T('read'))}</button>${qe ? `<button type="button" class="lk2" data-wk="en|${esc(qe)}">${esc(T('readEn'))}</button>` : ''}</div>
<div class="links"><a class="alt" href="${wiki('zh', q)}" target="_blank" rel="noopener">${esc(T('wikiZh'))}</a>${qe ? `<a class="alt" href="${wiki('en', qe)}" target="_blank" rel="noopener">${esc(T('wikiEn'))}</a>` : ''}<a class="alt" href="${yts(ytq)}" target="_blank" rel="noopener">${esc(T('yt'))}</a><a class="alt" href="https://www.loc.gov/search/?q=${enc(qe || q)}" target="_blank" rel="noopener">${esc(T('loc'))}</a><a class="alt" href="https://www.britannica.com/search?query=${enc(qe || q)}" target="_blank" rel="noopener">${esc(T('brit'))}</a></div><p class="small">${esc(T('linkNote'))}${esc(q)}${qe ? ' / ' + esc(qe) : ''}</p>`; };

// ===== 维基百科 =====
const WCACHE = new Map();
const wget = (lang, path) => { const k = lang + path; if (WCACHE.has(k)) return WCACHE.get(k);
  const pr = fetch(`https://${lang}.wikipedia.org${path}`, {headers: lang === 'zh' ? {'Accept-Language': 'zh-cn'} : {}}).then(r => { if (!r.ok) throw Object.assign(new Error('http'), {status: r.status}); return path.includes('/html/') ? r.text() : r.json(); });
  WCACHE.set(k, pr); pr.catch(() => WCACHE.delete(k)); return pr; };
const wtitle = t => enc(t.replace(/ /g, '_'));
const wsearch = async (lang, q) => { const j = await wget(lang, `/w/api.php?action=query&list=search&srsearch=${enc(q)}&srlimit=1&format=json&origin=*`); return (j && j.query && j.query.search && j.query.search[0] && j.query.search[0].title) || null; };
const wsummary = async (lang, q) => {
  try { const s = await wget(lang, `/api/rest_v1/page/summary/${wtitle(q)}?redirect=true`); if (s && s.type !== 'disambiguation') return s; } catch (e) { if (e.status !== 404) throw e; }
  const t = await wsearch(lang, q); if (!t) return null; return wget(lang, `/api/rest_v1/page/summary/${wtitle(t)}?redirect=true`);
};
const DROP = 'script,style,link,meta,iframe,object,embed,form,input,button,noscript,.mw-editsection,.navbox,.navbox-styles,.ambox,.metadata,.noprint,.mw-empty-elt,.reflist,.mw-references-wrap,sup.mw-ref,sup.reference,.hatnote,.sistersitebox,.side-box,table.sidebar,.mw-cite-backlink';
const SKIP = /^(参考|參考|注释|註釋|脚注|腳註|外部链接|外部連結|参见|參見|延伸阅读|延伸閱讀|参考文献|參考文獻|References|Notes|External links|See also|Further reading|Bibliography|Sources|Citations|Footnotes)/i;
const cleanWiki = (html, lang) => {
  const doc = new DOMParser().parseFromString(html, 'text/html'), b = doc.body;
  b.querySelectorAll(DROP).forEach(x => x.remove());
  b.querySelectorAll('section').forEach(sc => { const h = sc.querySelector('h2'); if (h && h.parentElement === sc && SKIP.test(h.textContent.trim())) sc.remove(); });
  b.querySelectorAll('*').forEach(x => { for (const a of [...x.attributes]) { const n = a.name.toLowerCase(); if (n.startsWith('on') || ['style', 'id', 'data-mw', 'data-parsoid', 'about', 'typeof', 'srcset', 'resource', 'usemap', 'class'].includes(n) && !(n === 'class' && /infobox|wikitable/.test(a.value))) x.removeAttribute(a.name); } });
  b.querySelectorAll('img').forEach(im => { let s = im.getAttribute('src') || ''; if (s.startsWith('//')) s = 'https:' + s; if (!/^https:\/\/upload\.wikimedia\.org\//.test(s)) { im.remove(); return; } im.setAttribute('src', s); im.setAttribute('loading', 'lazy'); im.removeAttribute('width'); im.removeAttribute('height'); });
  b.querySelectorAll('a').forEach(a => { const h = a.getAttribute('href') || '';
    if (h.startsWith('./')) { const t = decodeURIComponent(h.slice(2).split('#')[0]).replace(/_/g, ' '); if (!t || /^(File|文件|Special|Help|Template|Category|Wikipedia|Portal|Talk|User|Draft|Module):/i.test(t)) { a.replaceWith(...a.childNodes); return; } a.setAttribute('href', '#'); a.setAttribute('data-wk', lang + '|' + t); }
    else if (/^(https?:)?\/\//.test(h)) { a.setAttribute('href', h.startsWith('//') ? 'https:' + h : h); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
    else a.removeAttribute('href'); });
  b.querySelectorAll('a[href]').forEach(a => { if (!/^(#|https:\/\/|http:\/\/)/.test(a.getAttribute('href'))) a.removeAttribute('href'); });
  return b.innerHTML;
};
const photoBox = s => s && s.thumbnail && /^https:\/\/upload\.wikimedia\.org\//.test(s.thumbnail.source) ? `<figure class="photo"><img src="${esc(s.thumbnail.source)}" alt="${esc(s.title)}" loading="lazy"><span>${esc(T('photoCredit'))}</span></figure>` : '';
let renderSeq = 0;
const addPhoto = (q, seq) => { if (!q) return; wsummary('en', q).then(s => { if (seq !== renderSeq) return; const h = photoBox(s); const ph = $('mphoto'); if (h && ph) ph.innerHTML = h; }).catch(() => {}); };

// ===== 主题 =====
const setTheme = dark => {
  document.documentElement.classList.toggle('dark', dark);
  $('themeBtn').textContent = dark ? T('light') : T('dark');
  $('themeBtn').setAttribute('aria-pressed', dark);
  try { localStorage.setItem('us-theme', dark ? 'dark' : 'light'); } catch (e) {}
};
let dark0 = false; try { dark0 = localStorage.getItem('us-theme') === 'dark'; } catch (e) {}
$('themeBtn').onclick = () => setTheme(!document.documentElement.classList.contains('dark'));

// ===== 标签 =====
const VIEWS = ['overview','timeline','periods','presidents','events','map','graph','people','laws','parallel','media','charts','sources'];
let curView = 'overview';
const show = v => {
  if (!VIEWS.includes(v)) v = 'overview';
  curView = v;
  for (const x of VIEWS) $('v-' + x).classList.toggle('on', x === v);
  for (const b of $('tabs').children) { const on = b.dataset.v === v; b.setAttribute('aria-selected', on); if (on) b.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
  if (v === 'timeline') drawGantt();
  if (v === 'map') drawMap();
  if (v === 'charts') drawPop();
  if (v === 'graph') drawGraph();
};
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; location.hash = b.dataset.v; window.scrollTo({top: 0}); };
addEventListener('hashchange', () => show(location.hash.slice(1)));

const paintStatic = () => {
  document.documentElement.lang = isEN() ? 'en' : 'zh-CN';
  document.title = T('title');
  document.querySelectorAll('[data-t]').forEach(x => { x.textContent = T(x.dataset.t); });
  $('tabs').innerHTML = VIEWS.map(v => `<button role="tab" data-v="${v}" aria-selected="${v === curView}">${esc(T('tabs')[v])}</button>`).join('');
  $('langBtn').textContent = T('lang');
  $('langBtn').setAttribute('aria-label', isEN() ? '切换到中文' : 'Switch to English');
  setTheme(document.documentElement.classList.contains('dark'));
  $('pq').placeholder = T('pr_q'); $('eq').placeholder = T('ev_q'); $('mq').placeholder = T('pp_q'); $('lq').placeholder = T('lw_q');
  $('mBack').textContent = T('back'); $('mClose').setAttribute('aria-label', T('close'));
  const th = (id, arr) => { $(id).tHead.innerHTML = '<tr>' + arr.map(x => `<th>${esc(x)}</th>`).join('') + '</tr>'; };
  th('sostable', T('th_sos')); th('cjtable', T('th_cj')); th('ptable', T('th_p'));
};

// ===== 总览 =====
const drawOverview = () => {
  $('ribbon').innerHTML = MAIN.map(p => { const n = pYears(p), w = p.s < 1492 ? Math.log10(n) * 1.6 : Math.sqrt(n);
    return `<button type="button" ${o('p', p.id)} style="background:${col(p)};flex:${w.toFixed(2)} 1 0" aria-label="${esc(pF(p))}"><b>${esc(pN(p))}</b><i>${esc(fy(p.s, p.ap))}</i></button>`; }).join('');
  $('legend').innerHTML = GROUPS.map(g => `<span style="--c:${g.c}">${esc(gN(g))}</span>`).join('');
  const st = T('st');
  $('stats').innerHTML = [[PR.length, st[0]], [EV.length, st[1]], [PE.length + SOS.length + CJ.length, st[2]], [NOW - 1776, st[3]]].map(([a, b]) => `<div class="stat"><b>${a}</b><span>${esc(b)}</span></div>`).join('');
  $('groups').innerHTML = GROUPS.map(g => { const ps = PER.filter(p => p.g === g.id), m = ps.filter(p => p.k !== 'polity');
    const s = Math.min(...ps.map(p => p.s)), e = m.some(p => p.e == null) ? null : Math.max(...m.map(p => p.e));
    const np = s >= 1789 || g.id === 'founding' ? presIn(Math.max(s, 1789), e ?? NOW).length : 0, ne = EV.filter(x => P[x.p].g === g.id).length;
    const meta = isEN() ? `${span(s, e, s < 1000)} · ${ps.length} periods/polities${np ? ' · ' + np + ' presidencies' : ''} · ${ne} events` : `${span(s, e, s < 1000)} · ${ps.length}个时期/政权${np ? ' · ' + np + '任总统' : ''} · ${ne}件大事`;
    return `<div class="gcard" style="--c:${g.c}"><h4>${esc(gN(g))}</h4><div class="small">${esc(meta)}</div><div class="chips">${ps.map(p => `<button type="button" class="chip" ${o('p', p.id)}>${esc(pN(p))}</button>`).join('')}</div></div>`; }).join('');
};

// ===== 时间轴 =====
const SEG = [[-15000, -1000, .004], [-1000, 1492, .06], [1492, 1776, .9], [1776, NOW + 1, 4.5]];
const Y = y => { let p = 0; for (const [a, b, k] of SEG) { if (y <= b) return p + (Math.max(y, a) - a) * k; p += (b - a) * k; } return p; };
const items = PER.slice().sort((a, b) => (a.k === 'polity') - (b.k === 'polity') || a.s - b.s);
const laneEnd = [], lane = {};
for (const p of items) { const e = p.e ?? NOW; let L2 = laneEnd.findIndex((x, k) => x <= p.s && (p.k === 'polity') === (lane['_' + k] === 'polity')); if (L2 < 0) { L2 = laneEnd.length; laneEnd.push(e); lane['_' + L2] = p.k || 'main'; } else laneEnd[L2] = e; lane[p.id] = L2; }
const TICKS = [-15000, -1000, 500, 1000, 1492, 1607, 1700, 1776, 1800, 1825, 1850, 1875, 1900, 1925, 1950, 1975, 2000, 2025];
let gw = 0;
const drawGantt = () => {
  const g = $('gantt'); const W = g.clientWidth; if (!W || W === gw) return; gw = W;
  const ax = 50, pw = Math.max(64, W * .2), WT = laneEnd.map((x, k) => lane['_' + k] === 'polity' ? 1.2 : 3), TW = WT.reduce((a, b) => a + b, 0), un = (W - ax - pw - 6) / TW, LX = WT.map((x, k) => ax + WT.slice(0, k).reduce((a, b) => a + b, 0) * un), H = Y(NOW + 1) + 10;
  g.style.height = H + 'px'; g.style.marginTop = '36px';
  let h = TICKS.map(t => `<div class="tick" style="top:${Y(t).toFixed(1)}px"><span>${esc(fy(t))}</span></div>`).join('');
  h += `<div class="lanehd" style="left:${ax}px">${esc(T('lane_p'))}</div><div class="lanehd" style="left:${LX[2].toFixed(0)}px">${esc(T('lane_x'))}</div><div class="lanehd" style="left:${(W - pw).toFixed(0)}px">${esc(T('lane_r'))}</div>`;
  for (const p of items) {
    const top = Y(p.s), ht = Math.max(16, Y(p.e ?? NOW + 1) - top), tiny = ht < 34 || (p.k && WT[lane[p.id]] * un < 40);
    h += `<button type="button" class="bar${p.k ? ' period' : ''}${tiny ? ' tiny' : ''}" ${o('p', p.id)} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${LX[lane[p.id]].toFixed(1)}px;width:${(WT[lane[p.id]] * un - 3).toFixed(1)}px;background-color:${col(p)}" aria-label="${esc(pF(p) + ' ' + span(p.s, p.e, p.ap))}"><b>${esc(pN(p))}</b>${tiny ? '' : esc(span(p.s, p.e, p.ap))}</button>`;
  }
  for (const p of PR) { const top = Y(p.sy), ht = Math.max(4, Y(p.ey) - top);
    h += `<button type="button" class="bar pres" ${o('r', p.i)} style="top:${top.toFixed(1)}px;height:${ht.toFixed(1)}px;left:${(W - pw).toFixed(1)}px;width:${pw.toFixed(1)}px;background-color:${pc(p)}" aria-label="${p.n} ${esc(prN(p))}">${ht >= 12 ? p.n + ' ' + esc(shortName(prN(p))) : ''}</button>`; }
  g.innerHTML = h;
};
const ganttRO = new ResizeObserver(() => { if ($('v-timeline').classList.contains('on')) { gw = 0; drawGantt(); } });
ganttRO.observe($('gantt'));

// ===== 时期 =====
const drawPeriods = () => {
  $('perList').innerHTML = GROUPS.map(g => `<div class="ghead" style="--c:${g.c}">${esc(gN(g))}</div><div class="dgrid">${PER.filter(p => p.g === g.id).map(p => {
    const np = p.k ? 0 : presIn(p.s, p.e ?? NOW).filter(r => r.sy >= 1789).length, e = pE(p);
    return `<button type="button" class="dcard" style="--c:${col(p)}${p.k ? ';background-image:repeating-linear-gradient(45deg,transparent 0 10px,rgba(127,127,127,.06) 10px 20px)' : ''}" ${o('p', p.id)}><h4>${esc(pF(p))}</h4><div class="yr">${esc(span(p.s, p.e, p.ap))} · ${esc((p.ap ? (isEN() ? 'c. ' : '约') : '') + yrN(pYears(p)))}</div><div class="meta">${esc(T('center'))}${isEN() ? ': ' : '：'}${esc(L(p.cap, e[2]))}<br>${esc(T('figures'))}${isEN() ? ': ' : '：'}${esc(L(p.f, e[3]))}${np ? ' · ' + np + (isEN() ? ' ' : '') + esc(T('npres')) : ''}</div></button>`; }).join('')}</div>`).join('');
};

// ===== 总统 =====
const pRow = p => `<button type="button" class="row" style="--c:${pc(p)}" ${o('r', p.i)}><span><span class="t"><span class="num">${p.n}</span>${esc(prN(p))}</span><span class="s">${esc(partyN(p.party))} · ${esc(T('vp'))}${isEN() ? ': ' : '：'}${esc(prVP(p).replace(/[（(][^）)]*[）)]/g, ''))}</span></span><span class="y"><b>${esc(termTxt(p))}</b>${esc(durTxt(p))}</span></button>`;
const drawPres = () => {
  const q = $('pq').value.trim().toLowerCase(), pa = $('pp').value, so = $('ps').value;
  let list = PR.filter(p => (!pa || partyBase(p) === pa) && (!q || [p.zh, p.en, p.vp, p.st, p.note, p.party, prVP(p), prNote(p)].join(' ').toLowerCase().includes(q)));
  $('pcount').textContent = T('count_r')(list.length);
  if (so === 'l') { list = list.slice().sort((a, b) => days(b) - days(a)); $('presList').innerHTML = `<div class="rlist">${list.map(pRow).join('')}</div>`; return; }
  let h = '', cur = '';
  for (const p of list) { const pe = perOf(Math.floor(p.sy)); if (pe.id !== cur) { if (cur) h += '</div>'; cur = pe.id; h += `<div class="ghead" style="--c:${col(pe)}">${esc(pF(pe))}</div><div class="rlist">`; } h += pRow(p); }
  if (cur) h += '</div>';
  $('presList').innerHTML = h || `<p class="small">${esc(T('none'))}</p>`;
};
for (const id of ['pq', 'pp', 'ps']) $(id).addEventListener('input', drawPres);
const prepPres = () => {
  const pv = $('pp').value, sv = $('ps').value || 't';
  const parties = [...new Set(PR.map(partyBase))];
  $('pp').innerHTML = `<option value="">${esc(T('allParty'))}</option>` + parties.map(x => `<option value="${esc(x)}">${esc(partyN(x))}</option>`).join(''); $('pp').value = pv;
  $('ps').innerHTML = `<option value="t">${esc(T('byNo'))}</option><option value="l">${esc(T('byLen'))}</option>`; $('ps').value = sv;
  $('plegend').innerHTML = Object.entries(PARTY).map(([k, c]) => `<span style="--c:${c}">${esc(partyN(k))}</span>`).join('');
  drawPres();
};

// ===== 大事 =====
let ecat = '';
const ECH = ['', ...CATS, '中美关系'];
const drawCats = () => { $('ecats').innerHTML = ECH.map(c => `<button type="button" class="chip${c === ecat ? ' sel' : ''}" data-c="${c}" aria-pressed="${c === ecat}">${esc(c ? catN(c) : T('allCat'))}</button>`).join(''); };
const evCard = e => { const p = P[e.p];
  return `<button type="button" class="ev" style="--c:${col(p)}" ${o('e', e.i)}><div class="yr">${esc(evYear(e))}<span class="tag">${esc(pN(p))}</span><span class="tag">${esc(catN(e.c))}</span>${e.cn ? `<span class="tag cn">${esc(T('uscn'))}</span>` : ''}</div><div class="tt">${esc(evT(e))}</div><div class="ds">${esc(evD(e))}</div></button>`; };
const drawEvents = () => {
  const q = $('eq').value.trim().toLowerCase(), g = $('eg').value;
  const list = EV.filter(e => (!ecat || (ecat === '中美关系' ? e.cn : e.c === ecat)) && (!g || P[e.p].g === g) && (!q || (e.t + e.d + evT(e) + evD(e) + P[e.p].n).toLowerCase().includes(q)));
  $('ecount').textContent = T('count_e')(list.length);
  $('evList').innerHTML = list.map(evCard).join('') || `<p class="small">${esc(T('none'))}</p>`;
};
$('ecats').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; ecat = b.dataset.c; drawCats(); drawEvents(); };
$('eq').addEventListener('input', drawEvents); $('eg').addEventListener('input', drawEvents);
const prepEvents = () => { const gv = $('eg').value; $('eg').innerHTML = `<option value="">${esc(T('allEra'))}</option>` + GROUPS.map(g => `<option value="${g.id}">${esc(gN(g))}</option>`).join(''); $('eg').value = gv; drawCats(); drawEvents(); };

// ===== 地图 =====
const MODES = ['acq', 'year', 'today', 'places', 'caps'];
let mmode = 'acq', myear = 1783, aqStep = ACQ.length, selSt = '';
const geo = Object.entries(USMAP).map(([id, v]) => ({id, d: v[0], cx: v[1], cy: v[2], area: v[3]}));
const STOPS = [[254, 226, 179], [240, 138, 75], [178, 34, 52], [60, 59, 110]];
const yrColor = y => { const t = Math.min(1, Math.max(0, (y - 1787) / (1959 - 1787))) * 3, k = Math.min(2, Math.floor(t)), f = t - k, a = STOPS[k], b = STOPS[k + 1]; return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * f)).join(',')})`; };
$('mmodes').onclick = e => { const b = e.target.closest('[data-mm]'); if (!b) return; mmode = b.dataset.mm; drawMap(true); };
const ctrl = () => {
  $('mmodes').innerHTML = MODES.map(k => `<button type="button" class="chip${k === mmode ? ' sel' : ''}" data-mm="${k}" aria-pressed="${k === mmode}">${esc(T('mm')[k])}</button>`).join('');
  if (mmode === 'acq') return `<div class="slider"><b id="aqy">${ACQ[aqStep - 1][2]}</b><input id="aqr" type="range" min="1" max="${ACQ.length}" step="1" value="${aqStep}" aria-label="step"><button type="button" id="aqAll">${esc(T('allShow'))}</button></div><div class="mlegend">${ACQ.map(a => `<button type="button" style="--c:${a[3]}" ${o('q', a[0])}><i></i>${esc(a[2] + ' ' + aqN(AQ[a[0]]))}</button>`).join('')}</div>`;
  if (mmode === 'year') return `<div class="slider"><b id="yy">${myear}</b><input id="yr" type="range" min="1787" max="1959" step="1" value="${myear}" aria-label="year"><button type="button" id="yPlay">${esc(T('play'))}</button></div><div class="small" id="ycount"></div><div class="grad"></div><div class="gradl"><span>1787</span><span>1850</span><span>1900</span><span>1959</span></div>`;
  return `<p class="small">${esc(T(mmode === 'today' ? 'today_n' : mmode === 'places' ? 'places_n' : 'caps_n'))}</p>`;
};
const fillOf = s => {
  if (!s) return '#ccc';
  if (mmode === 'acq') { const k = ACQ.findIndex(a => a[0] === s.acq); return k < aqStep ? AQ[s.acq].c : 'var(--bg2)'; }
  if (mmode === 'year') return s.y <= myear ? yrColor(Math.max(1787, s.y)) : 'var(--bg2)';
  if (mmode === 'today') return s.ord ? ['#3c3b6e', '#4a5a9a', '#b22234', '#c2410c', '#2f6f6a'][s.ord % 5] : '#b22234';
  return 'var(--bg2)';
};
const drawMap = full => {
  if (full || !$('mctrl').innerHTML) { full = true; $('mctrl').innerHTML = ctrl(); bindCtrl(); }
  const lab = mmode === 'today' || mmode === 'acq' || mmode === 'year';
  let h = geo.map(f => { const s = ST[f.id]; return `<path class="st${selSt === f.id ? ' sel' : ''}" d="${f.d}" style="fill:${fillOf(s)}" ${s ? o('s', f.id) : ''}><title>${esc(s ? s.zh + ' ' + s.en : f.id)}</title></path>`; }).join('');
  if (lab) h += geo.map(f => { const s = ST[f.id]; if (!s || f.area < 900) return ''; const on = fillOf(s) !== 'var(--bg2)';
    return `<text x="${f.cx}" y="${f.cy + 4}" text-anchor="middle" class="${on ? '' : 'dk'}">${mmode === 'year' && on ? s.y : s.ab}</text>`; }).join('');
  if (mmode === 'places' || mmode === 'caps') {
    const t = mmode === 'places' ? 'p' : 'c', c = t === 'p' ? '#b22234' : '#b7791f';
    h += PLACES.map((p, i) => { if (p[0] !== t) return ''; const xy = PINXY[i]; if (!xy) return '';
      return `<g class="pin" ${o('g', i)}><circle cx="${xy[0]}" cy="${xy[1]}" r="9" fill="${c}"><title>${esc(L(p[1], plE(p)[0]) + ' → ' + L(p[2], plE(p)[1]))}</title></circle></g>`; }).join('');
  }
  $('map').innerHTML = h;
  if (mmode === 'year') $('ycount').textContent = T('statesBy')(myear, STL.filter(s => s.y <= myear).length);
  if (full) drawMapList();
};
let playT = 0;
const bindCtrl = () => {
  if (mmode === 'acq') { $('aqr').oninput = e => { aqStep = +e.target.value; $('aqy').textContent = ACQ[aqStep - 1][2]; drawMap(); }; $('aqAll').onclick = () => { aqStep = ACQ.length; $('aqr').value = aqStep; $('aqy').textContent = ACQ[aqStep - 1][2]; drawMap(); }; }
  if (mmode === 'year') {
    $('yr').oninput = e => { myear = +e.target.value; $('yy').textContent = myear; drawMap(); };
    $('yPlay').onclick = () => { clearInterval(playT); if (myear >= 1959) myear = 1787;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { myear = 1959; $('yr').value = myear; $('yy').textContent = myear; drawMap(); return; }
      playT = setInterval(() => { if (mmode !== 'year' || !$('yr')) return clearInterval(playT); myear = Math.min(1959, myear + 2); $('yr').value = myear; $('yy').textContent = myear; drawMap(); if (myear >= 1959) clearInterval(playT); }, 80); };
  }
};
const drawMapList = () => {
  const th = arr => '<tr>' + arr.map(x => `<th>${esc(x)}</th>`).join('') + '</tr>';
  if (mmode === 'places' || mmode === 'caps') {
    const t = mmode === 'places' ? 'p' : 'c';
    $('mtitle2').textContent = T(t === 'p' ? 'plTable' : 'capTable');
    $('stable').tHead.innerHTML = th(T('th_pl'));
    $('stable').tBodies[0].innerHTML = PLACES.map((p, i) => p[0] !== t ? '' : `<tr><td class="name"><button type="button" ${o('g', i)}>${esc(L(p[1], plE(p)[0]))}</button></td><td>${esc(L(p[2], plE(p)[1]))}</td><td>${esc(L(p[5], plE(p)[2]))}</td></tr>`).join('');
    return;
  }
  $('mtitle2').textContent = T('stTable');
  $('stable').tHead.innerHTML = th(T('th_st'));
  $('stable').tBodies[0].innerHTML = STL.map(s => `<tr><td>${s.ord}</td><td class="name"><button type="button" ${o('s', s.f)}>${esc(stN(s))}</button> <span class="small">${esc(s.ab)}</span></td><td>${esc(L(s.cap, stE(s)[0]))}</td><td>${esc(L(s.big, stE(s)[1]))}</td><td>${esc(dTxt(s.dt))}</td><td>${esc(aqN(AQ[s.acq]))}</td></tr>`).join('');
};

// ===== 关系图 =====
const NODE = n => { const p = PR.find(x => x.zh === n); if (p) return {t: 'r', id: p.i, en: p.en, c: pc(p)};
  const m = PE.find(x => x.zh === n); if (m) return {t: 'm', id: m.i, en: m.en, c: '#0f766e'};
  const s = SOS.findIndex(x => x[1] === n); if (s >= 0) return {t: 'o', id: s, en: SOS[s][2], c: '#3c3b6e'};
  const j = CJ.findIndex(x => x[1] === n); if (j >= 0) return {t: 'j', id: j, en: CJ[j][2], c: '#6b4c9a'};
  return {t: '', id: null, en: RELX[n] || n, c: '#78716c'}; };
const nName = n => L(n, NODE(n).en);
const deg = {}; for (const r of RELS) { deg[r[0]] = (deg[r[0]] || 0) + 1; deg[r[1]] = (deg[r[1]] || 0) + 1; }
const GNODES = Object.keys(deg).sort((a, b) => deg[b] - deg[a] || a.localeCompare(b));
let gCenter = '乔治·华盛顿', grW = 0;
const prepGraph = () => {
  $('gsel').innerHTML = GNODES.map(n => `<option value="${esc(n)}">${esc(nName(n))} (${deg[n]})</option>`).join(''); $('gsel').value = gCenter;
  $('glegend').innerHTML = Object.values(RELT).map(r => `<span style="--c:${r[2]}">${esc(L(r[0], r[1]))}</span>`).join('');
  grW = 0;
};
$('gsel').addEventListener('input', () => { gCenter = $('gsel').value; grW = 0; drawGraph(); });
const drawGraph = () => {
  const svg = $('graph'), W = svg.clientWidth; if (!W || W === grW) return; grW = W;
  const rel = RELS.filter(r => r[0] === gCenter || r[1] === gCenter).map(r => ({n: r[0] === gCenter ? r[1] : r[0], t: r[2], zh: r[3], en: r[4]}));
  const n = rel.length, H = Math.round(W < 520 ? W * 1.1 : Math.min(620, W * .7)), cx = W / 2, cy = H / 2, R = Math.min(W, H) / 2 - 40, two = n > 12;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('height', H);
  const lbl = rel.map(r => shortName(nName(r.n))), dup = lbl.filter((x, i) => lbl.indexOf(x) !== i);
  const pts = rel.map((r, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / Math.max(1, n), rr = two && i % 2 ? R * .62 : R; return [cx + rr * Math.cos(a), cy + rr * Math.sin(a)]; });
  let h = rel.map((r, i) => `<line x1="${cx}" y1="${cy}" x2="${pts[i][0].toFixed(1)}" y2="${pts[i][1].toFixed(1)}" stroke="${RELT[r.t][2]}" stroke-width="2.5" opacity=".75"/>`).join('');
  const C = NODE(gCenter);
  h += rel.map((r, i) => { const nd = NODE(r.n), x = pts[i][0], y = pts[i][1], name = dup.includes(lbl[i]) ? nName(r.n) : lbl[i];
    return `<g class="nd" data-g="${esc(r.n)}" tabindex="0" role="button" aria-label="${esc(nName(r.n))}"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${nd.c}"/><text x="${x.toFixed(1)}" y="${(y + 23).toFixed(1)}" text-anchor="middle">${esc(name)}</text></g>`; }).join('');
  h += `<g class="nd" ${C.t ? o(C.t, C.id) : `data-wk="${isEN() ? 'en|' + esc(C.en) : 'zh|' + esc(gCenter)}"`} tabindex="0" role="button" aria-label="${esc(nName(gCenter))}"><circle cx="${cx}" cy="${cy}" r="16" fill="${C.c}"/><text x="${cx}" y="${cy + 34}" text-anchor="middle" style="font-weight:700;font-size:14px">${esc(nName(gCenter))}</text></g>`;
  svg.innerHTML = h;
  $('gcount').textContent = T('gr_conn')(n);
  $('glist').innerHTML = rel.map(r => `<button type="button" class="row" style="--c:${RELT[r.t][2]}" data-g="${esc(r.n)}"><span><span class="t">${esc(nName(r.n))}</span><span class="s">${esc(L(r.zh, r.en))}</span></span><span class="y">${esc(L(RELT[r.t][0], RELT[r.t][1]))}</span></button>`).join('');
};
const graphRO = new ResizeObserver(() => { if ($('v-graph').classList.contains('on')) { grW = 0; drawGraph(); } });
graphRO.observe($('graph'));
document.addEventListener('click', e => { const g = e.target.closest('[data-g]'); if (!g) return; gCenter = g.getAttribute('data-g'); $('gsel').value = gCenter; grW = 0; drawGraph(); $('graph').scrollIntoView({block: 'nearest'}); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest && e.target.closest('#graph .nd')) { e.preventDefault(); e.target.closest('#graph .nd').dispatchEvent(new MouseEvent('click', {bubbles: true})); } });

// ===== 人物 =====
let mcat = '';
const PCOL = ['#b22234', '#3c3b6e', '#6b4c9a', '#57534e', '#8a5a2b', '#1d6fa5', '#a16207', '#c2410c', '#2f6f6a', '#0f766e', '#be123c'];
const drawMcats = () => { $('mcats').innerHTML = ['', ...PCATS].map(c => `<button type="button" class="chip${c === mcat ? ' sel' : ''}" data-mc="${c}" aria-pressed="${c === mcat}">${esc(c ? pcN(c) : T('all'))}</button>`).join(''); };
const drawPeople = () => {
  const q = $('mq').value.trim().toLowerCase();
  const list = PE.filter(p => (!mcat || p.c === mcat) && (!q || (p.zh + p.en + p.t + (EN.peo[p.en] || '')).toLowerCase().includes(q)));
  $('mcount').textContent = T('count_p')(list.length);
  const cut = isEN() ? 90 : 46;
  $('peoList').innerHTML = list.map(p => { const t = peT(p); return `<button type="button" class="dcard" style="--c:${PCOL[PCATS.indexOf(p.c)]}" ${o('m', p.i)}><h4>${esc(peN(p))}</h4><div class="yr">${esc(isEN() ? p.zh : p.en)} · ${p.b}${DASH()}${p.d ?? ''}</div><div class="meta">${esc(pcN(p.c))} · ${esc(t.length > cut ? t.slice(0, cut) + '…' : t)}</div></button>`; }).join('') || `<p class="small">${esc(T('none'))}</p>`;
};
$('mcats').onclick = e => { const b = e.target.closest('[data-mc]'); if (!b) return; mcat = b.dataset.mc; drawMcats(); drawPeople(); };
$('mq').addEventListener('input', drawPeople);
const drawTables = () => {
  const yr = (a, b) => `${a}${b === a ? '' : DASH() + (b ?? fy(null))}`;
  $('sostable').tBodies[0].innerHTML = SOS.map((s, i) => `<tr><td>${s[0]}</td><td class="name"><button type="button" ${o('o', i)}>${esc(L(s[1], s[2]))}</button><div class="small">${esc(isEN() ? s[1] : s[2])}</div></td><td>${yr(s[3], s[4])}</td><td><button type="button" class="lk" ${o('r', PRn(s[5]).i)}>${esc(prN(PRn(s[5])))}</button></td></tr>`).join('');
  $('cjtable').tBodies[0].innerHTML = CJ.map((s, i) => `<tr><td>${s[0]}</td><td class="name"><button type="button" ${o('j', i)}>${esc(L(s[1], s[2]))}</button><div class="small">${esc(isEN() ? s[1] : s[2])}</div></td><td>${yr(s[3], s[4])}</td><td>${esc(prN(PRn(s[5])))}</td><td>${esc(L(s[6], EN.cj[i]))}</td></tr>`).join('');
};

// ===== 法律 =====
let lmode = 'a';
$('lmodes').onclick = e => { const b = e.target.closest('[data-lm]'); if (!b) return; lmode = b.dataset.lm; drawLaws(); };
const drawLaws = () => {
  const lm = T('lm'), br = n => isEN() ? ` (${n})` : `（${n}）`;
  $('lmodes').innerHTML = [['a', lm[0]], ['l', lm[1] + br(LW.length)], ['c', lm[2] + br(CS.length)]].map(([k, n]) => `<button type="button" class="chip${k === lmode ? ' sel' : ''}" data-lm="${k}" aria-pressed="${k === lmode}">${esc(n)}</button>`).join('');
  const q = $('lq').value.trim().toLowerCase();
  let h = '', n = 0;
  if (lmode === 'a') { const l = AMD.filter(a => !q || (a[2] + a[3] + amT(a) + amD(a)).toLowerCase().includes(q)); n = l.length;
    h = `<div class="note">${esc(T('bor'))}</div><div class="rlist">${l.map(a => `<button type="button" class="row" style="--c:${a[0] <= 10 ? '#3c3b6e' : '#b22234'}" ${o('a', a[0])}><span><span class="t"><span class="num">${a[0]}</span>${esc(amT(a))}</span><span class="s">${esc(amD(a))}</span></span><span class="y"><b>${a[1]}</b>${esc(T('ratified'))}</span></button>`).join('')}</div>`; }
  else if (lmode === 'l') { const l = LW.filter(a => !q || (a.n + a.d + lwN(a) + lwD(a)).toLowerCase().includes(q)); n = l.length;
    h = `<div class="rlist">${l.map(a => `<button type="button" class="row" style="--c:${col(P[a.p])}" ${o('l', a.i)}><span><span class="t">${esc(lwN(a))}${a.cn ? `<span class="tag cn">${esc(T('uscn'))}</span>` : ''}</span><span class="s">${esc(lwD(a))}</span></span><span class="y"><b>${a.y}</b>${esc(pN(P[a.p]))}</span></button>`).join('')}</div>`; }
  else { const l = CS.filter(a => !q || (a.n + a.r + a.d + csN(a) + csD(a)).toLowerCase().includes(q)); n = l.length;
    h = `<div class="rlist">${l.map(a => `<button type="button" class="row" style="--c:${col(perOf(a.y))}" ${o('c', a.i)}><span><span class="t">${esc(csN(a))}</span><span class="s">${esc(csR(a))}${isEN() ? ': ' : '：'}${esc(csD(a))}</span></span><span class="y"><b>${a.y}</b></span></button>`).join('')}</div>`; }
  $('lcount').textContent = T('count_l')(n);
  $('lawList').innerHTML = h || `<p class="small">${esc(T('none'))}</p>`;
};
$('lq').addEventListener('input', drawLaws);

// ===== 同期 =====
const wIn = (a, b) => WORLD.map((w, i) => ({w, i})).filter(x => x.w[0] >= a && x.w[0] < b);
const wChip = x => `<button type="button" class="chip" ${o('w', x.i)}>${esc(fy(x.w[0]))} ${esc(wT(x.w))}<span class="small"> ${esc(wR(x.w))}</span></button>`;
const drawParallel = () => {
  $('parList').innerHTML = MAIN.map(p => { const ws = wIn(p.s, p.e ?? NOW + 1);
    return `<div class="pcard" style="border-top:5px solid ${col(p)}"><h4><button type="button" class="lk" style="border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left" ${o('p', p.id)}>${esc(pF(p))}</button></h4><div class="small">${esc(span(p.s, p.e, p.ap))}</div><div class="lab">${esc(T('cnSame'))}</div><div>${esc(cnRange(p.s, p.e))}</div>${ws.length ? `<div class="lab">${esc(T('wSame'))}</div><div class="chips">${ws.map(wChip).join('')}</div>` : ''}</div>`; }).join('');
};

// ===== 视频 =====
const CCL = 'PL8dPuuaLjXtMwmepBjTSG593eG7ObzO7s';
const drawMedia = () => {
  $('mediaBody').innerHTML = `<h3>${esc(T('me_cc'))}</h3><div class="media"><iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=${CCL}" title="Crash Course US History" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
<div class="links"><a href="https://www.youtube.com/playlist?list=${CCL}" target="_blank" rel="noopener">${esc(T('me_open'))}</a></div>
<h3>${esc(T('me_per'))}</h3><div class="rlist">${MAIN.map(p => { const q = isEN() ? pE(p)[1] + ' US history' : p.full + ' 美国历史';
  return `<a class="row" style="--c:${col(p)};text-decoration:none;color:inherit" href="${yts(q)}" target="_blank" rel="noopener"><span><span class="t">${esc(pF(p))}</span><span class="s">${esc(span(p.s, p.e, p.ap))}</span></span><span class="y">YouTube ›</span></a>`; }).join('')}</div>`;
};

// ===== 图表 =====
const bars = (el, rows, max) => { max = max || Math.max(...rows.map(r => r.v));
  $(el).innerHTML = rows.map(r => `<button type="button" class="brow" style="--c:${r.c}" ${r.a || ''}><span class="lb">${esc(r.l)}</span><span class="tr"><span class="fl" style="display:block;width:${Math.max(1.5, r.v / max * 100).toFixed(1)}%"></span></span><span class="v">${esc(r.t ?? r.v)}</span></button>`).join(''); };
const cnt = (arr, f) => { const m = {}; for (const x of arr) { const k = f(x); m[k] = (m[k] || 0) + 1; } return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const drawCharts = () => {
  bars('c1', PR.map(p => ({l: p.n + ' ' + shortName(prN(p)), v: days(p) / 365.25, t: durTxt(p), c: pc(p), a: o('r', p.i)})));
  bars('c2', cnt(PR, partyBase).map(([k, v]) => ({l: partyN(k), v, c: PARTY[k] || '#64748b'})));
  bars('c7', cnt(PR, p => prSt(p).replace(/[（(].*/, '').trim()).slice(0, 10).map(([k, v]) => ({l: k, v, c: '#3c3b6e'})));
  bars('c3', MAIN.filter(p => p.s >= 1776 && p.s < 1960).map(p => ({p, v: STL.filter(s => s.y >= p.s && s.y < (p.e ?? NOW + 1) && !(p.id === 'confed' && s.y >= 1789)).length})).filter(x => x.v).map(x => ({l: pN(x.p), v: x.v, c: col(x.p), a: o('p', x.p.id)})));
  bars('c4', GROUPS.map(g => ({l: gN(g), v: EV.filter(e => P[e.p].g === g.id).length, c: g.c})));
  bars('c5', [...CATS, '中美关系'].map((c, i) => ({l: catN(c), v: c === '中美关系' ? EV.filter(e => e.cn).length : EV.filter(e => e.c === c).length, c: ['#b22234', '#57534e', '#3c3b6e', '#2f6f6a', '#a16207', '#1d6fa5', '#6b4c9a', '#c2410c', '#be123c'][i]})));
  $('ptable').tBodies[0].innerHTML = PR.map(p => `<tr><td>${p.n}</td><td class="name"><button type="button" ${o('r', p.i)}>${esc(prN(p))}</button></td><td>${esc(dTxt(p.s))}${DASH()}${esc(dTxt(p.e))}</td><td><span style="color:${pc(p)};font-weight:700">●</span> ${esc(partyN(p.party))}</td><td>${esc(prVP(p))}</td><td>${esc(prSt(p))}</td></tr>`).join('');
};
let popW = 0;
const drawPop = () => {
  const svg = $('popc'), W = svg.clientWidth; if (!W || W === popW) return; popW = W;
  const H = 260, m = {l: 40, r: 12, t: 14, b: 26}, x = v => m.l + (v - 1790) / 230 * (W - m.l - m.r), y = v => H - m.b - v / 350 * (H - m.b - m.t);
  const pts = POP.map(([a, b]) => [x(a), y(b / 1e6)]);
  let h = [0, 100, 200, 300].map(v => `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--line)"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="12" style="fill:var(--ink2)">${v}</text>`).join('');
  h += (W < 480 ? [1800, 1850, 1900, 1950, 2000] : [1790, 1820, 1850, 1880, 1910, 1940, 1970, 2000, 2020]).map(v => `<text x="${x(v)}" y="${H - 6}" text-anchor="middle" font-size="12" style="fill:var(--ink2)">${v}</text>`).join('');
  const line = pts.map(p => p.map(n => n.toFixed(1)).join(',')).join('L');
  h += `<path d="M${line}L${x(2020)},${y(0)}L${x(1790)},${y(0)}Z" style="fill:var(--red)" opacity=".12"/><path d="M${line}" fill="none" style="stroke:var(--red)" stroke-width="2.5"/>`;
  h += POP.map(([a, b], k) => `<circle cx="${pts[k][0].toFixed(1)}" cy="${pts[k][1].toFixed(1)}" r="3" style="fill:var(--red)"><title>${a}: ${(b / 1e6).toFixed(1)}M</title></circle>`).join('');
  const lb = isEN() ? [[1790, '3.9 M'], [1900, '76.2 M'], [2020, '331 M']] : [[1790, '390万'], [1900, '7620万'], [2020, '3.31亿']];
  h += lb.map(([a, t]) => { const k = POP.findIndex(p => p[0] === a); return `<text x="${pts[k][0] + (a === 2020 ? -4 : 4)}" y="${pts[k][1] - 8}" text-anchor="${a === 2020 ? 'end' : 'start'}" font-size="13" font-weight="700" style="fill:var(--ink)">${a}${isEN() ? ': ' : '年 '}${t}</text>`; }).join('');
  svg.innerHTML = h;
};
const popRO = new ResizeObserver(() => { if ($('v-charts').classList.contains('on')) { popW = 0; drawPop(); } });
popRO.observe($('popc'));

// ===== 资料 =====
const SRC = [
  ['白宫：历任总统（官方）', 'The White House: Presidents', 'https://www.whitehouse.gov/about-the-white-house/presidents/'],
  ['美国参议院：历任副总统', 'US Senate: Vice Presidents', 'https://www.senate.gov/about/officers-staff/vice-president.htm'],
  ['美国国务院历史办公室：历任国务卿', 'Office of the Historian: Secretaries of State', 'https://history.state.gov/departmenthistory/people/secretaries'],
  ['美国最高法院：历任大法官', 'Supreme Court: Justices 1789 to present', 'https://www.supremecourt.gov/about/members_text.aspx'],
  ['美国国家档案馆：建国文献', 'National Archives: America\'s Founding Documents', 'https://www.archives.gov/founding-docs'],
  ['美国国家档案馆：宪法修正案11—27条', 'National Archives: Amendments 11–27', 'https://www.archives.gov/founding-docs/amendments-11-27'],
  ['美国国家档案馆：里程碑文献', 'National Archives: Milestone Documents', 'https://www.archives.gov/milestone-documents'],
  ['美国人口普查局：历史', 'US Census Bureau: History', 'https://www.census.gov/history/'],
  ['美国国会图书馆', 'Library of Congress', 'https://www.loc.gov/'],
  ['美国国家公园管理局', 'National Park Service', 'https://www.nps.gov/'],
  ['中文维基百科：美国历史', 'Chinese Wikipedia: History of the US', 'https://zh.wikipedia.org/zh-cn/Special:Search?search=' + enc('美国历史') + '&go=Go'],
  ['英文维基百科：美国历史年表', 'Wikipedia: Timeline of United States history', 'https://en.wikipedia.org/wiki/Timeline_of_United_States_history'],
  ['英文维基百科：各州加入日期', 'Wikipedia: Admission to the Union', 'https://en.wikipedia.org/wiki/Admission_to_the_Union']
];
const drawSources = () => {
  const E = isEN();
  const rows = E ? [['Periods and polities', PER.length, 'Five Native-era periods, colonial and founding eras to today, plus ' + PER.filter(p => p.k).length + ' coexisting polities such as New Netherland, the Republic of Texas and the Confederacy'], ['Presidents and VPs', PR.length, 'Every president with vice presidents and exact dates of office'], ['Secretaries of State / Chief Justices', SOS.length + ' / ' + CJ.length, 'Complete lists'], ['Events', EV.length, 'Eight categories; ' + EV.filter(e => e.cn).length + ' tagged US–China'], ['People', PE.length, 'Eleven groups, incl. Chinese and Asian Americans'], ['Relationships', RELS.length, 'Family, appointments, allies, rivals, influence'], ['Amendments / laws / cases', AMD.length + ' / ' + LW.length + ' / ' + CS.length, 'All amendments; laws and cases are a selection'], ['States and places', STL.length + ' + D.C. / ' + PLACES.length, 'Statehood dates, capitals, largest cities, name origins; old names and former capitals']]
    : [['历史时期与政权', PER.length, '原住民时代5个时期、殖民地与建国、早期共和国至今，另含新尼德兰、得克萨斯共和国、南方邦联等' + PER.filter(p => p.k).length + '个并存政权'], ['总统与副总统', PR.length + '任', '全部总统及其副总统、确切就职与离任日期'], ['国务卿、首席大法官', SOS.length + ' / ' + CJ.length, '全表'], ['历史大事', EV.length, '八类，' + EV.filter(e => e.cn).length + '件标记为中美关系'], ['人物', PE.length, '十一类，含华裔与亚裔人物'], ['人物关系', RELS.length, '家族、任命、盟友、对手、影响'], ['修正案、法律、判例', AMD.length + ' / ' + LW.length + ' / ' + CS.length, '修正案全部收录，法律与判例为代表性选录'], ['州与地名', STL.length + '州+特区 / ' + PLACES.length + '处', '各州加入日期、首府、最大城市、州名由来；古今地名与历届首都']];
  const note = E ? 'Thin or unverified: Native-era dates are archaeological estimates still debated; only representative Native cultures and leaders are included; of the cabinet only the Secretaries of State are complete; 2025–2026 events come from news reports, and items such as 2026 midterm seat counts and the Iran conflict are still changing, so check the latest official results. The English text was written for this page as a summary.'
    : '较简略或尚待核实的部分：原住民时代的年代都是考古学约数，学界仍有争论；原住民各民族只写了代表性的文化和领袖；内阁只收录国务卿全表；2025—2026年的事件根据新闻报道整理，2026年中期选举的具体席位、对伊朗军事行动的后续进展等还在变化，请以最新官方结果为准。';
  const ul = E ? ['Inauguration day: Washington on 30 April 1789; 4 March from 1793 to 1933; 20 January from 1937 under the 20th Amendment. Terms cut short by death or resignation use the actual dates.', '"Presidencies" differ from people: Cleveland (22nd, 24th) and Trump (45th, 47th) each count twice, so 47 presidencies, 45 people.', 'Land sources are simplified to today\'s state borders; see each acquisition\'s pop-up.', 'Ming and Qing reign years are converted by Gregorian year; events late in a lunar year may differ by one.', 'Political figures and disputed events are described by verifiable facts and main outcomes; where views differ, both are noted.', 'The in-page Wikipedia reader and photos load live from Wikipedia (CC BY-SA). They work on the GitHub Pages site; the claude.ai preview blocks outside requests.']
    : ['总统就职日：1789年华盛顿4月30日就职；1793—1933年为3月4日；1937年起依第二十修正案改为1月20日。中途去世或辞职的，按实际日期计算任期。', '“任次”与人数不同：克利夫兰（第22、24任）和特朗普（第45、47任）各占两个任次，所以47任共45人。', '领土来源按各州今日州界简化着色，详见各取得地的弹窗说明。', '明清年号按公历年份换算；农历岁末的事件换算后可能差一年。', '政治人物与争议事件只记录可查证的事实和主要结果；涉及争议的地方会写明不同看法。', '页内维基百科阅读器和照片直接从维基百科载入（CC BY-SA 授权），在 GitHub Pages 网站版可用；claude.ai 预览会拦截外部请求。'];
  const hd = E ? ['Scope', 'Item', 'Count', 'Notes', 'Dates and conventions', 'Source links', 'How to use'] : ['本页收录范围', '内容', '数量', '说明', '年代与写法说明', '资料链接（点开阅读原文）', '使用方法'];
  const use = E ? ['Every pop-up has "Read here" buttons for Chinese and English Wikipedia, plus links to YouTube, the Library of Congress and Britannica.', 'Tap periods, presidents, events, states or people inside a pop-up to keep reading; "Back" returns to the previous item.', 'The map has five views; drag the slider to watch territory and statehood grow.', 'The top-right buttons switch between Chinese and English, and light and dark (light by default).']
    : ['每个弹窗底部都有“页内阅读中文维基”“页内阅读英文维基”按钮，以及 YouTube、美国国会图书馆、大英百科的链接。', '弹窗里点时期、总统、事件、州或人物，可以继续深入阅读；“返回”回到上一项。', '地图页可切换五种看法，拖动滑块看领土和州的增长。', '右上角可切换中文/English和深浅色模式，默认为中文浅色。'];
  $('srcBody').innerHTML = `<h3>${hd[0]}</h3><div class="scroll"><table><thead><tr><th>${hd[1]}</th><th>${hd[2]}</th><th>${hd[3]}</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
<div class="note">${esc(note)}</div><h3>${hd[4]}</h3><ul>${ul.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
<h3>${hd[5]}</h3><ul class="srcs">${SRC.map(s => `<li><a href="${s[2]}" target="_blank" rel="noopener">${esc(L(s[0], s[1]))}</a></li>`).join('')}</ul><h3>${hd[6]}</h3><ul>${use.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
};

// ===== 弹窗 =====
const hist = [];
const modal = $('modal'), body = $('mbody');
const setHead = (title, c) => { $('mttl').textContent = title; $('shead').style.borderTopColor = c; $('mBack').style.visibility = hist.length < 2 ? 'hidden' : 'visible'; };
const pChip = p => `<button type="button" class="chip" ${o('r', p.i)}>${p.n} ${esc(prN(p))}<span class="small"> ${esc(termTxt(p))}</span></button>`;
const eChip = e => `<button type="button" class="chip" ${o('e', e.i)}>${esc(evYear(e))} ${esc(evT(e))}</button>`;
const perChip = p => `<button type="button" class="chip" ${o('p', p.id)}>${esc(pN(p))}</button>`;
const sChip = s => `<button type="button" class="chip" ${o('s', s.f)}>${esc(stN(s))}<span class="small"> ${s.y}</span></button>`;
const lChip = l => `<button type="button" class="chip" ${o('l', l.i)}>${l.y} ${esc(lwN(l))}</button>`;
const cChip = c => `<button type="button" class="chip" ${o('c', c.i)}>${c.y} ${esc(csN(c))}</button>`;
const aChip = a => `<button type="button" class="chip" ${o('a', a[0])}>${esc(T('amdN')(a[0]))} ${esc(amT(a))}</button>`;
const sec = (t, arr, f, max = 24) => arr.length ? `<h3>${esc(t)}${isEN() ? ` (${arr.length})` : `（${arr.length}）`}</h3><div class="chips">${arr.slice(0, max).map(f).join('')}${arr.length > max ? `<span class="small">…</span>` : ''}</div>` : '';
const cnBox = (a, b) => `<div class="cnbox"><b>${esc(T('cnBox'))}${isEN() ? ': ' : '：'}</b>${esc(b == null || a === b ? cnAt(a) : cnRange(a, b))}</div>`;
const nav = (t, pv, nx, lp, ln) => `<div class="nav2"><button type="button" ${pv != null ? o(t, pv) : 'disabled'}>‹ ${esc(lp || T('prev'))}</button><button type="button" ${nx != null ? o(t, nx) : 'disabled'}>${esc(ln || T('next'))} ›</button></div>`;
const fact = (lab, val, w) => `<div${w ? ' class="w"' : ''}><span>${esc(lab)}</span>${val}</div>`;
const relBtn = n => deg[n] ? `<div class="chips"><button type="button" class="chip" data-g2="${esc(n)}">${esc(T('tabs').graph)} · ${esc(T('gr_conn')(deg[n]))}</button></div>` : '';
const render = ([t, id]) => {
  let h = '', ph = null; const seq = ++renderSeq; const E = isEN();
  if (t === 'p') {
    const p = P[id], e = pE(p), a = p.s, b = p.e ?? NOW, es = EV.filter(x => x.p === id), rs = p.s >= 1700 ? presIn(a, b - .01) : [], k = PER.indexOf(p);
    const ls = LW.filter(l => l.p === id), ss = STL.filter(s => s.y >= a && s.y < b + (p.e == null ? 1 : 0));
    setHead(pF(p), col(p)); ph = p.qe;
    h = `<div id="mphoto"></div><h2>${esc(pF(p))}</h2><div class="sub">${esc(gN(G[p.g]))} · ${esc(span(p.s, p.e, p.ap))}${E ? ' (' : '（'}${esc((p.ap ? (E ? 'c. ' : '约') : '') + yrN(pYears(p)))}${E ? ')' : '）'}${p.k ? ' · ' + esc(T('polity')) : ''}</div>
<div class="facts">${fact(T('f_center'), esc(L(p.cap, e[2])), 1)}${fact(T('f_fig'), esc(L(p.f, e[3])), 1)}</div>
<p>${esc(L(p.d, e[4]))}</p><h3>${esc(T('hl'))}</h3><ul>${(E && e[5] ? e[5] : p.h).map(x => `<li>${esc(x)}</li>`).join('')}</ul>${cnBox(Math.max(a, -20000), p.e)}
${sec(T('inOffice'), rs, pChip)}${sec(T('relEv'), es, eChip)}${sec(T('relLaw'), ls, lChip)}${sec(T('admitted'), ss, sChip)}${sec(T('cnw'), wIn(a, b), wChip)}
${links(p.q, p.qe)}${nav('p', PER[k - 1] ? PER[k - 1].id : null, PER[k + 1] ? PER[k + 1].id : null, PER[k - 1] && pN(PER[k - 1]), PER[k + 1] && pN(PER[k + 1]))}`;
  } else if (t === 'r') {
    const p = PR[id], a = Math.floor(p.sy), b = p.e ? Math.floor(p.ey) : NOW;
    const es = evIn(a, b).filter(e => e.s >= a), ls = LW.filter(l => l.y >= a && l.y <= b), cs = CS.filter(c => c.y >= a && c.y <= b);
    const ams = AMD.filter(x => x[1] >= a && x[1] <= b && x[1] > 1791), sos = SOS.map((s, i) => [s, i]).filter(([s]) => s[5] === p.n), cj = CJ.filter(c => c[3] <= b && (c[4] ?? NOW) >= a);
    const st = STL.filter(s => s.y >= a && s.y <= b && s.y >= 1789);
    setHead(E ? `${ORD(p.n)} ${p.en}` : `第${p.n}任 ${p.zh}`, pc(p)); ph = p.en;
    h = `<div id="mphoto"></div><h2>${esc(prN(p))}</h2><div class="sub">${esc(E ? p.zh : p.en)} · ${esc(T('nth')(p.n))} · ${p.b}${DASH()}${p.d ?? ''}${p.d ? '' : esc(T('alive'))}</div>
<div class="facts">${fact(T('term'), `${esc(dTxt(p.s))} ${DASH()} ${esc(dTxt(p.e))}${p.e ? '' : esc(T('inoff'))}`, 1)}${fact(T('len'), `${esc(durTxt(p))}${E ? ' (' : '（'}${days(p).toLocaleString()}${E ? ' days)' : '天）'}`)}${fact(T('party'), `<span style="display:inline;color:${pc(p)};font-weight:700">●</span> ${esc(partyN(p.party))}`)}
${fact(T('vpFull'), esc(prVP(p)), 1)}${fact(T('home'), esc(prSt(p)))}${fact(T('age'), (a - p.b) + (E ? '' : '岁'))}</div>
<p>${esc(prNote(p))}</p>${cnBox(a, b)}${relBtn(p.zh)}
${sos.length ? `<h3>${esc(T('sosApp'))}</h3><div class="chips">${sos.map(([s, i]) => `<button type="button" class="chip" ${o('o', i)}>${esc(L(s[1], s[2]))}<span class="small"> ${s[3]}${DASH()}${s[4] ?? fy(null)}</span></button>`).join('')}</div>` : ''}
${cj.length ? `<h3>${esc(T('cjSame'))}</h3><div class="chips">${cj.map(c => `<button type="button" class="chip" ${o('j', CJ.indexOf(c))}>${esc(L(c[1], c[2]))}</button>`).join('')}</div>` : ''}
${sec(T('evTerm'), es, eChip)}${sec(T('lawTerm'), ls, lChip)}${ams.length ? `<h3>${esc(T('amdTerm'))}</h3><div class="chips">${ams.map(aChip).join('')}</div>` : ''}${sec(T('caseTerm'), cs, cChip)}${sec(T('stTerm'), st, sChip)}${sec(T('cnw'), wIn(a, b + 1), wChip)}
${links(p.zh, p.en)}${nav('r', id > 0 ? id - 1 : null, id < PR.length - 1 ? id + 1 : null, id > 0 ? T('prevP') + prN(PR[id - 1]) : '', id < PR.length - 1 ? T('nextP') + prN(PR[id + 1]) : '')}`;
  } else if (t === 'e') {
    const e = EVI[id], p = P[e.p], k = EV.indexOf(e), who = e.s >= 1789 ? presIn(e.s, e.e ?? e.s) : [], qe = evQe(e);
    setHead(evT(e), col(p)); ph = qe;
    h = `<div id="mphoto"></div><h2>${esc(evT(e))}</h2><div class="sub">${esc(evYear(e))} · ${esc(catN(e.c))}${e.cn ? ' · ' + esc(T('uscn')) : ''}${E ? '' : (EVE[e.i] ? ' · ' + esc(EVE[e.i][1]) : '')}</div><div class="chips">${perChip(p)}</div>
<p>${esc(evD(e))}</p>${cnBox(e.s, e.e)}${sec(T('presThen'), who, pChip)}
${links(e.q, qe)}${nav('e', EV[k - 1] ? EV[k - 1].i : null, EV[k + 1] ? EV[k + 1].i : null)}`;
  } else if (t === 's') {
    const s = ST[id], aq = AQ[s.acq], ps = PR.filter((p, k) => p.st.startsWith(s.zh.replace('州', '')) && PR.findIndex(x => x.zh === p.zh) === k), k = STL.indexOf(s), se = stE(s);
    selSt = id; setHead(stN(s), aq.c); ph = s.f === '53' ? 'Washington (state)' : s.f === '11' ? 'Washington, D.C.' : s.f === '36' ? 'New York (state)' : s.f === '13' ? 'Georgia (U.S. state)' : s.en;
    h = `<div id="mphoto"></div><h2>${esc(stN(s))}</h2><div class="sub">${esc(E ? s.zh : s.en)} · ${esc(s.ab)}${s.ord ? (E ? ` · ${ORD(s.ord)} state to join` : ' · 第' + s.ord + '个加入联邦的州') : ''}</div>
<div class="facts">${fact(T('capital'), esc(L(s.cap, se[0])))}${fact(T('largest'), esc(L(s.big, se[1])))}${fact(T(s.ord ? 'adm' : 'est'), esc(dTxt(s.dt)))}${fact(T('from'), esc(aqN(aq)))}</div>
<p><b>${esc(T('nameOrigin'))}${E ? ': ' : '：'}</b>${esc(L(s.nm, se[2]))}</p><div class="chips"><button type="button" class="chip" ${o('q', aq.id)}>${esc(aq.y + ' ' + aqN(aq))}</button>${perChip(perOf(s.y))}</div>${cnBox(s.y)}
${sec(T('bornHere'), ps, pChip)}${links(s.zh.replace(/（.*/, '') + (s.f === '53' || s.f === '11' ? '' : '州'), ph)}${s.ord ? nav('s', STL[k - 1] ? STL[k - 1].f : null, STL[k + 1] ? STL[k + 1].f : null, STL[k - 1] && stN(STL[k - 1]), STL[k + 1] && stN(STL[k + 1])) : ''}`;
    if ($('v-map').classList.contains('on')) drawMap();
  } else if (t === 'q') {
    const a = AQ[id], ss = STL.filter(s => s.acq === id);
    setHead(aqN(a), a.c); ph = (EN.acq[id] || [])[0];
    h = `<div id="mphoto"></div><h2>${esc(aqN(a))}</h2><div class="sub">${a.y}</div><p>${esc(aqD(a))}</p>${cnBox(a.y)}${sec(T('mainStates'), ss, sChip, 30)}${links(a.q, ph)}`;
  } else if (t === 'm') {
    const p = PE[id], k = PE.indexOf(p), key = shortName(p.zh).slice(0, 3);
    setHead(peN(p), PCOL[PCATS.indexOf(p.c)]); ph = p.en;
    h = `<div id="mphoto"></div><h2>${esc(peN(p))}</h2><div class="sub">${esc(E ? p.zh : p.en)} · ${p.b}${DASH()}${p.d ?? ''}${p.d ? '' : esc(T('alive'))} · ${esc(pcN(p.c))}</div><p>${esc(peT(p))}</p>${cnBox(p.b, p.d ?? NOW)}${relBtn(p.zh)}${sec(T('lifeEv'), EV.filter(e => e.s >= p.b && e.s <= (p.d ?? NOW) && (e.t + e.d).includes(key)), eChip)}
${links(p.q, p.en)}${nav('m', PE[k - 1] ? k - 1 : null, PE[k + 1] ? k + 1 : null)}`;
  } else if (t === 'a') {
    const a = AMD.find(x => x[0] == id), ps = presAt(Math.max(a[1], 1791)), ro = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI','XXII','XXIII','XXIV','XXV','XXVI','XXVII'];
    setHead(T('amdN')(a[0]), a[0] <= 10 ? '#3c3b6e' : '#b22234');
    const qe = ['First','Second','Third','Fourth','Fifth','Sixth','Seventh','Eighth','Ninth','Tenth','Eleventh','Twelfth','Thirteenth','Fourteenth','Fifteenth','Sixteenth','Seventeenth','Eighteenth','Nineteenth','Twentieth','Twenty-first','Twenty-second','Twenty-third','Twenty-fourth','Twenty-fifth','Twenty-sixth','Twenty-seventh'][a[0] - 1] + ' Amendment to the United States Constitution';
    h = `<h2>${esc(T('amdN')(a[0]))}${E ? ': ' : '：'}${esc(amT(a))}</h2><div class="sub">${esc(T('whenRat')(a[1]))}${a[0] <= 10 ? ' · ' + esc(T('borTag')) : ''} · Amendment ${ro[a[0] - 1]}</div><p>${esc(amD(a))}</p>${cnBox(a[1])}${sec(T('presThen'), ps, pChip)}
${links('美国宪法第' + cnum(a[0]).replace('元', '一') + '修正案', qe)}${nav('a', a[0] > 1 ? a[0] - 1 : null, a[0] < 27 ? a[0] + 1 : null)}`;
  } else if (t === 'l') {
    const l = LW[id], qe = (EN.laws[l.n] || [])[0];
    setHead(lwN(l), col(P[l.p])); ph = qe;
    h = `<div id="mphoto"></div><h2>${esc(lwN(l))}</h2><div class="sub">${l.y}${l.cn ? ' · ' + esc(T('uscn')) : ''}${E ? '' : (qe ? ' · ' + esc(qe) : '')}</div><div class="chips">${perChip(P[l.p])}</div><p>${esc(lwD(l))}</p>${cnBox(l.y)}${sec(T('presThen'), presAt(l.y), pChip)}${links(l.q, qe)}${nav('l', id > 0 ? id - 1 : null, id < LW.length - 1 ? id + 1 : null)}`;
  } else if (t === 'c') {
    const c = CS[id], qe = (EN.cases[c.n] || [])[0];
    setHead(csN(c), col(perOf(c.y))); ph = qe;
    h = `<div id="mphoto"></div><h2>${esc(csN(c))}</h2><div class="sub">${c.y} · ${esc(csR(c))}${E ? '' : (qe ? ' · ' + esc(qe) : '')}</div><p>${esc(csD(c))}</p>${cnBox(c.y)}${sec(T('presThen'), presAt(c.y), pChip)}${links(c.q, qe)}${nav('c', id > 0 ? id - 1 : null, id < CS.length - 1 ? id + 1 : null)}`;
  } else if (t === 'g') {
    const g = PLACES[id], ge = plE(g);
    setHead(L(g[1], ge[0]), g[0] === 'c' ? '#b7791f' : '#b22234'); ph = (ge[1] || '').replace(/ \(.*/, '');
    h = `<div id="mphoto"></div><h2>${esc(L(g[1], ge[0]))}</h2><div class="sub">${esc(T(g[0] === 'c' ? 'formerCap' : 'nowName'))}${E ? ': ' : '：'}${esc(L(g[2], ge[1]))}</div><p>${esc(L(g[5], ge[2]))}</p><p class="small">${esc(T('coords')(g[4].toFixed(2), (-g[3]).toFixed(2)))}</p>${links(g[2].replace(/（.*/, ''), ph)}`;
  } else if (t === 'w') {
    const w = WORLD[id];
    setHead(wT(w), '#57534e'); ph = wE(w)[1];
    h = `<div id="mphoto"></div><h2>${esc(wT(w))}</h2><div class="sub">${esc(fy(w[0]))} · ${esc(wR(w))}</div><p>${esc(wD(w))}</p>${cnBox(w[0])}<div class="note">${esc(T('usThen'))}${E ? ': ' : '：'}${esc(pF(perOf(w[0])))}</div><div class="chips">${perChip(perOf(w[0]))}${w[0] >= 1789 ? presAt(w[0]).map(pChip).join('') : ''}</div>${links(w[4], ph)}`;
  } else if (t === 'o') {
    const s = SOS[id], p = PRn(s[5]), pe = PE.find(x => x.en === s[2]);
    setHead(L(s[1], s[2]), '#3c3b6e'); ph = s[2];
    h = `<div id="mphoto"></div><h2>${esc(L(s[1], s[2]))}</h2><div class="sub">${esc(E ? s[1] : s[2])} · ${E ? ORD(s[0]) + ' Secretary of State' : '第' + s[0] + '任国务卿'}</div><div class="facts">${fact(T('term'), s[3] + (s[4] === s[3] ? '' : DASH() + (s[4] ?? fy(null))))}${fact(T('appointedBy'), esc(prN(p)))}</div>
${pe ? `<p>${esc(peT(pe))}</p>` : ''}${PR.find(x => x.en === s[2]) ? `<p>${esc(T('later'))}</p>` : ''}${cnBox(s[3], s[4] ?? NOW)}${relBtn(s[1])}<div class="chips">${pChip(p)}${PR.filter(x => x.en === s[2]).map(pChip).join('')}${pe ? `<button type="button" class="chip" ${o('m', pe.i)}>${esc(T('profile'))}</button>` : ''}</div>${links(s[1], s[2])}${nav('o', id > 0 ? id - 1 : null, id < SOS.length - 1 ? id + 1 : null)}`;
  } else if (t === 'j') {
    const c = CJ[id], p = PRn(c[5]);
    setHead(L(c[1], c[2]), '#6b4c9a'); ph = c[2];
    h = `<div id="mphoto"></div><h2>${esc(L(c[1], c[2]))}</h2><div class="sub">${esc(E ? c[1] : c[2])} · ${E ? ORD(c[0]) + ' Chief Justice' : '第' + c[0] + '任首席大法官'}</div><div class="facts">${fact(T('term'), c[3] + (c[4] === c[3] ? '' : DASH() + (c[4] ?? fy(null))))}${fact(T('appointedBy'), esc(prN(p)))}</div><p>${esc(L(c[6], EN.cj[id]))}</p>${relBtn(c[1])}${sec(T('judges'), CS.filter(x => x.y >= c[3] && x.y <= (c[4] ?? NOW)), cChip)}<div class="chips">${pChip(p)}</div>${links(c[1], c[2])}${nav('j', id > 0 ? id - 1 : null, id < CJ.length - 1 ? id + 1 : null)}`;
  } else if (t === 'k') {
    const lang = id.slice(0, 2) === 'en' ? 'en' : 'zh', title = id.slice(3);
    setHead(T('reader') + ' · ' + title, '#1d2b5e');
    const ext = wiki(lang, title);
    body.innerHTML = `<p class="small">${esc(T('loading'))}</p>`; body.scrollTop = 0;
    (async () => {
      try {
        const s = await wsummary(lang, title); if (seq !== renderSeq) return;
        if (!s) { body.innerHTML = `<p>${esc(T('notFound'))}</p><div class="links"><a href="${ext}" target="_blank" rel="noopener">${esc(T('openWiki'))}</a></div>`; return; }
        const page = (s.titles && s.titles.canonical) || s.title.replace(/ /g, '_');
        const html = await wget(lang, `/api/rest_v1/page/html/${enc(page)}?redirect=true`); if (seq !== renderSeq) return;
        const url = (s.content_urls && s.content_urls.desktop && s.content_urls.desktop.page) || '';
        body.innerHTML = `${photoBox(s)}<h2>${esc(s.title)}</h2>${s.description ? `<div class="sub">${esc(s.description)}</div>` : ''}<div class="reader">${cleanWiki(html, lang)}</div><p class="small" style="clear:both">${esc(T('photoCredit'))}</p><div class="links"><a href="${esc(/^https:\/\/[a-z-]+\.(m\.)?wikipedia\.org\//.test(url) ? url : ext)}" target="_blank" rel="noopener">${esc(T('openWiki'))}</a></div>`;
        body.scrollTop = 0; setHead(T('reader') + ' · ' + s.title, '#1d2b5e');
      } catch (err) { if (seq !== renderSeq) return; body.innerHTML = `<div class="note">${esc(T('readFail'))}</div><div class="links"><a href="${ext}" target="_blank" rel="noopener">${esc(T('openWiki'))}</a></div>`; }
    })();
    return;
  }
  body.innerHTML = h; body.scrollTop = 0;
  addPhoto(ph, seq);
};
const open = (t, id) => {
  if (id === '' || id == null) return;
  hist.push([t, id]); render(hist[hist.length - 1]);
  if (!modal.classList.contains('on')) { modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('mClose').focus({preventScroll: true}); }
};
const close = () => { modal.classList.remove('on'); hist.length = 0; renderSeq++; document.body.style.overflow = ''; if (selSt) { selSt = ''; if ($('v-map').classList.contains('on')) drawMap(); } };
$('mClose').onclick = close;
$('mBack').onclick = () => { if (hist.length > 1) { hist.pop(); render(hist[hist.length - 1]); } };
modal.addEventListener('click', e => { if (e.target === modal) close(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('on')) close(); });
const NUMT = new Set(['r', 'e', 'm', 'a', 'l', 'c', 'g', 'w', 'o', 'j']);
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wk]');
  if (w) { e.preventDefault(); const v = w.getAttribute('data-wk'); if (v.length > 3) open('k', v); return; }
  const g2 = e.target.closest('[data-g2]');
  if (g2) { gCenter = g2.getAttribute('data-g2'); close(); $('gsel').value = gCenter; grW = 0; if (location.hash === '#graph') drawGraph(); else location.hash = 'graph'; window.scrollTo({top: 0}); return; }
  const b = e.target.closest('[data-o]'); if (!b || b.disabled) return;
  const v = b.getAttribute('data-o'), k = v.indexOf(':'), t = v.slice(0, k), id = v.slice(k + 1);
  open(t, NUMT.has(t) ? +id : id);
});

// ===== 渲染全部 =====
const renderAll = () => {
  paintStatic(); drawOverview(); drawPeriods(); prepPres(); prepEvents(); drawMcats(); drawPeople(); drawTables(); drawLaws(); drawParallel(); drawMedia(); drawCharts(); drawSources(); prepGraph();
  $('mctrl').innerHTML = ''; gw = 0; popW = 0; grW = 0;
  show(curView);
  if (modal.classList.contains('on') && hist.length) render(hist[hist.length - 1]);
};
$('langBtn').onclick = () => { LANG = isEN() ? 'zh' : 'en'; try { localStorage.setItem('us-lang', LANG); } catch (e) {} renderAll(); };
document.documentElement.classList.toggle('dark', dark0);
curView = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'overview';
renderAll();
}
