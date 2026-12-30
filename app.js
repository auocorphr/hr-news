// 收集讀者意見的 Google Apps Script 網址，設定方式見私人 repo 的 likes/README.md。留空就不顯示按鈕
const LIKE_URL='https://script.google.com/macros/s/AKfycbz_D5KwdTi53FPG56yA2Tl3KV89tGYIaVPZolXMDDaepV-F6Xjpcl4gPoVrP5263J0/exec';
const SHORT={law:'法令',tech:'科技',market:'人力',pay:'薪酬',ai:'AI',er:'員工關係'};
const $=i=>document.getElementById(i);
const deck=$('deck');let all=[],times={},latest='',cards=[],areas=[],cur=0;

// 讀者意見：1 有幫助、-1 不需要、0 沒有意見。每張圖卡用不同的隨機代碼，才能更改，又不會把同一人的意見連在一起
const memory={};
const store={
 get(id){try{return JSON.parse(localStorage.getItem('vote:'+id))}catch{return memory[id]}},
 set(id,v){memory[id]=v;try{localStorage.setItem('vote:'+id,JSON.stringify(v))}catch{}}};
const token=()=>[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
const THUMB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10v11H3V10zM7 10l4-8a3 3 0 0 1 3 3v4h5a2 2 0 0 1 2 2.3l-1.4 8A2 2 0 0 1 17.6 21H7"/></svg>';
function voteButtons(id){
 const now=store.get(id)?.vote;
 return [[1,'up','有幫助'],[-1,'down','不需要這類新聞']].map(([v,name,label])=>`<button class="vote ${name}" aria-label="${label}" title="${label}" data-id="${esc(id)}" data-vote="${v}" aria-pressed="${now===v}">${THUMB}</button>`).join('')}
async function vote(b){
 const pair=[...b.parentNode.querySelectorAll('.vote')],id=b.dataset.id,picked=+b.dataset.vote;
 if(pair.some(x=>x.dataset.busy))return;
 const saved=store.get(id)||{token:token(),vote:0},now=saved.vote===picked?0:picked; // 再按一次就取消
 const paint=v=>pair.forEach(x=>x.setAttribute('aria-pressed',+x.dataset.vote===v));
 store.set(id,saved);b.dataset.busy='1';paint(now);
 try{
  // text/plain 不會觸發預檢請求，Apps Script 不支援預檢
  const res=await fetch(LIKE_URL,{method:'POST',credentials:'omit',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({card:id,token:saved.token,vote:now})});
  if(!(await res.json()).ok)throw new Error('rejected');
  store.set(id,{...saved,vote:now});toast({'1':'已記下：有幫助','-1':'已記下：不需要這類新聞','0':'已取消'}[now]);
 }catch{paint(saved.vote);toast('沒送出，請再試一次')}
 delete b.dataset.busy}

let toastTimer;
function toast(text){$('toast').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2500)}
// 分享圖卡。LINE 傳連結，由 LINE 顯示圖卡預覽；其他 App 直接傳圖片和原文連結
let sharing,picture;
const words=k=>`${k.title}\n${k.url}`;
function share(k){
 if(!k.page)return shareText(k); // 這張圖卡沒有圖片，例如產生圖片時出錯
 sharing=k;picture=null;
 const page=new URL(k.page,location.href).href,image=k.page.replace('.html','.png');
 $('shareimg').src=image;$('shareimg').alt=k.title;
 $('toline').href='https://social-plugins.line.me/lineit/share?url='+encodeURIComponent(page);
 $('tomail').href=`mailto:?subject=${encodeURIComponent(k.title)}&body=${encodeURIComponent(`${k.summary}${k.quote?`（${k.source} ${k.author}）`:''}\n\n原文：${k.url}\n圖卡：${page}`)}`;
 $('save').href=image;
 const files=canFiles();
 $('toapp').hidden=!files;$('tomail').hidden=$('save').hidden=files;
 $('sharedlg').showModal();
 if(!files)return;
 // iPhone 要在點按的當下就分享，所以圖片先準備好
 $('toapp').disabled=true;
 fetch(image).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{if(sharing===k){picture=new File([b],'hr-news.png',{type:'image/png'});$('toapp').disabled=false}})
  .catch(()=>{if(sharing===k){$('toapp').hidden=true;$('tomail').hidden=false}})}
function canFiles(){try{return navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]})}catch{return false}}
async function sharePicture(){
 // 有些 App 收到圖片後會丟掉文字，所以同時複製連結，可以自己貼上
 const copied=navigator.clipboard?.writeText(words(sharing)).then(()=>true,()=>false);
 try{await navigator.share({files:[picture],title:sharing.title,text:words(sharing)});$('sharedlg').close();if(await copied)toast('連結也複製好了，可以貼上')}
 catch(e){if(e.name!=='AbortError')toast('無法分享，請改用 LINE 或截圖')}}
