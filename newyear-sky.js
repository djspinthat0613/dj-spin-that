/* DJ Spin That New Year's sky: stars, a drone show over Seoul, and fireworks. Used by newyear.html.
   nySky({room,stars,front,title,calm}) returns {finale(), party(), pause(on), paused()} */
(function(){
const TAU=6.2832,rnd=Math.random,pick=a=>a[Math.floor(rnd()*a.length)];
const seed=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const PAL=[["#ffe9b0","#e6c577"],["#e3c4ff","#a96bff"],["#ffffff","#ffd98a"],["#ffc2de","#ff7fb8"],["#c9e6ff","#7db8ff"]];
const dots={};
function dot(c){if(dots[c])return dots[c];const s=dots[c]=document.createElement("canvas");s.width=s.height=48;const x=s.getContext("2d"),g=x.createRadialGradient(24,24,0,24,24,24);g.addColorStop(0,"#fff");g.addColorStop(.07,"#fff");g.addColorStop(.2,c);g.addColorStop(.42,c+"55");g.addColorStop(1,c+"00");x.fillStyle=g;x.fillRect(0,0,48,48);return s}

/* ---------- fireworks: rockets climb, then open as one of four kinds ---------- */
function shells(){let ps=[],rockets=[];
  function burst(px,py,b,kind,pal){kind=kind||pick(["peony","peony","willow","ring","heart"]);pal=pal||pick(PAL);
    const n=kind==="heart"?70:kind==="ring"?64:kind==="willow"?90:110,tilt=.35+rnd()*.5;
    for(let i=0;i<n;i++){let a=rnd()*TAU,v=b*(.3+.7*Math.sqrt(rnd())),vx=Math.cos(a)*v,vy=Math.sin(a)*v,l=1.5+rnd()*1,g=70;
      if(kind==="ring"){a=i/n*TAU;vx=Math.cos(a)*b;vy=Math.sin(a)*b*tilt;l=1.6+rnd()*.4}
      if(kind==="heart"){a=i/n*TAU;vx=b*.98*Math.pow(Math.sin(a),3);vy=-b*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17;l=1.9+rnd()*.3;g=34}
      if(kind==="willow"){l=2.4+rnd()*1.1;g=92;vx*=.85;vy*=.85}
      ps.push({x:px,y:py,vx,vy,l,a:0,g,c:kind==="willow"?"#ffd98a":pal[i%2],w:kind==="willow"?.16:.075})}}
  return{burst,
    launch(x,from,to,b,kind,pal){rockets.push({x,y:from,from,to,t:0,d:.75+rnd()*.35,b,kind,pal,sway:(rnd()-.5)*18})},
    busy:()=>ps.length+rockets.length>0,
    step(dt){for(const r of rockets){r.t+=dt;const k=Math.min(1,r.t/r.d);r.y=r.from+(r.to-r.from)*(1-(1-k)*(1-k));if(k>=1){burst(r.x+r.sway,r.to,r.b,r.kind,r.pal);r.gone=1}}
      rockets=rockets.filter(r=>!r.gone);
      ps=ps.filter(p=>(p.a+=dt)<p.l);const k=Math.pow(.3,dt);for(const p of ps){p.vx*=k;p.vy=p.vy*k+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}},
    draw(x,dim=1){x.save();x.globalCompositeOperation="lighter";x.lineCap="round";
      for(const r of rockets){const k=r.t/r.d,px=r.x+r.sway*k;x.globalAlpha=.8*dim*(1-k*.6);x.strokeStyle="#ffe9b0";x.lineWidth=2;x.beginPath();x.moveTo(px,r.y);x.lineTo(px-r.sway*.05,r.y+(1-k)*34+4);x.stroke()}
      for(const p of ps){x.globalAlpha=dim*Math.pow(1-p.a/p.l,1.3);x.strokeStyle=p.c;x.lineWidth=2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*p.w,p.y-p.vy*p.w);x.stroke()}
      x.restore()}}}

/* ---------- drone formations: each returns points in a box centred on 0,0 ---------- */
const N=430;
function fit(pts){const o=[];for(let i=0;i<N;i++)o.push(pts[Math.floor(i*pts.length/N)]);return o.sort((a,b)=>a[0]-b[0]||a[1]-b[1])}
function text(s,w,h){const c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});c.width=w;c.height=h;let f=h*1.36;x.font=`800 ${f}px Lexend,system-ui,sans-serif`;f*=Math.min(1,w*.98/x.measureText(s).width);x.font=`800 ${f}px Lexend,system-ui,sans-serif`;x.textAlign="center";x.textBaseline="alphabetic";x.fillText(s,w/2,h/2+f*.355);
  const d=x.getImageData(0,0,w,h).data;let g=4,p;do{p=[];for(let yy=g/2;yy<h;yy+=g)for(let xx=g/2;xx<w;xx+=g)if(d[(Math.floor(yy)*w+Math.floor(xx))*4+3]>120)p.push([xx-w/2,yy-h/2]);g+=.25}while(p.length>N);return fit(p)}
