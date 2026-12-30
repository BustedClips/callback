// ---- het gevecht: alleen regels, geen beeld. teken.js leest F en toont het; F.fx is de lijst met dingen die net gebeurd zijn ----
// x = links/rechts, z = van de vijand (min) naar jouw kasteel (plus)
let F=null;
const VX=11.5,VZ0=-29,VZ1=23;
const BAAN=[
[[-3,-44],[-3,-34],[-4,-25],[2,-16],[5,-7],[0,2],[-4,9],[0,17]],
[[4,-44],[4,-34],[5,-26],[-1,-18],[-5,-9],[-2,0],[4,7],[0,17]],
[[0,-44],[0,-34],[-5,-27],[-5,-18],[3,-12],[5,-3],[-3,4],[0,17]],
[[-5,-44],[-5,-34],[-2,-26],[5,-20],[4,-10],[-5,-5],[-4,5],[0,17]]];
function maakBaan(v){const p=BAAN[v],q=[p[0],...p,p.at(-1)],u=[];for(let i=1;i<q.length-2;i++)for(let j=0;j<16;j++){const t=j/16,f=k=>{const a=q[i-1][k],b=q[i][k],c=q[i+1][k],d=q[i+2][k];return .5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t)};u.push([f(0),f(1)])}u.push(p.at(-1));
 const l=[0];for(let i=1;i<u.length;i++)l.push(l[i-1]+Math.hypot(u[i][0]-u[i-1][0],u[i][1]-u[i-1][1]));return{u,l,L:l.at(-1)}}
function opBaan(B,s){s=Math.max(0,Math.min(B.L-.001,s));let a=0,b=B.l.length-1;while(b-a>1){const m=(a+b)>>1;B.l[m]<=s?a=m:b=m}const k=(s-B.l[a])/(B.l[b]-B.l[a]),p=B.u[a],q=B.u[b],d=B.l[b]-B.l[a];return{x:p[0]+(q[0]-p[0])*k,z:p[1]+(q[1]-p[1])*k,dx:(q[0]-p[0])/d,dz:(q[1]-p[1])/d}}
const naarBaan=(B,x,z)=>{let m=1e9,s=0;B.u.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<m){m=d;s=B.l[i]}});return{d:m,s}};
const KAS={x:0,z:20.5,r:3};
function maakPlekken(B,l){const SO=['toren','boog','kazerne','boog','toren','markt','kata','kazerne','toren','kata'],uit=[];
 [[.86,1],[.8,-1],[.7,1],[.66,-1],[.57,1],[.52,-1],[.44,1],[.4,-1],[.31,1],[.28,-1]].forEach(([f,k],i)=>{const p=opBaan(B,B.L*f);let x=p.x-p.dz*k*3.3,z=p.z+p.dx*k*3.3;for(let j=0;j<40;j++){x=Math.max(-9.6,Math.min(9.6,x));let vx=0,vz=0;const n=naarBaan(B,x,z);if(n.d<2.9){const q=opBaan(B,n.s),e=Math.hypot(x-q.x,z-q.z)||1;vx+=(x-q.x)/e*.25;vz+=(z-q.z)/e*.25}for(const o of uit){const e=Math.hypot(x-o.x,z-o.z);if(e<4.3){vx+=(x-o.x)/(e||1)*.25;vz+=(z-o.z)/(e||1)*.25}}{const e=Math.hypot(x-KAS.x,z-KAS.z);if(e<5.4){vx+=(x-KAS.x)/e*.25;vz+=(z-KAS.z)/e*.25}}if(!vx&&!vz)break;x+=vx;z+=vz}
  let t=SO[i];if(l+1<BP[t].v)t=t=='kata'||t=='kazerne'&&i<4?'toren':'boog';uit.push({i,x,z,t,lv:0,pot:0,cd:1,sol:0,s:naarBaan(B,x,z).s,a:0,vrij:false,op:0})});return uit}