async function shareText(k){
 if(navigator.share){
  try{return await navigator.share({text:k.title,url:k.url})}
  catch(e){if(e.name==='AbortError')return}} // 使用者自己取消
 try{await navigator.clipboard.writeText(words(k));toast('已複製標題和連結')}
 catch{toast('無法分享，請點來源開啟原文')}}

// 手機的圖卡只放短摘要，點開才看完整的
function more(k){
 $('more').className=k.area;$('moretag').textContent=k.area_name;$('moret').textContent=k.title;$('moretext').textContent=k.detail||k.summary;
 $('moreorig').textContent=k.original||'';$('moreorig').lang=k.lang||'en';$('moreorig').hidden=!k.original;
 $('moresrc').href=/^https:\/\//.test(k.url)?k.url:'#';$('moresrc').textContent=`看原文（${k.source} ${day(k.published)}）`;
 $('more').showModal();$('more').scrollTop=0}

// 電腦上圖卡靠左、一次看得到好幾張，後面幾張捲不到最左邊，所以用按鈕選的那張記在 held，自己捲動時才重新判斷
const WIDE=matchMedia('(min-width:700px)');let held=null;
const start=()=>parseFloat(getComputedStyle(deck).paddingLeft);
const left=a=>a.offsetLeft-deck.offsetLeft;
function mark(){
 const end=deck.scrollWidth-deck.clientWidth,wide=WIDE.matches;
 if(wide&&held!==null)cur=held;
 else if(wide&&end>0&&deck.scrollLeft>end-2)cur=cards.length-1;
 else{
  const m=deck.scrollLeft+(wide?start():deck.clientWidth/2);let best=1e9;
  [...deck.children].forEach((a,i)=>{const d=Math.abs(left(a)+(wide?0:a.offsetWidth/2)-m);if(d<best){best=d;cur=i}})}
 $('pos').textContent=`${cur+1} / ${cards.length}`;
 [...$('chips').children].forEach((b,i)=>{if(areas[i]===cards[cur].area){b.setAttribute('aria-current','true');$('chips').scrollLeft=b.offsetLeft-$('chips').offsetLeft-60}else b.removeAttribute('aria-current')});
 $('prev').disabled=cur===0;$('fwd').disabled=cur===cards.length-1}
function go(i){
 held=Math.max(0,Math.min(cards.length-1,i));const a=deck.children[held];
 deck.scrollTo({left:left(a)-(WIDE.matches?start():(deck.clientWidth-a.offsetWidth)/2)});if(WIDE.matches)mark()}
// 電腦的圖卡高，直接放完整摘要和原文標題。整排用同一個字級，看起來才整齊；視窗太矮放不下的那張，改回短摘要
function fill(a,k,full){
 const p=a.querySelector('.txt p'),text=full&&k.detail||k.summary,more=a.querySelector('.more');
 p.lastChild.data=text;p.classList.toggle('ragged',latin(text));a.classList.toggle('full',full);
 a.querySelector('.orig')?.remove();
 if(full&&k.original){const o=document.createElement('p');o.className='v orig ragged';o.textContent=`原文標題：${k.original}`;a.querySelector('.txt').append(o)}
 if(more)more.hidden=full}
function layout(){
 const list=[...deck.children],wide=WIDE.matches;
 list.forEach((a,i)=>fill(a,cards[i],wide));
 if(!wide)return list.forEach(a=>fit(a));
 if([1.3,1.24,1.18,1.12,1.06,1].some(k=>list.every(a=>fit(a,[k]))))return;
 list.forEach((a,i)=>{if(!fit(a,[1,.94])){fill(a,cards[i],false);fit(a,[1,.94,.88])}})}
function message(text){deck.innerHTML=`<p id="empty">${esc(text)}</p>`;$('nav').hidden=true}

const weekday=s=>'日一二三四五六'[new Date(s+'T00:00:00').getDay()];
const monthDay=s=>{const [,m,d]=s.split('-').map(Number);return `${m}月${d}日`};
const longDay=s=>`${monthDay(s)}星期${weekday(s)}`;
function show(data){
 all=data.cards.filter(k=>SHORT[k.area]);times=data.times||{};
 if(!all.length)return message('目前沒有圖卡。');
 latest=all[0].edition;
 $('date').hidden=false;showDay(latest)}
