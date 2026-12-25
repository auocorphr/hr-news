// 節慶角色，依台灣今天的日期顯示：每天第一次打開時滿版開場，點了互動完才消失，標題旁邊的小圖可以再看一次。
// 農曆由瀏覽器換算，不用每年改日期
// 每個角色共用同一種表情：x、y 是臉的中心，gap 是眼睛到中心的距離
const face=(x,y,gap=5,smile='#5a3a32')=>`<g class="eyes" fill="#3d2f2a"><ellipse cx="${x-gap}" cy="${y}" rx="1.7" ry="2.1"/><ellipse cx="${x+gap}" cy="${y}" rx="1.7" ry="2.1"/></g><g fill="#fff"><circle cx="${x-gap+.6}" cy="${y-.8}" r=".6"/><circle cx="${x+gap+.6}" cy="${y-.8}" r=".6"/></g><g fill="#f08a80" opacity=".65"><ellipse cx="${x-gap-3}" cy="${y+3.4}" rx="2.1" ry="1.4"/><ellipse cx="${x+gap+3}" cy="${y+3.4}" rx="2.1" ry="1.4"/></g><path d="M${x-2} ${y+2.6}q2 2.4 4 0" fill="none" stroke="${smile}" stroke-width="1.3" stroke-linecap="round"/>`;
// 每個節日：[名稱, 點了說的話, 飛出來的小圖, 角色]，滿版的底色在 style.css 的 #party
const DECOR={
xmas:['聖誕節','聖誕快樂！','🎁❄️⭐','<path d="M9 24C10 9 20 3 29 4c7 1 12 6 14 14l-5 1c0 2 1 4 1 6z" fill="#d8433b"/><path d="M31 5c5 2 9 7 11 13l-5 1c0-6-2-11-6-14z" fill="#b8322f"/><circle cx="42" cy="20" r="4.2" fill="#fff" stroke="#eadfd4" stroke-width=".8"/><path d="M9 27c0 13 6 19 15 19s15-6 15-19z" fill="#fff" stroke="#eadfd4" stroke-width=".8"/><path d="M12 25h24v5c0 5-5 8-12 8s-12-3-12-8z" fill="#fbd3b6"/><rect x="6" y="20" width="36" height="7.5" rx="3.75" fill="#fff" stroke="#eadfd4" stroke-width=".8"/>'+face(24,30.5,5.5,'none')+'<path d="M24 36c-3-3-8-2-10 2 4 1 8 1 10-1 2 2 6 2 10 1-2-4-7-5-10-2z" fill="#fff" stroke="#eadfd4" stroke-width=".8"/><circle cx="24" cy="34.2" r="2" fill="#ee7f6d"/>'],
newyear:['元旦','新年快樂！','🎆🎇✨','<g stroke-width="2" stroke-linecap="round" fill="none"><path d="M7 6v3M7 15v3M1 12h3M10 12h3M3 8l2 2M9 14l2 2M11 8 9 10M5 14l-2 2" stroke="#ef7b6c"/><path d="M41 4v3M41 13v3M35 10h3M44 10h3M37 6l2 2M43 12l2 2M45 6l-2 2M39 12l-2 2" stroke="#5b9fd6"/><path d="M5 27v2M5 34v2M1 31.500h2M7 31.500h2M43 25v2M43 32v2M39 29.500h2M45 29.500h2" stroke="#f2b23c"/></g><path d="M24 1v8" stroke="#3f8f8a" stroke-width="2" stroke-linecap="round"/><path d="M20.5 13 21.5 8h5l1 5z" fill="#3f8f8a"/><path d="M18.1 20.0h11.8l1.6-6.600h-15.0z" fill="#5fb3a8"/><path d="M15.9 13.0h16.2" stroke="#ffd76a" stroke-width="1.5" stroke-linecap="round"/><path d="M14.6 27.0h18.8l1.6-6.600h-22z" fill="#6cc0b3"/><path d="M12.4 20.0h23.2" stroke="#ffd76a" stroke-width="1.5" stroke-linecap="round"/><path d="M14.6 27h18.800l1.6 0-1.6 8H14.600L13 27z" fill="#6cc0b3"/><path d="M13 34.800h22" stroke="#ffd76a" stroke-width="1.5" stroke-linecap="round"/><path d="M15.5 35.600h17l3 11.400h-23z" fill="#3f8f8a"/><path d="M21 47v-5a3 3 0 0 1 6 0v5z" fill="#ffe9a8"/>'+face(24,26.5,4.8)],
spring:['農曆春節','恭喜發財，新年快樂！','🧧🍊✨','<circle cx="10" cy="15" r="6" fill="#f3b63f"/><circle cx="38" cy="15" r="6" fill="#f3b63f"/><circle cx="10" cy="15" r="3" fill="#d8433b"/><circle cx="38" cy="15" r="3" fill="#d8433b"/><path d="M24 8c12 0 18 7 18 17s-7 19-18 19S6 35 6 25 12 8 24 8z" fill="#d8433b"/><path d="M12 13c2-6 7-5 8-2 1-5 7-5 8 0 1-3 6-4 8 2-6 5-18 5-24 0z" fill="#fff1cf"/><circle cx="24" cy="7" r="4" fill="#f3b63f"/><circle cx="16.5" cy="22" r="5.5" fill="#fff"/><circle cx="31.5" cy="22" r="5.5" fill="#fff"/><g class="eyes" fill="#3d2f2a"><circle cx="17.5" cy="22.5" r="3"/><circle cx="30.5" cy="22.5" r="3"/></g><g fill="#fff"><circle cx="18.5" cy="21.3" r="1"/><circle cx="31.5" cy="21.3" r="1"/></g><ellipse cx="24" cy="28.5" rx="3.2" ry="2.3" fill="#f3b63f"/><path d="M12 32c4 3 20 3 24 0-1 7-6 9-12 9s-11-2-12-9z" fill="#fff1cf"/><path d="M16 34.500c4 1.5 12 1.5 16 0-1 3-4 4-8 4s-7-1-8-4z" fill="#8f2a2a"/>'],
lantern:['元宵節','元宵節快樂，團團圓圓！','🏮✨🌕','<g stroke="#d9c7bd" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M14 7c-2-2 2-3 0-5M24 6c-2-2 2-3 0-5M34 7c-2-2 2-3 0-5"/></g><circle cx="15" cy="21" r="10" fill="#fff6ea" stroke="#ecdccb"/><circle cx="33.5" cy="21" r="10" fill="#f6b7bd" stroke="#e59ea6"/>'+face(15,20,3.6)+face(33.5,20,3.6)+'<path d="M3 28h42c0 11-8 17-21 17S3 39 3 28z" fill="#4f8a86"/><path d="M3 28h42l-.5 4h-41z" fill="#78aeaa"/><path d="M19 39c0-3 5-4 5 0 0-4 5-3 5 0 0 2-3 3-5 4-2-1-5-2-5-4z" fill="#ffe3b0"/>'],
children:['兒童節','兒童節快樂，今天也當一下小孩！','🎈🍭⭐','<path d="M39 21c-1 8-3 12-6 17" fill="none" stroke="#b98d6a" stroke-width="1.3"/><ellipse cx="39" cy="12" rx="8" ry="9.5" fill="#ef7b6c"/><path d="m39 20-2 3h4z" fill="#ef7b6c"/><ellipse cx="36.5" cy="8.5" rx="1.6" ry="2.6" fill="#ffc9bf"/><circle cx="9.5" cy="18" r="5" fill="#b9805a"/><circle cx="28" cy="18" r="5" fill="#b9805a"/><circle cx="9.5" cy="18" r="2.5" fill="#f3c9a0"/><circle cx="28" cy="18" r="2.5" fill="#f3c9a0"/><path d="M8 47c0-8 4-11 11-11s11 3 11 11z" fill="#5b9fb8"/><circle cx="19" cy="28" r="13" fill="#c99268"/><ellipse cx="19" cy="32" rx="5.5" ry="4.3" fill="#f7dcbd"/>'+face(19,27.5,5.5)+'<ellipse cx="19" cy="29.5" rx="1.7" ry="1.2" fill="#5a3a32"/>'],
labour:['勞動節','大家辛苦了，勞動節快樂！','☕💪⭐','<ellipse cx="17" cy="45.5" rx="4.5" ry="2" fill="#ee8f3c"/><ellipse cx="31" cy="45.5" rx="4.5" ry="2" fill="#ee8f3c"/><ellipse cx="24" cy="30" rx="16" ry="15.5" fill="#ffd75e"/><path d="M8 29c-5 2-5 7-2 9 3-1 4-3 4-6zM40 29c5 2 5 7 2 9-3-1-4-3-4-6z" fill="#f6bf3c"/><path d="M10 19a14 15 0 0 1 28 0z" fill="#ef8a4c"/><path d="M20.5 5a3.5 3 0 0 1 7 0v11h-7z" fill="#ffb27c"/><rect x="6" y="17" width="36" height="5" rx="2.5" fill="#d96f34"/>'+face(24,28,6.5,'none')+'<path d="m24 29.5 3.5 2.200L24 34.500l-3.5-2.800z" fill="#ee8f3c"/>'],
mother:['母親節','媽媽，謝謝您！母親節快樂！','💐💗🌸','<path d="M24 31v15M24 43c-7 0-10-3-11-8 6 0 10 2 11 8zM24 41c6 0 9-3 10-8-6 0-9 2-10 8z" fill="#74a869" stroke="#5f9255" stroke-width="1.6" stroke-linejoin="round"/><g fill="#ee7f97"><circle cx="24" cy="8" r="7"/><circle cx="34" cy="13" r="7"/><circle cx="35" cy="23" r="7"/><circle cx="24" cy="29" r="7"/><circle cx="13" cy="23" r="7"/><circle cx="14" cy="13" r="7"/></g><circle cx="24" cy="18.5" r="11.5" fill="#ffc2cd"/>'+face(24,17.5,4.8)],
dragon:['端午節','端午安康！','🎋🐉✨','<path d="M24 3c4 0 6 3 9 8l11 22c3 6 0 11-6 11H10c-6 0-9-5-6-11l11-22c3-5 5-8 9-8z" fill="#7ea653"/><path d="M24 3c4 0 6 3 9 8l4 8c-9-3-17-3-26 0l4-8c3-5 5-8 9-8z" fill="#fff4df"/><path d="M11 19c9-3 17-3 26 0l-13 6z" fill="#5f8a3d"/><path d="M4 33c12 5 28 5 40 0" fill="none" stroke="#e36a55" stroke-width="2.6"/><path d="M24 36.500c-6-4-9 3 0 0 9 3 6-4 0 0zM24 37l-3 6M24 37l3 6" fill="none" stroke="#e36a55" stroke-width="2" stroke-linecap="round"/>'+face(24,27,6)],
father:['父親節','爸爸，辛苦了！父親節快樂！','👔☕💙','<path d="M7 47c0-7 7-9 17-9s17 2 17 9z" fill="#4f7ea3"/><path d="m19 38 5 4 5-4-2 9h-6z" fill="#fff"/><path d="m24 40 3 2-1.5 5h-3L21 42z" fill="#e36a55"/><circle cx="9" cy="24" r="3.5" fill="#f5c3a0"/><circle cx="39" cy="24" r="3.5" fill="#f5c3a0"/><circle cx="24" cy="23" r="15.5" fill="#fbd3b6"/><path d="M8.5 20C8 8 16 3 25 3c10 0 15 7 14.5 17-3-3-4-6-5-8-7 3-17 3-22 0-1 3-2 5-4 8z" fill="#5c4438"/>'+face(24,23,6,'none')+'<g fill="none" stroke="#3d2f2a" stroke-width="1.3"><circle cx="18" cy="23" r="4.3"/><circle cx="30" cy="23" r="4.3"/><path d="M22.3 22.500q1.7-1 3.4 0"/></g><path d="M24 30c-2-2-6-1-8 2 3 1.5 6 1 8-.5 2 1.5 5 2 8 .5-2-3-6-4-8-2z" fill="#5c4438"/>'],
teacher:['教師節','謝謝老師！教師節快樂！','📚✏️⭐','<path d="M8 20c0-8 7-11 16-11s16 3 16 11v11c0 9-6 15-16 15S8 40 8 31z" fill="#a9785a"/><path d="M8 24c-4 5-4 11 1 15zM40 24c4 5 4 11-1 15z" fill="#8c5f46"/><ellipse cx="24" cy="37" rx="9" ry="8" fill="#f4dcbc"/><path d="m18 35 2 2 2-2M23 35l2 2 2-2M20 40l2 2 2-2M25 40l2 2 2-2" fill="none" stroke="#c79a75" stroke-width="1.2"/><circle cx="17" cy="23" r="7" fill="#fff4df"/><circle cx="31" cy="23" r="7" fill="#fff4df"/><g class="eyes" fill="#3d2f2a"><circle cx="18" cy="23.5" r="3.3"/><circle cx="30" cy="23.5" r="3.3"/></g><g fill="#fff"><circle cx="19" cy="22.3" r="1.1"/><circle cx="31" cy="22.3" r="1.1"/></g><path d="m24 25.5 2.5 2-2.5 3.5-2.5-3.500z" fill="#f2a93b"/><path d="M24 2 44 9l-20 7L4 9z" fill="#46607a"/><path d="M40 10v8" stroke="#f2b64a" stroke-width="1.8"/><circle cx="40" cy="19" r="2.2" fill="#f2b64a"/>'],
moon:['中秋節','中秋節快樂，月圓人團圓！','🥮🌕✨','<circle cx="24" cy="24" r="22.5" fill="#ffd978"/><g fill="#f3c04f"><circle cx="39" cy="17" r="3"/><circle cx="7.5" cy="19" r="2.3"/><circle cx="41" cy="27" r="1.8"/></g><path d="M18 20C12 13 12 2 16 2s6 8 6 16zM30 20c6-7 6-18 2-18s-6 8-6 16z" fill="#fff"/><path d="M17.5 16c-2.5-4-3-10-1.5-10s2.5 5 3 10zM30.5 16c2.5-4 3-10 1.5-10s-2.5 5-3 10z" fill="#f7b3b3"/><path d="M12 42c1-6 5-9 12-9s11 3 12 9a22.5 22.5 0 0 1-24 0z" fill="#fff"/><ellipse cx="24" cy="27" rx="13" ry="11" fill="#fff"/>'+face(24,26.5,5.5)+'<rect x="17" y="35.5" width="14" height="7.5" rx="3" fill="#c98343"/><path d="M20 37.500v3.500M24 37.500v3.500M28 37.500v3.5" stroke="#e8b06c" stroke-width="1.5" stroke-linecap="round"/><circle cx="16.5" cy="39" r="2.6" fill="#fff" stroke="#f0e2d0" stroke-width=".7"/><circle cx="31.5" cy="39" r="2.6" fill="#fff" stroke="#f0e2d0" stroke-width=".7"/>'],
national:['國慶日','國慶快樂！','🎆🎇🎉','<circle cx="11" cy="12" r="6.5" fill="#3f3a3c"/><circle cx="37" cy="12" r="6.5" fill="#3f3a3c"/><circle cx="11" cy="12" r="3.2" fill="#8a6f68"/><circle cx="37" cy="12" r="3.2" fill="#8a6f68"/><path d="M7 47c0-9 6-13 17-13s17 4 17 13z" fill="#3f3a3c"/><path d="m13 38 11 7 11-7-2 6-9 4-9-4z" fill="#ffe9a8"/><ellipse cx="24" cy="22" rx="17.5" ry="15" fill="#4a4446"/><ellipse cx="24" cy="27" rx="7.5" ry="5.5" fill="#e9d3bd"/><g class="eyes" fill="#fff"><circle cx="16" cy="20" r="2.7"/><circle cx="32" cy="20" r="2.7"/></g><g fill="#241d1c"><circle cx="16.4" cy="20.3" r="1.7"/><circle cx="31.6" cy="20.3" r="1.7"/></g><g fill="#f08a80" opacity=".8"><ellipse cx="12" cy="25" rx="2.4" ry="1.5"/><ellipse cx="36" cy="25" rx="2.4" ry="1.5"/></g><ellipse cx="24" cy="24.8" rx="2.5" ry="1.7" fill="#3d2f2a"/><path d="M21.5 28.300q2.5 2.6 5 0" fill="none" stroke="#5a3a32" stroke-width="1.3" stroke-linecap="round"/>']};
// 國曆和農曆的顯示期間 [節日, 開始, 結束]，用 月*100+日 表示。連假大家不一定看，所以提前幾天開始
const SOLAR=[['xmas',1218,1225],['newyear',1231,1231],['newyear',101,101],['children',401,404],['labour',428,501],['father',805,808],['teacher',925,928],['national',1007,1010]];
const LUNAR=[['spring',1224,1230],['spring',101,105],['lantern',112,115],['dragon',502,505],['moon',812,815]];
function holiday(now=new Date()){
 const read=calendar=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-'+calendar,{timeZone:'Asia/Taipei',year:'numeric',month:'numeric',day:'numeric',weekday:'short'}).formatToParts(now).map(x=>[x.type,x.value]));
  return {leap:/\D/.test(p.month),md:parseInt(p.month)*100+parseInt(p.day),d:+p.day,m:parseInt(p.month),w:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday)}};
 const hit=(list,md)=>list.find(([,from,to])=>md>=from&&md<=to)?.[0];
 const lunar=read('chinese'),solar=read('gregory');
 const sunday=solar.d+(7-solar.w)%7; // 這個星期天；母親節是五月第二個星期天
 return (!lunar.leap&&hit(LUNAR,lunar.md))||(solar.m===5&&sunday>=8&&sunday<=14&&sunday-solar.d<=3&&'mother')||hit(SOLAR,solar.md)||''}
