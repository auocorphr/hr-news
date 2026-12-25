// 元旦限定：台北 101 的倒數、燈光和煙火，沒有聲音。畫在滿版開場的 canvas 上，放完呼叫 done
const GLOW=['#ffc63d','#ff5f7e','#3fe0c5','#5b96ff','#ff9340','#c07bff'];
const SHOW_END=12.5; // 秒
function fireworks(canvas,year,done){
 const g=canvas.getContext('2d');
 // 煙火畫在自己的一層，每一格淡掉一點，留下拖曳的光尾
 const trail=document.createElement('canvas'),f=trail.getContext('2d');
 let W,H,S,X,G,scene,on=false,t=0,last=0,frame,sparks=[],rockets=[],next=0;
 // 大樓的形狀：由下往上每一段 [底部高度, 頂部高度, 底部半寬, 頂部半寬]，都是整棟樓高的比例
 const parts=[[0,.27,.07,.05],...Array.from({length:8},(_,i)=>[.27+i*.06,.33+i*.06,.043,.058]),[.75,.795,.036,.034],[.795,.835,.026,.023],[.835,.87,.014,.011]];
 const shape=(c,[a,b,p,q])=>{c.beginPath();c.moveTo(X-p*S,G-a*S);c.lineTo(X-q*S,G-b*S);c.lineTo(X+q*S,G-b*S);c.lineTo(X+p*S,G-a*S);c.closePath()};
 // 不會動的部分只畫一次：夜空、星星、遠山、市區和大樓本體
 function setup(){
  const ratio=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;X=W/2;G=H-Math.max(96,H*.1);S=Math.min(G*.7,W*1.5);
  canvas.width=W*ratio;canvas.height=H*ratio;g.setTransform(ratio,0,0,ratio,0,0);
  trail.width=canvas.width;trail.height=canvas.height;f.setTransform(ratio,0,0,ratio,0,0);f.lineCap='round';
  scene=document.createElement('canvas');scene.width=canvas.width;scene.height=canvas.height;
  const c=scene.getContext('2d');c.scale(ratio,ratio);
  let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
  const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#0b1230');sky.addColorStop(.6,'#27305f');sky.addColorStop(1,'#6a4a76');c.fillStyle=sky;c.fillRect(0,0,W,H);
  c.fillStyle='#fff';for(let i=0;i<W*H/5000;i++){c.globalAlpha=.2+rnd()*.5;c.fillRect(rnd()*W,rnd()*H*.6,1.3,1.3)}c.globalAlpha=1;
  c.fillStyle='#1d2450';c.beginPath();c.moveTo(0,H);for(let x=0;x<=W+20;x+=20)c.lineTo(x,G-S*(.1+.035*Math.sin(x/90)+.025*Math.sin(x/37+2)));c.lineTo(W+20,H);c.fill();
  for(let x=-10;x<W;){const w=16+rnd()*26,h=S*(.05+rnd()*.13);c.fillStyle='#141a3c';c.fillRect(x,G-h,w,h+H);
   for(let y=G-h+6;y<G-4;y+=8)for(let i=x+4;i<x+w-4;i+=7)if(rnd()<.35){c.fillStyle=rnd()<.7?'#ffdf9a':'#a9d6ff';c.globalAlpha=.65;c.fillRect(i,y,2.6,3)}
   c.globalAlpha=1;x+=w+2}
  c.fillStyle='#0f1531';c.fillRect(0,G,W,H-G);
  c.fillStyle='#24506a';c.fillRect(X-.13*S,G-.05*S,.26*S,.05*S);
  parts.forEach(p=>{const body=c.createLinearGradient(X-.06*S,0,X+.06*S,0);body.addColorStop(0,'#123449');body.addColorStop(.45,'#2a6a7c');body.addColorStop(1,'#0f2c40');c.fillStyle=body;shape(c,p);c.fill()});
  c.strokeStyle='#9fd6d2';c.lineWidth=Math.max(1.5,S*.006);c.beginPath();c.moveTo(X,G-.87*S);c.lineTo(X,G-S);c.stroke()}
 // 光點先用漸層畫好一份，再放大縮小貼上，比每一顆都算光暈快
 const glows=Object.fromEntries([...GLOW,'#fff3d0'].map(color=>{const dot=document.createElement('canvas');dot.width=dot.height=64;const c=dot.getContext('2d'),r=c.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,color);r.addColorStop(.25,color+'88');r.addColorStop(1,color+'00');c.fillStyle=r;c.fillRect(0,0,64,64);return [color,dot]}));
 const glow=(c,color,x,y,r,alpha)=>{c.globalAlpha=alpha;c.drawImage(glows[color],x-r,y-r,r*2,r*2)};
 const flashes=[];
 function burst(x,y,color,force){
  const second=GLOW[(GLOW.indexOf(color)+2)%GLOW.length];
  flashes.push({x,y,color,r:force*1.1,age:0});
  for(const [n,k,c] of [[46,1,color],[30,.66,second],[16,.33,'#fff3d0']])for(let i=0;i<n;i++){const a=(i+Math.random()*.6)/n*Math.PI*2,v=force*k*2.1*(.92+Math.random()*.14);
   sparks.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,age:0,life:1.3+Math.random()*.6,color:c,size:2})}}
 // 從大樓每一節往兩側斜上方噴出，是 101 跨年煙火最好認的樣子
 function jets(level,color){
  const [,b,,q]=parts[level],y=G-b*S;
  for(const side of [-1,1])for(let i=0;i<8;i++){const a=.2+i/7*.75,v=S*(.75+Math.random()*.2);
   sparks.push({x:X+side*q*S,y,vx:side*Math.cos(a)*v,vy:-Math.sin(a)*v,age:0,life:1+Math.random()*.5,color,size:1.9})}}
 function lights(){
  if(!on)return;
  const lit=Math.min(1,t/3.2)*parts.length;
  glow(g,GLOW[Math.floor(t*1.5)%GLOW.length],X,G-S*.5,S*.55,.22*lit/parts.length);
  parts.forEach((p,i)=>{if(i>lit)return;
   const color=GLOW[(Math.floor(i/2)+Math.floor(t*(t<3.2?1:2.5)))%GLOW.length],[a,b,,q]=p,rows=i?i>8?2:4:14;
   // 每一節由下往上亮，再加上一條條的樓層燈
   const wash=g.createLinearGradient(0,G-a*S,0,G-b*S);wash.addColorStop(0,color);wash.addColorStop(1,color+'22');
   g.save();shape(g,p);g.clip();g.globalAlpha=.75+.2*Math.sin(t*7-i*.8);g.fillStyle=wash;g.fillRect(X-.08*S,G-b*S,.16*S,(b-a)*S);
   g.globalAlpha=.5;g.fillStyle='#0f2c40';for(let k=1;k<rows;k++)g.fillRect(X-.08*S,G-(a+(b-a)*k/rows)*S,.16*S,1.2);g.restore();
   g.globalAlpha=1;g.fillStyle='#fff6d8';g.fillRect(X-q*S,G-b*S-.8,2*q*S,Math.max(1.6,S*.004))});
  if(t>2.8){g.globalAlpha=.7+.3*Math.sin(t*9);g.fillStyle='#fff';g.beginPath();g.arc(X,G-S,S*.006,0,7);g.fill();glow(g,'#fff3d0',X,G-S,S*.05,.8)}
  g.globalAlpha=1}
 function say(text,y,size,alpha,color='#fff'){
  g.save();g.globalAlpha=alpha;g.font=`800 ${size}px system-ui,-apple-system,"PingFang TC","Microsoft JhengHei",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.shadowColor='#0b1230';g.shadowBlur=size*.35;g.fillStyle=color;g.fillText(text,X,y);g.restore()}
 function launch(){
  if(t<3.3||t>SHOW_END-2||t<next)return;
  const step=Math.round((t-3.3)/.2),final=t>8.6;next=t+.2;
  // 前段由下往上一節一節噴，最後每一節一起噴
  if(step===0||final&&step%4===0)for(let i=1;i<9;i++)jets(i,GLOW[(step+i)%GLOW.length]);
  else if(!final){jets(1+step%8,GLOW[step%GLOW.length]);jets(1+(step+4)%8,GLOW[(step+2)%GLOW.length])}
  if(step%(final?2:3)===0){const side=Math.random()<.5?-1:1,reach=Math.max(.2*S,W*.44);
   rockets.push({x:X+side*(.16*S+Math.random()*(reach-.16*S)),y:G,to:H*(.2+Math.random()*.32),color:GLOW[Math.floor(Math.random()*GLOW.length)]})}}
 function draw(now){
  const dt=Math.min(.05,(now-(last||now))/1000);last=now;if(on)t+=dt;
  g.globalAlpha=1;g.drawImage(scene,0,0,W,H);
  g.globalCompositeOperation='lighter';
  for(const s of flashes)if((s.age+=dt)<.7)glow(g,s.color,s.x,s.y,s.r*1.6,.4*(1-s.age/.7));
  g.globalCompositeOperation='source-over';lights();launch();
  f.globalCompositeOperation='destination-out';f.globalAlpha=1-Math.exp(-5.5*dt);f.fillStyle='#000';f.fillRect(0,0,W,H);f.globalCompositeOperation='lighter';
  rockets=rockets.filter(r=>{const from=r.y;r.y-=H*1.5*dt;f.globalAlpha=.7;f.strokeStyle='#ffe9b0';f.lineWidth=1.8;f.beginPath();f.moveTo(r.x,from);f.lineTo(r.x,r.y);f.stroke();if(r.y>r.to)return true;burst(r.x,r.to,r.color,Math.min(W*.3,H*.24));return false});
  const drag=Math.exp(-2.3*dt),fall=H*.16*dt;
  sparks=sparks.filter(s=>{s.age+=dt;if(s.age>s.life)return false;
   const x=s.x,y=s.y,left=1-s.age/s.life;s.vx*=drag;s.vy=s.vy*drag+fall;s.x+=s.vx*dt;s.y+=s.vy*dt;
   f.globalAlpha=Math.min(1,left*1.8);f.strokeStyle=s.color;f.lineWidth=s.size;f.beginPath();f.moveTo(x,y);f.lineTo(s.x,s.y);f.stroke();
   glow(g,s.color,s.x,s.y,5,left*(s.age>.5&&Math.random()<.4?1:.55));return true});
  g.globalAlpha=1;g.globalCompositeOperation='lighter';g.drawImage(trail,0,0,W,H);g.globalCompositeOperation='source-over';
  const top=G-S,big=Math.min(W*.22,top*.5,130),line=top*.36;
  if(!on){say(year,line,big,1,'#ffe08a');say('新年倒數',line+big*.78,big*.4,1);glow(g,'#fff3d0',X,G-S,S*.06,.5+.4*Math.sin(now/300));g.globalAlpha=1}
  else if(t<3.3){const part=(t-.3)%1;if(t>.3)say(3-Math.floor(t-.3)||1,top*.5,big*(1.25-.25*Math.min(1,part*4)),part<.75?1:Math.max(0,(1-part)*4),'#ffe08a')}
  else{const a=Math.min(1,(t-3.3)*2.5);say(year,line,big*(1.3-.3*a),a,'#ffe08a');say('新年快樂',line+big*.78,big*.4,a)}
  if(t>SHOW_END)return done();
  frame=requestAnimationFrame(draw)}
 addEventListener('resize',setup);setup();frame=requestAnimationFrame(draw);
 return {
  // 第一下開始倒數，之後點哪裡，哪裡就多一朵煙火
  tap(x,y){if(!on)on=true;else if(t>3.3)burst(x||X,y||H*.3,GLOW[Math.floor(Math.random()*GLOW.length)],Math.min(W*.3,H*.24))},
  stop(){cancelAnimationFrame(frame);removeEventListener('resize',setup)}}}