const kr=k=>F.kr[k]||0;
function begin(l,eind){const v=eind?Math.floor(Math.random()*4):l%4,B=maakBaan(v),hp=Math.round(100*(1+.25*S.up.harnas)),kh=Math.round((160+40*S.g.kasteel)*(1+.25*S.up.muur)*(1+(eind?0:Math.min(l,12)*.03)));
 F={l,eind:!!eind,v,th:eind?Math.floor(Math.random()*4):THEMA(l),B,t:0,kon:{x:1.6,z:13.5,h:Math.PI,hp,mh:hp,dood:0,cd:0,loop:0,vx:0,vz:0,hit:0},held:{k:S.held,lv:S.h[S.held],x:-1,z:14.5,h:Math.PI,cd:0,loop:0,sla:0},kas:{hp:kh,mh:kh,cd:0,hit:0},vij:[],sol:[],pr:[],mu:[],tg:[],plek:maakPlekken(B,eind?LMAX:l),munt:(l<1&&!eind?20:18+(eind?0:Math.floor(l*.9)))+5*S.up.munt,
 golf:eind?Array.from({length:3},(_,i)=>eGolf(i)):golven(l),g:-1,rij:[],rust:l<1?3:2.5,joy:{x:0,z:0},skill:4,on:0,fx:[],kr:{},over:null,doden:0,geraapt:0,baas:null,schud:0,pay:0,nieuw:null,keus:null};
 for(let i=0;i<(eind?5:l<1?2:4);i++)F.plek[i].vrij=true;
 for(let i=0;i<8;i++){const p=opBaan(B,B.L*(.6+i*.04)),k=i%2?1:-1;munt(p.x-p.dz*k*2.1,p.z+p.dx*k*2.1,1)}
 if(!eind){const n=Object.keys(VY).find(k=>VY[k].v==l+1&&VY[k].n);if(n)F.nieuw=n}return F}
const eGolf=i=>({n:Math.round(9+Math.min(46,i*2.1)),b:i%5==4?Math.floor(i/5)%8:null});
const eLevel=()=>F.eind?3+F.g*2.6+F.g*F.g*.11:F.l;
const sm=()=>(S.wet=='oorlog'?1.12:1)*(1+.2*kr('schade'));
const fx=(s,x,z,o)=>{if(F.fx.length<200)F.fx.push({s,x,z,...o})};
function munt(x,z,n){for(let i=0;i<n&&F.mu.length<220;i++){const a=Math.random()*6.3,d=n>1?.3+Math.random()*1.1:0;F.mu.push({x:Math.max(-VX,Math.min(VX,x+Math.cos(a)*d)),z:z+Math.sin(a)*d,x0:x,z0:z,t:0,r:Math.random()*6})}}
// ---- golven ----
function volgendeGolf(){F.g++;const w=F.golf[F.g],l=eLevel(),soort=Object.keys(VY).filter(k=>VY[k].v<=l+1),g={voet:10,sluip:4,schild:3.5,boog:3,bruut:1.1,ram:.7},rij=[];let som=0;for(const k of soort)som+=g[k];
 for(let i=0;i<w.n;i++){let r=Math.random()*som,k='voet';for(const q of soort){if((r-=g[q])<=0){k=q;break}}if(F.nieuw&&F.g==0&&i<(VY[F.nieuw].m>4?1:4))k=F.nieuw;rij.push(k)}
 // in rijen van drie, met steeds een gaatje ertussen
 let t=0;F.rij=rij.map((k,i)=>{t+=i%3?.12:i%12?.75:2;return{k,t}});if(w.b!=null)F.rij.push({baas:w.b,t:t*.55});F.rij.sort((a,b)=>a.t-b.t);F.gt=0;fx('hoorn',0,0);if(F.eind)F.golf.push(eGolf(F.golf.length))}
function komt(q){const l=eLevel(),k=kracht(l);if(q.baas!=null){const T=BAAS[q.baas],hp=Math.round(1050*k*(1+l*.02)),p=opBaan(F.B,6);const e={k:'baas',bi:q.baas,T,hp,mh:hp,s:.95,d:34*(1+l*.05),m:26,r:1.25,x:p.x,z:p.z,p:6,o:0,h:0,cd:0,loop:0,hit:0,kc:4,ki:0,vr:0,tr:0,wr:0};F.vij.push(e);F.baas=e;fx('baas',p.x,p.z,{n:T.n});return}
 const T=VY[q.k],p=opBaan(F.B,3),hp=T.h*k;F.vij.push({k:q.k,hp,mh:hp,s:T.s*(.92+Math.random()*.16)*(1+Math.min(.25,l*.006)),d:T.d*(1+l*.055),m:T.m,r:T.r,x:p.x,z:p.z,p:3,o:(F.vij.length%3-1)*.95+(Math.random()-.5)*.3,h:0,cd:Math.random(),loop:Math.random()*6,hit:0,vr:0,tr:0,zt:0,doel:null})}
