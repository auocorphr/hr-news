// 插圖：每個面向一到兩張，和新聞內容無關，只用來辨識面向
let cells='';for(let r=0;r<3;r++)for(let c=0;c<5;c++)cells+=`<rect x="${106+c*31}" y="${104+r*32}" width="22" height="22" rx="4" fill="${r==1&&c>1&&c<4?'#ff6f59':'#cfe0d6'}"/>`;
const ART={
law:[`<circle cx="310" cy="50" r="90" fill="#13705c"/><path d="M62 196h240l34 30H100z" fill="#094437"/><path d="M84 176a96 104 0 0 1 192 0z" fill="#ffd24a"/><path d="M226 90a96 104 0 0 1 50 86h-44c0-34-2-62-6-86z" fill="#e0ac1c"/><rect x="156" y="58" width="48" height="118" rx="14" fill="#fff"/><rect x="58" y="170" width="244" height="30" rx="15" fill="#ffd24a"/><path d="M226 170h61a15 15 0 0 1 0 30h-61z" fill="#e0ac1c"/>`,`<circle cx="310" cy="50" r="90" fill="#13705c"/><path d="M96 212h178l40 28H130z" fill="#094437"/><rect x="88" y="42" width="184" height="172" rx="16" fill="#fff"/><path d="M88 86V58a16 16 0 0 1 16-16h152a16 16 0 0 1 16 16v28z" fill="#ffd24a"/><path d="M130 28v28M230 28v28" stroke="#083a2f" stroke-width="9" stroke-linecap="round"/>${cells}`],
tech:[`<circle cx="60" cy="210" r="110" fill="#ffc21a"/><path d="M120 212h140l34 28H150z" fill="#dc9d00"/>${[0,1,2,3,4].map(i=>`<path d="M${122+i*29} 22v196M82 ${62+i*29}h196" stroke="#8a6a00" stroke-width="9" stroke-linecap="round"/>`).join("")}<rect x="98" y="38" width="164" height="164" rx="14" fill="#16181c"/><rect x="122" y="62" width="52" height="116" rx="6" fill="#e8452c"/><rect x="186" y="62" width="52" height="52" rx="6" fill="#8ccdf0"/><rect x="186" y="126" width="52" height="52" rx="6" fill="#8ccdf0"/>`],
market:[`<circle cx="70" cy="50" r="100" fill="#ff917d"/><path d="M84 224l40-190h120v206H84z" fill="#e25b44"/><g transform="rotate(-7 160 130)"><rect x="82" y="26" width="150" height="206" rx="12" fill="#fff"/><circle cx="118" cy="66" r="20" fill="#1f3c88"/><path d="M150 56h60M150 76h42M100 110h112M100 132h112M100 154h80M100 176h96" stroke="#c9cfdd" stroke-width="9" stroke-linecap="round"/></g><path d="M258 178l46 48" stroke="#16181c" stroke-width="20" stroke-linecap="round"/><circle cx="226" cy="144" r="48" fill="#bfe3f5" stroke="#16181c" stroke-width="11"/><path d="M204 144l16 17 30-34" fill="none" stroke="#1f3c88" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`],
pay:[`<circle cx="50" cy="210" r="110" fill="#ffc21a"/><path d="M92 208h190l34 32H120z" fill="#dc9d00"/><rect x="84" y="104" width="192" height="108" rx="10" fill="#e8452c"/><path d="M180 104h96v108h-96z" fill="#cf3820"/><rect x="72" y="78" width="216" height="38" rx="8" fill="#f4573d"/><path d="M164 78h32v134h-32z" fill="#fff"/><path d="M180 78C130 84 104 56 122 36s52 8 58 42c6-34 40-62 58-42s-8 48-58 42z" fill="none" stroke="#fff" stroke-width="13" stroke-linejoin="round"/>`],
ai:[`<circle cx="60" cy="70" r="90" fill="#fac8d6"/><path d="M-900 206h2160v34H-900z" fill="#d4487f"/><path d="M180 60V26" stroke="#3a1026" stroke-width="8"/><circle cx="180" cy="22" r="12" fill="#ffd24a"/><rect x="96" y="58" width="168" height="124" rx="26" fill="#fff"/><path d="M226 58h12a26 26 0 0 1 26 26v72a26 26 0 0 1-26 26h-12z" fill="#fbe3ea"/><circle cx="146" cy="112" r="15" fill="#3a1026"/><circle cx="214" cy="112" r="15" fill="#3a1026"/><path d="M150 148q30 20 60 0" fill="none" stroke="#a3245a" stroke-width="9" stroke-linecap="round"/><path d="M120 206a60 34 0 0 1 120 0z" fill="#a3245a"/>`,`<circle cx="60" cy="70" r="90" fill="#fac8d6"/><path d="M40 240v-44h70v-42h70v-42h70V70h1010v170z" fill="#a3245a"/><path d="M40 196h70v10H40zM110 154h70v10h-70zM180 112h70v10h-70zM250 70h1010v10H250z" fill="#d4487f"/><path d="M282 70V14" stroke="#3a1026" stroke-width="7" stroke-linecap="round"/><path d="M285 14l40 14-40 14z" fill="#ffd24a"/><circle cx="142" cy="66" r="17" fill="#3a1026"/><path d="M140 90l-4 34M136 124l-14 26M136 124l24 6 4 22M140 96l28 12M138 96l-22 16" fill="none" stroke="#3a1026" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`],
er:[`<circle cx="300" cy="56" r="80" fill="#a9dbf6"/><path d="M-900 204h2160v36H-900z" fill="#4a9ccb"/><path d="M70 96h30v110H70z" fill="#c93a24"/><path d="M60 206v-66l62-38v38l62-38v38l62-38v104z" fill="#fff"/><path d="M212 102l34 0v104h-34z" fill="#dcebf3"/><path d="M84 156h30v24H84zM138 156h30v24h-30z" fill="#ffd24a"/><circle cx="262" cy="150" r="54" fill="#fff" stroke="#10243a" stroke-width="11"/><path d="M262 118v34l24 14" fill="none" stroke="#e8452c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M84 82c-14-16 14-24 0-44" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`]};
const SHORT={law:'法令',tech:'科技',market:'人力',pay:'薪酬',ai:'AI',er:'員工關係'};
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const link=u=>/^https:\/\//.test(u)?esc(u):'#';
const day=s=>{const [,m,d]=s.split('-').map(Number);return `${m}/${d}`};
const deck=$('deck');let cards=[],areas=[],cur=0;

