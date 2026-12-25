// 元旦限定：台北 101 的倒數、燈光和煙火，沒有聲音。介面和 christmas.js 一樣，放完呼叫 done
// 夜景是 design/taipei101-scene.html 用 3D 算好的圖，燈光、煙火和煙霧在手機上即時畫
// 座標：以大樓高度為 1，原點在大樓底部中央，往上為正；時間單位是秒，從點下去開始算
const VIEW=.7,GROUND=.105,SHOW_END=17.5,START=3.6; // 大樓佔畫面高度、地面高度、總長、第一發
const GOLD=[1,.62,.22],PALE=[1,.86,.58],ROSE=[1,.24,.34],ICE=[.36,.66,1],VIOLET=[.66,.34,1],JADE=[.22,1,.62],SILVER=[.86,.92,1];
const LEVELS=Array.from({length:8},(_,i)=>(116+34*(i+1))/508); // 每一節的頂端

// 每一顆火花：[x,y, vx,vy, 出生時間,壽命, 空氣阻力,重力, r,g,b, 大小, 閃爍]
function choreograph(wide){
 const out=[],stars=[],R=(a,b)=>a+(b-a)*Math.random();
 const spark=(x,y,vx,vy,t,life,drag,fall,c,size,flick)=>out.push(x,y,vx,vy,t,life,drag,fall,c[0],c[1],c[2],size,flick);
 // 一顆星：亮的頭，加上沿路掉下來、慢慢熄掉的火花，真的煙火就是這樣拖出光尾
 function star(x,y,vx,vy,t,life,o){
  const {drag=1.7,fall=.1,c=GOLD,tail=16,tc=c,hang=.8,size=1,glitter=0}=o;
  spark(x,y,vx,vy,t,life,drag,fall,c,2.4*size,0);stars.push([x,y,vx,vy,t,life,drag,fall,...tc,hang,size]);
  for(let i=0;i<tail;i++){const a=life*.92*Math.pow((i+Math.random())/tail,1.25),e=Math.exp(-drag*a),px=x+vx*(1-e)/drag,py=y+vy*(1-e)/drag-fall*(a/drag-(1-e)/drag/drag),ux=vx*e,uy=vy*e-fall*(1-e)/drag;
   spark(px,py,ux*.05+R(-.004,.004),uy*.05+R(-.004,.004),t+a,hang*R(.45,1.2),1.4,.045,tc,R(.8,1.35)*size,glitter?R(.5,1):R(0,.35))}}
 // 從一節大樓往兩側噴
 const fan=(i,t,o)=>{const {n=6,from=8,to=66,v=.62}=o;for(const s of [-1,1])for(let k=0;k<n;k++){const a=(from+(to-from)*(k+.5)/n+R(-3,3))*Math.PI/180,u=v*R(.9,1.08);star(s*.05,LEVELS[i],s*Math.cos(a)*u,Math.sin(a)*u,t+R(0,.05),R(1.25,1.7),o)}};
 const all=(t,o)=>LEVELS.forEach((_,i)=>fan(i,t,o));
 // 夜空中的大朵：外圈、內圈和花心
 function shell(x,y,t,r,c,inner,o={}){
  const rise=.75;for(let i=0;i<16;i++){const p=i/16;spark(x+R(-.002,.002),y*(1-Math.pow(1-p,2)),0,0,t-rise+p*rise,.35,1,.04,PALE,.8,.3)}
  for(const [n,k,col,tail] of [[72,1,c,o.willow?20:8],[36,.55,inner,4],[14,.24,PALE,4]])for(let i=0;i<n;i++){
   // 球面上平均分布，投影到畫面，所以邊緣密、中間疏
   const z=1-2*(i+.5)/n,q=Math.sqrt(1-z*z),a=i*2.39996+x*9,v=r*k*2.1*R(.97,1.03);
   star(x,y,Math.cos(a)*q*v,(Math.abs(i%2?z:Math.sin(a)*q))*(i%2?Math.sign(z):Math.sign(Math.sin(a)))*v,t,(o.willow?2.2:1.5)*R(.9,1.1),{c:col,tail,drag:2.1,fall:o.willow?.16:.09,hang:o.willow?1.1:.45,size:.85,tc:o.willow?GOLD:col,glitter:o.willow})}}
 const X=()=>(Math.random()<.5?-1:1)*wide*R(.55,.92);
 // 一、整棟金色齊放，再一節一節往上
 all(START,{c:PALE,tc:GOLD,v:.7,n:7,hang:1.1});
 for(let r=0;r<2;r++)LEVELS.forEach((_,i)=>fan(i,START+1.05+r*1.0+i*.11,{c:PALE,tc:GOLD,n:5,v:.6}));
 shell(-wide*.72,.74,START+1.1,.17,ROSE,PALE);shell(wide*.7,.82,START+1.7,.18,ICE,SILVER);shell(-wide*.66,.95,START+2.5,.16,VIOLET,ROSE);
 // 二、換顏色，火花繞著大樓轉上去
 for(let i=0;i<56;i++){const l=i%8,a=(18+62*Math.abs(Math.sin(i*.23)))*Math.PI/180,s=i%2?1:-1,c=[ROSE,VIOLET,ICE,JADE][i/14|0],t=START+3.35+i*.05;for(const k of [0,1])star(s*.05,LEVELS[l],s*Math.cos(a+k*.16)*.66,Math.sin(a+k*.16)*.66,t,1.4,{c:SILVER,tc:c,tail:18,hang:.8})}
 shell(wide*.74,.7,START+3.7,.17,JADE,PALE);shell(-wide*.72,.86,START+4.5,.18,ROSE,GOLD);shell(wide*.68,.97,START+5.2,.17,VIOLET,SILVER);
 // 三、銀藍交錯
 for(let k=0;k<6;k++){const t=START+6.5+k*.34;LEVELS.forEach((_,i)=>{if(i%2===k%2)fan(i,t,{c:SILVER,tc:k%2?SILVER:ICE,n:5,from:k%2?30:4,to:k%2?74:42,v:.66,glitter:k%2,hang:.9})})}
 shell(-X(),.78,START+7,.17,ICE,SILVER);shell(-wide*.7,.92,START+7.8,.18,SILVER,ICE);
 // 四、最後整棟一直噴，頂端也開花，金色柳樹垂下來
 const F=START+9;
 for(let k=0;k<5;k++)all(F+k*.42,{c:PALE,tc:k%2?PALE:GOLD,n:6,from:4,to:74,v:.72+k*.03,hang:1.5,glitter:k>2,fall:.13});
 for(let k=0;k<4;k++)for(let i=0;i<16;i++){const a=(28+124*(i+.5)/16)*Math.PI/180;star(0,.9,Math.cos(a)*.38,Math.sin(a)*.38,F+k*.5,1.8,{c:PALE,tc:GOLD,tail:18,hang:1.3,fall:.15})}
 shell(-wide*.7,.82,F+.3,.2,GOLD,ROSE,{willow:1});shell(wide*.7,.88,F+.8,.2,GOLD,VIOLET,{willow:1});shell(-wide*.62,1.0,F+1.5,.19,GOLD,ICE,{willow:1});shell(wide*.66,.72,F+2,.2,GOLD,PALE,{willow:1});
 return {data:out,stars,shell(x,y,t){const at=out.length,from=stars.length;const c=[ROSE,ICE,VIOLET,JADE,GOLD][Math.random()*5|0];shell(x,y,t,.16,c,PALE);return [new Float32Array(out.splice(at)),stars.splice(from)]}}}
