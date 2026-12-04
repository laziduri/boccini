/* Boccini — the coded turn. The glass and cap stay put; the label band is unwrapped and redrawn on a cylinder
   at angle theta, so a single packshot reads as a bottle turning. Load after products.js.
   Metrics are measured on the 1400x2200 source PNGs: y0..y1 is the band, lx the label, bx the body. */
BOCCINI.METRICS={
  pdrn:{y0:862,y1:1914,lx0:297,lx1:1104,bx0:260,bx1:1140},
  am:  {y0:862,y1:1917,lx0:294,lx1:1106,bx0:259,bx1:1140},
  sb:  {y0:867,y1:1893,lx0:318,lx1:1085,bx0:283,bx1:1116},
  el:  {y0:844,y1:1908,lx0:304,lx1:1097,bx0:271,bx1:1128},
  or:  {y0:850,y1:1925,lx0:291,lx1:1111,bx0:259,bx1:1141},
  // the jars are printed straight onto a white tub, so their studio shading is lifted off first and laid back after the turn
  spirulina:{y0:470,y1:1945,lx0:96,lx1:1303,bx0:90,bx1:1309,flat:true},
  hyocean:  {y0:475,y1:1890,lx0:76,lx1:1322,bx0:69,bx1:1329,flat:true}
};
BOCCINI.turner=function(cv,p,K=0.6){
  const M=BOCCINI.METRICS[p.id], W=Math.round(1400*K), H=Math.round(2200*K), ctx=cv.getContext('2d');
  const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
  cv.width=W; cv.height=H;
  let src=null, flat=null, shade=null, white='#fff', m=null, last=NaN, want=0;
  const img=new Image(); img.src=BOCCINI.image(p);
  img.onload=()=>{
    const s=document.createElement('canvas'); s.width=W; s.height=H;
    const sc=s.getContext('2d',{willReadFrequently:true}); sc.drawImage(img,0,0,W,H);
    if(M){ m={}; for(const k of ['y0','y1','lx0','lx1','bx0','bx1']) m[k]=Math.round(M[k]*K); }
    if(M&&M.flat) try{
      const bw=m.lx1-m.lx0, bh=m.y1-m.y0, d=sc.getImageData(m.lx0,m.y0,bw,bh), px=d.data, L=new Float32Array(bw);
      for(let x=0;x<bw;x++){ const col=[]; for(let y=0;y<bh;y+=3){ const i=(y*bw+x)*4; col.push(px[i]+px[i+1]+px[i+2]); }
        col.sort((a,b)=>a-b); L[x]=col[Math.floor(col.length*0.9)]/3; }                       // how bright the bare tub is in this column
      const Ls=L.map((_,x)=>{ let t=0,n=0; for(let k=-3;k<=3;k++){ const v=L[x+k]; if(v){ t+=v; n++; } } return t/n; });
      let ref=0; Ls.forEach(v=>{ if(v>ref) ref=v; });
      for(let x=0;x<bw;x++){ const g=ref/Ls[x]; for(let y=0;y<bh;y++){ const i=(y*bw+x)*4; px[i]=Math.min(255,px[i]*g); px[i+1]=Math.min(255,px[i+1]*g); px[i+2]=Math.min(255,px[i+2]*g); } }
      flat=document.createElement('canvas'); flat.width=bw; flat.height=bh; flat.getContext('2d').putImageData(d,0,0);
      shade=document.createElement('canvas'); shade.width=bw; shade.height=1; const hc=shade.getContext('2d');
      for(let x=0;x<bw;x++){ const v=Math.round(Ls[x]/ref*255); hc.fillStyle=`rgb(${v},${v},${v})`; hc.fillRect(x,0,1,1); }
      white=`rgb(${ref|0},${ref|0},${ref|0})`;
    }catch(e){ flat=null; }
    src=s; last=NaN; draw(want);
  };
  function draw(theta){
    want=theta; if(!src) return;
    theta=Math.atan2(Math.sin(theta),Math.cos(theta));
    if(Math.abs(theta-last)<0.004) return; last=theta;
    ctx.clearRect(0,0,W,H); ctx.drawImage(src,0,0);
    if(REDUCED||!m||Math.abs(theta)<0.004) return;
    const cx=(m.bx0+m.bx1)/2, r=(m.bx1-m.bx0)/2, bw=m.lx1-m.lx0, bh=m.y1-m.y0, half=Math.asin(Math.min(1,(m.lx1-cx)/r));
    if(!flat) ctx.clearRect(m.lx0,m.y0,bw,bh);
    for(let x=m.lx0; x<m.lx1; x++){
      const phi=Math.asin(Math.max(-1,Math.min(1,(x+0.5-cx)/r)));
      let u=phi+theta; u=Math.atan2(Math.sin(u),Math.cos(u));
      const front=Math.abs(u)<=half;
      let sx = front ? cx+r*Math.sin(u) : (u>0 ? m.lx1-1 : m.lx0);
      sx=Math.max(m.lx0,Math.min(m.lx1-1,Math.round(sx)));
      if(flat){                                                            // bare tub round the back
        if(front) ctx.drawImage(flat,sx-m.lx0,0,1,bh,x,m.y0,1,bh); else { ctx.fillStyle=white; ctx.fillRect(x,m.y0,1,bh); }
      } else {                                                             // blank paper continues round the back
        ctx.drawImage(src,sx,m.y0,1,bh,x,m.y0,1,bh);
        if(!front){ const back=Math.min(1,(Math.abs(u)-half)/0.7); ctx.globalCompositeOperation='source-atop'; ctx.fillStyle=`rgba(70,45,20,${0.14*back})`; ctx.fillRect(x,m.y0,1,bh); ctx.globalCompositeOperation='source-over'; }
      }
    }
    if(flat){ ctx.globalCompositeOperation='multiply'; ctx.drawImage(shade,0,0,bw,1,m.lx0,m.y0,bw,bh); ctx.globalCompositeOperation='source-over'; }
  }
  return draw;
};
