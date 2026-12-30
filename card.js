// 每個面向一個小圖示，放在摘要開頭，像雜誌的首字放大。全部畫在 100x100 的格子裡，大小才會一致
const ICON={
law:'<path d="M50 22v62M20 30h60M20 30 9 56M20 30l11 26M80 30 69 56M80 30l11 26" fill="none" stroke="var(--i1)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 56h32a16 16 0 0 1-32 0zM64 56h32a16 16 0 0 1-32 0z" fill="var(--i2)"/><circle cx="50" cy="19" r="8" fill="var(--i2)"/><rect x="29" y="82" width="42" height="8" rx="4" fill="var(--i1)"/>',
tech:'<path d="M34 8v84M50 8v84M66 8v84M8 34h84M8 50h84M8 66h84" stroke="var(--i1)" stroke-width="5" stroke-linecap="round"/><rect x="18" y="18" width="64" height="64" rx="8" fill="var(--i1)"/><rect x="28" y="28" width="20" height="44" rx="3" fill="var(--i2)"/><rect x="53" y="28" width="19" height="19" rx="3" fill="var(--i3)"/><rect x="53" y="53" width="19" height="19" rx="3" fill="var(--i3)"/>',
market:'<rect x="12" y="8" width="58" height="78" rx="7" fill="#fff"/><circle cx="29" cy="26" r="9" fill="var(--i2)"/><path d="M45 22h15M45 31h10M23 46h36M23 57h22M23 68h16" stroke="#c8c8c8" stroke-width="5" stroke-linecap="round"/><path d="M77 78l14 14" stroke="var(--i1)" stroke-width="10" stroke-linecap="round"/><circle cx="64" cy="64" r="19" fill="var(--i3)" stroke="var(--i1)" stroke-width="6"/><path d="M56 64l6 7 11-13" fill="none" stroke="var(--i1)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
pay:'<path d="M10 72h50v18H10z" fill="var(--i2)"/><path d="M10 72h50M10 81h50" stroke="var(--i1)" stroke-width="3"/><circle cx="58" cy="42" r="33" fill="var(--i2)" stroke="var(--i1)" stroke-width="6"/><path d="M69 32c-3-8-21-8-21 2 0 11 22 6 22 17 0 10-20 10-24 1M58 21v42" fill="none" stroke="var(--i1)" stroke-width="5.5" stroke-linecap="round"/>',
ai:'<path d="M50 28V14" stroke="var(--i1)" stroke-width="5"/><circle cx="50" cy="11" r="7" fill="var(--i2)"/><rect x="4" y="44" width="10" height="22" rx="5" fill="var(--i2)"/><rect x="86" y="44" width="10" height="22" rx="5" fill="var(--i2)"/><rect x="12" y="27" width="76" height="58" rx="15" fill="#fff"/><circle cx="35" cy="51" r="7" fill="var(--i1)"/><circle cx="65" cy="51" r="7" fill="var(--i1)"/><path d="M37 68q13 8 26 0" fill="none" stroke="var(--i1)" stroke-width="5" stroke-linecap="round"/>',
er:'<path d="M26 8h48a9 9 0 0 1 9 9v14a9 9 0 0 1-9 9H56l-6 8-6-8H26a9 9 0 0 1-9-9V17a9 9 0 0 1 9-9z" fill="#fff"/><path d="M36 24h.1M50 24h.1M64 24h.1" stroke="var(--i1)" stroke-width="7" stroke-linecap="round"/><circle cx="27" cy="58" r="11" fill="var(--i1)"/><path d="M7 92a20 19 0 0 1 40 0z" fill="var(--i1)"/><circle cx="73" cy="58" r="11" fill="var(--i2)"/><path d="M53 92a20 19 0 0 1 40 0z" fill="var(--i2)"/>'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const link=u=>/^https:\/\//.test(u)?esc(u):'#';
const day=s=>{const [,m,d]=s.split('-').map(Number);return `${m}/${d}`};

const latin=s=>/[A-Za-z]{2,}[ ,.]+[A-Za-z]{2,}/.test(s); // 有連續英文字時不對齊右邊，字距才不會被拉開

// 網站和分享用的圖片共用同一張圖卡
function card(k,i,cards){
 const size=k.title.length>45?'xl':k.title.length>26?'l':'';
 return `<article class="${k.area}" aria-label="第 ${i+1} 張，共 ${cards.length} 張"><div class="head"><span class="tag">${esc(k.area_name)}${k.region?`<i>${k.region==='global'?`全球・${esc(k.country)}`:'在地'}</i>`:''}</span><button class="share" aria-label="分享這則新聞"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg></button></div><div class="txt"><h2 class="${size}">${esc(k.title)}</h2><p${latin(k.summary)?' class="ragged"':''}><span class="icon"><svg viewBox="0 0 100 100" aria-hidden="true">${ICON[k.area]}</svg></span>${esc(k.summary)}</p>${k.quote?`<p class="v quote">原文摘錄・作者 ${esc(k.author)}</p>`:`<p class="v">${k.manual?'編輯推薦':'AI 摘要'}，請以原文為準</p>`}</div>${k.detail||k.original?`<button class="more" aria-haspopup="dialog">${k.detail?'看完整摘要':'看原文標題'}</button>`:''}<div class="act"><a class="src" href="${link(k.url)}" target="_blank" rel="noopener noreferrer">${esc(k.source)} ${day(k.published)}</a></div></article>`}

// 字放到最大又剛好放得下；最小還是放不下就回傳 false，由文字區自己捲動
function fit(a,sizes=[1.12,1.06,1,.94,.88]){
 const box=a.querySelector('.txt');
 return sizes.some(k=>{a.style.setProperty('--k',k);return box.scrollHeight<=box.clientHeight})}