// ---- schade ----
function raakV(e,d,s,x,z){if(e.hp<=0)return;if(e.k=='schild'&&s=='pijl')d*=.5;if(e.vr>0)d*=1.4;e.hp-=d;e.hit=.12;if(e.k!='voet'&&e.k!='sluip')e.toon=2.5;if(d>=1&&(e.k=='baas'||Math.random()<.5))fx('tel',e.x,e.z,{n:Math.round(d),y:e.r*2.4});if(e.hp<=0){F.doden++;tel('dood');let m=e.m*(1+.3*kr('munt'));m=Math.floor(m)+(Math.random()<m%1?1:0);munt(e.x,e.z,m);fx('dood',e.x,e.z,{k:e.k,h:e.h,bi:e.bi});if(e==F.baas){F.baas=null;F.schud=.6}}}
const vlak=(x,z,r,d,s)=>{for(const e of F.vij)if(Math.hypot(e.x-x,e.z-z)<r+e.r)raakV(e,d,s)};
function raakK(d){const k=F.kon;if(F.on>0||k.dood>0)return;k.hp-=d;k.hit=.15;k.rust=5;if(k.hp<=0){k.hp=0;k.dood=6;fx('val',k.x,k.z)}}
function raakKas(d){if(F.on>0||F.over)return;F.kas.hp-=d;F.kas.hit=.2;fx('kras',KAS.x+(Math.random()-.5)*3,KAS.z-3);if(F.kas.hp<=0){F.kas.hp=0;klaar(false)}}
const dichtst=(x,z,r,f)=>{let m=r,q=null;for(const e of F.vij)if(e.hp>0&&(!f||f(e))){const d=Math.hypot(e.x-x,e.z-z)-e.r;if(d<m){m=d;q=e}}return q};
// torens pakken wie het dichtst bij de poort is
const voorste=(x,z,r)=>{let m=-1,q=null;for(const e of F.vij)if(e.hp>0&&e.p>m&&Math.hypot(e.x-x,e.z-z)<r){m=e.p;q=e}return q};
const drukst=(x,z,r,b=2.5)=>{let m=0,q=null;for(const e of F.vij)if(Math.hypot(e.x-x,e.z-z)<r){let n=e.k=='baas'?5:0;for(const o of F.vij)if(Math.abs(o.x-e.x)<b&&Math.abs(o.z-e.z)<b)n++;if(n>m){m=n;q=e}}return q};
function schiet(x,y,z,doel,d,s,o={}){const a=Math.hypot(doel.x-x,doel.z-z);F.pr.push({x0:x,y0:y,z0:z,x,z,y,doel,tx:doel.x,tz:doel.z,t:0,dur:Math.max(.12,a/(o.v||17)),d,s,...o})}
// ---- één stap ----
function stap(dt){if(!F||F.over||F.keus)return;F.t+=dt;F.schud=Math.max(0,F.schud-dt);F.on=Math.max(0,F.on-dt);F.skill=Math.max(0,F.skill-dt*(1+.2*kr('kracht')));
 stapKoning(dt);stapHeld(dt);stapPlek(dt);stapSol(dt);stapVij(dt);stapPr(dt);stapMunt(dt);
 for(const t of F.tg)if((t.t-=dt)<=0){t.weg=1;F.schud=Math.max(F.schud,.25);fx('stamp',t.x,t.z,{r:t.r});if(Math.hypot(F.kon.x-t.x,F.kon.z-t.z)<t.r)raakK(t.d);for(const s of F.sol)if(Math.hypot(s.x-t.x,s.z-t.z)<t.r&&!(F.on>0))s.hp-=t.d}F.tg=F.tg.filter(t=>!t.weg);
 F.vij=F.vij.filter(e=>e.hp>0);
 // golven laten komen
 if(F.g>=0&&F.rij.length){F.gt+=dt;while(F.rij.length&&F.rij[0].t<=F.gt&&F.vij.length<130)komt(F.rij.shift())}
 else if(F.g<0||!F.vij.length){if(F.g>=0&&F.g==F.golf.length-1&&!F.eind)return klaar(true);if(F.eind&&F.g>=0&&!F.gek){F.gek=1;F.keus=kies3();return}F.rust-=dt;if(F.rust<=0){F.rust=2.5;F.gek=0;volgendeGolf()}}}
