{
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const T=(x,y,t,a='middle',sz=12,c='var(--mute)',f='Inter,sans-serif')=>`<text x="${x}" y="${y}" text-anchor="${a}" font-size="${sz}" fill="${c}" font-family="${f}">${t}</text>`;
const path=pts=>pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+','+p[1].toFixed(1)).join('');
const frame=(s)=>{const W=s.clientWidth,H=s.clientHeight;const small=W<420;return {W,H,small,L:small?10:48,R:small?10:16,Tp:small?10:18,B:small?10:40}};

/* A: return level */
const mu=100,sg=25,xi=0.1,zT=t=>mu+sg/xi*(Math.pow(-Math.log(1-1/t),-xi)-1);
seed=7;const ptsA=[];for(let i=1;i<=40;i++){const t=41/i;ptsA.push([t,zT(t)*(0.93+0.14*rnd())])}
const A=s=>{const {W,H,small,L,R,Tp,B}=frame(s);if(!W)return;
 const lx=v=>L+Math.log10(v)/3*(W-L-R),ly=v=>Tp+(1-(v-60)/260)*(H-Tp-B);
 const Ts=[];for(let k=0;k<=60;k++)Ts.push(Math.pow(10,0.02+k*2.98/60));
 const band=Ts.map(t=>[lx(t),ly(zT(t)*(1+0.06*Math.log10(t)**1.4))]).concat(Ts.slice().reverse().map(t=>[lx(t),ly(zT(t)*(1-0.05*Math.log10(t)**1.3))]));
 const grid=[1,10,100,1000].map(v=>`<line x1="${lx(v)}" x2="${lx(v)}" y1="${Tp}" y2="${H-B}" stroke="var(--rule)"/>`+T(lx(v),H-B+18,v)).join('')+[100,200,300].map(v=>`<line x1="${L}" x2="${W-R}" y1="${ly(v)}" y2="${ly(v)}" stroke="var(--rule)"/>`+(small?'':T(L-8,ly(v)+4,v,'end'))).join('');
 const t1=lx(100),z1=ly(zT(100));
 s.innerHTML=`<clipPath id="cA"><rect x="${L}" y="${Tp}" width="${W-L-R}" height="${H-Tp-B}"/></clipPath>${grid}<g clip-path="url(#cA)"><polygon points="${band.map(p=>p.join(',')).join(' ')}" fill="var(--soft)"/><path d="${path(Ts.map(t=>[lx(t),ly(zT(t))]))}" fill="none" stroke="var(--acc)" stroke-width="2.4"/></g>`+
 ptsA.map(([t,z])=>`<circle cx="${lx(t)}" cy="${ly(z)}" r="3.2" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.2"/>`).join('')+
 `<line x1="${t1}" x2="${t1}" y1="${z1}" y2="${H-B}" stroke="var(--acc)" stroke-dasharray="3 4"/><circle cx="${t1}" cy="${z1}" r="5" fill="var(--acc)"/>`+T(t1-8,z1-10,'100-year level','end',13,'var(--ink)','Spectral,serif')+T((L+W-R)/2,H-6,'Return period (years)');};