// 光尾：沿著星星飛過的路徑拉一條帶子，飛過越久越暗，像長時間曝光的照片
const SEG=12,RIB=(SEG+1)*2;
function ribbons(stars){const a=new Float32Array(stars.length*RIB*15);let k=0;for(const s of stars)for(let i=0;i<=SEG;i++)for(const side of [-1,1]){a.set(s,k);a[k+13]=Math.pow(i/SEG,1.3);a[k+14]=side;k+=15}return a}

const QUAD='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const SPARK_VS=`attribute vec4 a,b;attribute vec4 c;attribute float s;uniform vec2 k;uniform float now,px;varying vec4 col;
void main(){float t=now-b.x,q=t/b.y;if(t<0.||q>=1.){gl_Position=vec4(9.,9.,9.,1.);gl_PointSize=0.;return;}
 float e=1.-exp(-b.z*t);vec2 p=a.xy+a.zw*e/b.z-vec2(0.,b.w*(t/b.z-e/b.z/b.z));
 float f=fract(c.w)*1.02,seed=fract(sin(dot(a.xy,vec2(91.7,37.3))+b.x)*4375.5);
 float tw=mix(1.,step(.45,fract(seed*7.+t*(9.+seed*9.)))*1.7,f);
 // 剛燒出來是白熱的，慢慢變成自己的顏色，最後暗紅
 vec3 hue=mix(vec3(1.,.95,.86),c.rgb,smoothstep(0.,.22,q+(1.-step(1.6,s))*.12));hue=mix(hue,hue*vec3(1.,.42,.22),smoothstep(.55,1.,q)*.7);
 float glow=pow(1.-q,1.2)*tw*1.25;float size=s*px*(1.-.35*q);
 col=vec4(hue*glow*min(1.,size/1.5),1.);gl_PointSize=max(size,1.5)*2.2;gl_Position=vec4(p.x*k.x,(p.y*${VIEW}+${GROUND})*2.-1.,0.,1.);}`;
const RIB_VS=`attribute vec4 a,b,c;attribute vec3 s;uniform vec2 k,wh;uniform float now,px;varying vec3 col;varying float e;
vec2 at(float t){float q=1.-exp(-b.z*t);return a.xy+a.zw*q/b.z-vec2(0.,b.w*(t/b.z-q/b.z/b.z));}
void main(){float t=now-b.x,end=min(t,b.y);if(t<=0.||t>b.y+c.w*2.6){gl_Position=vec4(9.,9.,9.,1.);return;}
 float g=s.y*end;vec2 p=at(g),d=normalize((at(g+.01)-p)*wh+vec2(1e-5,0.));float ago=(t-g)/c.w;
 float glow=exp(-ago*2.1)*(1.-.55*g/b.y)*smoothstep(0.,.06,g);
 vec3 hue=mix(vec3(1.,.90,.74),c.rgb,smoothstep(0.,.26,ago));hue*=mix(vec3(1.),vec3(1.,.5,.28),smoothstep(.8,2.2,ago));
 float w=max(px*s.x*1.25,1.1);col=hue*glow*min(1.,px*s.x*1.25/1.1)*.6;e=s.z;
 vec2 clip=vec2(p.x*k.x,(p.y*${VIEW}+${GROUND})*2.-1.);clip+=vec2(-d.y,d.x)*s.z*w*2./wh;gl_Position=vec4(clip,0.,1.);}`;
const RIB_FS='precision mediump float;varying vec3 col;varying float e;void main(){gl_FragColor=vec4(col*exp(-e*e*2.6),1.);}';
const SPARK_FS='precision mediump float;varying vec4 col;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(col.rgb*exp(-r*r*4.5)*smoothstep(1.,.8,r),1.);}';
const BLUR=`precision mediump float;varying vec2 v;uniform sampler2D m;uniform vec2 d;void main(){vec3 c=texture2D(m,v).rgb*.2;
 c+=(texture2D(m,v+d*1.4).rgb+texture2D(m,v-d*1.4).rgb)*.17+(texture2D(m,v+d*3.3).rgb+texture2D(m,v-d*3.3).rgb)*.13+(texture2D(m,v+d*5.2).rgb+texture2D(m,v-d*5.2).rgb)*.07+(texture2D(m,v+d*7.1).rgb+texture2D(m,v-d*7.1).rgb)*.03;gl_FragColor=vec4(c,1.);}`;
const FINAL=`precision highp float;varying vec2 v;uniform sampler2D bg,lamp,fx,near,wide;uniform float now,clock,aspect,photo,on;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7+1.)*.08;}
vec3 led(float y,float x){
 // 平常：青綠色慢慢呼吸
 vec3 idle=vec3(.10,.34,.32)*(.75+.25*sin(clock*1.1-y*5.));if(on<.5)return idle;
 float seg=floor((y*508.-117.)/34.);
 // 倒數：每一秒一道光往上衝
 float beat=fract(now-.4),w=y-beat*1.5;vec3 cd=vec3(.03,.10,.12)+vec3(1.,.70,.30)*(exp(-w*w*70.)*3.+step(y,beat*1.5)*(1.-beat)*1.1);
 float T=now-${START.toFixed(1)};
 vec3 gold=vec3(1.,.56,.17)*(.95+.45*sin(now*7.-seg*1.1));
 float z=fract(y*.8-now*.28)*3.;vec3 hue=z<1.?mix(vec3(1.,.16,.34),vec3(.58,.20,1.),z):z<2.?mix(vec3(.58,.20,1.),vec3(.10,.50,1.),z-1.):mix(vec3(.10,.50,1.),vec3(1.,.16,.34),z-2.);hue*=1.15;
 vec3 ice=mix(vec3(.16,.42,1.),vec3(.9,.97,1.),step(.5,fract(seg*.5+floor(now*2.95)*.5)))*.95;
 vec3 fin=mix(vec3(1.,.42,.08),vec3(1.,.70,.32),.5+.5*sin(now*11.+seg*2.))*(1.25+.5*step(.82,h(vec2(floor(x*90.),floor(y*120.)+floor(now*14.)))));
 vec3 c=mix(cd,gold,smoothstep(-.05,.05,T));c=mix(c,hue,smoothstep(3.1,3.5,T));c=mix(c,ice,smoothstep(6.2,6.6,T));c=mix(c,fin,smoothstep(8.7,9.,T));return mix(c,idle*1.6,smoothstep(11.6,13.4,T));}