function kies3(){const l=Object.keys(KR).filter(k=>kr(k)<KR[k].m),q=[];while(q.length<3&&l.length)q.push(l.splice(Math.floor(Math.random()*l.length),1)[0]);return q}
function pak(k){F.kr[k]=kr(k)+1;F.keus=null;if(k=='steen')F.kas.hp=Math.min(F.kas.mh,F.kas.hp+F.kas.mh*.4);if(k=='hart'){const n=Math.round(F.kon.mh*.3);F.kon.mh+=n;F.kon.hp=F.kon.mh}if(k=='goud')F.munt+=40}
function stapKoning(dt){const k=F.kon;k.hit-=dt;if(k.dood>0){k.dood-=dt;if(k.dood<=0){k.hp=k.mh;k.x=1.6;k.z=14.5;fx('terug',k.x,k.z)}return}
 k.rust=(k.rust||0)-dt;if(k.rust<=0)k.hp=Math.min(k.mh,k.hp+k.mh*.05*dt);
 const l=Math.hypot(F.joy.x,F.joy.z),v=4.7*(1+.05*S.up.paard);k.rijdt=l>.15;if(k.rijdt){const m=Math.max(1,l);k.x+=F.joy.x/m*v*dt;k.z+=F.joy.z/m*v*dt;draai(k,Math.atan2(F.joy.x,F.joy.z),dt*11);k.loop+=dt*13}
 k.x=Math.max(-VX,Math.min(VX,k.x));k.z=Math.max(VZ0,Math.min(VZ1,k.z));duwUit(k,KAS.x,KAS.z,KAS.r+.4);for(const p of F.plek)if(p.lv&&p.t!='boog')duwUit(k,p.x,p.z,1.25);
 k.cd-=dt;const q=dichtst(k.x,k.z,7.2);if(q&&k.cd<=0){k.cd=.55/(1+.2*kr('tempo'));k.gooi=.18;if(!k.rijdt)draai(k,Math.atan2(q.x-k.x,q.z-k.z),9);const d=11*(1+.2*S.up.lans)*sm();schiet(k.x,1.5,k.z,q,d,'lans',{v:19});fx('gooi',k.x,k.z);for(let i=0;i<kr('lans');i++){const o=dichtst(k.x,k.z,8,e=>e!=q&&Math.random()<.6)||q;schiet(k.x,1.5,k.z,o,d*.7,'lans',{v:19})}}k.gooi=Math.max(0,(k.gooi||0)-dt)}
function draai(o,h,m){const d=Math.atan2(Math.sin(h-o.h),Math.cos(h-o.h));o.h+=Math.max(-m,Math.min(m,d))}
function duwUit(o,x,z,r){const a=o.x-x,b=o.z-z,d=Math.hypot(a,b);if(d<r){const m=d||1;o.x=x+(d?a:0)/m*r;o.z=z+(d?b:1)/m*r}}
function stapHeld(dt){const h=F.held,H=HELD[h.k],k=F.kon,dm=H.d*(1+.16*(h.lv-1))*sm();h.sla=Math.max(0,h.sla-dt);h.cd-=dt;const q=dichtst(h.x,h.z,H.ver<3?4.5:H.ver);let tx=k.x-Math.sin(k.h-.7)*1.5,tz=k.z-Math.cos(k.h-.7)*1.5,stop=.3;const thuis=Math.hypot(k.x-h.x,k.z-h.z);if(k.dood>0){tx=1;tz=15.5}
 if(q&&H.ver<3&&thuis<5.5){tx=q.x;tz=q.z;stop=q.r+.9}const a=tx-h.x,b=tz-h.z,d=Math.hypot(a,b);h.loopt=d>stop;if(h.loopt){const v=Math.min(d,(thuis>4?6.5:4.8)*dt);h.x+=a/d*v;h.z+=b/d*v;h.loop+=dt*12;draai(h,Math.atan2(a,b),dt*10)}
 duwUit(h,KAS.x,KAS.z,KAS.r+.3);if(q&&h.cd<=0&&Math.hypot(q.x-h.x,q.z-h.z)<H.ver+q.r+.3){h.cd=H.cd;h.sla=.25;draai(h,Math.atan2(q.x-h.x,q.z-h.z),9);if(H.ver<3){vlak(q.x,q.z,.7,dm,'zwaard');fx('hak',q.x,q.z)}else if(h.k=='falk')schiet(h.x,1.2,h.z,q,dm,'bom',{v:11,straal:1.7,boog:2.2});else schiet(h.x,1.2,h.z,q,dm,h.k=='morwen'?'ijs':h.k=='oda'?'licht':'pijl',{v:18})}}