// 只是裝飾，瀏覽器不支援農曆時就不顯示，不能影響看新聞
const decor=document.getElementById('decor');
// 網址加上 ?holiday=newyear 這類參數可以先看某個節日，不受日期和一天一次限制
const preview=new URLSearchParams(location.search).get('holiday'),trying=Object.hasOwn(DECOR,preview||'');
function decorate(){
 let name='';try{name=trying?preview:holiday()}catch{}
 if(decor.dataset.name===name)return;
 decor.dataset.name=name;decor.hidden=!name;
 if(!name)return;
 decor.setAttribute('aria-label',DECOR[name][0]+'，點一下有驚喜');
 decor.innerHTML=`<svg viewBox="0 0 48 48" aria-hidden="true">${DECOR[name][3]}</svg>`}
const party=document.getElementById('party'),part=id=>document.getElementById('party'+id);
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
// 台灣今天的日期；十二月底的元旦開場是預告明年
function today(){const [y,m,d]=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).split('-');return {day:y+m+d,year:m==='12'?+y+1:+y}}
// 有整幕動畫的節日：[準備時的提示, 按鈕說明, 播放時的提示, 開始]
const SCENES={newyear:['點一下 101，開始倒數','開始倒數，放煙火','點天空，再放一朵煙火',()=>fireworks(part('art'),today().year,()=>party.close())],
xmas:['點一下，出發送禮物','聖誕老公公出發送禮物','點天空，撒一把星星',()=>sleigh(part('sky'),part('art'),()=>party.close())]};
let scene,ending;
function openParty(){
 const name=decor.dataset.name,[title,,bits,art]=DECOR[name],big=!calm()&&(name!=='newyear'||fireworks.works())&&SCENES[name];
 party.dataset.name=name;party.className=big?'night':'';
 part('name').textContent=title;part('art').innerHTML=big?'':`<svg viewBox="0 0 48 48" aria-hidden="true">${art}</svg>`;
 part('hint').textContent=big?big[0]:'點我一下';
 part('hit').setAttribute('aria-label',big?big[1]:title+'，點一下看驚喜');
 part('bits').textContent='';
 if(!big)for(let i=0;i<12;i++)addBit(bits,i,{left:3+i*.618%1*88+'%',top:3+i*7.6+'%','--wait':-i*.7+'s'});
 party.showModal();party.focus({preventScroll:true});
 if(big)scene=big[3]()}
