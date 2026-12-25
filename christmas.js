// 聖誕節的滿版開場：雪夜裡的聖誕老公公、麋鹿和雪橇。點一下，老公公跳上雪橇飛過月亮
// 介面和 newyear.js 一樣：畫在 canvas 上，放完呼叫 done
const SLEIGH_ART=`
<defs>
<linearGradient id="xr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f1a24"/><stop offset=".55" stop-color="#cf2f34"/><stop offset="1" stop-color="#ee5a4c"/></linearGradient>
<linearGradient id="xd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9222b"/><stop offset="1" stop-color="#6d121d"/></linearGradient>
<linearGradient id="xf" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b9c6de"/><stop offset=".6" stop-color="#f3f6fc"/><stop offset="1" stop-color="#fff"/></linearGradient>
<linearGradient id="xg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe9a6"/><stop offset=".5" stop-color="#e0a83e"/><stop offset="1" stop-color="#a86d1c"/></linearGradient>
<linearGradient id="xb" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#b98155"/><stop offset=".6" stop-color="#8f5b39"/><stop offset="1" stop-color="#5f3a27"/></linearGradient>
<linearGradient id="xs" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a5a3a"/><stop offset="1" stop-color="#54331f"/></linearGradient>
<radialGradient id="xk" cx=".6" cy=".4" r=".7"><stop offset="0" stop-color="#ffdcc2"/><stop offset="1" stop-color="#e9a987"/></radialGradient>
<radialGradient id="xn"><stop offset="0" stop-color="#ff6a58" stop-opacity=".85"/><stop offset="1" stop-color="#ff4a3c" stop-opacity="0"/></radialGradient>
<radialGradient id="xl"><stop offset="0" stop-color="#ffd27a" stop-opacity=".75"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
<g id="xleg"><path d="M-7-2C-9 16-6 26-5 34L-7 58 1 58 5 34C8 24 9 12 8-2z" fill="url(#xb)"/><path d="M-8 56h10l2 9h-13z" fill="#33221b"/></g>
<g id="xdeer">
 <g class="leg" data-k="0" data-at="22 -66"><use href="#xleg" opacity=".72"/></g><g class="leg" data-k="1" data-at="112 -66"><use href="#xleg" opacity=".72"/></g>
 <path d="M8-104C-2-112-6-104-2-96 2-90 8-92 12-94z" fill="#f1dfc8"/>
 <path d="M6-96C12-114 40-116 70-113 92-111 104-118 112-134L142-128C140-104 136-84 122-68 104-56 76-60 56-60 34-58 14-60 8-74 5-82 4-90 6-96z" fill="url(#xb)"/>
 <path d="M52-60C76-60 104-56 122-68 128-76 132-84 135-94 120-74 92-68 52-60z" fill="#efd9bd" opacity=".55"/>
 <path d="M108-126C100-140 104-160 116-172L146-160C146-146 144-134 140-120z" fill="url(#xb)"/>
 <path d="M112-122C116-108 130-104 141-114L143-124C132-116 122-118 114-130z" fill="#c22c33"/><g fill="url(#xg)"><circle cx="119" cy="-113" r="4"/><circle cx="130" cy="-109" r="4.5"/><circle cx="140" cy="-114" r="4"/></g>
 <path d="M62-114C60-96 62-76 66-60L76-60C72-78 72-98 74-113z" fill="#c22c33"/><path d="M68-90 138-116" stroke="#7d1a22" stroke-width="3.5"/><circle cx="69" cy="-88" r="4.5" fill="url(#xg)"/>
 <g class="leg" data-k="2" data-at="32 -64"><use href="#xleg"/></g><g class="leg" data-k="3" data-at="120 -66"><use href="#xleg"/></g>
 <g class="nod" data-at="126 -156">
  <g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#8d6a49" stroke-width="5"><path d="M124-190C120-208 110-220 112-238M121-206C112-210 104-210 98-218M114-222C106-226 104-232 104-240"/></g><g stroke="#d9b98d" stroke-width="5.5"><path d="M134-190C138-208 134-224 144-242M136-206C146-210 152-214 156-224M137-224C130-230 128-236 128-246"/></g></g>
  <path d="M116-178C104-186 96-186 92-180 98-172 108-168 118-170z" fill="#8f5b39"/><path d="M114-177C106-182 100-182 97-179 102-174 108-172 115-172z" fill="#e4b99b"/>
  <path d="M112-172C114-190 134-198 148-186 158-180 172-172 180-164 184-156 178-148 168-147 152-144 140-144 130-140 116-144 110-158 112-172z" fill="url(#xb)"/>
  <path d="M160-176C170-172 180-166 181-160 182-152 174-147 166-147 156-146 152-152 154-162 155-168 157-173 160-176z" fill="#e9cfae"/>
  <circle cx="179" cy="-164" r="22" fill="url(#xn)" class="nose"/><ellipse cx="179" cy="-165" rx="7" ry="6.2" fill="#e8372f"/><ellipse cx="181" cy="-167.5" rx="2.2" ry="1.5" fill="#ffd3cc"/>
  <ellipse cx="145" cy="-172" rx="3.4" ry="4.4" fill="#241712"/><circle cx="146.3" cy="-173.6" r="1.2" fill="#fff"/><path d="M139-180c4-3 8-3 11 0" stroke="#5f3a27" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M166-153c4 1 8 0 11-3" stroke="#7a5138" stroke-width="1.8" fill="none" stroke-linecap="round"/></g></g>
</defs>
<g id="xteam">
 <g transform="translate(372 -8) scale(.94)" opacity=".96"><use href="#xdeer" class="far"/></g>
 <g fill="none" stroke="#7d1a22" stroke-width="3"><path d="M298-78C340-66 390-86 436-90"/><path d="M298-84C350-120 420-128 480-124"/></g>
 <g id="xback">
  <path d="M118-46C104-66 98-96 92-124 90-140 104-146 116-136L150-96 250-90 262-40z" fill="url(#xd)"/>
  <path d="M96-112C84-150 104-176 134-172 164-172 178-146 172-108L166-84 104-84z" fill="url(#xs)"/><path d="M112-166c14 8 32 8 46-2" stroke="#d6a552" stroke-width="4" fill="none" stroke-linecap="round"/>
  <g><path d="M104-176l26-8 8 24-26 9z" fill="#2f7d68"/><path d="m115-180 9 25M108-164l26-8" stroke="#f0cf84" stroke-width="4"/><path d="M140-190h26v28h-26z" fill="#e9dcc3"/><path d="M153-190v28M140-177h26" stroke="#c22c33" stroke-width="4.5"/><path d="M153-191c-10-12-16-2 0 0 16-2 10-12 0 0z" fill="#c22c33"/></g></g>
 <g id="xsanta">
  <g><path d="M-28-6C-30-14-28-22-26-28L-4-28-4-4C-4 0-6 1-10 1L-34 1C-40 1-38-6-28-6z" fill="#241a1c"/><path d="M8-28 30-28C32-20 32-12 38-8 46-6 46 1 38 1L12 1C8 1 8-2 8-6z" fill="#2f2325"/><path d="M12-6c10 2 20 2 30 0" stroke="#5a484a" stroke-width="2" fill="none"/></g>
  <path d="M-30-66-28-24C-20-20-10-20-3-24L2-56 7-24C14-20 24-20 32-24L36-66z" fill="url(#xd)"/>
  <path d="M-29-32c9 5 18 5 27 1l0 9c-9 4-19 4-28-1zM7-31c9 4 18 4 26-1l1 9c-9 5-18 5-27 1z" fill="url(#xf)"/>
  <path d="M-34-146C-52-128-58-92-52-56-26-44 28-44 54-56 60-92 54-128 36-146 14-156-14-156-34-146z" fill="url(#xr)"/>
  <path d="M-34-146C-52-128-58-92-52-56L-34-50C-42-84-38-120-22-150z" fill="#6d121d" opacity=".45"/>
  <path d="M-3-150 10-150 13-50-3-50z" fill="url(#xf)"/>
  <path d="M-56-68C-28-54 30-54 58-68 62-62 62-52 58-47 28-34-28-34-56-47-60-54-60-62-56-68z" fill="url(#xf)"/>
  <path d="M-54-98C-26-84 30-84 57-98L58-82C30-68-26-68-55-82z" fill="#2a1d1f"/><rect x="-10" y="-93" width="30" height="21" rx="4" fill="none" stroke="url(#xg)" stroke-width="5"/>
  <g><path d="M-36-142C-56-134-66-108-62-84L-42-80C-40-100-34-116-24-126z" fill="url(#xd)"/><path d="M-65-92-40-86-42-76-67-82z" fill="url(#xf)"/><path d="M-65-82C-72-70-66-60-54-60-46-60-42-68-43-77z" fill="#2f6d5b"/></g>
  <g class="wave" data-at="38 -134"><path d="M26-144C46-146 64-160 74-182L92-172C84-146 66-122 42-116z" fill="url(#xr)"/><path d="M70-186 94-174 89-164 65-176z" fill="url(#xf)"/><path d="M73-186C70-200 76-212 86-212 90-212 91-208 90-204 96-210 104-206 101-198 98-188 96-182 93-176z" fill="#3a8570"/></g>
  <g class="head" data-at="2 -150">
   <path d="M-30-178C-32-196-16-208 4-208 24-208 38-196 36-178 36-162 22-150 4-150-14-150-28-162-30-178z" fill="url(#xk)"/>
   <path d="M-34-184C-42-160-34-128-10-114-2-108 12-108 20-114 42-126 48-158 40-184 36-176 34-170 28-168 14-174-6-174-20-168-28-172-32-178-34-184z" fill="url(#xf)"/>
   <path d="M-26-150c4 14 12 22 20 28M28-150c-2 12-8 20-16 27M-8-146c0 12 4 20 10 28M14-146c0 10-2 18-6 26" stroke="#aebbd4" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>
   <path d="M-4-160q8 7 16 0-1 8-8 8t-8-8z" fill="#9c2f2c"/>
   <path d="M4-168C-4-176-18-174-26-162-16-156-4-156 4-164 12-156 24-156 34-162 26-174 12-176 4-168z" fill="#fff"/>
   <ellipse cx="4.5" cy="-173" rx="6.5" ry="5.6" fill="#e8876e"/><ellipse cx="6.5" cy="-175" rx="2.2" ry="1.5" fill="#ffd9c9"/>
   <g fill="#e06a5a" opacity=".45"><ellipse cx="-17" cy="-174" rx="6" ry="4"/><ellipse cx="26" cy="-174" rx="6" ry="4"/></g>
   <g class="eyes" fill="#2c1d1a"><ellipse cx="-9" cy="-184" rx="2.9" ry="3.7"/><ellipse cx="18" cy="-184" rx="2.9" ry="3.7"/></g><g fill="#fff"><circle cx="-8" cy="-185.4" r="1"/><circle cx="19" cy="-185.4" r="1"/></g>
   <g stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"><path d="M-15-192q5-4 10-1M13-193q5-3 10 1"/></g>
   <path d="M-34-196C-30-232 0-250 24-240 46-232 58-214 64-192 66-184 58-180 54-186 48-200 42-206 34-210L38-194z" fill="url(#xr)"/><path d="M24-240C46-232 58-214 64-192 66-184 58-180 54-186 48-200 42-206 34-210 34-222 30-232 24-240z" fill="#7d1620" opacity=".55"/>
   <circle cx="60" cy="-180" r="9.5" fill="url(#xf)"/>
   <path d="M-36-206C-16-216 22-216 42-205 48-200 46-188 39-187 20-196-14-196-32-187-41-188-42-201-36-206z" fill="url(#xf)"/></g></g>
 <g id="xfront">
  <path d="M112-26C100-50 96-80 90-104 88-112 98-116 104-108 118-90 136-80 162-78 192-76 214-82 232-100 240-108 250-116 262-116 284-116 292-96 280-86 272-80 264-88 270-96 258-96 262-74 256-54 250-34 236-22 214-20L130-20C122-20 115-20 112-26z" fill="url(#xr)"/>
  <path d="M112-26C106-38 102-52 99-66 130-44 200-40 256-54 250-34 236-22 214-20L130-20C122-20 115-20 112-26z" fill="#6d121d" opacity=".4"/>
  <path d="M90-104C88-112 98-116 104-108 118-90 136-80 162-78 192-76 214-82 232-100 240-108 250-116 262-116 284-116 292-96 280-86 272-80 264-88 270-96" fill="none" stroke="url(#xg)" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M122-54c10-14 26-8 22 4-3 8-14 5-12-3M150-50c14 12 34 10 40-2 4-10-10-14-12-5M200-52c8 8 24 6 32-8" fill="none" stroke="url(#xg)" stroke-width="3" stroke-linecap="round"/>
  <path d="M134-20 128-4M222-20 230-4M178-20v16" stroke="url(#xg)" stroke-width="5" stroke-linecap="round"/><path d="M84-10C92-2 100-2 112-2L262-2C296-2 314-18 312-40 310-54 292-56 290-44" fill="none" stroke="url(#xg)" stroke-width="6.5" stroke-linecap="round"/>
  <circle cx="284" cy="-60" r="34" fill="url(#xl)" class="lamp"/><path d="M284-92v14" stroke="url(#xg)" stroke-width="2.5"/><path d="M276-78h16l3 20h-22z" fill="#ffdf8f"/><path d="M274-79h20l-4-5h-12zM272-58h24v4h-24z" fill="#8a5a1c"/></g>
 <g transform="translate(330 6)"><use href="#xdeer" class="near"/></g>
</g>`;
function sleigh(canvas,art,done){
 const g=canvas.getContext('2d'),NS='http://www.w3.org/2000/svg',END=9.4;
 const svg=document.createElementNS(NS,'svg');svg.innerHTML=SLEIGH_ART;art.replaceChildren(svg);
 const team=svg.querySelector('#xteam'),santa=svg.querySelector('#xsanta');
 // use 的內容不能個別動，所以把麋鹿複製成兩隻
 for(const u of svg.querySelectorAll('use.near,use.far')){const deer=svg.querySelector('#xdeer').cloneNode(true);deer.removeAttribute('id');if(u.matches('.far')){const [glow,nose]=deer.querySelectorAll('.nose,.nose+ellipse');glow.remove();nose.setAttribute('fill','#3a2420')}u.replaceWith(deer)}
 const deers=[...team.querySelectorAll('.nod')].map(n=>n.parentNode),pivot=(el,deg)=>{el.setAttribute('transform',`rotate(${deg} ${el.dataset.at})`)};
 for(const l of team.querySelectorAll('.leg'))l.firstElementChild.setAttribute('transform',`translate(${l.dataset.at})`);
 let W,H,ratio,far,near,unit,moon,base,on=false,t=0,clock=0,last=0,frame,flakes=[],dust=[],gifts=[];
 let seed=5;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,ease=x=>x<0?0:x>1?1:x*x*(3-2*x);
 const layer=()=>{const c=document.createElement('canvas');c.width=canvas.width;c.height=canvas.height;const x=c.getContext('2d');x.scale(ratio,ratio);return [c,x]};
 function hill(c,y,amp,len,off,top,low){
  const at=x=>y+amp*Math.sin(x/len+off)+amp*.45*Math.sin(x/len*2.3+off*2);
  const f=c.createLinearGradient(0,y-amp*1.5,0,y+H*.22);f.addColorStop(0,top);f.addColorStop(1,low);c.fillStyle=f;c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+8;x+=8)c.lineTo(x,at(x));c.lineTo(W+8,H);c.fill();return at}
 // 積雪的杉樹：一層一層的枝葉，迎光面有雪
 function pine(c,x,y,h,dark,snow,alpha=1){
  c.save();c.translate(x,y);c.globalAlpha=alpha;c.fillStyle='#2a2230';c.fillRect(-h*.025,-h*.1,h*.05,h*.12);
  for(let i=0;i<6;i++){const b=-h*(.06+i*.145),w=h*(.27-i*.038),k=h*.27;
   c.fillStyle=dark;c.beginPath();c.moveTo(0,b-k);c.quadraticCurveTo(w*.35,b-k*.35,w,b);c.quadraticCurveTo(w*.62,b-h*.012,w*.5,b+h*.022);c.quadraticCurveTo(w*.2,b-h*.004,0,b+h*.03);c.quadraticCurveTo(-w*.2,b-h*.004,-w*.5,b+h*.022);c.quadraticCurveTo(-w*.62,b-h*.012,-w,b);c.quadraticCurveTo(-w*.35,b-k*.35,0,b-k);c.fill();
   c.fillStyle=snow;c.beginPath();c.moveTo(0,b-k);c.quadraticCurveTo(w*.35,b-k*.35,w,b);c.quadraticCurveTo(w*.55,b-k*.16,w*.36,b-k*.1);c.quadraticCurveTo(w*.26,b-k*.34,w*.1,b-k*.26);c.quadraticCurveTo(w*.06,b-k*.6,0,b-k);c.fill()}
  c.restore()}
 function setup(){
  ratio=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;canvas.width=W*ratio;canvas.height=H*ratio;g.setTransform(ratio,0,0,ratio,0,0);seed=5;
  unit=Math.min(W/625,H/640,1.15);base=H-Math.max(H*.2,118);moon={x:W*(W>H?.68:.66),y:H*.3,r:Math.min(W*.24,H*.17)};
  let c;[far,c]=layer();
  const sky=c.createLinearGradient(0,0,0,base);sky.addColorStop(0,'#071331');sky.addColorStop(.5,'#17326a');sky.addColorStop(.85,'#4a68a3');sky.addColorStop(1,'#8fa3cd');c.fillStyle=sky;c.fillRect(0,0,W,H);
  for(let i=0;i<W*H/2600;i++){const s=rnd();c.globalAlpha=.25+rnd()*.65;c.fillStyle=rnd()<.2?'#ffe6bd':'#e8f0ff';c.beginPath();c.arc(rnd()*W,Math.pow(rnd(),1.4)*base*.85,.4+s*s*.9,0,7);c.fill()}c.globalAlpha=1;
  let m=c.createRadialGradient(moon.x,moon.y,moon.r*.8,moon.x,moon.y,moon.r*4.2);m.addColorStop(0,'#ffeec455');m.addColorStop(.3,'#cfdcff22');m.addColorStop(1,'#cfdcff00');c.fillStyle=m;c.fillRect(0,0,W,H);
  m=c.createRadialGradient(moon.x+moon.r*.25,moon.y-moon.r*.3,moon.r*.1,moon.x,moon.y,moon.r);m.addColorStop(0,'#fffdf2');m.addColorStop(.7,'#fdeec6');m.addColorStop(1,'#e9d09a');c.fillStyle=m;c.beginPath();c.arc(moon.x,moon.y,moon.r,0,7);c.fill();
  c.save();c.clip();for(const [x,y,r] of [[-.35,-.2,.22],[-.05,.3,.3],[.4,.1,.16],[.15,-.45,.14],[-.55,.3,.13],[.45,.5,.15],[-.2,-.6,.1]]){const q=c.createRadialGradient(moon.x+x*moon.r,moon.y+y*moon.r,0,moon.x+x*moon.r,moon.y+y*moon.r,r*moon.r*1.3);q.addColorStop(0,'#c9ad7644');q.addColorStop(.7,'#c9ad7626');q.addColorStop(1,'#c9ad7600');c.fillStyle=q;c.fillRect(moon.x-moon.r,moon.y-moon.r,moon.r*2,moon.r*2)}c.restore();
  // 遠山和樹林，越遠越藍越淡
  const s=Math.min(H,900)/844;
  hill(c,base-105*s,30*s,95,1.2,'#7d95c6','#a9bbdf');let at=hill(c,base-62*s,18*s,120,3.1,'#8ea5d2','#c3d1ec');for(let x=-6;x<W+10;x+=9+rnd()*9)pine(c,x,at(x)+5,(26+rnd()*24)*s,'#35528a','#a9bde3',.9);
  at=hill(c,base-34*s,13*s,150,.4,'#b3c4e6','#dbe5f6');for(let x=-6;x<W+10;x+=20+rnd()*22)pine(c,x,at(x)+6,(58+rnd()*42)*s,'#1f3f63','#c9d8f0');
  // 小木屋，窗戶透出燈光
  const hx=W*.17,hy=at(W*.17)+12*s,k=s*1.05;c.save();c.translate(hx,hy);c.scale(k,k);let gl=c.createRadialGradient(0,-14,2,0,-14,70);gl.addColorStop(0,'#ffc56a88');gl.addColorStop(1,'#ffc56a00');c.fillStyle=gl;c.fillRect(-80,-90,160,150);c.fillStyle='#4a2f2c';c.fillRect(-27,-28,54,30);c.fillStyle='#5d3b34';c.fillRect(-27,-28,20,30);c.fillStyle='#5a3a35';c.fillRect(12,-62,9,22);c.fillStyle='#eef3fc';c.fillRect(10,-65,13,5);c.beginPath();c.moveTo(-36,-24);c.quadraticCurveTo(-16,-44,0,-56);c.quadraticCurveTo(16,-44,36,-24);c.quadraticCurveTo(30,-20,24,-25);c.quadraticCurveTo(0,-32,-24,-25);c.quadraticCurveTo(-30,-20,-36,-24);c.fill();c.fillStyle='#ffd98a';c.fillRect(-20,-19,11,11);c.fillRect(9,-19,11,11);c.fillStyle='#ffb95a';c.fillRect(-4,-17,9,19);c.strokeStyle='#5a3a2c';c.lineWidth=1.4;c.beginPath();c.moveTo(-14.5,-19);c.lineTo(-14.5,-8);c.moveTo(-20,-13.5);c.lineTo(-9,-13.5);c.moveTo(14.5,-19);c.lineTo(14.5,-8);c.moveTo(9,-13.5);c.lineTo(20,-13.5);c.stroke();c.restore();
  [near,c]=layer();at=hill(c,base-8*s,7*s,190,2.2,'#e6edfa','#8fa6d3');
  c.fillStyle='#fff';for(let i=0;i<W/3;i++){const x=rnd()*W,y=at(x)+4+rnd()*(H-base)*.8;c.globalAlpha=rnd()*.8;c.fillRect(x,y,1.2,1.2)}c.globalAlpha=1;
  pine(c,W*(W>H?.045:-.02),base+34*s,240*s,'#143349','#eaf1fc');pine(c,W*(W>H?.95:1.03),base+46*s,290*s,'#143349','#eaf1fc');if(W>H){pine(c,W*.115,base+18*s,150*s,'#19405a','#e0eafa');pine(c,W*.885,base+16*s,165*s,'#19405a','#e0eafa')}
  if(!flakes.length||flakes.w!==W){flakes=Array.from({length:Math.round(Math.min(190,W*H/2600))},()=>{const z=Math.pow(Math.random(),2);return {x:Math.random()*W,y:Math.random()*H,z,r:.7+z*3.2,v:16+z*46,k:Math.random()*7}});flakes.w=W}
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`)}
 const say=(text,y,size,alpha,weight,gap)=>{if(alpha<=0)return;g.save();g.globalAlpha=alpha;g.font=`${weight} ${size}px "Helvetica Neue","PingFang TC","Microsoft JhengHei UI","Noto Sans TC",sans-serif`;g.textBaseline='middle';g.shadowColor='#071331';g.shadowBlur=size*.5;g.fillStyle='#fffaf0';
  const w=[...text].map(ch=>g.measureText(ch).width),all=w.reduce((a,b)=>a+b+gap,-gap);let x=W/2-all/2;[...text].forEach((ch,i)=>{g.fillText(ch,x,y);x+=w[i]+gap});g.restore()};
 const sparkle=(x,y,r,a)=>{g.globalAlpha=a;const q=g.createRadialGradient(x,y,0,x,y,r*3);q.addColorStop(0,'#fff6d2');q.addColorStop(.25,'#ffd87a99');q.addColorStop(1,'#ffc04a00');g.fillStyle=q;g.fillRect(x-r*3,y-r*3,r*6,r*6)};
 const emit=(x,y,n,force)=>{for(let i=0;i<n;i++){const a=Math.random()*7,v=Math.random()*force;dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:.9+Math.random()*1.5,r:.6+Math.random()*1.5,k:Math.random()*7})}};
 function draw(now){
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;clock+=dt;if(on)t+=dt;
  g.globalAlpha=1;g.drawImage(far,0,0,W,H);
  // 麋鹿和雪橇的位置：停在雪地 → 往後蓄力 → 起飛離開畫面 → 變小，從左邊飛過月亮
  const hop=ease((t-.1)/.75),run=Math.max(0,t-1.25),back=t>.9&&t<1.25?ease((t-.9)/.35):0;
  let x=W/2-258*unit,y=base+20*unit,k=unit,turn=0,seen=true;const pass=t>3.35;
  if(!pass){x+=-14*unit*back+(run>0?-14*unit*(1-Math.min(1,run*3))+W*.42*run*run*1.05:0);y-=run>0?H*.17*Math.pow(run,2.2):0;turn=-Math.min(20,run*17);seen=x<W+60}
  else{const p=(t-3.35)/4.6;k=Math.min(W*.44,H*.34)/560;x=-560*k+(W+620*k)*p;y=moon.y+moon.r*.42-Math.sin(p*Math.PI)*moon.r*.55+moon.r*.3*(1-p);turn=-13+22*p;seen=p<1}
  const move=on&&t>.95,swing=move?Math.sin(clock*(pass?11:13)):0,bob=move?Math.sin(clock*(pass?11:13)+1)*3:0;
  svg.style.visibility=seen?'visible':'hidden';
  team.setAttribute('transform',`translate(${x} ${y+bob*k}) scale(${k}) rotate(${turn} 270 -60)`);
  // 老公公先站在雪橇旁邊揮手，點了以後跳進座位
  const sx=36+(196-36)*hop,sy=2-46*hop-Math.sin(hop*Math.PI)*78;santa.setAttribute('transform',`translate(${sx} ${sy}) rotate(${Math.sin(hop*Math.PI)*8+(on?0:Math.sin(clock*1.6)*1)})`);
  pivot(santa.querySelector('.wave'),hop>0&&hop<1?-18:-6+Math.sin(clock*(on&&!pass?3:5.2))*13);pivot(santa.querySelector('.head'),Math.sin(clock*1.6)*2.4);
  deers.forEach((d,i)=>{for(const l of d.querySelectorAll('.leg')){const n=+l.dataset.k;pivot(l,move?(n%2?1:-1)*(16+22*Math.sin(clock*(pass?11:13)+i*.9+(n>1?.5:0))):0)}pivot(d.querySelector('.nod'),move?swing*3-4:Math.sin(clock*1.3+i*2)*3.5)});
  for(const n of team.querySelectorAll('.nose'))n.setAttribute('opacity',.6+.4*Math.sin(clock*3.5));
  // 後面拖著金色的星塵
  if(seen&&run>.05){const a=turn*Math.PI/180,rx=(100-270)*k,ry=(-14+60)*k,ox=x+270*k+rx*Math.cos(a)-ry*Math.sin(a),oy=y-60*k+rx*Math.sin(a)+ry*Math.cos(a);for(let i=0;i<(pass?5:run>.2?3:1);i++)dust.push({x:ox+(Math.random()-.5)*30*k,y:oy+(Math.random()-.5)*46*k,vx:-20-Math.random()*36,vy:(Math.random()-.2)*20,age:0,life:1.1+Math.random()*1.9,r:(pass?.5:.8)+Math.random()*1.3,k:Math.random()*7});
   if(pass&&gifts.next!==Math.floor(t*1.6)&&x>-200*k&&x<W-300*k){gifts.next=Math.floor(t*1.6);gifts.push({x:ox,y:oy,v:0,s:.7+Math.random()*.5,c:gifts.length%3,a:Math.random()*7})}}
  gifts=Object.assign(gifts.filter(b=>{b.y+=26*dt+b.v*dt;b.a+=dt;if(b.y>base+10)return false;const w=8*b.s*Math.max(1,unit*1.3);g.save();g.globalAlpha=1;g.translate(b.x+Math.sin(b.a*1.8)*7,b.y);g.rotate(Math.sin(b.a*1.8)*.22);
   g.fillStyle='#f4ead8';g.beginPath();g.arc(0,-w*1.9,w*1.35,Math.PI,0);g.quadraticCurveTo(w*.7,-w*2.2,0,-w*1.9);g.quadraticCurveTo(-w*.7,-w*2.2,-w*1.35,-w*1.9);g.fill();g.fillStyle='#c9343a';g.beginPath();g.moveTo(-w*.5,-w*2.1);g.quadraticCurveTo(-w*.45,-w*3,0,-w*3.25);g.quadraticCurveTo(w*.45,-w*3,w*.5,-w*2.1);g.quadraticCurveTo(0,-w*1.75,-w*.5,-w*2.1);g.fill();
   g.strokeStyle='#e8e0d055';g.lineWidth=.8;g.beginPath();g.moveTo(-w*1.3,-w*1.9);g.lineTo(-w*.4,-w*.6);g.moveTo(w*1.3,-w*1.9);g.lineTo(w*.4,-w*.6);g.stroke();
   g.fillStyle=['#c9343a','#2f7d68','#4a6fb0'][b.c];g.fillRect(-w*.6,-w*.6,w*1.2,w*1.1);g.fillStyle='#ffe2a0';g.fillRect(-w*.12,-w*.6,w*.24,w*1.1);g.fillRect(-w*.6,-w*.18,w*1.2,w*.22);g.restore();return true}),{next:gifts.next});
  g.globalAlpha=1;g.drawImage(near,0,0,W,H);
  if(!pass&&seen){g.globalAlpha=.3*Math.max(0,1-run*1.4);g.fillStyle='#2b4478';g.beginPath();g.ellipse(x+300*unit,base+22*unit,260*unit,9*unit,0,0,7);g.fill()}
  g.globalCompositeOperation='lighter';dust=dust.filter(d=>{d.age+=dt;if(d.age>d.life)return false;d.vx*=1-1.1*dt;d.vy=d.vy*(1-1.1*dt)+12*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;sparkle(d.x,d.y,d.r*1.6,Math.max(0,1-d.age/d.life)*(.55+.45*Math.sin(d.age*13+d.k)));return true});g.globalCompositeOperation='source-over';
  for(const f of flakes){f.y+=f.v*dt;f.x+=(Math.sin(clock*.8+f.k)*10-6)*dt*(.5+f.z);if(f.y>H+5){f.y=-5;f.x=Math.random()*W}if(f.x<-5)f.x=W+5;g.globalAlpha=.35+.5*(1-f.z*.5);g.fillStyle='#fff';g.beginPath();g.arc(f.x,f.y,f.r,0,7);g.fill()}
  g.globalAlpha=1;const big=Math.min(W*.125,H*.075,64),show=ease((t-4.3)/1),line=Math.min(moon.y+moon.r*1.62+big*.5,base-150);
  say('聖誕快樂',line,big,show,300,big*.22);say('MERRY CHRISTMAS',line+big*1.05,big*.27,ease((t-4.9)/1)*.9,400,big*.13);
  if(t>END)return done();
  frame=requestAnimationFrame(draw)}
 addEventListener('resize',setup);setup();frame=requestAnimationFrame(draw);
 return {tap(x,y){if(!on)on=true;else emit(x||W/2,y||H*.3,46,120)},stop(){cancelAnimationFrame(frame);removeEventListener('resize',setup);art.replaceChildren()}}}