// de kracht van de held
function heldKracht(){if(!F||F.over||F.keus||F.skill>0)return false;const h=F.held,H=HELD[h.k],k=F.kon,d=(26+7*(h.lv-1))*sm();F.skill=H.wacht;tel('kracht');fx('kracht',h.x,h.z,{k:h.k});
 if(h.k=='bram'){F.on=6;for(const s of F.sol)s.hp=s.mh}
 else if(h.k=='isolde'){const q=drukst(k.x,k.z,14)||{x:k.x,z:k.z-5};for(let i=0;i<30;i++){const a=Math.random()*6.3,r=Math.sqrt(Math.random())*3.6,x=q.x+Math.cos(a)*r,z=q.z+Math.sin(a)*r;F.pr.push({x0:x+2,y0:15,z0:z+3,x,z,y:15,tx:x,tz:z,t:-i*.045,dur:.42,d:d*1.5,s:'regen',straal:.9})}}
 else if(h.k=='gerda'){for(const e of F.vij)if(Math.hypot(e.x-k.x,e.z-k.z)<5.5){raakV(e,d*4,'zwaard');if(e.k!='baas'){e.p=Math.max(0,e.p-5);e.duw=.35}e.tr=2}F.schud=.4}
 else if(h.k=='oda'){k.hp=k.mh;if(k.dood>0)k.dood=.01;F.kas.hp=Math.min(F.kas.mh,F.kas.hp+F.kas.mh*(.1+.01*h.lv));for(const s of F.sol)s.hp=s.mh;for(let i=0;i<4;i++)nieuwS(k.x+Math.cos(i*1.57)*1.4,k.z+Math.sin(i*1.57)*1.4,null,1.3,18)}
 else if(h.k=='falk'){const q=drukst(k.x,k.z,15)||{p:F.B.L*.6};for(let i=0;i<6;i++){const p=opBaan(F.B,(q.p||0)+(i-2.5)*1.9);F.pr.push({x0:k.x,y0:1.5,z0:k.z,x:k.x,z:k.z,y:1.5,tx:p.x,tz:p.z,t:-i*.12,dur:.75,d:d*4.2,s:'vat',straal:2.4,boog:5})}}
 else if(h.k=='morwen'){for(const e of F.vij)if(Math.hypot(e.x-k.x,e.z-k.z)<9.5){raakV(e,d*1.6,'ijs');e.vr=e.k=='baas'?2:5}}return true}
