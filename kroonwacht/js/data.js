// ---- taal: TL(engels, nederlands) geeft de juiste tekst. Zonder keuze volgt de game de taal van het toestel ----
let TAAL=(typeof navigator!='undefined'&&/^nl/i.test(navigator.language||''))?'nl':'en';
try{TAAL=localStorage.kw_taal||TAAL}catch(e){}
const TL=(en,nl)=>TAAL=='nl'?nl:en;
const NAAM=TL('Crown Watch','Kroonwacht');
// ---- grondstoffen ----
const N={goud:TL('Gold','Goud'),hout:TL('Wood','Hout'),steen:TL('Stone','Steen'),graan:TL('Grain','Graan'),brood:TL('Bread','Brood'),ijzer:TL('Iron','IJzer'),wapen:TL('Weapons','Wapens'),zegel:TL('Seals','Zegels')};
const BRON={goud:TL('You win gold in battle.','Goud win je in gevechten.'),hout:TL('Made at the lumber camp, and won in battle.','Komt van het houtkamp en uit gevechten.'),steen:TL('Made at the quarry, and won in battle.','Komt uit de steengroeve en uit gevechten.'),
graan:TL('Grown on the farm. The bakery turns it into bread.','Groeit op de boerderij. De bakkerij maakt er brood van.'),brood:TL('Baked from grain. You train heroes with it.','Gebakken van graan. Je traint er helden mee.'),ijzer:TL('Dug up in the mine.','Komt uit de mijn.'),wapen:TL('Forged from iron and wood in the smithy.','Gesmeed van ijzer en hout in de smederij.'),zegel:TL('A new level gives 1 seal, a boss gives 3. You recruit heroes with them.','Een nieuw level geeft 1 zegel, een baas 3. Je werft er helden mee.')};
// ---- gebouwen in de stad ----
// x,z = plek; k = kasteelniveau waarop hij vrijkomt; c = prijs van niveau 1; maakt = wat, per arbeider per minuut; uit = verbruik per stuk
const G={
kasteel:{n:TL('Castle','Kasteel'),x:0,z:-.5,r:3.2,k:0,c:{hout:60,steen:40},t:TL('Decides how far your town can grow. Also makes your gate stronger in battle.','Bepaalt hoe ver je stad kan groeien. Maakt ook je poort sterker in het gevecht.')},
huis:{n:TL('Houses','Huizen'),x:-5.2,z:3.6,r:2,k:1,c:{hout:25},t:TL('Two extra workers per level.','Twee arbeiders erbij per niveau.')},
houtkamp:{n:TL('Lumber camp','Houtkamp'),x:-9.6,z:-2.6,r:2.2,k:1,c:{hout:20},maakt:'hout',v:8},
groeve:{n:TL('Quarry','Steengroeve'),x:9.4,z:-3.4,r:2.2,k:1,c:{hout:30},maakt:'steen',v:7},
boerderij:{n:TL('Farm','Boerderij'),x:-8.6,z:8.6,r:2.6,k:2,c:{hout:60,steen:30},maakt:'graan',v:8},
bakkerij:{n:TL('Bakery','Bakkerij'),x:-5.2,z:-8.4,r:2.2,k:2,c:{hout:80,steen:60},maakt:'brood',v:4,uit:{graan:2}},
mijn:{n:TL('Mine','Mijn'),x:4.6,z:-9.2,r:2.2,k:3,c:{hout:120,steen:80},maakt:'ijzer',v:5},
smederij:{n:TL('Smithy','Smederij'),x:8.6,z:4.6,r:2.2,k:4,c:{hout:160,steen:140},maakt:'wapen',v:2.5,uit:{ijzer:2,hout:1}}};
const GMAX=10;
// prijs om van niveau l naar l+1 te gaan
const gPrijs=(k,l)=>{const o={},f=Math.pow(1.62,l);for(const q in G[k].c)o[q]=Math.round(G[k].c[q]*f/5)*5;if(k=='kasteel'&&l>3)o.ijzer=Math.round(25*Math.pow(1.6,l-4)/5)*5;return o};
// het kasteel vraagt ook gewonnen levels
const gEis=l=>l*3-1;
// ---- wetten: er geldt er steeds één ----
const WET={werk:{n:TL('Law of labour','Arbeidswet'),t:TL('Workers make 25% more.','Arbeiders maken 25% meer.')},oorlog:{n:TL('Law of war','Krijgswet'),t:TL('Everyone does 12% more damage in battle.','Iedereen doet 12% meer schade in het gevecht.')},tol:{n:TL('Toll law','Tolwet'),t:TL('30% more loot from battles.','30% meer buit uit gevechten.')}};
// ---- techniek (blijvende upgrades) ----
const U={
lans:{n:TL('Sharper lances','Scherpere lansen'),t:TL('The king does 20% more damage.','De koning doet 20% meer schade.'),p:{goud:40,hout:20},f:1.42,m:15},
harnas:{n:TL('Royal armor','Koninklijk harnas'),t:TL('The king gets 25% more health.','De koning krijgt 25% meer leven.'),p:{goud:40,steen:20},f:1.42,m:12},
toren:{n:TL('Ballistics','Ballistiek'),t:TL('Archers, towers and catapults do 18% more damage.','Boogschutters, torens en katapulten doen 18% meer schade.'),p:{goud:50,hout:40},f:1.42,m:15},
muur:{n:TL('Thicker gate','Dikkere poort'),t:TL('The castle can take 25% more.','Het kasteel kan 25% meer hebben.'),p:{goud:35,steen:50},f:1.42,m:12},
munt:{n:TL('War chest','Oorlogskas'),t:TL('Start every battle with 5 extra coins.','Begin elk gevecht met 5 munten extra.'),p:{goud:80},f:1.55,m:10,v:3},
magneet:{n:TL('Long arms','Lange armen'),t:TL('Pick up coins from further away.','Raap munten van verder weg op.'),p:{goud:60},f:1.6,m:6,v:2},
paard:{n:TL('Faster horse','Sneller paard'),t:TL('The king rides 5% faster.','De koning rijdt 5% sneller.'),p:{goud:70,brood:15},f:1.55,m:6,v:5},
soldaat:{n:TL('Better swords','Betere zwaarden'),t:TL('Soldiers are 25% stronger and tougher.','Soldaten zijn 25% sterker en taaier.'),p:{goud:60,wapen:8},f:1.42,m:12,v:9}};
const uPrijs=(k,l=S.up[k])=>{const o={};for(const q in U[k].p)o[q]=Math.round(U[k].p[q]*Math.pow(U[k].f,l));return o};
// ---- helden: rijden met de koning mee. ver = bereik, d = schade, cd = tempo, wacht = seconden tot de kracht weer kan ----
const HELD={
bram:{n:'Bram',b:TL('The Bulwark','Het Bolwerk'),ver:1.6,d:16,cd:.9,wacht:20,kn:TL('Shield wall','Schildmuur'),kt:TL('Nobody on your side takes damage for 6 seconds, castle included.','Niemand aan jouw kant krijgt 6 seconden schade, ook het kasteel niet.'),z:0},
isolde:{n:'Isolde',b:TL('The Huntress','De Jaagster'),ver:8.5,d:13,cd:.7,wacht:16,kn:TL('Arrow rain','Pijlenregen'),kt:TL('Thirty arrows fall on the biggest group.','Dertig pijlen vallen op de grootste groep.'),z:4},
gerda:{n:'Gerda',b:TL('The Lancer','De Lansier'),ver:2.2,d:24,cd:.8,wacht:15,kn:TL('Whirlwind','Wervelwind'),kt:TL('A huge sweep that throws everyone around you back.','Een enorme zwaai die iedereen om je heen terugslaat.'),z:8},
oda:{n:'Oda',b:TL('The Abbess','De Abdis'),ver:7,d:11,cd:.9,wacht:22,kn:TL('Blessing','Zegen'),kt:TL('Heals king, castle and soldiers, and calls four guards.','Geneest koning, kasteel en soldaten en roept vier wachters.'),z:12},
falk:{n:'Falk',b:TL('The Bombardier','De Kruitmeester'),ver:7.5,d:22,cd:1.5,wacht:17,kn:TL('Powder kegs','Kruitvaten'),kt:TL('Six kegs blow up along the enemy line.','Zes vaten ontploffen langs de vijandelijke rij.'),z:18},
morwen:{n:'Morwen',b:TL('The Frost Witch','De Vorstheks'),ver:8,d:16,cd:.9,wacht:20,kn:TL('Deep winter','Diepe winter'),kt:TL('Freezes every enemy near you for 5 seconds. Frozen enemies take extra damage.','Bevriest alle vijanden in de buurt 5 seconden. Bevroren vijanden krijgen extra schade.'),z:26}};
const HMAX=15,hPrijs=l=>({goud:Math.round(40*Math.pow(1.38,l)),brood:Math.round(10*Math.pow(1.36,l))});
// ---- bouwplekken in het gevecht: p = prijs per niveau in munten, v = vanaf welk level ----
const BP={
boog:{n:TL('Archers','Boogschutters'),p:[10,25,50],d:7,cd:1,ver:7.8,aant:[3,4,6],v:1},
toren:{n:TL('Ballista tower','Ballistatoren'),p:[20,40,80],d:[30,52,90],cd:1.05,ver:9.5,v:1},
kazerne:{n:TL('Barracks','Kazerne'),p:[25,45,85],aant:[4,6,9],v:3},
markt:{n:TL('Mint','Munthuis'),p:[20,40,70],geef:[2,4,7],cd:4,v:5},
kata:{n:TL('Catapult','Katapult'),p:[40,70,120],d:[58,100,170],cd:2.8,ver:14,straal:2.5,v:8}};
// ---- vijanden: h = leven, s = snelheid, d = schade, m = munten, v = vanaf level, ver = bereik ----
const VY={voet:{h:30,s:1.55,d:6,m:1,r:.4,v:1},sluip:{h:20,s:2.7,d:5,m:1,r:.36,v:2,n:TL('Raiders','Rovers'),u:TL('Fast. Keep towers close to your gate.','Snel. Zet torens dicht bij je poort.')},schild:{h:70,s:1.3,d:8,m:2,r:.45,v:4,n:TL('Shield bearers','Schilddragers'),u:TL('Shields stop half of every arrow. Catapults and swords work better.','Schilden houden de helft van elke pijl tegen. Katapulten en zwaarden werken beter.')},
boog:{h:26,s:1.45,d:7,m:2,r:.38,v:7,ver:6,n:TL('Red archers','Rode boogschutters'),u:TL('They shoot at you from afar. Ride up and take them out.','Ze schieten van ver. Rijd erop af en schakel ze uit.')},bruut:{h:230,s:1.05,d:26,m:6,r:.8,v:3,n:TL('Ogres','Bruten'),u:TL('Big and strong. The number above his head is his health.','Groot en sterk. Het getal boven zijn hoofd is zijn leven.')},ram:{h:330,s:.85,d:55,m:8,r:1,v:12,n:TL('Battering rams','Stormrammen'),u:TL('A ram goes straight for your gate and ignores soldiers.','Een ram gaat recht op je poort af en negeert soldaten.')}};
// ---- bazen: elk vijfde level. kan = wat hij doet ----
const BAAS=[{n:TL('Hodge the Gatebreaker','Hodde de Poortbeuker'),kan:['stamp'],kl:'#b5302a',hoofd:'helm',wapen:'hamer'},{n:TL('The Bone Collector','De Botjesraper'),kan:['stamp','roep'],kl:'#6d3f8f',hoofd:'schedel',wapen:'knots'},{n:TL('Baroness Ember','Barones Sintel'),kan:['gooi','stamp'],kl:'#d2571b',hoofd:'vuur',wapen:'bijl'},{n:TL('Old Ironbelly','Ouwe IJzerbuik'),kan:['storm','stamp'],kl:'#5a6472',hoofd:'emmer',wapen:'hamer'},
{n:TL('The Antler King','De Geweikoning'),kan:['roep','storm'],kl:'#3f7a3a',hoofd:'gewei',wapen:'knots'},{n:TL('Frostjaw','Vrieskaak'),kan:['gooi','roep'],kl:'#3a86b8',hoofd:'hoorns',wapen:'bijl'},{n:TL('The Twin Reaper','De Dubbele Maaier'),kan:['storm','gooi'],kl:'#2b2b38',hoofd:'schedel',wapen:'bijl'},{n:TL('The Usurper','De Troonrover'),kan:['stamp','roep','gooi','storm'],kl:'#8c1220',hoofd:'kroon',wapen:'hamer'}];
const LMAX=40;
const THEMA=l=>[0,1,2,3][Math.floor(l/5)%4];
// sterkte van de vijand per level (l telt vanaf 0)
const kracht=l=>Math.pow(1.034,l)*(1+l*.038);
function golven(l){const n=l<1?3:Math.min(5,3+Math.floor(l/8)),w=[];for(let i=0;i<n;i++){const t=Math.round((8+Math.min(24,l))*(1+i*.32)*(l<1?.8:1));w.push({n:t,b:l%5==4&&i==n-1?Math.floor(l/5)%8:null})}return w}
const buit=l=>{const f=1+l*.32+l*l*.008,o={goud:Math.round(42*f),hout:Math.round(24*f),steen:Math.round(18*f)};if(l>3)o.brood=Math.round(5*(1+l*.12));if(l>7)o.ijzer=Math.round(6*(1+l*.12));if(l>8)o.wapen=Math.round(3+l*.25);return o};
// ---- krachten: alleen in eindeloos, na elke golf één van drie ----
const KR={schade:{n:TL('Battle cry','Strijdkreet'),t:TL('Everyone does 20% more damage.','Iedereen doet 20% meer schade.'),m:6,i:'wapen'},tempo:{n:TL('Quick hands','Snelle handen'),t:TL('The king throws 20% faster.','De koning gooit 20% sneller.'),m:5,i:'lans'},lans:{n:TL('Extra lance','Extra lans'),t:TL('The king throws one more lance.','De koning gooit één lans extra.'),m:4,i:'lans'},munt:{n:TL('Coin rain','Muntenregen'),t:TL('Enemies drop 30% more coins.','Vijanden laten 30% meer munten vallen.'),m:4,i:'goud'},
steen:{n:TL('Masons','Metselaars'),t:TL('Repairs 40% of the castle right away.','Herstelt meteen 40% van het kasteel.'),m:99,i:'steen'},hart:{n:TL('Lion heart','Leeuwenhart'),t:TL('30% more health for the king, filled right away.','30% meer leven voor de koning, meteen gevuld.'),m:4,i:'zegel'},kracht:{n:TL('Hero’s pride','Heldentrots'),t:TL('The hero power recharges 20% faster.','De heldenkracht laadt 20% sneller.'),m:4,i:'held'},goud:{n:TL('Tribute','Schatting'),t:TL('40 coins right now.','Meteen 40 munten.'),m:99,i:'goud'}};
// ---- dagopdrachten ----
const OP={dood:{n:[60,200,500],t:n=>TL(`Defeat ${n} enemies`,`Versla ${n} vijanden`),i:'wapen'},win:{n:[2,3,4],t:n=>TL(`Win ${n} battles`,`Win ${n} gevechten`),i:'zegel'},bouw:{n:[8,14,20],t:n=>TL(`Build or improve ${n} spots in battle`,`Bouw of verbeter ${n} plekken in het gevecht`),i:'toren'},munt:{n:[120,350,800],t:n=>TL(`Pick up ${n} coins`,`Raap ${n} munten op`),i:'goud'},kracht:{n:[4,8,12],t:n=>TL(`Use your hero power ${n} times`,`Gebruik je heldenkracht ${n} keer`),i:'held'},ster:{n:[1,2,3],t:n=>TL(`Win with three stars, ${n}×`,`Win met drie sterren, ${n}×`),i:'ster'}};
// ---- voortgang ----
const WEGMAX=8*3600;
function vers(){return{v:1,inv:{goud:60,hout:40,steen:0,graan:0,brood:0,ijzer:0,wapen:0,zegel:0},g:{...Object.fromEntries(Object.keys(G).map(k=>[k,0])),kasteel:1,huis:1,houtkamp:1},w:{houtkamp:1},up:Object.fromEntries(Object.keys(U).map(k=>[k,0])),h:{bram:1},held:'bram',open:1,ster:{},wet:null,les:1,tijd:Date.now(),best:0}}
// oude of beschadigde voortgang herstellen; lukt dat niet, dan blijft het origineel bewaard in kw_kapot
function heel(s){const n=(v,a,b,d)=>Number.isFinite(v)?Math.max(a,Math.min(b,v)):d,f=vers();for(const k in N)f.inv[k]=n(s.inv&&s.inv[k],0,1e9,0);f.g={};for(const k in G)f.g[k]=Math.floor(n(s.g&&s.g[k],0,GMAX,0));f.g.kasteel=Math.max(1,f.g.kasteel);f.w={};for(const k in U)f.up[k]=Math.floor(n(s.up&&s.up[k],0,U[k].m,0));f.h={};for(const k in HELD)if(s.h&&s.h[k])f.h[k]=Math.floor(n(s.h[k],1,HMAX,1));f.h.bram=f.h.bram||1;f.held=f.h[s.held]?s.held:'bram';f.open=Math.floor(n(s.open,1,LMAX+1,1));for(let i=0;i<LMAX;i++)if(s.ster&&s.ster[i])f.ster[i]=Math.floor(n(s.ster[i],1,3,1));f.wet=WET[s.wet]?s.wet:null;f.les=Math.floor(n(s.les,0,9,0));f.tijd=n(s.tijd,0,Date.now(),Date.now());f.best=Math.floor(n(s.best,0,1e6,0));f.dag=s.dag;for(const k in G)if(G[k].maakt)f.w[k]=Math.floor(n(s.w&&s.w[k],0,plekken(k,f),0));let m=0;for(const k in f.w){f.w[k]=Math.min(f.w[k],volk(f)-m);m+=f.w[k]}return f}
const volk=(s=S)=>1+2*(s.g.huis||0),plekken=(k,s=S)=>s.g[k]?s.g[k]+1:0,bezet=(s=S)=>Object.values(s.w).reduce((a,b)=>a+b,0);
let S;{let t='';try{t=localStorage.kw||''}catch(e){}try{S=t?heel(JSON.parse(t)):vers()}catch(e){try{localStorage.kw_kapot=t}catch(_){}S=vers()}}
const bewaar=()=>{S.tijd=Date.now();try{localStorage.kw=JSON.stringify(S)}catch(e){}};
const kan=p=>Object.keys(p).every(k=>S.inv[k]>=p[k]),betaal=p=>{for(const k in p)S.inv[k]-=p[k]};
// ---- productie: per seconde, met achterstand in REST zodat halve stuks niet verloren gaan ----
const REST={};
const perMin=k=>(S.w[k]||0)*G[k].v*(1+.12*((S.g[k]||1)-1))*(S.wet=='werk'?1.25:1);
function maak(dt){const er={};for(const k in G){const b=G[k];if(!b.maakt||!S.w[k])continue;REST[k]=(REST[k]||0)+perMin(k)*dt/60;let n=Math.floor(REST[k]);if(n<1)continue;if(b.uit)for(const q in b.uit)n=Math.min(n,Math.floor(S.inv[q]/b.uit[q]));REST[k]=n<1?Math.min(REST[k],1):REST[k]-n;if(n<1)continue;if(b.uit)for(const q in b.uit)S.inv[q]-=n*b.uit[q];S.inv[b.maakt]+=n;er[k]=n}return er}
const dagNu=(d=new Date)=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
function dag(){const d=dagNu();if(S.dag&&S.dag.d==d&&Array.isArray(S.dag.m)&&S.dag.m.every(o=>OP[o.k]))return S.dag;const T=S.open<6?0:S.open<16?1:2,l=Object.keys(OP),m=[];let h=0;for(const c of d)h=(h*31+c.charCodeAt(0))>>>0;for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;const k=l.splice((h>>>8)%l.length,1)[0];m.push({k,n:0,d:OP[k].n[T],p:[['goud',[60,200,600][T]],['hout',[50,180,500][T]],['zegel',[1,1,2][T]]][i]})}return S.dag={d,m}}
let meld=()=>{};
function tel(k,n=1){for(const o of dag().m)if(o.k==k&&o.n<o.d){o.n=Math.min(o.d,o.n+n);if(o.n>=o.d)meld(TL('Mission complete: ','Opdracht gelukt: ')+OP[k].t(o.d))}}