/* B: GEV densities */
const gev=(x,k)=>{if(Math.abs(k)<1e-9){const t=Math.exp(-x);return t*Math.exp(-t)}const u=1+k*x;if(u<=0)return 0;const t=Math.pow(u,-1/k);return Math.pow(t,k+1)*Math.exp(-t)};
const Bf=s=>{const {W,H,small,L,R,Tp,B}=frame(s);if(!W)return;
 const x0=-3,x1=6,lx=v=>L+(v-x0)/(x1-x0)*(W-L-R),ly=v=>Tp+(1-v/0.5)*(H-Tp-B);
 const ks=[[-0.4,'var(--c3)','ξ = −0.4 (bounded)'],[0,'var(--ink)','ξ = 0 (Gumbel)'],[0.4,'var(--acc)','ξ = 0.4 (heavy tail)']];
 const xs=[];for(let i=0;i<=300;i++)xs.push(x0+i*(x1-x0)/300);
 let out=[-2,0,2,4,6].map(v=>`<line x1="${lx(v)}" x2="${lx(v)}" y1="${Tp}" y2="${H-B}" stroke="var(--rule)"/>`+T(lx(v),H-B+18,v)).join('');
 out+=`<line x1="${L}" x2="${W-R}" y1="${ly(0)}" y2="${ly(0)}" stroke="var(--mute)"/>`;
 const hv=xs.map(x=>[lx(x),ly(gev(x,0.4))]);
 out+=`<path d="${path(hv)}L${lx(x1)},${ly(0)}L${lx(x0)},${ly(0)}Z" fill="var(--soft)" opacity=".7"/>`;
 ks.forEach(([k,c])=>{out+=`<path d="${path(xs.map(x=>[lx(x),ly(gev(x,k))]))}" fill="none" stroke="${c}" stroke-width="2.4"/>`});
 const ky=small?[]:ks;ky.forEach(([k,c,lab],i)=>{const y=Tp+16+i*20;out+=`<line x1="${W-R-150}" x2="${W-R-128}" y1="${y-4}" y2="${y-4}" stroke="${c}" stroke-width="2.4"/>`+T(W-R-122,y,lab,'start',12,'var(--ink)')});
 out+=T((L+W-R)/2,H-6,'Standardised value');
 if(!small)out+=T(lx(4.6),ly(0.045)-8,'tail matters for return levels','middle',12,'var(--acc)','Spectral,serif');
 s.innerHTML=out;};

/* C: L-moment ratio diagram */
const curves=[
 ['GEV','var(--acc)',t=>0.10701+0.1109*t+0.84838*t*t-0.06669*t**3+0.00567*t**4-0.04208*t**5+0.03763*t**6],
 ['GLO','var(--c2)',t=>(1+5*t*t)/6],
 ['GPA','var(--c3)',t=>t*(1+5*t)/(5+t)],
 ['LN3','var(--c4)',t=>0.12282+0.77518*t*t+0.12279*t**4-0.13638*t**6+0.11368*t**8],
 ['PE3','var(--c5)',t=>0.1224+0.30115*t*t+0.95812*t**4-0.57488*t**6+0.19383*t**8]];
seed=3;const ptsC=[];for(let i=0;i<45;i++){const t3=0.05+0.3*rnd();ptsC.push([t3,curves[0][2](t3)+(rnd()-0.5)*0.07])}
const C=s=>{const {W,H,small,L,R,Tp,B}=frame(s);if(!W)return;
 const lx=v=>L+(v+0.1)/0.6*(W-L-R),ly=v=>Tp+(1-(v+0.05)/0.45)*(H-Tp-B);
 let out=[0,0.1,0.2,0.3,0.4].map(v=>`<line x1="${lx(v)}" x2="${lx(v)}" y1="${Tp}" y2="${H-B}" stroke="var(--rule)"/>`+T(lx(v),H-B+18,v)).join('')+[0,0.1,0.2,0.3].map(v=>`<line x1="${L}" x2="${W-R}" y1="${ly(v)}" y2="${ly(v)}" stroke="var(--rule)"/>`+(small?'':T(L-8,ly(v)+4,v,'end'))).join('');
 const ts=[];for(let i=0;i<=80;i++)ts.push(-0.1+i*0.6/80);
 out+=`<clipPath id="cC"><rect x="${L}" y="${Tp}" width="${W-L-R-46}" height="${H-Tp-B}"/></clipPath><g clip-path="url(#cC)">`;
 curves.forEach(([n,c,f])=>{out+=`<path d="${path(ts.map(t=>[lx(t),ly(f(t))]))}" fill="none" stroke="${c}" stroke-width="${n==='GEV'?2.6:1.6}"/>`});
 out+=ptsC.map(([a,b])=>`<circle cx="${lx(a)}" cy="${ly(b)}" r="3" fill="var(--bg)" stroke="var(--ink)" stroke-width="1.1"/>`).join('')+'</g>';
 {const at=0.5;const labs=curves.map(([n,c,f])=>({n,c,y:ly(f(at))})).sort((a,b)=>a.y-b.y);for(let i=1;i<labs.length;i++)if(labs[i].y-labs[i-1].y<15)labs[i].y=labs[i-1].y+15;labs.forEach(o=>{out+=`<rect x="${W-R-40}" y="${o.y-10}" width="38" height="15" rx="3" fill="var(--band)"/>`+T(W-R-6,o.y+2,o.n,'end',12,o.c)})}
 out+=`<circle cx="${lx(0.1699)}" cy="${ly(0.1504)}" r="5" fill="var(--acc)"/>`+(small?'':T(lx(0.1699)+30,ly(0.1504)+30,'Gumbel point','middle',12,'var(--ink)','Spectral,serif'));
 out+=T((L+W-R)/2,H-6,'L-skewness τ₃');
 if(!small)out+=`<text transform="translate(12,${(Tp+H-B)/2}) rotate(-90)" text-anchor="middle" font-size="12" fill="var(--mute)">L-kurtosis τ₄</text>`;
 s.innerHTML=out;};