// ---- bouwplekken: stilstaan bij een plek betaalt munten ----
function stapPlek(dt){const k=F.kon,um=sm()*(1+.18*S.up.toren);F.bij=null;for(const p of F.plek){if(!p.vrij)continue;p.op=Math.max(0,p.op-dt);const pr=BP[p.t].p[p.lv];if(pr&&!k.dood&&Math.hypot(k.x-p.x,k.z-p.z)<(p.lv?2.3:1.7)){F.bij=p;if(!k.rijdt&&F.munt>0){F.pay+=dt*(8+pr*.5);while(F.pay>=1&&F.munt>0&&p.pot<pr){F.pay--;F.munt--;p.pot++;fx('betaal',p.x,p.z)}if(p.pot>=pr)bouwP(p)}}
  if(!p.lv)continue;const T=BP[p.t],l=p.lv-1;p.cd-=dt;
  if(p.t=='boog'){if(p.cd<=0){const q=voorste(p.x,p.z,T.ver);if(q){p.cd=T.cd;p.a=Math.atan2(q.x-p.x,q.z-p.z);p.schot=.3;for(let i=0;i<T.aant[l];i++){const[bx,bz]=boogPlek(p,i);schiet(bx,.8,bz,voorste(bx,bz,T.ver+1)||q,T.d*um*(1+.2*l),'pijl',{v:16})}fx('boog',p.x,p.z)}}p.schot=Math.max(0,(p.schot||0)-dt)}
  else if(p.t=='toren'){if(p.cd<=0){const q=voorste(p.x,p.z,T.ver);if(q){p.cd=T.cd;p.a=Math.atan2(q.x-p.x,q.z-p.z);p.schot=.15;schiet(p.x,2.3,p.z,q,T.d[l]*um,'bout',{v:24});fx('bout',p.x,p.z)}}p.schot=Math.max(0,(p.schot||0)-dt)}
  else if(p.t=='kata'){if(p.cd<=0){const q=drukst(p.x,p.z,T.ver,2);if(q){p.cd=T.cd;p.a=Math.atan2(q.x-p.x,q.z-p.z);p.schot=.5;const v=opBaan(F.B,q.p+q.s*.8);schiet(p.x,1.6,p.z,{x:v.x,z:v.z},T.d[l]*um,'kei',{straal:T.straal,boog:4.5,v:11,vast:1});fx('kata',p.x,p.z)}}p.schot=Math.max(0,(p.schot||0)-dt)}
  else if(p.t=='markt'){if(p.cd<=0&&(F.vij.length||F.rij.length)){p.cd=T.cd;munt(p.x+(Math.random()-.5)*2,p.z+1.6,T.geef[l])}}
  else if(p.t=='kazerne'){const n=F.sol.filter(s=>s.p==p).length;if(n<T.aant[l]&&p.cd<=0){p.cd=n<2?1:3.2;nieuwS(p.x,p.z,p,1+.35*l)}}}}
const boogPlek=(p,i)=>{const n=BP.boog.aant[p.lv-1],r=opBaan(F.B,p.s);return[p.x+r.dx*(i-(n-1)/2)*.8,p.z+r.dz*(i-(n-1)/2)*.8]};
function bouwP(p){p.pot=0;p.lv++;p.op=.5;p.cd=.4;tel('bouw');fx('bouw',p.x,p.z,{lv:p.lv,n:BP[p.t].n});const n=F.plek.find(q=>!q.vrij);if(n&&p.lv==1){n.vrij=true;n.op=.5}}
// ---- soldaten ----
function nieuwS(x,z,p,f=1,leven=0){const m=(1+.25*S.up.soldaat)*f,l=eLevel(),hp=52*m*(1+l*.03);F.sol.push({x,z,p,hp,mh:hp,d:9*m*sm()*(1+l*.02),h:Math.PI,cd:0,loop:Math.random()*6,n:F.sol.length,leven,sla:0,hit:0})}
function stapSol(dt){const per=new Map;for(const s of F.sol){if(s.leven&&(s.leven-=dt)<=0)s.hp=0;let rx,rz;if(s.p){const i=per.get(s.p)||0;per.set(s.p,i+1);const b=opBaan(F.B,s.p.s-.5-Math.floor(i/3)*.9),o=(i%3-1)*.9;rx=b.x-b.dz*o;rz=b.z+b.dx*o}else{rx=F.kon.x+Math.cos(s.n)*1.6;rz=F.kon.z+Math.sin(s.n)*1.6}
  s.hit-=dt;s.cd-=dt;s.sla=Math.max(0,s.sla-dt);if((s.zt=(s.zt||0)-dt)<=0){s.zt=.25;s.doel=dichtst(s.x,s.z,4.2,e=>Math.hypot(e.x-rx,e.z-rz)<5.5)}const q=s.doel&&s.doel.hp>0?s.doel:null,tx=q?q.x:rx,tz=q?q.z:rz,a=tx-s.x,b=tz-s.z,d=Math.hypot(a,b),st=q?q.r+.55:.15;s.loopt=d>st;if(s.loopt){const v=Math.min(d,2.9*dt);s.x+=a/d*v;s.z+=b/d*v;s.loop+=dt*10;draai(s,Math.atan2(a,b),dt*9)}else if(q){draai(s,Math.atan2(a,b),dt*9);if(s.cd<=0){s.cd=.8;s.sla=.25;raakV(q,s.d,'zwaard');fx('hak',q.x,q.z)}}else{const r=opBaan(F.B,s.p?s.p.s:0);draai(s,Math.atan2(-r.dx,-r.dz),dt*4)}}
 for(const s of F.sol)if(s.hp<=0)fx('soldood',s.x,s.z);F.sol=F.sol.filter(s=>s.hp>0)}
