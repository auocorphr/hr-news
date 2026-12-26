// Windows 電腦：安裝成應用程式、釘選到工作列、登入時自動打開
// 瀏覽器只讓網頁叫出安裝視窗，釘選和自動啟動一定要使用者自己點，所以用示意圖一步一步帶
// 介面文字依 Edge 和 Chrome 的說明文件：support.microsoft.com/zh-tw/edge/install-manage-or-uninstall-apps-in-microsoft-edge、support.google.com/chrome/answer/9658361、learn.microsoft.com/zh-tw/microsoft-edge/progressive-web-apps/ux
{ // 自己的範圍：名稱不能和 app.js 互相蓋掉
const pc=id=>document.getElementById('pc'+id),agent=navigator.userAgent;
const windows=/Windows NT/.test(agent)&&!/Phone|Mobile/.test(agent),browser=/Edg\//.test(agent)?'edge':/OPR\/|Firefox\//.test(agent)?'':/Chrome\//.test(agent)?'chrome':'';
const installed=matchMedia('(display-mode: standalone)').matches;
let prompter=null,done=false;
// ---- 示意圖，每張 260x170
const T=(x,y,s,more='')=>`<text x="${x}" y="${y}" ${more}>${s}</text>`;
const icon=(x,y,s=24)=>`<image href="icon-192.png" x="${x}" y="${y}" width="${s}" height="${s}"/>`;
const hand=(x,y)=>`<g class="tap" transform="translate(${x} ${y})"><circle r="13" fill="#d8433b" opacity=".22"/><path d="M0-2V14l4-4 3 7 3.5-1.5-3-7H13z" fill="#fff" stroke="#262626" stroke-width="1.4" stroke-linejoin="round"/></g>`;
const box=(x,y,w,h)=>`<rect class="mark" x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/>`;
const frame=body=>`<svg viewBox="0 0 260 170" aria-hidden="true"><rect width="260" height="170" rx="12" fill="#dfe7ee"/>${body}</svg>`;
const popup=(y,h,body)=>`<rect x="34" y="${y+2}" width="192" height="${h}" rx="9" fill="#00000022"/><rect x="34" y="${y}" width="192" height="${h}" rx="9" fill="#fff" stroke="#c9d2da"/>${body}`;
const tick=(y,on,s)=>`<rect x="50" y="${y}" width="13" height="13" rx="3" fill="${on?'#0f6cbd':'#fff'}" stroke="${on?'#0f6cbd':'#8a8a8a'}"/>${on?`<path d="m53 ${y+6.5} 3 3 5-6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`:''}${T(71,y+11,s,on?'font-weight="700"':'fill="#666"')}`;
const bar=url=>`<rect x="12" y="12" width="236" height="146" rx="9" fill="#fff" stroke="#c9d2da"/><path d="M12 21a9 9 0 0 1 9-9h218a9 9 0 0 1 9 9v19H12z" fill="#eef2f5"/><rect x="24" y="18" width="188" height="17" rx="8.5" fill="#fff" stroke="#c9d2da"/>${T(34,30.5,url,'font-size="10.5"')}<g fill="#666"><circle cx="226" cy="26.5" r="1.4"/><circle cx="231" cy="26.5" r="1.4"/><circle cx="236" cy="26.5" r="1.4"/></g>`;
// Edge 的應用程式清單，版面照 2026 年 12 月的繁體中文版
const edgeCard=`${T(22,56,'已安裝的應用程式','font-size="10" font-weight="700"')}<rect x="20" y="62" width="220" height="44" rx="6" fill="#fff" stroke="#c9d2da"/>${icon(27,69,30)}${T(65,79,'每日 HR 新聞','font-size="10.5" font-weight="700"')}<g font-size="8.5" fill="#1a5fd0">${T(65,97,'詳細資料')}${T(105,97,'釘選到工作列')}${T(162,97,'釘選到 [開始]')}</g><g fill="#444"><circle cx="221" cy="76" r="1.3"/><circle cx="225.5" cy="76" r="1.3"/><circle cx="230" cy="76" r="1.3"/></g>`;
const edgeList=frame(bar('edge://apps')+box(20,14.5,196,24)+edgeCard+hand(150,30));
const edgePin=frame(bar('edge://apps')+edgeCard+box(101,85,58,18)+hand(146,100));
const edgeMenu=on=>frame(bar('edge://apps')+edgeCard+box(214,68,23,16)+`<rect x="92" y="86" width="148" height="68" rx="6" fill="#fff" stroke="#c9d2da"/><g font-size="10.5">${T(114,101,'建立桌面捷徑')}${T(114,121,'在裝置登入時自動啟動','font-weight="700"')}${T(114,146,'解除安裝')}</g><path d="M96 130.5h140" stroke="#d5dbe0"/><path d="M101 139h8m-6.5 0v7h5v-7m-3.5 0v-1.5h2v1.5" fill="none" stroke="#444"/>${on?'<path d="m101 117 3 3 5.5-6" fill="none" stroke="#262626" stroke-width="1.6"/>':''}${box(95,107,142,20)}`+hand(226,122));
// 已安裝時，網址列右邊有打開應用程式的圖示
const edgeOpen=frame(`<rect x="12" y="12" width="236" height="146" rx="9" fill="#fff" stroke="#c9d2da"/><path d="M12 21a9 9 0 0 1 9-9h218a9 9 0 0 1 9 9v21H12z" fill="#eef2f5"/><rect x="22" y="17" width="196" height="20" rx="10" fill="#fff" stroke="#c9d2da"/><path d="M34 27h96" stroke="#dde3e8" stroke-width="5" stroke-linecap="round"/><path d="M181 22h-4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3M181 27l5-5m-3.5 0h3.5v3.5" fill="none" stroke="#444" stroke-width="1.3"/><path d="m204 21 1.8 3.8 4.2.5-3.1 2.8.8 4.1-3.700-2-3.700 2 .8-4.1-3.1-2.8 4.2-.5z" fill="#444"/>${box(169,16,23,22)}<rect x="66" y="50" width="172" height="84" rx="9" fill="#fff" stroke="#c9d2da"/>${icon(77,62,20)}${T(103,76,'開啟 每日 HR 新聞 應用程式','font-size="10"')}<rect x="77" y="100" width="72" height="23" rx="5" fill="#262322"/>${T(113,115.5,'開啟','fill="#fff" text-anchor="middle"')}<rect x="155" y="100" width="72" height="23" rx="5" fill="#fff" stroke="#d5dbe0"/>${T(191,115.5,'現在不要','text-anchor="middle"')}`+hand(132,116));
const chromeMenu=on=>frame(bar('chrome://apps')+icon(34,54,34)+T(51,103,'HR 新聞','text-anchor="middle" font-size="10.5"')+`<rect x="74" y="66" width="164" height="76" rx="7" fill="#fff" stroke="#c9d2da"/>${T(86,86,'以視窗開啟','fill="#666"')}${T(98,109,'當你登入時啟動應用程式','font-weight="700" font-size="11"')}${on?'<path d="m84 105 3.5 3.5 6-7" fill="none" stroke="#0f6cbd" stroke-width="2"/>':''}${T(86,131,'解除安裝','fill="#666"')}${box(78,94,156,23)}`+hand(204,112));
const PICS={
 install:frame(popup(26,112,icon(50,42,30)+T(90,54,'安裝應用程式','font-weight="700" font-size="13"')+T(90,71,'每日 HR 新聞','fill="#666"')+`<rect x="50" y="96" width="76" height="27" rx="5" fill="#0f6cbd"/>${T(88,114,'安裝','fill="#fff" font-weight="700" text-anchor="middle"')}<rect x="134" y="96" width="76" height="27" rx="5" fill="#fff" stroke="#b5bec6"/>${T(172,114,'現在不要','text-anchor="middle"')}`)+hand(108,116)),
 allow:frame(popup(10,150,icon(50,20,20)+T(77,35,'應用程式已安裝','font-weight="700" font-size="13"')+tick(50,1,'釘選到工作列')+tick(70,0,'釘選到開始畫面')+tick(90,0,'建立桌面捷徑')+tick(110,1,'在裝置登入時自動啟動')+box(44,45,172,23)+box(44,105,172,23)+`<rect x="50" y="133" width="76" height="21" rx="5" fill="#0f6cbd"/>${T(88,148,'允許','fill="#fff" font-weight="700" text-anchor="middle"')}`)+hand(112,146)),
 done:frame(`<rect x="0" y="0" width="260" height="132" fill="#9db9d6" clip-path="inset(0 round 12px 12px 0 0)"/><rect x="48" y="16" width="164" height="98" rx="7" fill="#fff"/>${icon(56,21,11)}${T(71,30,'每日 HR 新聞','font-size="9"')}<path d="M192 23l5 5m0-5-5 5" stroke="#444"/><rect x="58" y="42" width="66" height="62" rx="8" fill="#33756C"/><rect x="130" y="42" width="66" height="62" rx="8" fill="#6B7636"/><g fill="#fff"><path d="M66 52h40v5H66zM66 61h32v5H66zM138 52h40v5h-40zM138 61h26v5h-26z"/><path d="M66 76h46v2H66zM66 82h40v2H66zM138 76h46v2h-46zM138 82h36v2h-36z" opacity=".7"/></g><path d="M0 132h260v26a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#20242a"/><g fill="#4cc2ff"><path d="M78 143h7v7h-7zM87 143h7v7h-7zM78 152h7v7h-7zM87 152h7v7h-7z"/></g><rect x="106" y="143" width="16" height="16" rx="3" fill="#ffd05c"/>${icon(134,142,18)}<path d="M138 164h10" stroke="#4cc2ff" stroke-width="2.5" stroke-linecap="round"/><circle cx="173" cy="151" r="8" fill="#3aa0d8"/>${box(127,136,32,31)}`),
 address:url=>frame(bar(url)+box(20,14.5,196,24)+icon(30,56,30)+T(70,75,'每日 HR 新聞','font-weight="700"')+'<path d="M30 104h180M30 120h140M30 136h160" stroke="#dde3e8" stroke-width="7" stroke-linecap="round"/>'+hand(150,30)),
 list:edgeList,menu:edgeMenu(true),edgepin:edgePin,open:edgeOpen,
 pin:frame(`<path d="M0 132h260v26a12 12 0 0 1-12 12H12a12 12 0 0 1-12-12z" fill="#20242a"/><g fill="#4cc2ff"><path d="M78 143h7v7h-7zM87 143h7v7h-7zM78 152h7v7h-7zM87 152h7v7h-7z"/></g>${icon(134,142,18)}<rect x="70" y="26" width="146" height="96" rx="8" fill="#fff" stroke="#c9d2da"/>${icon(82,38,14)}${T(103,50,'每日 HR 新聞')}${T(103,78,'釘選到工作列','font-weight="700"')}${T(103,104,'關閉視窗')}<path d="M86 69h6l-1 5 3 3h-10l3-3zM89 77v6" fill="none" stroke="#444" stroke-width="1.4"/><path d="m85 95 8 8m0-8-8 8" stroke="#444" stroke-width="1.4"/>${box(76,63,134,23)}`+hand(182,76)),
 login:chromeMenu(true),
 menuoff:edgeMenu(false),loginoff:chromeMenu(false)};
// ---- 步驟：[圖, 標題, 說明, 要複製的網址]
const DONE=['done','完成','之後開機登入 Windows，每日 HR 新聞會自己打開，工作列也找得到。'];
const EDGE_ON=[['list','打開應用程式清單','開一個 Edge 分頁，在網址列貼上這個網址。','edge://apps'],['menu','打開自動啟動','在「每日 HR 新聞」右邊按「…」，勾選「在裝置登入時自動啟動」。'],['edgepin','釘選到工作列','在同一格，按名稱下面的「釘選到工作列」。']];
const CHROME_ON=[['pin','釘選到工作列','在工作列的「每日 HR 新聞」圖示按右鍵，選「釘選到工作列」。'],['login','登入時自動打開','開一個 Chrome 分頁，貼上這個網址。在「HR 新聞」圖示按右鍵，勾選登入時啟動。','chrome://apps'],DONE];
const STEPS={
 edge:{no:[['install','按「安裝」','按下面的「開始安裝」，再按 Edge 跳出來的「安裝」。'],['allow','勾選兩項','勾「釘選到工作列」和「在裝置登入時自動啟動」，再按「允許」。'],DONE],yes:EDGE_ON,
  off:[EDGE_ON[0],['menuoff','看有沒有打勾','在「每日 HR 新聞」右邊按「…」。「在裝置登入時自動啟動」有打勾，就是開機會自己彈出；再點一次可以取消。'],['open','取消後自己打開','想看時打開這個網站，按網址列右邊的圖示，再按「開啟」。也可以按工作列圖示。']]},
 chrome:{no:[['install','按「安裝」','按下面的「開始安裝」，再按 Chrome 跳出來的「安裝」。'],...CHROME_ON.slice(0,2)],yes:CHROME_ON,
  off:[['address','打開應用程式清單','開一個 Chrome 分頁，在網址列貼上這個網址。','chrome://apps'],['loginoff','看登入時啟動有沒有打勾','在「HR 新聞」圖示按右鍵。有打勾，就是開機會自己彈出；再點一次可以取消。']]}};
const NAME={edge:'Edge',chrome:'Chrome'},MENU={edge:'Edge 右上角「…」→「更多工具」→「應用程式」→「將本網站安裝為應用程式」',chrome:'Chrome 右上角「⋮」→「投放、儲存與分享」→「將網頁安裝為應用程式」'};
let who=browser||'edge',tab=installed?'yes':'no'; // 預設看自己用的瀏覽器，也可以切換
const show=()=>{
 for(const b of document.querySelectorAll('#pcguide [data-who]'))b.setAttribute('aria-pressed',String(b.dataset.who===who));
 for(const b of document.querySelectorAll('#pcguide [data-tab]'))b.setAttribute('aria-pressed',String(b.dataset.tab===tab));
 pc('steps').innerHTML=STEPS[who][tab].map(([pic,title,text,url],i)=>`<li>${pic==='address'?PICS.address(url):PICS[pic]}<h3><b>${i+1}</b>${title}</h3><p>${text}</p>${url?`<button class="copy" data-url="${url}">複製 ${url}</button>`:''}</li>`).join('');
 ready()}
const ready=()=>{ // 瀏覽器準備好才叫得出安裝視窗；叫不出來就教手動的位置
 const install=tab==='no',same=who===browser;
 pc('go').hidden=!install||!same||done;pc('go').disabled=!prompter;
 pc('manual').hidden=!install||done||(same&&!!prompter);
 pc('manual').textContent=same?`按鈕還不能按？可能是瀏覽器還在準備，或這台電腦已經安裝過，請改看「已經安裝」。也可以自己安裝：${MENU[who]}。`:`要裝在 ${NAME[who]}，請先用 ${NAME[who]} 打開這個網頁，再按「開機自動開啟」。`}
if(windows){
 pc('').hidden=false;document.documentElement.classList.add('pc');
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompter=e;done=false;ready()});
 addEventListener('appinstalled',()=>{prompter=null;done=true;ready();toast(browser==='edge'?'安裝好了，記得勾選兩項再按「允許」':'安裝好了，接著做第 2 步')});
 pc('').onclick=()=>{show();pc('guide').showModal();pc('guide').scrollTop=0};
 pc('guide').onclick=async e=>{
  const b=e.target.closest('button');
  if(e.target===pc('guide')||b===pc('ok')||b===pc('x'))return pc('guide').close(); // 點視窗外面也會關
  if(b?.dataset.who){who=b.dataset.who;show()}
  else if(b?.dataset.tab){tab=b.dataset.tab;show()}
  else if(b?.dataset.url)try{await navigator.clipboard.writeText(b.dataset.url);b.textContent='已複製，貼到網址列'}catch{b.textContent='請自己輸入 '+b.dataset.url}};
 pc('go').onclick=async()=>{const p=prompter;if(!p)return;prompter=null;try{await p.prompt();const {outcome}=await p.userChoice;if(outcome!=='accepted')toast('沒有安裝，需要時可以再試')}catch{}ready()}}
}