function heart(h){const p=[],S=h/2/15;for(const[k,n]of[[1,170],[.8,120],[.58,85],[.34,55]])for(let i=0;i<n;i++){const a=i/n*TAU;p.push([S*k*16*Math.pow(Math.sin(a),3),-S*k*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))-S*2])}return fit(p)}
function dipper(w,h){const s=[[-.5,-.16],[-.29,-.36],[-.1,-.2],[.1,-.08],[.16,.3],[.45,.36],[.5,-.02]],k=Math.min(w,h*2.1),P=s.map(q=>[q[0]*k,q[1]*k*.52]),p=[];
  P.forEach((q,i)=>{for(let j=0;j<16;j++){const r=Math.sqrt(j/16)*k*.024,a=j*2.4;p.push([q[0]+Math.cos(a)*r,q[1]+Math.sin(a)*r,1])}});
  for(const[a,b]of[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]])for(let i=1;i<14;i++)p.push([P[a][0]+(P[b][0]-P[a][0])*i/14,P[a][1]+(P[b][1]-P[a][1])*i/14,.55]);return fit(p)}
function ball(r){const p=[];for(let i=0;i<N;i++){const y=1-2*(i+.5)/N;p.push([i*2.39996,y*r,r*Math.sqrt(1-y*y)])}return p}