// ---- vijanden ----
function stapVij(dt){const L=F.B.L,k=F.kon;for(const e of F.vij){e.hit-=dt;e.cd-=dt;e.toon-=dt;e.sla=Math.max(0,(e.sla||0)-dt);if(e.vr>0){e.vr-=dt;continue}e.tr=Math.max(0,e.tr-dt);
  if(e.k=='baas'&&baasKan(e,dt))continue;const T=VY[e.k],ver=T&&T.ver||0;
  if((e.zt=(e.zt||0)-dt)<=0&&e.k!='ram'){e.zt=.3;let m=ver||(e.k=='baas'?2.6:2.2),q=null;if(!k.dood){const d=Math.hypot(k.x-e.x,k.z-e.z);if(d<m){m=d;q=k}}for(const s of F.sol){const d=Math.hypot(s.x-e.x,s.z-e.z);if(d<m){m=d;q=s}}e.doel=q}
  const q=e.doel&&e.doel.hp>0?e.doel:null,sn=e.s*(e.tr>0?.5:1)*(e.storm>0?3.2:1);
  if(q){const a=q.x-e.x,b=q.z-e.z,d=Math.hypot(a,b)||1,st=ver?ver:e.r+.6;draai(e,Math.atan2(a,b),dt*7);if(d>st){e.x+=a/d*sn*dt;e.z+=b/d*sn*dt;e.loop+=dt*sn*5}else if(e.cd<=0){e.cd=ver?1.7:1.05;e.sla=.3;if(ver)schiet(e.x,.9,e.z,q,e.d,'rood',{v:11,vij:1});else if(q==k)raakK(e.d);else if(!(F.on>0)){q.hp-=e.d;q.hit=.12}}
   const n=naarBaan(F.B,e.x,e.z);e.p=Math.max(e.p-.02,Math.min(n.s,e.p+sn*dt))}
  else if(e.p>=L-.6){draai(e,0,dt*7);if(e.cd<=0){e.cd=e.k=='ram'?2:1.1;e.sla=.3;raakKas(e.d*(e.k=='ram'?1:.8))}}
  else{e.p+=sn*dt;const b=opBaan(F.B,e.p+.6),o=e.o*(e.p>L-4?.8:1),tx=b.x-b.dz*o,tz=b.z+b.dx*o,a=tx-e.x,c=tz-e.z,d=Math.hypot(a,c)||1,v=Math.min(d,sn*(d>1.6?1.7:1)*(e.duw>0?6:1)*dt*(d>.7||e.duw>0?1:.9));e.x+=a/d*v;e.z+=c/d*v;if(e.duw>0)e.duw-=dt;else draai(e,Math.atan2(a,c),dt*7);if(d>4)e.p-=sn*dt*.9;e.loop+=dt*sn*5}}
 const V=F.vij;for(let i=0;i<V.length;i++){const a=V[i];for(let j=i+1;j<V.length;j++){const b=V[j],x=a.x-b.x,z=a.z-b.z,m=a.r+b.r;if(x>m||x<-m||z>m||z<-m)continue;const d=Math.hypot(x,z);if(d<m&&d>.001){const f=(m-d)*3*dt/d,wa=b.r/(a.r+b.r),wb=1-wa;a.x+=x*f*wa;a.z+=z*f*wa;b.x-=x*f*wb;b.z-=z*f*wb}}}}
