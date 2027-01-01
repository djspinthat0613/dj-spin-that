/* My flip journal: turns a fan's year into a little book that flips by itself.
   flip-journal.html: one page per month, 1 or 2 pictures on each (pages:[{month,moment,media:[a,b]}], no tape).
   mixtape.html (until Jan 3, 2027): 7 moments, photos and songs, the tape last.
   djJournal(o) returns {length, draw(ctx, width, seconds), page(n)}. Everything is drawn on the fan's own phone.
   o = {H, k, q (theme colors), title, who, wish, pages:[{moment, song, from, media}], tape(ctx,seconds)} */
{
const HAND='"Gaegu","Nanum Pen Script","Lexend",cursive',NOTE='"Gochi Hand","Gaegu","Lexend",cursive';
const PAPER="#f7f0e4",PEN="#21142f",SOFT="#5b4a6e",COL=["#ff2a4b","#ff63a9","#a855f7","#f0a92e"];
const TURN=.95,HOLD={cover:1.8,photo:2.3,two:2.9,video:3.2,tape:3.4};
const all=p=>p&&p.media?[].concat(p.media):[],vids=p=>all(p).filter(m=>m.vid);
const rnd=n=>{const v=Math.sin(n*127.1+3.7)*43758.5453;return v-Math.floor(v)};
const ease=p=>p*p*(3-2*p);
function star(x,a,b,r){x.beginPath();for(let i=0;i<10;i++){const z=i%2?r*.45:r,t=i*Math.PI/5;x[i?"lineTo":"moveTo"](a+z*Math.sin(t),b-z*Math.cos(t))}x.fill()}
function heart(x,a,b,s){x.beginPath();for(let i=0;i<=40;i++){const t=i/40*Math.PI*2;x[i?"lineTo":"moveTo"](a+s*Math.sin(t)**3,b-s*(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/16)}x.fill()}
function washi(x,a,b,w,h,r,c){x.save();x.translate(a,b);x.rotate(r);x.globalAlpha=.8;x.fillStyle=c;x.fillRect(-w/2,-h/2,w,h);x.beginPath();x.rect(-w/2,-h/2,w,h);x.clip();x.globalAlpha=.3;x.strokeStyle="#fff";x.lineWidth=7;for(let k=-w/2-h;k<w/2;k+=22){x.beginPath();x.moveTo(k,h/2);x.lineTo(k+h,-h/2);x.stroke()}x.restore()}
/* fill the photo space, and keep the top of tall pictures so faces aren't cut off */
function fill(x,m,a,b,w,h){const e=m.el,ew=e.videoWidth||e.width,eh=e.videoHeight||e.height;if(!ew)return;const k=Math.max(w/ew,h/eh),sw=w/k,sh=h/k;x.drawImage(e,(ew-sw)/2,(eh-sh)*.14,sw,sh,a,b,w,h)}
/* handwriting that shrinks, then wraps onto two lines, so long moments still fit */
function write(x,s,cx,cy,w,big,small,font,weight){let z=big,L=[s];for(;z>=small;z-=2){x.font=`${weight} ${z}px ${font}`;if(x.measureText(s).width<=w){L=[s];break}
    const W=s.split(/\s+/);let best=null;for(let i=1;i<W.length;i++){const a=W.slice(0,i).join(" "),b=W.slice(i).join(" "),m=Math.max(x.measureText(a).width,x.measureText(b).width);if(m<=w&&(!best||m<best.m))best={m,l:[a,b]}}if(best){L=best.l;break}}
  x.font=`${weight} ${Math.max(z,small)}px ${font}`;x.textAlign="center";x.textBaseline="middle";const g=Math.max(z,small)*.98;L.forEach((v,i)=>x.fillText(v,cx,cy+(i-(L.length-1)/2)*g,w));x.textAlign="left";x.textBaseline="alphabetic"}
function paper(x,PH,n,edge){x.fillStyle=PAPER;x.fillRect(0,0,1000,PH);x.fillStyle="#d8ccbe";for(let b=40;b<PH;b+=40)for(let a=40;a<1000;a+=40)x.fillRect(a-2,b-2,4,4);
  const g=x.createLinearGradient(0,0,90,0);g.addColorStop(0,"rgba(40,20,50,.24)");g.addColorStop(1,"rgba(40,20,50,0)");x.fillStyle=g;x.fillRect(0,0,90,PH);
  for(let i=0;i<8;i++){if(edge&&i>1&&i<6)continue;const top=i%2,a=(top?[110,320,690,edge?890:810]:[120,360,620,870])[i>>1]+rnd(n*9+i)*50-25,b=top?26+rnd(n*5+i)*36:PH-26-rnd(n*7+i)*34;x.fillStyle=COL[(i+n)%4];(i%3?heart:star)(x,a,b,17+rnd(n+i*3)*13)}}
function record(x,cx,cy,R,c){x.fillStyle="#1c1428";x.beginPath();x.arc(cx,cy,R,0,7);x.fill();x.strokeStyle="#46385c";x.lineWidth=Math.max(1.5,R/85);for(let r=R*.44;r<R*.96;r+=R*.09){x.beginPath();x.arc(cx,cy,r,0,7);x.stroke()}x.fillStyle=c;x.beginPath();x.arc(cx,cy,R*.34,0,7);x.fill();x.fillStyle=PAPER;x.beginPath();x.arc(cx,cy,R*.06,0,7);x.fill()}
function coverPage(x,PH,o){const g=x.createLinearGradient(0,0,0,PH);g.addColorStop(0,o.q[4]);g.addColorStop(1,o.q[2]);x.fillStyle=g;x.fillRect(0,0,1000,PH);
  for(let i=0;i<170;i++){x.globalAlpha=.35+.6*rnd(i+.4);x.fillStyle="#fff";const r=1+rnd(i+.8)*2.4;x.beginPath();x.arc(rnd(i)*1000,rnd(i+.5)*PH,r,0,7);x.fill()}x.globalAlpha=1;
  x.fillStyle="rgba(0,0,0,.35)";x.fillRect(0,0,58,PH);x.fillStyle="rgba(255,255,255,.25)";x.fillRect(58,0,3,PH);
  const D=[[0,8],[30,0],[56,14],[84,27],[92,56],[134,60],[140,26]],k=5,X=170,Y=PH*.085,P=D.map(d=>[X+d[0]*k,Y+d[1]*k]);x.strokeStyle=o.q[3];x.lineWidth=5;x.lineJoin="round";x.beginPath();P.forEach((d,i)=>i?x.lineTo(...d):x.moveTo(...d));x.lineTo(...P[3]);x.stroke();x.fillStyle="#ffe18c";for(const d of P)star(x,d[0],d[1],34);
  const cy=PH*.62;x.save();x.translate(530,cy);x.rotate(.03);x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=30;x.shadowOffsetY=14;x.fillStyle=PAPER;x.fillRect(-390,-270,780,540);x.shadowColor="transparent";x.strokeStyle="#a855f7";x.lineWidth=5;x.strokeRect(-374,-254,748,508);
  x.fillStyle=PEN;write(x,"My "+o.title+" 2026",0,-160,690,120,60,HAND,700);x.fillStyle="#d61e3e";write(x,"Journal",0,-8,690,190,60,HAND,700);x.fillStyle=SOFT;write(x,o.who||(o.tape?"in "+o.n+" page"+(o.n===1?"":"s"):"month by month"),0,150,680,84,36,NOTE,400);x.restore();washi(x,530,cy-272,270,62,-.05,COL[1]);x.fillStyle=o.q[3];heart(x,530,PH-(PH-cy-270)/2-6,46)}
function momentPage(x,PH,o,p,n){const c=COL[n%4],story=PH>1400,big=p.moment||p.song,small=p.moment?p.song:p.from,ph=story?1060:648,rot=[-.032,.026,-.02,.034][n%4];
  if(p.media){const w=800,h=ph+110;x.save();x.translate(506,74+h/2);x.rotate(rot);x.shadowColor="rgba(30,10,40,.4)";x.shadowBlur=26;x.shadowOffsetX=8;x.shadowOffsetY=14;x.fillStyle="#fff";x.fillRect(-w/2,-h/2,w,h);x.shadowColor="transparent";x.fillStyle="#d9d2cc";x.fillRect(-w/2+30,-h/2+30,w-60,ph);x.beginPath();x.rect(-w/2+30,-h/2+30,w-60,ph);x.clip();fill(x,p.media,-w/2+30,-h/2+30,w-60,ph);x.restore();washi(x,506,80,260,62,-rot*2,COL[(n+1)%4])}
  else record(x,500,74+(ph+110)/2,story?370:300,c);
  const top=74+ph+110,mid=top+(PH-top-(small?150:60))/2+(small?4:0);
  x.fillStyle=PEN;if(big)write(x,big,500,mid,860,story?112:92,46,HAND,700);
  if(small){x.font=`400 ${story?58:52}px ${NOTE}`;const w=Math.min(700,x.measureText(small).width),a=500-w/2-44,b=PH-112;record(x,a,b,34,c);x.fillStyle=SOFT;x.textBaseline="middle";x.fillText(small,a+56,b,700);x.textBaseline="alphabetic"}
  x.fillStyle=c;x.beginPath();x.arc(930,74,36,0,7);x.fill();x.fillStyle=n%4===3?PEN:"#fff";x.font=`700 50px ${HAND}`;x.textAlign="center";x.textBaseline="middle";x.fillText(n+1,930,76);x.textAlign="left";x.textBaseline="alphabetic"}
/* one month: its name on top, 1 or 2 taped pictures, the fan's own words under them */
function monthPage(x,PH,o,p,n){const c=COL[n%4],L=all(p),story=PH>1400,top=story?215:165,bot=PH-(p.moment?(story?270:205):110),h=bot-top;
  x.fillStyle=c==="#f0a92e"?"#b06f00":c==="#ff63a9"?"#d3337c":c==="#a855f7"?"#8a35dd":"#d61e3e";write(x,p.month,500,story?118:92,760,story?150:124,70,HAND,700);
  const pic=(m,cx,cy,w,hh,rot,i)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.shadowColor="rgba(30,10,40,.4)";x.shadowBlur=24;x.shadowOffsetX=6;x.shadowOffsetY=12;x.fillStyle="#fff";x.fillRect(-w/2,-hh/2,w,hh);x.shadowColor="transparent";x.beginPath();x.rect(-w/2+20,-hh/2+20,w-40,hh-70);x.fillStyle="#d9d2cc";x.fill();x.clip();fill(x,m,-w/2+20,-hh/2+20,w-40,hh-70);x.restore();washi(x,cx,cy-hh/2+4,Math.min(230,w*.5),54,-rot*2,COL[(n+1+i)%4])};
  const s=n%2?1:-1;
  if(L.length===1)pic(L[0],504,top+h/2+8,story?860:780,h-26,s*.022,0);
  else if(L.length===2&&story){const g=h/2;pic(L[0],430,top+g/2+4,720,g+20,-.03,0);pic(L[1],580,top+g*1.5-4,720,g+10,.028,1)}
  else if(L.length===2){pic(L[0],272,top+h/2-8,446,h-50,-.03,0);pic(L[1],734,top+h/2+22,446,h-50,.028,1)}
  else record(x,500,top+h/2,story?340:280,c);
  if(p.moment){x.fillStyle=PEN;write(x,p.moment,500,PH-(story?142:104),860,story?104:86,46,HAND,700)}}
function lastPage(x,PH,o){x.fillStyle=PEN;write(x,"that was",500,PH*.13,820,110,60,HAND,700);x.fillStyle="#d61e3e";write(x,"my 2026",500,PH*.24,820,190,60,HAND,700);
  const D=[[0,8],[30,0],[56,14],[84,27],[92,56],[134,60],[140,26]],k=5,X=150,Y=PH*.37,P=D.map(d=>[X+d[0]*k,Y+d[1]*k]);x.strokeStyle="#8a35dd";x.lineWidth=6;x.lineJoin="round";x.beginPath();P.forEach((d,i)=>i?x.lineTo(...d):x.moveTo(...d));x.lineTo(...P[3]);x.stroke();x.fillStyle="#f0a92e";for(const d of P)star(x,d[0],d[1],40);
  x.fillStyle=SOFT;write(x,"see you in 2027, Bangtan",500,PH*.76,860,88,40,NOTE,400);x.fillStyle="#a855f7";heart(x,500,PH*.88,52)}
function tapePage(x,PH,o,t){x.fillStyle=PEN;write(x,"and my mixtape",500,PH*.15,820,120,60,HAND,700);x.save();x.translate(500,PH*.48);x.rotate(-.045);x.scale(.9,.9);o.tape(x,t);x.restore();washi(x,500,PH*.48-292,250,60,.06,COL[2]);if(o.wish){x.fillStyle=SOFT;write(x,"my wish: "+o.wish,500,PH*.84,860,76,40,NOTE,400)}else{x.fillStyle=COL[0];heart(x,500,PH*.85,52)}}
window.djJournal=o=>{const H=o.H,story=H>1500,PX=40,PY=story?110:40,PW=1000,PH=H-PY-(story?180:112),k=o.k,pages=[{kind:"cover"},...o.pages.map((p,i)=>({kind:"moment",p,i})),{kind:"tape"}];o.n=o.pages.length;
  const T=[];let at=0;pages.forEach((g,i)=>{g.at=at;at+=g.kind==="cover"?HOLD.cover:g.kind==="tape"?HOLD.tape:vids(g.p).length?Math.min(HOLD.video,Math.max(all(g.p).length>1?HOLD.two:1.4,...vids(g.p).map(m=>m.el.duration||0))):all(g.p).length>1?HOLD.two:HOLD.photo;if(g.kind!=="tape"){T.push(at);at+=TURN}});
  const make=()=>{const c=document.createElement("canvas");c.width=Math.round(PW*k);c.height=Math.round(PH*k);return c};
  const back=make();{const x=back.getContext("2d");x.scale(k,k);x.fillStyle="#e9dfd0";x.fillRect(0,0,PW,PH)}
  let shown=-1;
  function get(i,t){const g=pages[i],live=(g.kind==="tape"&&o.tape)||vids(g.p).length;if(!g.c)g.c=make();else if(!live||(g.last===t))return g.c;g.last=t;const x=g.c.getContext("2d");x.setTransform(k,0,0,k,0,0);
    if(g.kind==="cover")coverPage(x,PH,o);else{paper(x,PH,i,g.p&&g.p.month);if(g.kind==="tape")(o.tape?tapePage:lastPage)(x,PH,o,t);else (g.p.month?monthPage:momentPage)(x,PH,o,g.p,g.i)}return g.c}
  /* one paper page bending over: thin strips, each one leaning a little more than the last */
  function turn(x,img,p,px){const n=70,du=PW/n,th0=ease(p)*Math.PI,bend=1.05*Math.sin(Math.PI*p),F=2600;let a=0,z=0;const pt=[];
    for(let i=0;i<=n;i++){const s=F/(F-z),th=Math.max(0,Math.min(Math.PI,th0+bend*(.55-i/n)));pt.push([PX+a*s+(s-1)*(PX-540),s,th]);a+=du*Math.cos(th);z+=du*Math.sin(th)}
    const edge=Math.max(pt[n][0],pt[n>>1][0]);if(edge>PX&&p<.8){const g=x.createLinearGradient(edge,0,edge+150,0);g.addColorStop(0,"rgba(20,8,30,.42)");g.addColorStop(1,"rgba(20,8,30,0)");x.fillStyle=g;x.fillRect(edge,PY,Math.max(0,Math.min(150,PX+PW-edge)),PH)}
    const cw=img.width/n;for(let i=0;i<n;i++){const x0=pt[i][0],x1=pt[i+1][0],s=pt[i][1],front=x1>=x0,l=Math.round(Math.min(x0,x1)*px)/px,w=Math.round(Math.max(x0,x1)*px)/px-l,h=PH*s,y=PY+PH/2-h/2;if(l>1080||l+w<0||w<=0)continue;
      if(front)x.drawImage(img,i*cw,0,cw,img.height,l,y,w,h);else x.drawImage(back,0,0,4,back.height,l,y,w,h);
      const d=(front?.38:.45)*(1-Math.abs(Math.cos(pt[i][2])))+(front?0:.06);if(d>.01){x.fillStyle=`rgba(24,10,34,${d.toFixed(3)})`;x.fillRect(l,y,w,h)}}}
  function draw(x,W,t){const s=W/1080;x.setTransform(s,0,0,s,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#0b0713");g.addColorStop(1,o.q[2]);x.fillStyle=g;x.fillRect(0,0,1080,H);
    let i=T.findIndex(v=>t<v),b=i<0?pages.length-1:i,tn=b>0&&t<T[b-1]+TURN?b-1:-1;
    if(b!==shown){const on=vids(pages[b].p);if(shown>=0)for(const m of vids(pages[shown].p))if(!on.includes(m)&&o.tape===undefined)m.el.pause();shown=b;for(const m of on){try{m.el.currentTime=0;m.el.play().catch(()=>{})}catch(e){}}}
    const left=pages.length-1-b;for(let e=left;e>0;e--){x.fillStyle=e%2?"#d9cdbb":"#efe6d8";x.fillRect(PX+8,PY+e*3,PW-8+e*3,PH)}
    x.save();x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=30*s;x.shadowOffsetY=12*s;x.drawImage(get(b,t),PX,PY,PW,PH);x.restore();if(tn>=0)turn(x,get(tn,t),(t-T[tn])/TURN,s);
    x.font='600 38px "Lexend",system-ui,sans-serif';x.textAlign="right";x.fillStyle="#fff";x.fillText("Fan-made · djspinthat.net",1024,H-(story?72:34));x.textAlign="left"}
  return{length:at,draw,pages:pages.length,starts:pages.map(g=>g.at)}};
}
