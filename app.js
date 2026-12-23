const SHORT={law:'法令',tech:'科技',market:'人力',pay:'薪酬',ai:'AI',er:'員工關係'};
const $=i=>document.getElementById(i);
const deck=$('deck');let cards=[],areas=[],cur=0;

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
 $('tomail').href=`mailto:?subject=${encodeURIComponent(k.title)}&body=${encodeURIComponent(`${k.summary}\n\n原文：${k.url}\n圖卡：${page}`)}`;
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

// 圖卡只放短摘要，點開才看完整的
function more(k){
 $('more').className=k.area;$('moretag').textContent=k.area_name;$('moret').textContent=k.title;$('moretext').textContent=k.detail||k.summary;
 $('moreorig').textContent=k.original||'';$('moreorig').lang=k.lang||'en';$('moreorig').hidden=!k.original;
 $('moresrc').href=/^https:\/\//.test(k.url)?k.url:'#';$('moresrc').textContent=`看原文（${k.source} ${day(k.published)}）`;
 $('more').showModal();$('more').scrollTop=0}

function mark(){
 const m=deck.scrollLeft+deck.clientWidth/2;let best=1e9;
 [...deck.children].forEach((a,i)=>{const d=Math.abs(a.offsetLeft-deck.offsetLeft+a.offsetWidth/2-m);if(d<best){best=d;cur=i}});
 $('pos').textContent=`${cur+1} / ${cards.length}`;
 [...$('chips').children].forEach((b,i)=>{if(areas[i]===cards[cur].area){b.setAttribute('aria-current','true');$('chips').scrollLeft=b.offsetLeft-$('chips').offsetLeft-60}else b.removeAttribute('aria-current')});
 $('prev').disabled=cur===0;$('fwd').disabled=cur===cards.length-1}
function go(i){const a=deck.children[Math.max(0,Math.min(cards.length-1,i))];deck.scrollTo({left:a.offsetLeft-deck.offsetLeft-(deck.clientWidth-a.offsetWidth)/2})}
function message(text){deck.innerHTML=`<p id="empty">${esc(text)}</p>`;$('nav').hidden=true}

function show(data){
 cards=data.cards.filter(k=>SHORT[k.area]);
 if(!cards.length)return message('目前沒有圖卡。');
 areas=[...new Set(cards.map(k=>k.area))];
 const d=new Date(data.date+'T00:00:00');
 $('date').textContent=`${d.getMonth()+1}月${d.getDate()}日星期${'日一二三四五六'[d.getDay()]}更新`;
 deck.innerHTML=cards.map(card).join('');
 $('chips').innerHTML=areas.map(a=>`<button class="${a}" aria-label="${esc(cards.find(k=>k.area===a).area_name)}">${SHORT[a]}</button>`).join('');
 $('nav').hidden=false;[...deck.children].forEach(fit);mark()}

$('chips').onclick=e=>{const b=e.target.closest('button');if(b)go(cards.findIndex(k=>k.area===areas[[...$('chips').children].indexOf(b)]))};
deck.addEventListener('scroll',()=>cards.length&&mark(),{passive:true});
addEventListener('resize',()=>{if(cards.length){[...deck.children].forEach(fit);mark()}});
deck.addEventListener('click',e=>{
 const a=e.target.closest('article');if(!a)return;
 const k=cards[[...deck.children].indexOf(a)];
 if(e.target.closest('.share'))return share(k);
 // 點圖卡任何地方都能打開完整摘要；連結照常開啟，選取文字時不打開
 if(a.querySelector('.more')&&!e.target.closest('.act')&&!String(getSelection()))more(k)});
$('prev').onclick=()=>go(cur-1);$('fwd').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(!cards.length||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
$('moreok').onclick=()=>$('more').close();
$('sub').onclick=()=>$('how').showModal();$('ok').onclick=()=>$('how').close();
$('bell').onclick=()=>$('remind').showModal();$('remindok').onclick=()=>$('remind').close();
$('toapp').onclick=sharePicture;$('shareok').onclick=()=>$('sharedlg').close();
// 從主畫面打開時沒有瀏覽器介面，另開視窗才看得到加入行事曆的畫面
if(matchMedia('(display-mode: standalone)').matches)$('ics').target='_blank';

// 從主畫面打開時頁面可能還留在記憶體裡，回到前景就重新讀一次
let shown='';
async function refresh(){
 try{const res=await fetch('cards.json',{cache:'no-store'});if(!res.ok)throw new Error(res.status);
  const text=await res.text();if(text!==shown){show(JSON.parse(text));shown=text}}
 catch{if(!shown)message('圖卡讀取失敗，請稍後再開一次。')}}
document.addEventListener('visibilitychange',()=>document.hidden||refresh());
refresh();