function showDay(date){
 cards=all.filter(k=>k.edition===date);areas=[...new Set(cards.map(k=>k.area))];
 // 螢幕窄時先省略星期，再省略「更新」
 $('date').innerHTML=`<span>${monthDay(date)}<i class="wk"> 週${weekday(date)}</i>${times[date]?` ${esc(times[date])}<i class="upd"> 更新</i>`:''}</span>`;$('date').classList.toggle('past',date!==latest);
 $('date').setAttribute('aria-label',`${longDay(date)}${times[date]?` ${times[date]} 更新`:''}，選擇其他日期`);
 deck.innerHTML=cards.map(card).join('');
 if(LIKE_URL)[...deck.children].forEach((a,i)=>a.querySelector('.act').insertAdjacentHTML('beforeend',voteButtons(cards[i].id)));
 $('chips').innerHTML=areas.map(a=>`<button class="${a}" aria-label="${esc(cards.find(k=>k.area===a).area_name)}">${SHORT[a]}</button>`).join('');
 $('nav').hidden=false;layout();held=null;deck.scrollTo({left:0,behavior:'instant'});mark()}
// 過刊：點上方日期，選最近幾天的其中一天
function pickDay(){
 const now=cards[0].edition;
 $('daylist').innerHTML=[...new Set(all.map(k=>k.edition))].map(d=>`<button data-day="${esc(d)}"${d===now?' aria-current="true"':''}><span>${longDay(d)}${d===latest?'・最新':''}</span><span>${all.filter(k=>k.edition===d).length} 張</span></button>`).join('');
 $('days').showModal()}

$('chips').onclick=e=>{const b=e.target.closest('button');if(b)go(cards.findIndex(k=>k.area===areas[[...$('chips').children].indexOf(b)]))};
deck.addEventListener('scroll',()=>cards.length&&mark(),{passive:true});
['wheel','touchstart'].forEach(e=>deck.addEventListener(e,()=>{held=null},{passive:true}));
$('likeinfo').hidden=!LIKE_URL;
addEventListener('resize',()=>{if(cards.length){layout();mark()}});
deck.addEventListener('click',e=>{
 const a=e.target.closest('article');if(!a)return;
 const k=cards[[...deck.children].indexOf(a)];
 const v=e.target.closest('.vote');if(v)return vote(v);
 if(e.target.closest('.share'))return share(k);
 // 點圖卡任何地方都能打開完整摘要；連結照常開啟，選取文字時不打開
 if(a.querySelector('.more:not([hidden])')&&!e.target.closest('.act')&&!String(getSelection()))more(k)});
$('prev').onclick=()=>go(cur-1);$('fwd').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(!cards.length||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
$('date').onclick=pickDay;$('daysok').onclick=()=>$('days').close();
$('daylist').onclick=e=>{const b=e.target.closest('button');if(b){$('days').close();showDay(b.dataset.day)}};
$('moreok').onclick=()=>$('more').close();
$('sub').onclick=()=>$('how').showModal();$('ok').onclick=()=>$('how').close();
$('bell').onclick=()=>$('remind').showModal();$('remindok').onclick=()=>$('remind').close();
$('toapp').onclick=sharePicture;$('shareok').onclick=()=>$('sharedlg').close();
// 從主畫面打開時沒有瀏覽器介面，另開視窗才看得到加入行事曆的畫面
if(matchMedia('(display-mode: standalone)').matches)$('ics').target='_blank';

// 從主畫面打開時頁面可能還留在記憶體裡，回到前景就重新讀一次
let shown='';
// 網站更新後，手機可能還留著舊頁面（最多十分鐘）；發現版本不同就重新下載再打開
async function outdated(version){
 const mine=document.documentElement.dataset.version;
 if(!version||!mine||version===mine||document.querySelector('dialog[open]'))return false;
 try{const [tried,when]=(sessionStorage.getItem('update')||'').split(' ');
  if(tried===version&&Date.now()-when<60000)return false; // 剛試過還是舊的，先照常顯示
  sessionStorage.setItem('update',`${version} ${Date.now()}`)}
 catch{return false}
 await fetch(location.pathname,{cache:'reload'}).catch(()=>{});location.reload();return true}
async function refresh(){
 try{const res=await fetch('cards.json',{cache:'no-store'});if(!res.ok)throw new Error(res.status);
  const text=await res.text();if(await outdated(JSON.parse(text).version))return;
  if(text!==shown){show(JSON.parse(text));shown=text}}
 catch{if(!shown)message('圖卡讀取失敗，請稍後再開一次。')}}
document.addEventListener('visibilitychange',()=>document.hidden||refresh());
refresh();