void main(){vec2 u=vec2((v.x-.5)*aspect,v.y);vec2 iv=vec2(u.x/photo+.5,v.y);
 vec3 c=texture2D(bg,clamp(iv,.001,.999)).rgb;c*=c;
 vec3 far=texture2D(wide,v).rgb,mid=texture2D(near,v).rgb,f=texture2D(fx,v).rgb;
 float y=(v.y-${GROUND})/${VIEW};vec2 lv=vec2(u.x/(256./1400.)+.5,v.y);float l=lv.x>0.&&lv.x<1.?texture2D(lamp,lv).r:0.;
 vec3 lit=led(y,u.x),halo=(led(.15,0.)+led(.38,0.)+led(.55,0.)+led(.72,0.))*.25;
 // 煙火的光照亮大樓、市區和天空
 c*=1.-.72*l*on;c+=c*far*7.+l*l*(lit*1.9+far*1.6)*(1.+on*.5);
 c+=halo*exp(-abs(u.x)*15.)*smoothstep(-.02,.1,y)*smoothstep(1.06,.75,y)*(.035+.05*on);
 float smoke=fbm(vec2(u.x*3.4-clock*.10,v.y*3.2-clock*.03)+fbm(u*2.+clock*.05)*.9);smoke=smoothstep(.28,.78,smoke)*smoothstep(${START.toFixed(1)},${(START+2.5).toFixed(1)},now)*smoothstep(-.05,.25,y);
 c=mix(c,vec3(.012,.011,.013),smoke*.35);c+=smoke*(far*vec3(.70,.60,.52)+mid*.07)+far*.06;
 c+=f*1.5+mid*vec3(.80,.72,.62)+far*vec3(.15,.12,.09);
 c*=1.-.62*smoothstep(.17,.0,v.y);c*=1.-.25*dot((v-.5)*vec2(.9,.7),(v-.5)*vec2(.9,.7))*2.;
 c=1.-exp(-c*1.55);c=sqrt(c);c+=(h(gl_FragCoord.xy+fract(clock))-.5)/200.;gl_FragColor=vec4(c,1.);}`;

function fireworks(host,year,done){
 const canvas=document.createElement('canvas'),big=document.createElement('p'),small=document.createElement('p');
 big.className='nybig';small.className='nysmall';big.textContent=year;small.textContent='新年倒數';host.replaceChildren(canvas,big,small);
 const g=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
 const make=(vs,fs)=>{const p=g.createProgram();for(const [type,src] of [[g.VERTEX_SHADER,vs],[g.FRAGMENT_SHADER,fs]]){const s=g.createShader(type);g.shaderSource(s,src);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(s));g.attachShader(p,s)}
  for(let i=0;i<4;i++)g.bindAttribLocation(p,i,['a','b','c','s'][i]);if(vs===QUAD)g.bindAttribLocation(p,0,'p');g.linkProgram(p);const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const {name}=g.getActiveUniform(p,i);u[name]=g.getUniformLocation(p,name)}return {p,u}};
 const sparks=make(SPARK_VS,SPARK_FS),trails=make(RIB_VS,RIB_FS),blur=make(QUAD,BLUR),final=make(QUAD,FINAL),quad=g.createBuffer(),list=g.createBuffer(),ribs=g.createBuffer(),index=g.createBuffer(),EXTRA=700;g.getExtension('OES_element_index_uint');
 g.bindBuffer(g.ARRAY_BUFFER,quad);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 let slow=0,quality=1,W,H,aspect,ratio,fbo,plan,count,room,on=false,t=0,clock=0,last=0,frame,ready=false,stopped=false,spoken='';
 const target=(w,h)=>{const tex=g.createTexture(),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,tex);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
  for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tex,0);return {tex,f,w,h}};
 function setup(){
  W=innerWidth;H=innerHeight;aspect=W/H;ratio=Math.min(devicePixelRatio||1,2,Math.sqrt(2.2e6/(W*H)))*quality;canvas.width=W*ratio;canvas.height=H*ratio;
  for(const x of fbo||[]){g.deleteTexture(x.tex);g.deleteFramebuffer(x.f)}
  const w=canvas.width,h=canvas.height,S=k=>[Math.max(2,w/k|0),Math.max(2,h/k|0)];fbo=[1,2,4,4,16,16,32,32].map(k=>target(...S(k)));
  if(!plan||!on){plan=choreograph(Math.min(aspect/2/VIEW,.95));
   // 依出生時間排好，每一格只畫還亮著的那一段
   const raw=plan.data,order=Array.from({length:raw.length/13},(_,i)=>i).sort((i,j)=>raw[i*13+4]-raw[j*13+4]),data=new Float32Array(raw.length);order.forEach((from,to)=>{for(let k=0;k<13;k++)data[to*13+k]=raw[from*13+k]});plan.born=Float32Array.from(order,i=>raw[i*13+4]);
   count=data.length/13;room=24000;
   g.bindBuffer(g.ARRAY_BUFFER,list);g.bufferData(g.ARRAY_BUFFER,(count+room)*52,g.DYNAMIC_DRAW);g.bufferSubData(g.ARRAY_BUFFER,0,data);plan.data=[];plan.at=0;
   const stars=plan.stars.splice(0).sort((i,j)=>i[4]-j[4]),n=stars.length;plan.lit=Float32Array.from(stars,x=>x[4]);plan.more=0;
   g.bindBuffer(g.ARRAY_BUFFER,ribs);g.bufferData(g.ARRAY_BUFFER,(n+EXTRA)*RIB*60,g.DYNAMIC_DRAW);g.bufferSubData(g.ARRAY_BUFFER,0,ribbons(stars));
   const idx=new Uint32Array((n+EXTRA)*SEG*6);let k=0;for(let i=0;i<n+EXTRA;i++)for(let j=0;j<SEG;j++){const v=i*RIB+j*2;for(const x of [0,1,2,2,1,3])idx[k++]=v+x}
   g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,index);g.bufferData(g.ELEMENT_ARRAY_BUFFER,idx,g.STATIC_DRAW)}}
 const draw3=()=>{g.bindBuffer(g.ARRAY_BUFFER,quad);g.enableVertexAttribArray(0);for(const i of [1,2,3])g.disableVertexAttribArray(i);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLES,0,3)};
 const pass=(from,to,dx,dy)=>{g.bindFramebuffer(g.FRAMEBUFFER,to.f);g.viewport(0,0,to.w,to.h);g.useProgram(blur.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,from.tex);g.uniform1i(blur.u.m,0);g.uniform2f(blur.u.d,dx/to.w,dy/to.h);draw3()};
 const textures=[];
 function speak(){ // 文字：倒數，然後新年快樂
  const s=!on?'wait':t<.4?'go':t<START-.2?String(3-Math.floor((t-.4)/1)||1):t<START+.5?'boom':'happy';if(s===spoken)return;spoken=s;
  big.className='nybig';void big.offsetWidth;if(/^\d$/.test(s)){big.textContent=s;big.classList.add('count');small.textContent=''}else if(s==='go'||s==='boom')big.textContent=small.textContent='';else if(s==='happy'){big.textContent=year;small.textContent='新年快樂';big.classList.add('happy');small.className='nysmall happy'}}
 function draw(now){
  const gap=(now-(last||now))/1000,dt=Math.min(.05,gap);last=now;
  // 手機跑不動就降解析度，不要讓煙火變成慢動作
  if(on&&gap>.027&&gap<.5&&++slow>14&&quality>.4){slow=0;quality*=.75;setup()}clock+=dt;if(on)t+=dt;speak();
  const [fx,half,n1,n2,m1,m2,w1,w2]=fbo;
  g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,fx.f);g.viewport(0,0,fx.w,fx.h);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);
  if(on&&t>START-1){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
   const cut=(list,x)=>{let a=0,b=list.length;while(a<b){const m=a+b>>1;list[m]<x?a=m+1:b=m}return a};
   g.useProgram(trails.p);g.uniform1f(trails.u.now,t);g.uniform2f(trails.u.k,VIEW*2/aspect,1);g.uniform2f(trails.u.wh,fx.w,fx.h);g.uniform1f(trails.u.px,Math.max(1,fx.h/844*.95));
   g.bindBuffer(g.ARRAY_BUFFER,ribs);[[4,0],[4,16],[4,32],[3,48]].forEach(([n,at],i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,60,at)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,index);
   {const a=cut(plan.lit,t-6),b=cut(plan.lit,t),n=plan.lit.length,PER=SEG*6;if(b>a)g.drawElements(g.TRIANGLES,(b-a)*PER,g.UNSIGNED_INT,a*PER*4);const x=plan.full?EXTRA:plan.more;if(x)g.drawElements(g.TRIANGLES,x*PER,g.UNSIGNED_INT,n*PER*4)}
   g.useProgram(sparks.p);g.uniform1f(sparks.u.now,t);g.uniform2f(sparks.u.k,VIEW*2/aspect,1);g.uniform1f(sparks.u.px,Math.max(1,fx.h/844*.95));
   g.bindBuffer(g.ARRAY_BUFFER,list);[[4,0],[4,16],[4,32],[1,44]].forEach(([n,at],i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,52,at)});const from=cut(plan.born,t-2.6),to=cut(plan.born,t);if(to>from)g.drawArrays(g.POINTS,from,to-from);if(plan.at||plan.wrapped)g.drawArrays(g.POINTS,count,plan.wrapped?room:plan.at);g.disable(g.BLEND)}
  pass(fx,half,.5,0);pass(half,n1,0,.5);pass(n1,n2,1,0);pass(n2,n1,0,1);pass(n1,m1,.5,0);pass(m1,m2,0,1);pass(m2,w1,.6,0);pass(w1,w2,0,1);pass(w2,w1,1,0);pass(w1,w2,0,1);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,canvas.width,canvas.height);g.useProgram(final.p);
  [textures[0],textures[1],fx.tex,n1.tex,w2.tex].forEach((x,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,x);g.uniform1i(final.u[['bg','lamp','fx','near','wide'][i]],i)});
  g.uniform1f(final.u.now,t);g.uniform1f(final.u.clock,clock);g.uniform1f(final.u.aspect,aspect);g.uniform1f(final.u.photo,textures.photo);g.uniform1f(final.u.on,on?1:0);draw3();
  if(t>SHOW_END)return done();
  frame=requestAnimationFrame(draw)}
 const picture=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);for(const [k,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);ok([x,i.width/i.height])};i.onerror=no;i.src=src});
 const resize=()=>{if(ready)setup()};
 addEventListener('resize',resize);
 Promise.all([picture(innerWidth/innerHeight>.6?'taipei101-wide.webp':'taipei101.webp'),picture('taipei101-lights.webp')]).then(([bg,lamp])=>{if(stopped)return;textures.push(bg[0],lamp[0]);textures.photo=bg[1];setup();ready=true;canvas.className='ready';frame=requestAnimationFrame(draw)},()=>stopped||done());
 return {
  // 第一下開始倒數，之後點哪裡，哪裡就多一朵煙火
  tap(x,y){if(!ready)return;if(!on){on=true;return}if(t<START)return;
   const px=x?(x/W-.5)*aspect/VIEW:(Math.random()-.5)*.6,py=Math.max(.3,((1-(y||H*.3)/H)-GROUND)/VIEW),[extra,stars]=plan.shell(px,py,t+.08),n=extra.length/13;
   if(plan.at+n>room){plan.at=0;plan.wrapped=true}g.bindBuffer(g.ARRAY_BUFFER,list);g.bufferSubData(g.ARRAY_BUFFER,(count+plan.at)*52,extra);plan.at+=n;
   if(plan.more+stars.length>EXTRA){plan.more=0;plan.full=true}g.bindBuffer(g.ARRAY_BUFFER,ribs);g.bufferSubData(g.ARRAY_BUFFER,(plan.lit.length+plan.more)*RIB*60,ribbons(stars));plan.more+=stars.length},
  stop(){stopped=true;cancelAnimationFrame(frame);removeEventListener('resize',resize);g.getExtension('WEBGL_lose_context')?.loseContext();host.replaceChildren()}}}
fireworks.works=()=>{try{const g=document.createElement('canvas').getContext('webgl');g?.getExtension('WEBGL_lose_context')?.loseContext();return !!g}catch{return false}};