function baasKan(e,dt){e.storm=Math.max(0,(e.storm||0)-dt);if(e.wr>0){e.wr-=dt;return true}e.kc-=dt;if(e.kc>0)return false;const s=e.T.kan[e.ki++%e.T.kan.length],k=F.kon,l=eLevel(),boos=e.hp<e.mh/2;e.kc=boos?4:5.8;
 if(s=='stamp'){e.wr=1.1;e.sla=1.1;F.tg.push({x:e.x,z:e.z,r:3.1,t:1,m:1,d:e.d})}
 else if(s=='roep'){for(let i=0;i<(boos?7:5);i++){const p=e.p+1+i*.4;komt({k:i%3?'voet':'sluip'});const v=F.vij.at(-1),b=opBaan(F.B,Math.min(p,F.B.L-3));v.p=Math.min(p,F.B.L-3);v.x=b.x-b.dz*v.o;v.z=b.z+b.dx*v.o}e.wr=.6;fx('roep',e.x,e.z)}
 else if(s=='gooi'){e.wr=.7;e.sla=.5;for(let i=0;i<(boos?5:3);i++){const a=i*2.1;F.tg.push({x:k.x+(i?Math.cos(a)*2.6:0),z:k.z+(i?Math.sin(a)*2.6:0),r:1.7,t:1.1+i*.15,m:1.1+i*.15,d:e.d*.7,kei:[e.x,e.z]})}}
 else if(s=='storm'){e.storm=1.6;fx('roep',e.x,e.z)}return e.wr>0}
// ---- projectielen en munten ----
function stapPr(dt){for(const p of F.pr){p.t+=dt;if(p.t<0)continue;if(p.doel&&!p.vast){p.tx=p.doel.x;p.tz=p.doel.z}const q=Math.min(1,p.t/p.dur);p.x=p.x0+(p.tx-p.x0)*q;p.z=p.z0+(p.tz-p.z0)*q;p.y=p.y0+((p.straal?0.1:.6)-p.y0)*q+Math.sin(q*Math.PI)*(p.boog||(p.s=='pijl'||p.s=='rood'?.9:0));if(q<1)continue;p.weg=1;
  if(p.vij){const o=p.doel;if(o==F.kon)raakK(p.d);else if(!(F.on>0)){o.hp-=p.d;o.hit=.12}}
  else if(p.straal){vlak(p.tx,p.tz,p.straal,p.d,p.s);fx(p.s=='regen'?'prik':p.s=='kei'?'kei':'knal',p.tx,p.tz,{r:p.straal})}
  else if(p.doel.hp>0){raakV(p.doel,p.d,p.s=='pijl'||p.s=='bout'?'pijl':p.s);if(p.s=='ijs')p.doel.tr=1.5;fx('prik',p.tx,p.tz)}}F.pr=F.pr.filter(p=>!p.weg)}
function stapMunt(dt){const k=F.kon,r=1.9+.45*S.up.magneet;for(const m of F.mu){m.t+=dt;if(m.vlieg){m.v+=dt*30;const a=k.x-m.x,b=k.z-m.z,d=Math.hypot(a,b)||1,v=Math.min(d,m.v*dt);m.x+=a/d*v;m.z+=b/d*v;if(d<.5){m.weg=1;F.munt++;F.geraapt++;tel('munt');fx('munt',k.x,k.z)}}else if(m.t>.45&&!k.dood&&Math.hypot(k.x-m.x,k.z-m.z)<r){m.vlieg=1;m.v=3}}F.mu=F.mu.filter(m=>!m.weg)}
// ---- einde ----
function klaar(win){if(F.over)return;const l=F.l,o={};let ster=0,nw=false;if(F.eind){const g=Math.max(0,F.g),b=buit(Math.min(LMAX,3+g*1.2));for(const k in b)o[k]=Math.round(b[k]*g*.16);F.rec=g>(S.best||0);if(F.rec)S.best=g}
 else{const q=F.kas.hp/F.kas.mh;ster=win?q>.85?3:q>.45?2:1:0;nw=win&&S.open==l+1;const b=buit(l),f=win?nw?1.5:1:.35*Math.max(0,F.g+(F.g>=0?.4:0))/F.golf.length;for(const k in b)o[k]=Math.round(b[k]*f);if(nw){S.open=l+2;o.zegel=l%5==4?3:1}if(win){if(ster>(S.ster[l]||0))S.ster[l]=ster;tel('win');if(ster==3)tel('ster')}}
 if(S.wet=='tol')for(const k in o)if(k!='zegel')o[k]=Math.round(o[k]*1.3);for(const k in o)S.inv[k]+=o[k];F.over={win:F.eind?F.rec:win,ster,buit:o,nw,t:0};F.joy={x:0,z:0};bewaar()}