window.nySky=function(o){
  const room=o.room,x=room.getContext("2d"),sx=o.stars.getContext("2d"),fx=o.front.getContext("2d"),calm=o.calm;
  let W=0,SH=0,HH=0,R=1,back=null,city=null,dawn=0,tw=[],F=[],box={},still=false,last=0,T=0,partyT=0,nextShell=1.5;
  const near=shells(),big=shells();
  const HOLD=7.5,MOVE=3.2,STEP=HOLD+MOVE,NAMES=["year","ball","dipper","heart"],COL={year:"#ffc23d",ball:"#fff1cf",dipper:"#8fb6ff",heart:"#a45cff"};
  /* the still parts (sky glow, far stars, skyline) are drawn once per size */
  function size(){R=Math.min(devicePixelRatio||1,2);W=document.documentElement.clientWidth;SH=o.show();HH=SH+150;
    room.width=W*R;room.height=HH*R;room.style.height=HH+"px";
    back=document.createElement("canvas");back.width=room.width;back.height=room.height;const b=back.getContext("2d");b.scale(R,R);
    let g=b.createLinearGradient(0,0,0,SH);g.addColorStop(0,"#07060d");g.addColorStop(.55,"#150f2b");g.addColorStop(.86,"#3a2250");g.addColorStop(1,"#5e3557");b.fillStyle=g;b.fillRect(0,0,W,SH);
    for(let i=0;i<W*SH/1500;i++){b.globalAlpha=(.25+.6*seed(i+7))*(1-Math.pow(seed(i*3+2),2)*.75);b.fillStyle=seed(i+5)>.8?"#ffe9b0":"#fff";b.beginPath();b.arc(seed(i)*W,Math.pow(seed(i*3+2),1.25)*SH*.82,.5+seed(i+9)*.8,0,7);b.fill()}b.globalAlpha=1;
    city=document.createElement("canvas");city.width=room.width;city.height=room.height;const c=city.getContext("2d");c.scale(R,R);skyline(c);
    tw=[];for(let i=0;i<Math.min(46,W/14);i++)tw.push([seed(i+300)*W,seed(i+400)*SH*.66,3+seed(i+500)*6,seed(i+600)*TAU,.5+seed(i+700)*1.1]);
    /* faint stars all the way down the page */
    const VH=Math.max(innerHeight,screen.height||0);o.stars.width=W*R;o.stars.height=VH*R;o.stars.style.height=VH+"px";sx.setTransform(R,0,0,R,0,0);sx.fillStyle="#fff";for(let i=0;i<W*VH/5200;i++){sx.globalAlpha=.12+.33*seed(i+41);sx.beginPath();sx.arc(seed(i+11)*W,seed(i*5+3)*VH,.5+seed(i+21)*.7,0,7);sx.fill()}
    const w=Math.round(Math.min(W*.86,680)),top=58,h=Math.round(SH-top-(W<760?92:116));box={cx:W/2,cy:top+h/2,w,h};
    F={year:text("2027",w,Math.round(h*.82)),ball:ball(h*.46),dipper:dipper(w,h),heart:heart(h*.9)};tw=tw.filter(s=>Math.abs(s[0]-box.cx)>w*.53||s[1]<top-4||s[1]>top+h);paint()}
  function skyline(b){const base=SH,u=W<760?.72:1;
    /* Namsan and its tower */
    const nx=W*(W<760?.8:.77);b.fillStyle="#1d1230";b.beginPath();b.moveTo(nx-230*u,base);b.quadraticCurveTo(nx-80*u,base-52*u,nx,base-50*u);b.quadraticCurveTo(nx+90*u,base-46*u,nx+250*u,base);b.fill();
    b.fillRect(nx-3*u,base-92*u,6*u,46*u);b.fillRect(nx-9*u,base-90*u,18*u,5*u);b.fillRect(nx-11*u,base-84*u,22*u,8*u);b.fillRect(nx-1*u,base-124*u,2*u,34*u);b.fillStyle="#d3a6ff";b.fillRect(nx-11*u,base-82*u,22*u,2.5*u);b.fillStyle="#ff9aa8";b.beginPath();b.arc(nx,base-124*u,1.8,0,7);b.fill();
    for(let layer=0;layer<2;layer++){let px=-8,i=layer*200;while(px<W){const w=(14+seed(i+1)*26)*u,h=(layer?12+seed(i+2)*30:20+seed(i+2)*44)*u*(Math.abs(px-nx)<70*u?.45:1);b.fillStyle=layer?"#0d0818":"#1a1030";b.fillRect(px,base-h,w+1,h);
      for(let yy=base-h+5;yy<base-4;yy+=6*u)for(let xx=px+4;xx<px+w-3;xx+=5.5*u)if(seed(xx*3.1+yy*7.7+i)>.62){b.globalAlpha=.35+.5*seed(xx+yy);b.fillStyle=seed(xx*yy)>.75?"#d9b3ff":"#ffd98a";b.fillRect(xx,yy,1.8,2.2)}b.globalAlpha=1;px+=w+(layer?seed(i+3)*8*u:0);i+=3}}}
  function pos(name,i,t){const p=F[name][i];if(name!=="ball")return[p[0],p[1],p[2]||1];const a=p[0]+t*.45,z=Math.cos(a);const flash=Math.pow(Math.max(0,Math.sin(a*1+p[1]*.09+.6)),14);return[Math.sin(a)*p[2],p[1],(z>0?.42+.4*z:.1)+flash*.9*(z>0)]}
  function drones(t,frozen,nite=1){const n=Math.floor(t/STEP),u=t-n*STEP,A=NAMES[n%4],B=NAMES[(n+1)%4],m=frozen?0:Math.max(0,(u-HOLD)/MOVE),s=dot(COL[A]),s2=dot(COL[B]);
    const rise=frozen?1:Math.min(1,T/2.6),z0=Math.max(8,Math.min(13,box.h/16));x.globalCompositeOperation="lighter";
    for(let i=0;i<N;i++){const a=pos(A,i,t);let px=a[0],py=a[1],v=a[2],sp=s;
      if(m>0){const d=seed(i+50)*.3,k=Math.min(1,Math.max(0,(m-d)/.7)),e=k*k*(3-2*k),b=pos(B,i,t),lift=Math.sin(e*Math.PI)*(seed(i)-.5)*box.h*.4;px+=(b[0]-px)*e;py+=(b[1]-py)*e+lift;v=(v+(b[2]-v)*e)*(1-.35*Math.sin(e*Math.PI));if(e>.5)sp=s2}
      if(rise<1){const k=Math.min(1,Math.max(0,(rise-seed(i+80)*.35)/.65)),e=1-Math.pow(1-k,3);py=(SH-box.cy)*(1-e)+py*e;v*=e}
      const q=z0*(.75+.35*Math.min(1.4,v));px+=box.cx+Math.sin(t*1.1+i)*.7;py+=box.cy+Math.cos(t*.9+i*1.7)*.7;x.globalAlpha=Math.min(1,v)*nite;x.drawImage(sp,px-q/2,py-q/2,q,q)}
    x.globalCompositeOperation="source-over";x.globalAlpha=1;return m}
  /* first sunrise: dawn 0 = night, about .5 = sun at the rooftops, 1 = golden morning */
  function sunrise(){const d=dawn,mix=(a,cols)=>{const g=x.createLinearGradient(0,0,0,SH);cols.forEach((c,i)=>g.addColorStop(i/(cols.length-1),c));x.globalAlpha=Math.max(0,Math.min(1,a));x.fillStyle=g;x.fillRect(0,0,W,SH)};
    mix(d*2.4,["#1b1a45","#4a2c6b","#b0476f","#ff8a4f"]);mix((d-.42)*1.9,["#4f78bd","#a9a3c9","#ffc18f","#ffe0a3"]);
    const s=Math.max(0,(d-.3)/.7),r=Math.min(46,W*.085),cx=W*.36,cy=SH+r-s*(SH*.5+r);if(s>0){x.globalAlpha=Math.min(1,s*2.5);x.globalCompositeOperation="lighter";
      let g=x.createRadialGradient(cx,cy,r*.5,cx,cy,r*6);g.addColorStop(0,"rgba(255,206,120,.85)");g.addColorStop(.3,"rgba(255,150,80,.32)");g.addColorStop(1,"rgba(255,120,70,0)");x.fillStyle=g;x.fillRect(0,0,W,SH);
      x.globalCompositeOperation="source-over";g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,"#fffbe8");g.addColorStop(.75,"#ffe9a8");g.addColorStop(1,"#ffcf6b");x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill()}
    x.globalAlpha=1}
  function shoot(kind){/* keep to the sides so the drone picture stays readable */const side=rnd()<.5?rnd()*.24:.76+rnd()*.24;near.launch(W*side,SH-20,SH*(.18+rnd()*.34),Math.min(W,900)*(.13+rnd()*.09)+30,kind)}
  function paint(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,room.width,room.height);x.drawImage(back,0,0);x.setTransform(R,0,0,R,0,0);if(dawn>0){x.save();x.beginPath();x.rect(0,0,W,SH);x.clip();sunrise();x.restore()}x.drawImage(city,0,0,W,HH);const nite=Math.max(0,1-dawn*2.4);
    for(const s of tw){const k=calm.matches?.6:.35+.65*Math.pow(.5+.5*Math.sin(T*s[4]+s[3]),2),z=s[2];x.globalAlpha=k*nite;x.fillStyle="#fff";x.beginPath();x.moveTo(s[0],s[1]-z);x.quadraticCurveTo(s[0],s[1],s[0]+z,s[1]);x.quadraticCurveTo(s[0],s[1],s[0],s[1]+z);x.quadraticCurveTo(s[0],s[1],s[0]-z,s[1]);x.quadraticCurveTo(s[0],s[1],s[0],s[1]-z);x.fill()}x.globalAlpha=1;
    near.draw(x,partyT>0?1:.8);if(nite>0)drones(T,calm.matches,nite);
    /* the river: the sky again, upside down and squashed, fading out under the title */
    const rh=110;x.save();x.globalAlpha=.5;x.translate(0,SH);x.scale(1,-1);x.drawImage(room,0,(SH-rh*2.4)*R,W*R,rh*2.4*R,0,-rh,W,rh);x.restore();
    const g=x.createLinearGradient(0,SH,0,SH+rh);g.addColorStop(0,"rgba(17,10,29,.35)");g.addColorStop(.5,"rgba(17,10,29,.86)");g.addColorStop(1,"#110a1d");x.fillStyle=g;x.fillRect(0,SH,W,rh+1);
    x.globalCompositeOperation="destination-out";const f=x.createLinearGradient(0,SH+rh-20,0,HH);f.addColorStop(0,"rgba(0,0,0,0)");f.addColorStop(1,"#000");x.fillStyle=f;x.fillRect(0,SH+rh-20,W,HH);x.globalCompositeOperation="source-over"}
  function loop(n){requestAnimationFrame(loop);if(document.hidden||calm.matches||still||scrollY>HH||n-last<15)return;const dt=Math.min(.05,(n-last)/1000);last=n;step(dt);paint()}
  function step(dt){T+=dt;partyT-=dt;nextShell-=dt;if(nextShell<=0){if(partyT>0){shoot();nextShell=.42+rnd()*.2}else{if(dawn<.2)shoot();nextShell=2.6+rnd()*2.4}}near.step(dt)}
  /* midnight: about 20 seconds of fireworks in front of the whole page */
  let run=0;
  function finale(){const me=++run;T=0;if(calm.matches)return;const w=innerWidth,h=innerHeight,cv=o.front;cv.width=w*R;cv.height=h*R;fx.setTransform(R,0,0,R,0,0);cv.classList.add("on");let t0=performance.now(),l=t0,next=t0;
    (function draw(t){if(run!==me)return;const dt=Math.min(.05,Math.max(0,(t-l)/1000));l=t;fx.clearRect(0,0,w,h);
      if(t>=next&&t-t0<18000){next=t+520+rnd()*420;big.launch(w*(.1+rnd()*.8),h,h*(.12+rnd()*.36),Math.min(w,900)*(.24+rnd()*.2))}
      big.step(dt);big.draw(fx);if(t-t0<22000)requestAnimationFrame(draw);else cv.classList.remove("on")})(t0)}
  let ow=0;addEventListener("resize",()=>{if(document.documentElement.clientWidth!==ow){ow=document.documentElement.clientWidth;size()}});
  ow=document.documentElement.clientWidth;size();requestAnimationFrame(loop);
  if(document.fonts)document.fonts.load('800 100px Lexend',"2027").then(size,()=>{});
  calm.addEventListener&&calm.addEventListener("change",paint);
  return{finale,stop(){run++;o.front.classList.remove("on")},party(){partyT=5;nextShell=0},pause(v){still=v},paused:()=>still,
    dawn(v){v=Math.max(0,Math.min(1,v));if(v===dawn)return;dawn=v;if(calm.matches||still)paint()},
    /* testing only: jump the show to a moment */ seek(s){while(T<s)step(1/30);paint()}}};
})();