/* D: daily series with annual maxima */
seed=21;const days=[];const NY=8;for(let y=0;y<NY;y++)for(let d=0;d<365;d++){const wet=Math.sin((d-90)/365*2*Math.PI)>0.1?0.55:0.12;let v=0;if(rnd()<wet){v=-Math.log(rnd())*14;if(rnd()<0.03)v+= -Math.log(rnd())*45}days.push(v)}
const D=s=>{const {W,H,small,L,R,Tp,B}=frame(s);if(!W)return;
 const n=days.length,lx=i=>L+i/n*(W-L-R),top=Math.max(...days)*1.08,ly=v=>Tp+(1-v/top)*(H-Tp-B);
 const step=Math.max(1,Math.floor(n/(W-L-R)));
 let out='';for(let y=0;y<=NY;y++){const x=lx(y*365);out+=`<line x1="${x}" x2="${x}" y1="${Tp}" y2="${H-B}" stroke="var(--rule)"/>`;if(y<NY&&(!small||y%2===0))out+=T(lx(y*365+182),H-B+18,'Yr '+(y+1))}
 let bars='';for(let i=0;i<n;i+=step){let m=0;for(let j=i;j<Math.min(n,i+step);j++)m=Math.max(m,days[j]);if(m>0)bars+=`M${lx(i).toFixed(1)},${ly(0)}V${ly(m).toFixed(1)}`}
 out+=`<path d="${bars}" stroke="var(--mute)" stroke-width="1" opacity=".55"/>`;
 const mx=[];for(let y=0;y<NY;y++){let bi=y*365;for(let d=y*365;d<(y+1)*365;d++)if(days[d]>days[bi])bi=d;mx.push([bi,days[bi]])}
 out+=mx.map(([i,v])=>`<line x1="${lx(i)}" x2="${lx(i)}" y1="${ly(0)}" y2="${ly(v)}" stroke="var(--acc)" stroke-width="2.4"/><circle cx="${lx(i)}" cy="${ly(v)}" r="5" fill="var(--acc)"/>`).join('');
 out+=`<line x1="${L}" x2="${W-R}" y1="${ly(0)}" y2="${ly(0)}" stroke="var(--mute)"/>`;
 if(!small){const [i,v]=mx.reduce((a,b)=>b[1]>a[1]?b:a);const lf=lx(i)>W*0.7;out+=T(lx(i)+(lf?-10:10),ly(v)+4,'annual maximum',lf?'end':'start',13,'var(--ink)','Spectral,serif')}
 out+=T((L+W-R)/2,H-6,'Daily rainfall, one block per year');
 s.innerHTML=out;};

const figMap=[['fA',A],['fB',Bf],['fC',C],['fD',D]];
const obs=[];
figMap.forEach(([id,f])=>{const s=document.getElementById(id);const o=new ResizeObserver(()=>f(s));o.observe(s);obs.push(o)});
}
