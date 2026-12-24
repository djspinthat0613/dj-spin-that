/* DJ Spin That mirror ball. discoBall(ctx, x, y, radius, seconds, accent) draws a lit, turning mirror ball; discoLight(...) throws soft light around the room. */
(function(){
const LAMPS=[[-.55,-.6,.58,1],[.7,-.35,.62,.8],[.15,.75,.64,.35],[-.85,.2,.48,.45],[.3,-.9,.3,.7]].map(l=>{const n=Math.hypot(l[0],l[1],l[2]);return[l[0]/n,l[1]/n,l[2]/n,l[3]]});
const rnd=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
let spot=null;
function sprite(){if(spot)return spot;spot=document.createElement("canvas");spot.width=spot.height=64;const x=spot.getContext("2d"),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,"rgba(255,255,255,1)");g.addColorStop(.45,"rgba(255,255,255,.55)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return spot}
window.discoLight=function(x,cx,cy,r,t,W,H,power=1){const s=sprite();x.save();x.globalCompositeOperation="lighter";
  for(let ring=1;ring<=9;ring++)for(let j=0;j<13;j++){const a=j/13*6.283+ring*.37+t*.07,d=r*(.9+ring*.95),px=cx+Math.cos(a)*d*1.05,py=cy+Math.sin(a)*d;if(px<-60||px>W+60||py<-60||py>H+60)continue;const z=r*(.12+ring*.028);x.globalAlpha=power*(.05+.16*rnd(ring*31+j))*Math.max(.25,1-ring/12);x.save();x.translate(px,py);x.rotate(a);x.drawImage(s,-z*1.5,-z*.8,z*3,z*1.6);x.restore()}x.restore()};
window.discoBall=function(x,cx,cy,r,t,accent="#e6c577",glow=1){const A=rgb(accent),R=Math.max(12,Math.min(22,Math.round(r/8))),turn=t*.22;
  x.save();x.lineWidth=Math.max(1,r*.018);x.strokeStyle="#8d8d95";x.beginPath();x.moveTo(cx,-4);x.lineTo(cx,cy-r*1.05);x.stroke();x.fillStyle="#6f7078";x.fillRect(cx-r*.09,cy-r*1.09,r*.18,r*.12);
  const base=x.createRadialGradient(cx-r*.3,cy-r*.35,r*.1,cx,cy,r);base.addColorStop(0,"#3a3a44");base.addColorStop(1,"#050507");x.fillStyle=base;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  const glints=[];
  for(let i=0;i<R;i++){const p0=-Math.PI/2+i*Math.PI/R,p1=p0+Math.PI/R,pm=(p0+p1)/2,C=Math.max(5,Math.round(2*R*Math.cos(pm)));
    for(let j=0;j<C;j++){const w=6.2832/C;let q=(j*w+turn)%6.2832;const qm=q+w/2;if(Math.cos(qm)*Math.cos(pm)<.03)continue;
      const id=i*97+j,jx=(rnd(id)-.5)*.16,jy=(rnd(id+.5)-.5)*.16,nx=Math.sin(qm)*Math.cos(pm)+jx,ny=Math.sin(pm)+jy,nz=Math.cos(qm)*Math.cos(pm);
      /* mirror reflection of the view direction */
      const rx=2*nz*nx,ry=2*nz*ny,rz=2*nz*nz-1;let v=.1+.2*Math.max(0,-ry)+.14*Math.max(0,rz)+.1*rnd(id+3),hot=0;
      for(const l of LAMPS){const d=rx*l[0]+ry*l[1]+rz*l[2];if(d>.72){const k=Math.pow((d-.72)/.28,2.4)*l[3];v+=k*1.25;hot=Math.max(hot,k)}}
      const edge=.35+.65*Math.pow(Math.max(0,nz),.55);v=Math.min(1.25,v*edge);const m=Math.min(1,v),warm=rnd(id+9)*.45,c=A.map(a=>Math.round(Math.min(255,255*m*(1-warm)+a*m*warm+(v>1?(v-1)*400:0))));
      const g=.045,a0=q+w*g,a1=q+w*(1-g),b0=p0+(p1-p0)*g,b1=p1-(p1-p0)*g,P=(a,b)=>[cx+Math.sin(a)*Math.cos(b)*r,cy+Math.sin(b)*r];
      const e=[P(a0,b0),P(a1,b0),P(a1,b1),P(a0,b1)];x.fillStyle=`rgb(${c})`;x.beginPath();x.moveTo(...e[0]);x.lineTo(...e[1]);x.lineTo(...e[2]);x.lineTo(...e[3]);x.fill();
      if(hot>.72&&rnd(id+17)>.45)glints.push([(e[0][0]+e[2][0])/2,(e[0][1]+e[2][1])/2,hot])}}
  x.globalCompositeOperation="lighter";const s=sprite();x.globalAlpha=.16*glow;x.drawImage(s,cx-r*1.7,cy-r*1.7,r*3.4,r*3.4);
  for(const[a,b,k]of glints.slice(0,9)){const z=r*.26*k;x.globalAlpha=.55;x.drawImage(s,a-z*.5,b-z*.5,z,z);x.globalAlpha=.8;x.drawImage(s,a-z,b-z*.035,z*2,z*.07);x.drawImage(s,a-z*.035,b-z,z*.07,z*2)}
  x.restore()};
})();