function card(k,i){
 const pics=ART[k.area],pic=pics[cards.slice(0,i).filter(x=>x.area===k.area).length%pics.length];
 const size=k.title.length>45?'xl':k.title.length>26?'l':'';
 const title=esc(k.title).split('，').map((x,n,l)=>`<span>${x}${n<l.length-1?'，':''}</span>`).join('');
 return `<article class="${k.area}" aria-label="第 ${i+1} 張，共 ${cards.length} 張"><svg viewBox="0 0 360 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${pic}</svg><div class="txt"><span class="tag">${esc(k.area_name)}${k.region?`<i>${k.region==='global'?`全球・${esc(k.country)}`:'在地'}</i>`:''}</span><h2 class="${size}">${title}</h2><p>${esc(k.summary)}</p><p class="v">AI 摘要，請以原文為準${k.original?`<br><span lang="${esc(k.lang||'en')}">${esc(k.original)}</span>`:''}</p></div><div class="act"><a class="src" href="${link(k.url)}" target="_blank" rel="noopener noreferrer">${esc(k.source)} ${day(k.published)}</a><button class="share" aria-label="分享這則新聞"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8"/></svg></button></div></article>`}

let toastTimer;
function toast(text){$('toast').textContent=text;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',2500)}
// 分享原文連結，因為圖卡在下一期就會換掉
async function share(k){
 if(navigator.share){
  try{return await navigator.share({text:k.title,url:k.url})}
  catch(e){if(e.name==='AbortError')return}} // 使用者自己取消
 try{await navigator.clipboard.writeText(`${k.title}\n${k.url}`);toast('已複製標題和連結')}
 catch{toast('無法分享，請點來源開啟原文')}}

function mark(){
 const m=deck.scrollLeft+deck.clientWidth/2;let best=1e9;
 [...deck.children].forEach((a,i)=>{const d=Math.abs(a.offsetLeft-deck.offsetLeft+a.offsetWidth/2-m);if(d<best){best=d;cur=i}});
 $('pos').textContent=`${cur+1} / ${cards.length}`;
 [...$('chips').children].forEach((b,i)=>{if(areas[i]===cards[cur].area){b.setAttribute('aria-current','true');$('chips').scrollLeft=b.offsetLeft-$('chips').offsetLeft-60}else b.removeAttribute('aria-current')});
 $('prev').disabled=cur===0;$('fwd').disabled=cur===cards.length-1}
function go(i){const a=deck.children[Math.max(0,Math.min(cards.length-1,i))];deck.scrollTo({left:a.offsetLeft-deck.offsetLeft-(deck.clientWidth-a.offsetWidth)/2})}
function message(text){deck.innerHTML=`<p id="empty">${esc(text)}</p>`;$('nav').hidden=true}

function show(data){
 cards=data.cards.filter(k=>ART[k.area]);
 if(!cards.length)return message('目前沒有圖卡。');
 areas=[...new Set(cards.map(k=>k.area))];
 const d=new Date(data.date+'T00:00:00');
 $('date').textContent=`${d.getMonth()+1}月${d.getDate()}日星期${'日一二三四五六'[d.getDay()]}更新`;
 deck.innerHTML=cards.map(card).join('');
 $('chips').innerHTML=areas.map(a=>`<button class="${a}" aria-label="${esc(cards.find(k=>k.area===a).area_name)}">${SHORT[a]}</button>`).join('');
 $('nav').hidden=false;mark()}

$('chips').onclick=e=>{const b=e.target.closest('button');if(b)go(cards.findIndex(k=>k.area===areas[[...$('chips').children].indexOf(b)]))};
deck.addEventListener('scroll',()=>cards.length&&mark(),{passive:true});
addEventListener('resize',()=>cards.length&&mark());
deck.addEventListener('click',e=>{const b=e.target.closest('.share');if(b)share(cards[[...deck.children].indexOf(b.closest('article'))])});
$('prev').onclick=()=>go(cur-1);$('fwd').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(!cards.length||document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}});
$('sub').onclick=()=>$('how').showModal();$('ok').onclick=()=>$('how').close();
$('bell').onclick=()=>$('remind').showModal();$('remindok').onclick=()=>$('remind').close();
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