function addBit(bits,i,style){
 const icons=[...new Intl.Segmenter('zh',{granularity:'grapheme'}).segment(bits)].map(s=>s.segment),bit=document.createElement('span');
 bit.textContent=icons[i%icons.length];for(const [k,v] of Object.entries(style))bit.style.setProperty(k,v);
 part('bits').append(bit);return bit}
// 點角色：跳起來、撒小圖、說祝福，看完自己關
function play(e){
 if(scene){part('hint').textContent=SCENES[party.dataset.name][2];scene.tap(e.clientX,e.clientY);return}
 const [,words,bits]=DECOR[party.dataset.name];
 part('name').textContent=words;part('hint').textContent='';
 if(!calm()){
  const box=part('art').getBoundingClientRect();
  for(let i=0;i<30;i++){const angle=i/30*Math.PI*2,far=(.55+Math.random()*.6)*Math.max(innerWidth,innerHeight)*.55;
   const bit=addBit(bits,i,{left:box.left+box.width/2+'px',top:box.top+box.height/2+'px','--x':Math.cos(angle)*far+'px','--y':Math.sin(angle)*far+'px','--turn':(Math.random()*360-180)+'deg'});
   bit.className='fly';setTimeout(()=>bit.remove(),1900)}
  party.classList.add('hop')}
 if(!ending)ending=setTimeout(()=>{party.classList.add('bye');ending=setTimeout(()=>party.close(),500)},2600)}
// 一台設備一天只自動出現一次；存不了紀錄就不出現，免得每次都擋住新聞
function greet(){
 if(!decor.dataset.name||party.open||document.querySelector('dialog[open]'))return;
 if(trying)return openParty();
 const {day}=today();
 try{if(localStorage.getItem('opening')===day)return;localStorage.setItem('opening',day);if(localStorage.getItem('opening')!==day)return}catch{return}
 openParty()}
if(decor&&party){
 decorate();decor.onclick=openParty;part('hit').onclick=play;part('skip').onclick=()=>party.close();
 party.onclose=()=>{scene?.stop();scene=null;clearTimeout(ending);ending=0;part('bits').textContent='';document.getElementById('deck').focus({preventScroll:true})};
 greet();document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!trying){decorate();greet()}})}
