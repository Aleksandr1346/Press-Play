const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],st=$('#stage'),NS='http://www.w3.org/2000/svg',rnd=(a,b)=>a+Math.random()*(b-a);
const PAL={fire:['#ffb347','#ff7a3d','#ffd98a','#ff5a4a','#ffe9b0'],magic:['#9fd0ff','#c7a6ff','#fff2b0','#8ff0e0','#ffffff'],neon:['#ff2fd6','#00f0ff','#b6ff00','#ff3d6e','#8a5cff']};
const DC={fire:'255,225,160',magic:'190,215,255',neon:'255,150,240'},EM={fire:'255,160,60',magic:'120,190,255',neon:'255,60,200'};
let mode='fire',shift=0;
$('.stars').innerHTML=Array.from({length:44},()=>`<i style="left:${rnd(0,100)}%;top:${rnd(0,62)}%;width:${rnd(.08,.2)}em;height:${rnd(.08,.2)}em;animation-delay:${rnd(0,5)}s"></i>`).join('');
const pine=(x,y,h)=>{const w=h*.3;let d='';for(let i=0;i<4;i++){const t=y-h*i*.2,k=w*(1-i*.18);d+=`M${x-k} ${t}L${x} ${t-h*.36}L${x+k} ${t}Z`}return d+`M${x-2} ${y}h4v${h*.05}h-4z`};
$('#fr').innerHTML=[[26,60,110,'#1d2f56'],[18,90,160,'#132244'],[12,140,220,'#0a1530']].map(([n,a,b,c],i)=>{let d='';for(let k=0;k<n;k++)d+=pine(rnd(0,1000),rnd(285,305),rnd(a,b));
 const cab=i?'':'<g transform="translate(610 240)"><path d="M0 28V10l22-15 22 15v18z" fill="#0f1a35"/><rect x="15" y="14" width="9" height="9" fill="#ffc86b" style="filter:drop-shadow(0 0 6px #ffb347)"/></g>';
 return `<div class="l fo" style="--d:${-.6+i*.3}"><svg viewBox="0 0 1000 300" preserveAspectRatio="xMidYMax slice">${cab}<path style="fill:var(--f${i},${c})" d="${d}"/></svg></div>`+(i<2?'<div class="fog"></div>':'')}).join('');
const mkc=(p,x,y,r)=>{const c=document.createElementNS(NS,'circle');c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',r);c.setAttribute('class','bulb');c.style.animationDelay=rnd(0,3)+'s';p.appendChild(c)};
[[38,140,50],[90,238,68],[150,328,88],[220,408,110]].forEach(([a,b,hw])=>[.5,.88].forEach(row=>{const n=Math.round(2+hw/22*row);for(let k=0;k<n;k++)mkc($('#tb'),150+((k+.5)/n*2-1)*hw*row*.85,a+(b-a)*row+(k%2)*7,4.6)}));
{const g=$('#gar'),L=g.getTotalLength();for(let i=1;i<9;i++){const p=g.getPointAtLength(L*i/9);mkc($('#gb'),p.x,p.y+3,3.6)}
 let s='';for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?7:15;s+=(i?'L':'M')+(150+Math.cos(a)*r)+' '+(30+Math.sin(a)*r)}$('#star').setAttribute('d',s+'Z')}
for(let i=0;i<14;i++){const h=rnd(7,19);let s=`<div class="st" style="left:${2+i*3.3+rnd(-.6,.6)}em;height:${h}em">`;for(let y=2.2;y<h;y+=rnd(2.2,3))s+=`<i class="bulb" style="top:${y}em;animation-delay:${rnd(0,3)}s"></i>`;$('#cur').insertAdjacentHTML('beforeend',s+'</div>')}
const B=$$('.bulb'),recolor=()=>B.forEach((b,i)=>b.style.setProperty('--c',PAL[mode][(i+shift)%5]));recolor();setInterval(()=>{if(!document.hidden&&!st.classList.contains('off')&&!/lib|cy/.test(HR.className)){shift++;recolor()}},2400);
const bL=$('#bL'),bF=$('#bF'),bS=$('#bS'),bA=$('#bA');
/* ===== Состояние (сохраняется в localStorage) ===== */
const KEY='nyroom-v2',SV=(()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return{}}})();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({m:mode,s:season,t:tod,l:lvl,li:!st.classList.contains('off'),f:!st.classList.contains('nf')}))}catch{}};
const sceneVal=()=>{$('#v-c').textContent=[bL,bF,bS].filter(b=>b.classList.contains('on')).length+' из 3';const o=st.classList.contains('off'),f=st.classList.contains('nf');st.classList.toggle('all',o&&f);bA.textContent=o&&f?'Включить всё':'Выключить всё'};
bL.onclick=()=>{bL.classList.toggle('on',!st.classList.toggle('off'));sceneVal();save()};
bF.onclick=()=>{bF.classList.toggle('on',!st.classList.toggle('nf'));sceneVal();save()};
$('#tree').onclick=()=>bL.click();$('#fp').onclick=()=>bF.click();
$$('.cd').forEach(c=>c.onclick=()=>c.classList.toggle('o'));
$('#mug').onclick=e=>{const m=e.currentTarget;m.classList.add('pf');setTimeout(()=>m.classList.remove('pf'),2400)};
const ui=$('#ui'),tgb=$('#tg'),hide=()=>{ui.classList.toggle('h');tgb.setAttribute('aria-expanded',String(!ui.classList.contains('h')))};
tgb.onclick=hide;addEventListener('keydown',e=>{if(e.key&&e.key.toLowerCase()==='h'&&e.target.tagName!=='INPUT'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)hide()});
const sc=$('#snow'),x2=sc.getContext('2d');let W=1,H=1,D=1,lvl=2,F=[];
$('#sn').oninput=e=>{lvl=+e.target.value;$('#sv').textContent=LNS[season][lvl];save()};
const rs=()=>{D=Math.min(devicePixelRatio||1,1.5);W=sc.width=Math.max(1,sc.clientWidth*D);H=sc.height=Math.max(1,sc.clientHeight*D);F=[]};rs();new ResizeObserver(rs).observe(sc);
const mk=()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,r:(.5+z*z*3)*D,v:(22+z*80)*D,p:Math.random()*6.28,a:.25+z*.7,b:z<.4?0:z<.75?1:2}};
const dc=$('#dust'),d2=dc.getContext('2d'),fp=$('#fp');let DW,DH,E=[],acc=0;
const rd=()=>{DW=dc.width=innerWidth;DH=dc.height=innerHeight};rd();addEventListener('resize',rd);
const P=Array.from({length:50},()=>({x:Math.random(),y:Math.random(),r:rnd(.6,2),p:rnd(0,6.28),vx:rnd(-.004,.004),vy:rnd(-.012,-.003)}));
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,SA=[.4,.65,.88];
let freeze=false;const fz=v=>{freeze=v;st.classList.toggle('fz',v)};
const drawSnow=()=>{for(let k=0;k<3;k++){x2.fillStyle=`rgba(255,255,255,${SA[k]})`;x2.beginPath();for(const f of F)if(f.b==k){x2.moveTo(f.x+f.r,f.y);x2.arc(f.x,f.y,f.r,0,6.28)}x2.fill()}
 x2.fillStyle='rgba(255,255,255,.16)';x2.beginPath();for(const f of F)if(f.b==2&&f.z>.75){x2.moveTo(f.x+f.r*2.3,f.y);x2.arc(f.x,f.y,f.r*2.3,0,6.28)}x2.fill()};
let tx=0,ty=0,cx=0,cy=0,last=0,pt=0,fr=0,ft=.0167,qf=1;const HR=document.documentElement;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;last=performance.now()/1000});
function tick(ms){requestAnimationFrame(tick);
 const dt=Math.min((ms-pt)/1000,.05),t=ms/1000;pt=ms;
 if(document.hidden||freeze||dt<=0)return;
 if(HR.classList.contains('cy')){d2.clearRect(0,0,DW,DH);return}
 ft+=(dt-ft)*.03;qf=ft>.028?Math.max(.3,qf-.004):ft<.02?Math.min(1,qf+.001):qf;const inL=HR.classList.contains('lib');
 fire+=((st.classList.contains('nf')?0:1)-fire)*Math.min(1,dt*2.2);
 LG.style.opacity=(.2+(.84+.09*Math.sin(t*6.3)+.05*Math.sin(t*11.7+1.3)+.05*Math.sin(t*2.1+.4)+(Math.sin(t*.9)>.96?-.12:0)-.2)*fire).toFixed(3);
 if(t-last>4){if(RM){tx=ty=0}else{tx=Math.sin(t*.3)*.5;ty=Math.cos(t*.23)*.4}}
 if(!inL&&(fr^=1)){const nx=cx+(tx-cx)*.09,ny=cy+(ty-cy)*.09;if(Math.abs(nx-cx)+Math.abs(ny-cy)>.0005){cx=nx;cy=ny;st.style.setProperty('--px',cx.toFixed(3));st.style.setProperty('--py',cy.toFixed(3))}}
 const S=season,cn=Math.round(CNS[S][lvl]*(RM?.4:1)*qf);while(F.length<cn)F.push(mk());F.length=Math.min(F.length,cn);
 const wind=(Math.sin(ms/2500)*22+Math.sin(ms/770)*8+lvl*7)*D;x2.clearRect(0,0,W,H);
 for(const f of F){
  if(S=='summer'){f.x+=(Math.sin(ms/1300+f.p)*22+Math.cos(ms/2100+f.p*3)*12)*D*dt;f.y+=(Math.cos(ms/1700+f.p*2)*18-3)*D*dt;if(f.y<0)f.y=H;if(f.y>H)f.y=0;if(f.x<0)f.x=W;if(f.x>W)f.x=0;
   const a=.2+.8*Math.max(0,Math.sin(ms/700+f.p*5));x2.fillStyle=`rgba(210,255,110,${a*.25})`;x2.beginPath();x2.arc(f.x,f.y,f.r*5,0,6.28);x2.fill();x2.fillStyle=`rgba(240,255,170,${a})`;x2.beginPath();x2.arc(f.x,f.y,f.r*1.2,0,6.28);x2.fill();continue}
  if(S=='autumn'){const vy=(520*D+f.v*5)*(1+lvl*.1),vx=wind*.5+60*D;f.y+=vy*dt;f.x+=vx*dt;if(f.y>H+20){f.y=-20;f.x=Math.random()*W}if(f.x>W+20)f.x=-20;if(f.x<-20)f.x=W;
   x2.strokeStyle=`rgba(190,215,255,${.15+f.a*.4})`;x2.lineWidth=D*(.6+f.z);x2.beginPath();x2.moveTo(f.x,f.y);x2.lineTo(f.x-vx*.035,f.y-vy*.035);x2.stroke();continue}
  f.y+=f.v*dt*(S=='winter'?1:S=='spring'?.55:.7)*(1+lvl*.12);f.x+=(wind*(.3+f.z)*(S=='winter'?1:1.3)+Math.sin(ms/900+f.p)*(S=='winter'?16:30)*D*f.z)*dt;
  if(f.y>H+9){f.y=-9;f.x=Math.random()*W}if(f.x>W+9)f.x=-9;if(f.x<-9)f.x=W+9;
  if(S!='winter'){const sp=S=='spring';x2.globalAlpha=.55+f.a*.45;x2.fillStyle=sp?(f.p>3?'#ffc4d6':'#fff0f4'):LC[(f.p*10|0)%4];x2.beginPath();x2.ellipse(f.x,f.y,f.r*(sp?1.8:2.6),f.r*(sp?1:1.4),ms/600*(.5+f.z)+f.p,0,6.28);x2.fill();x2.globalAlpha=1}}
 if(S=='winter')drawSnow();
 d2.clearRect(0,0,DW,DH);d2.globalCompositeOperation='lighter';
 for(const p of P){p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.y<-.02){p.y=1.02;p.x=Math.random()}if(p.x<0)p.x=1;if(p.x>1)p.x=0;
  d2.fillStyle=`rgba(${DC[mode]},${.12+.5*(.5+.5*Math.sin(t*1.4+p.p))})`;d2.beginPath();d2.arc(p.x*DW,p.y*DH,p.r,0,6.28);d2.fill()}
 if(!st.classList.contains('nf')&&!inL){acc+=dt*16;if(acc>1){const r=fp.getBoundingClientRect();while(acc>1){acc--;E.push({x:r.left+r.width*rnd(.38,.62),y:r.top+r.height*.78,vx:rnd(-12,12),vy:-rnd(50,120),l:0,m:rnd(1.4,3),r:rnd(.8,2.2)})}}}
 for(let i=E.length-1;i>=0;i--){const e=E[i];if((e.l+=dt)>=e.m){E[i]=E[E.length-1];E.pop();continue}
  e.x+=(e.vx+Math.sin(e.l*4+e.m)*14)*dt;e.y+=e.vy*dt;d2.fillStyle=`rgba(${EM[mode]},${1-e.l/e.m})`;d2.beginPath();d2.arc(e.x,e.y,e.r,0,6.28);d2.fill()}
}
requestAnimationFrame(tick);
let AC,mg,wb,on=false;
function audio(){AC=new AudioContext();mg=AC.createGain();mg.gain.value=0;mg.connect(AC.destination);
 const nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=nb.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
 wb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const w=wb.getChannelData(0);for(let i=0;i<w.length;i++)w[i]=Math.random()*2-1;
 const s=AC.createBufferSource();s.buffer=nb;s.loop=true;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=380;
 const g=AC.createGain();g.gain.value=.55;s.connect(lp);lp.connect(g);g.connect(mg);s.start();
 const o=AC.createOscillator(),og=AC.createGain();o.frequency.value=.11;og.gain.value=.3;o.connect(og);og.connect(g.gain);o.start()}
let popT=0;
function pop(){clearTimeout(popT);if(!on)return;if(!document.hidden&&!st.classList.contains('nf')){const s=AC.createBufferSource();s.buffer=wb;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=rnd(1200,3500);const e=AC.createGain(),t=AC.currentTime;
 e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(rnd(.1,.5),t+.004);e.gain.exponentialRampToValueAtTime(.001,t+rnd(.03,.12));s.connect(hp);hp.connect(e);e.connect(mg);s.start(t,rnd(0,1.5),.15)}
 popT=setTimeout(pop,rnd(40,380))}
bS.onclick=()=>{if(!AC)audio();AC.resume();on=!on;bS.classList.toggle('on',on);sceneVal();
 const n=AC.currentTime;mg.gain.cancelScheduledValues(n);mg.gain.setValueAtTime(mg.gain.value,n);mg.gain.linearRampToValueAtTime(on?.35:0,n+.8);
 if(on)pop();else setTimeout(()=>{if(!on&&!mu&&!sfx)AC.suspend()},900)};
document.addEventListener('visibilitychange',()=>{const h=document.hidden;document.documentElement.classList.toggle('paused',h);if(AC){if(h)AC.suspend();else if(on||mu||sfx)AC.resume()}});
const bx=(x,y,w,h,c,r=0)=>$('#stk').insertAdjacentHTML('beforeend',`<g ${(x+y)%3?`class="fy" style="--u:${-6-((x*7+y)%10)}px;transition-delay:${((x+y)%5)*.04}s" `:''}transform="rotate(${r} ${x+w/2} ${y+h/2})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="${h*.28}" rx="2" fill="#fff" opacity=".28"/><rect x="${x+w*.15}" y="${y+h*.5}" width="${w*.5}" height="${h*.16}" rx="1" fill="#fff" opacity=".7"/></g>`);
[[8,134,88,17,'#3a6ea5'],[16,118,74,16,'#d9822b',-2],[12,102,80,16,'#8e44ad',2],[22,88,60,14,'#27ae60',-3],[30,76,46,12,'#c0392b',4],[104,140,40,12,'#e9b44c',-8],[430,136,84,16,'#c0392b'],[438,120,70,16,'#2b7a78'],[434,104,78,16,'#e9b44c',3],[442,90,56,14,'#6a4c93',-2],[450,78,44,12,'#3a6ea5',-4],[388,142,40,12,'#d9822b',9],[130,80,48,11,'#c0392b',-3],[134,69,42,10,'#2b7a78',2],[136,59,36,9,'#e9b44c',-2],[346,82,46,11,'#6a4c93',3],[350,71,40,10,'#d9822b',-2],[56,104,34,10,'#27ae60',-6],[430,104,34,10,'#e9b44c',5]].forEach(a=>bx(...a));
const GM=$('#gm'),gs=$('#gs'),gw=$('#gw'),Z=v=>st.style.setProperty('--z',v);
const openM=()=>{GM.classList.add('open');Z(1.12)},closeM=()=>{gw.classList.remove('on');GM.classList.remove('open','play');fz(false);Z(1)},back=()=>{gw.classList.remove('on');GM.classList.remove('play');fz(false);Z(1.12)};
$('#tbl').onclick=openM;GM.onclick=e=>{if(e.target===GM)closeM()};
addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(gw.classList.contains('on'))back();else if(GM.classList.contains('open'))closeM();else if(!ui.classList.contains('h'))hide()});
gs.onclick=e=>{const c=e.target.closest('.gc');if(!c)return;const g=G[+c.dataset.i],r=c.getBoundingClientRect();
 GM.classList.add('play');fz(true);Z(1.8);gw.innerHTML=`<header><h2>${g.n}</h2><button class="bt" id="gx" aria-label="Закрыть игру">✕</button></header><div id="gbody"></div>`;
 gw.classList.add('on');gw.style.cssText=`transition:none;opacity:0;transform:translate(${r.left+r.width/2-innerWidth/2}px,${r.top+r.height/2-innerHeight/2}px) scale(${r.width/gw.offsetWidth})`;gw.offsetWidth;gw.style.cssText='';
 $('#gx').onclick=back;RL=g.id;GAMES[g.id]($('#gbody'))};
const G=[{id:'chess',n:'Шахматы',e:'♞♛',a:'#8a5836',b:'#2b1a14',t:'Классическая партия'},{id:'checkers',n:'Шашки',e:'⚫⚪',a:'#2b7a78',b:'#10303a',t:'Русские шашки'}];
const setup=(b,start)=>{b.innerHTML='<div class="ru"><b>Правила</b><p>'+RU[RL]+'</p></div><p class="gt">Выберите режим игры</p><div class="g"><button class="bt" data-l="1">Против компьютера: лёгкий</button><button class="bt" data-l="2">Против компьютера: средний</button><button class="bt" data-l="3">Против компьютера: сложный</button><button class="bt" data-l="0">Вдвоём (1 на 1)</button></div>';b.onclick=e=>{const l=e.target.dataset.l;if(l!=null){b.onclick=null;start(+l)}}};
const mkb=(b,click,again)=>mkg(b,8,8,click,again);
const PV={p:100,n:320,b:330,r:500,q:900,k:0},isW=p=>p<'a',CR=[[0,1],[0,-1],[1,0],[-1,0]],CB=[[1,1],[1,-1],[-1,1],[-1,-1]],KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]];
const cgen=(b,w)=>{const m=[];for(let i=0;i<64;i++){const p=b[i];if(p==' '||isW(p)!=w)continue;const r=i>>3,c=i&7,t=p.toLowerCase();
 const add=(y,x)=>{if(y<0||y>7||x<0||x>7)return 0;const q=b[y*8+x];if(q==' '){m.push([i,y*8+x]);return 1}if(isW(q)!=w)m.push([i,y*8+x]);return 0};
 if(t=='p'){const d=w?-1:1,r1=r+d;if(r1>=0&&r1<8){if(b[r1*8+c]==' '){m.push([i,r1*8+c]);if(r==(w?6:1)&&b[(r+2*d)*8+c]==' ')m.push([i,(r+2*d)*8+c])}for(const dc of[-1,1]){const x=c+dc;if(x<0||x>7)continue;const q=b[r1*8+x];if((q!=' '&&isW(q)!=w)||r1*8+x==b[64])m.push([i,r1*8+x])}}}
 else if(t=='n')KN.forEach(([a,d])=>add(r+a,c+d));
 else if(t=='k'){for(let a=-1;a<2;a++)for(let d=-1;d<2;d++)if(a||d)add(r+a,c+d);const h=w?56:0,rs=b[65],R=w?'R':'r';if(i==h+4&&!att(b,i,!w)){if(rs.includes(w?'K':'k')&&b[h+7]==R&&b[h+5]==' '&&b[h+6]==' '&&!att(b,h+5,!w))m.push([i,h+6]);if(rs.includes(w?'Q':'q')&&b[h]==R&&b[h+1]==' '&&b[h+2]==' '&&b[h+3]==' '&&!att(b,h+3,!w))m.push([i,h+2])}}
 else(t=='r'?CR:t=='b'?CB:[...CR,...CB]).forEach(([a,d])=>{let y=r+a,x=c+d;while(add(y,x)){y+=a;x+=d}})}return m};
const RT={60:'KQ',56:'Q',63:'K',4:'kq',0:'q',7:'k'};
const capp=(b,[f,t])=>{const n=b.slice(),p=b[f],k=p.toLowerCase();n[64]=-1;
 if(k=='p'){if(t==b[64]&&(f&7)!=(t&7)&&b[t]==' ')n[(f>>3)*8+(t&7)]=' ';if(Math.abs(t-f)==16)n[64]=(f+t)/2}
 if(k=='k'&&Math.abs((t&7)-(f&7))==2){const h=f&~7;if(t>f){n[h+7]=' ';n[h+5]=b[h+7]}else{n[h]=' ';n[h+3]=b[h]}}
 let rs=b[65];for(const q of[f,t])if(RT[q])rs=[...rs].filter(c=>!RT[q].includes(c)).join('');n[65]=rs;
 n[t]=p=='P'&&t<8?'Q':p=='p'&&t>55?'q':p;n[f]=' ';return n};
const att=(b,s,by)=>{if(s<0)return 0;const r=s>>3,c=s&7,at=(y,x,...ts)=>y>=0&&y<8&&x>=0&&x<8&&ts.includes(b[y*8+x]),pw=by?1:-1;
 if(at(r+pw,c-1,by?'P':'p')||at(r+pw,c+1,by?'P':'p'))return 1;
 for(const[a,d]of KN)if(at(r+a,c+d,by?'N':'n'))return 1;
 for(let a=-1;a<2;a++)for(let d=-1;d<2;d++)if((a||d)&&at(r+a,c+d,by?'K':'k'))return 1;
 for(const[dirs,ts]of[[CR,by?'RQ':'rq'],[CB,by?'BQ':'bq']])for(const[a,d]of dirs){let y=r+a,x=c+d;while(y>=0&&y<8&&x>=0&&x<8){const q=b[y*8+x];if(q!=' '){if(ts.includes(q))return 1;break}y+=a;x+=d}}return 0};
const chk=(b,w)=>att(b,b.indexOf(w?'K':'k'),!w);
const cleg=(b,w)=>cgen(b,w).filter(m=>!chk(capp(b,m),w));
const cev=(b,w)=>{let s=0;for(let i=0;i<64;i++){const p=b[i];if(p==' ')continue;const t=p.toLowerCase(),r=i>>3,c=i&7,v=PV[t]+(t=='p'?(isW(p)?6-r:r-1)*6:t=='k'?0:(7-Math.abs(r-3.5)*2-Math.abs(c-3.5)*2)*2);s+=isW(p)?v:-v}return w?s:-s};
const cnm=(b,d,a,be,w)=>{if(!b.includes(w?'K':'k'))return-99999-d;if(!d)return cev(b,w);const ms=cgen(b,w).sort((x,y)=>(b[y[1]]!=' ')-(b[x[1]]!=' '));if(!ms.length)return 0;let best=-Infinity;for(const m of ms){const v=-cnm(capp(b,m),d-1,-be,-a,!w);if(v>best)best=v;if(best>a)a=best;if(a>=be)break}return best};
const cai=(b,w,l)=>{let best=null,bv=-Infinity;for(const m of cleg(b,w)){const v=-cnm(capp(b,m),l-1,-1e6,1e6,!w)+Math.random()*(l==1?220:l==2?15:0);if(v>bv){bv=v;best=m}}return best};
const DD=[[1,1],[1,-1],[-1,1],[-1,-1]],ins=(r,c)=>r>=0&&r<8&&c>=0&&c<8;
const dgen=(b,w)=>{const me=w?'w':'b',cs=[],ss=[];for(let i=0;i<64;i++){const p=b[i];if(p==' '||p.toLowerCase()!=me)continue;
 const rec=(pos,bd,path,cp,k)=>{let f=0;for(const[dr,dc]of DD){let r=(pos>>3)+dr,c=(pos&7)+dc;if(k)while(ins(r,c)&&bd[r*8+c]==' '){r+=dr;c+=dc}
  if(!ins(r,c))continue;const q=bd[r*8+c];if(q==' '||q=='x'||q.toLowerCase()==me)continue;
  let y=r+dr,x=c+dc;while(ins(y,x)&&bd[y*8+x]==' '){f=1;const nb=bd.slice(),L=y*8+x,nk=k||(w?y==0:y==7);nb[r*8+c]='x';nb[pos]=' ';nb[L]=nk?me.toUpperCase():me;rec(L,nb,[...path,L],[...cp,r*8+c],nk);if(!k)break;y+=dr;x+=dc}}
  if(!f&&cp.length)cs.push({f:i,p:path,c:cp})};
 rec(i,b,[],[],p!=me);
 for(const[dr,dc]of DD){if(p==me&&dr!=(w?-1:1))continue;let r=(i>>3)+dr,c=(i&7)+dc;while(ins(r,c)&&b[r*8+c]==' '){ss.push({f:i,p:[r*8+c],c:[]});if(p==me)break;r+=dr;c+=dc}}}
 return cs.length?cs:ss};
const dap=(b,m)=>{const n=b.slice(),p=b[m.f],d=m.p[m.p.length-1];n[m.f]=' ';m.c.forEach(s=>n[s]=' ');n[d]=p=='w'&&d<8?'W':p=='b'&&d>55?'B':p;return n};
const dev=(b,w)=>{let s=0;for(let i=0;i<64;i++){const p=b[i];if(p==' ')continue;const t=p=='w'?100+(7-(i>>3))*4:p=='b'?100+(i>>3)*4:300;s+=p.toLowerCase()=='w'?t:-t}return w?s:-s};
const dnm=(b,d,a,be,w)=>{const ms=dgen(b,w);if(!ms.length)return-9999-d;if(!d)return dev(b,w);let best=-Infinity;for(const m of ms){const v=-dnm(dap(b,m),d-1,-be,-a,!w);if(v>best)best=v;if(best>a)a=best;if(a>=be)break}return best};
const dai=(b,w,l)=>{let best=null,bv=-Infinity;for(const m of dgen(b,w)){const v=-dnm(dap(b,m),[0,0,2,4][l],-1e6,1e6,!w)+Math.random()*(l==1?150:l==2?8:0);if(v>bv){bv=v;best=m}}return best};
const GL={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
const GAMES={
chess(b){setup(b,l=>{let bd=[...'rnbqkbnrpppppppp'.padEnd(48,' ')+'PPPPPPPPRNBQKBNR',-1,'KQkq'],w=true,sel=-1,tg=[],over=0;
 const[p,sq]=mkb(b,click,()=>GAMES.chess(b));
 function draw(){sq.forEach((s,i)=>{const c=bd[i];s.textContent=c==' '?'':GL[c.toLowerCase()];s.className='sq '+(((i>>3)+i)&1?'dk':'lt')+(c==' '?'':isW(c)?' pw':' pb')+(i==sel?' sel':'')+(tg.includes(i)?(c==' '?' hl':' hl cp'):'')});
  const ms=cleg(bd,w),ck=chk(bd,w);over=!ms.length;p.textContent=over?(ck?`Мат! Победили ${w?'чёрные':'белые'}.`:'Пат — ничья.'):`Ход ${w?'белых':'чёрных'}${ck?' — шах!':''}`}
 function mv(m){bd=capp(bd,m);w=!w;sel=-1;tg=[];draw();if(!over&&l&&!w)setTimeout(()=>{const a=cai(bd,w,l);if(a){bd=capp(bd,a);w=!w;draw()}},350)}
 function click(i){if(over||(l&&!w))return;if(tg.includes(i))return mv([sel,i]);const c=bd[i];if(c!=' '&&isW(c)==w){sel=i;tg=cleg(bd,w).filter(m=>m[0]==i).map(m=>m[1])}else{sel=-1;tg=[]}draw()}
 draw()})},
checkers(b){setup(b,l=>{const bd0=Array(64).fill(' ');for(let i=0;i<64;i++){const r=i>>3;if((r+i)&1){if(r<3)bd0[i]='b';if(r>4)bd0[i]='w'}}let bd=bd0,w=true,sel=-1,mvs=[],over=0;
 const[p,sq]=mkb(b,click,()=>GAMES.checkers(b));
 function draw(){sq.forEach((s,i)=>{const c=bd[i];s.innerHTML=c==' '?'':`<i class="ck ${c.toLowerCase()=='w'?'cw':'cb'}${c<'a'?' kg':''}"></i>`;s.className='sq '+(((i>>3)+i)&1?'dk':'lt')+(i==sel?' sel':'')+(mvs.some(m=>m.p[m.p.length-1]==i)?' hl':'')});
  const all=dgen(bd,w);over=!all.length;p.textContent=over?`Победили ${w?'чёрные':'белые'}!`:`Ход ${w?'белых':'чёрных'}${all[0].c.length?' (обязательное взятие)':''}`}
 function mv(m){bd=dap(bd,m);w=!w;sel=-1;mvs=[];draw();if(!over&&l&&!w)setTimeout(()=>{const a=dai(bd,w,l);if(a){bd=dap(bd,a);w=!w;draw()}},450)}
 function click(i){if(over||(l&&!w))return;const m=mvs.find(m=>m.p[m.p.length-1]==i);if(m)return mv(m);const c=bd[i];if(c!=' '&&(c.toLowerCase()=='w')==w){sel=i;mvs=dgen(bd,w).filter(m=>m.f==i)}else{sel=-1;mvs=[]}draw()}
 draw()})}};
let season='winter';
const CNS={winter:[0,110,260,560],spring:[0,40,90,200],summer:[0,15,35,70],autumn:[0,120,300,650]},LNS={winter:['нет','лёгкий снег','снегопад','метель'],spring:['нет','редкие лепестки','лепестопад','вихрь лепестков'],summer:['нет','несколько','светлячки','целый рой'],autumn:['нет','морось','дождь','ливень']},LC=['#d9822b','#b3401f','#e0b030','#8a3a1a'];

/* ===== Настройки: освещение, время суток, время года ===== */
let tod='night';
const swap=fn=>{st.classList.add('sw');setTimeout(()=>{fn();st.classList.remove('sw')},280)};
const pick=(key,apply,fast)=>{const bs=$$(`#ui [data-${key}]`),out=$('#v-'+key);
 const set=(v,now)=>{const b=bs.find(x=>x.dataset[key]===v);if(!b)return;
  const run=()=>{apply(v);bs.forEach(x=>x.classList.toggle('on',x===b));out.textContent=b.dataset.v||b.textContent;save()};now||fast?run():swap(run)};
 bs.forEach(b=>b.onclick=()=>set(b.dataset[key]));return set};
const setM=pick('m',v=>{mode=v;st.dataset.m=v;recolor()}),
 setT=pick('t',v=>{tod=v;st.dataset.t=v},1),
 setS=pick('s',v=>{season=v;st.dataset.s=v;F=[];$('#sv').textContent=LNS[v][lvl]});
/* восстановление сохранённых настроек (без затемнения) */
if(Number.isInteger(SV.l)&&SV.l>=0&&SV.l<=3){lvl=SV.l;$('#sn').value=lvl}
if(SV.li===false){st.classList.add('off');bL.classList.remove('on')}
if(SV.f===false){st.classList.add('nf');bF.classList.remove('on')}
setM(SV.m,1);setT(SV.t,1);setS(SV.s,1);
$('#sv').textContent=LNS[season][lvl];sceneVal();

/* ===== Новое: огонь, декор, интерактив, Санта ===== */
let fire=1;const LG=$('.lg');
const fl=(x,y,t,n=1)=>{for(let i=0;i<n;i++){const s=document.createElement('span');s.className='fx';s.textContent=t;s.style.cssText=`left:${x}px;top:${y}px;--dx:${n>1?rnd(-70,70):rnd(-12,12)}px;--dy:${-rnd(50,120)}px;font-size:${rnd(15,24)}px`;document.body.appendChild(s);s.onanimationend=()=>s.remove()}};
const ding=f=>tone(f,1.3,'sine',.25);
{const BC=['#e63946','#f4d35e','#3a86ff','#c77dff','#f1f5f9','#ff9f1c','#2ec4b6'];let h='',n=0;
 [[38,140,50],[90,238,68],[150,328,88],[220,408,110]].forEach(([a,b,hw],ti)=>{const y=a+(b-a)*.62;
  h+=`<path d="M${150-hw*.56} ${y} Q150 ${y+18} ${150+hw*.56} ${y}" fill="none" stroke="#f2c14e" stroke-width="2.6" stroke-dasharray="1 4" stroke-linecap="round"/>`;
  [.3,.8].forEach(r=>{const m=Math.max(1,Math.round(hw*r/30));for(let k=0;k<m;k++){const x=150+((k+.5)/m*2-1)*hw*r*.78,yy=a+(b-a)*r;
   h+=`<g class="ob" style="--bc:${BC[n++%7]};animation-delay:${-rnd(0,4)}s"><line x1="${x}" y1="${yy-9}" x2="${x}" y2="${yy}" stroke="#d9d2b6"/><rect x="${x-2.5}" y="${yy-1}" width="5" height="3" fill="#caa24a"/><circle cx="${x}" cy="${yy+8}" r="8" style="fill:var(--bc)"/><circle cx="${x-2.6}" cy="${yy+5}" r="2.3" fill="#fff" opacity=".6"/></g>`}});
  if(ti)h+=`<g class="ob" data-c="1" style="animation-delay:${-rnd(0,4)}s" transform="translate(${150+(ti%2?-1:1)*hw*.42} ${a+(b-a)*.45})"><path d="M0 0v12q0 6 6 6t6-6" fill="none" stroke="#fff" stroke-width="3.6"/><path d="M0 0v12q0 6 6 6t6-6" fill="none" stroke="#d62839" stroke-width="3.6" stroke-dasharray="3 3"/></g>`});
 $('#orn').innerHTML=h;
 $('#orn').addEventListener('click',e=>{e.stopPropagation();const g=e.target.closest('.ob');if(!g)return;if(!g.dataset.c)g.style.setProperty('--bc',BC[Math.random()*7|0]);g.classList.remove('hit');void g.getBoundingClientRect();g.classList.add('hit');ding(rnd(1000,2000));fl(e.clientX,e.clientY,'✦',4)});
 $('#tree svg').insertAdjacentHTML('beforeend',[[28,424,58,46],[206,430,54,40],[108,446,46,28],[160,452,34,22]].map(([x,y,w,hh])=>`<rect class="ph" x="${x}" y="${y}" width="${w}" height="${hh}"/>`).join(''));
 $$('.ph').forEach(r=>r.onclick=e=>{e.stopPropagation();fl(e.clientX,e.clientY,['🎉','🎁','✨','⭐'][Math.random()*4|0],7);ding(rnd(500,800))})}
{let t='';for(let i=0;i<12;i++){const a=i*Math.PI/6,l=i%3?3:6;t+=`<line x1="${50+Math.sin(a)*(38-l)}" y1="${50-Math.cos(a)*(38-l)}" x2="${50+Math.sin(a)*38}" y2="${50-Math.cos(a)*38}"/>`}$('#ct').innerHTML=t;
 const cl=()=>{const n=Date.now(),d=new Date(n),m=d.getMinutes()+d.getSeconds()/60+d.getMilliseconds()/6e4;$('#chs').style.transform=`rotate(${Math.floor(n/1000)*6}deg)`;$('#chm').style.transform=`rotate(${m*6}deg)`;$('#chh').style.transform=`rotate(${(d.getHours()%12+m/60)*30}deg)`},lp=()=>{cl();setTimeout(lp,1000-Date.now()%1000+4)};lp();document.addEventListener('visibilitychange',cl);addEventListener('focus',cl)}
$('#clk').onclick=e=>{ding(523);fl(e.clientX,e.clientY,'бом!')};
$('#wr').onclick=e=>{const w=e.currentTarget;w.classList.remove('j');void w.offsetWidth;w.classList.add('j');[1568,1318,1760].forEach((f,i)=>setTimeout(()=>ding(f),i*140));fl(e.clientX,e.clientY,'🔔',3)};
$('#cat').onclick=e=>{fl(e.clientX,e.clientY,'💗',4);fl(e.clientX,e.clientY,'мур~')};
$('#sm').onclick=e=>{const s=e.currentTarget;s.classList.remove('w');void s.offsetWidth;s.classList.add('w');fl(e.clientX,e.clientY,'❄',5)};
{const S=$('#santa'),go=()=>{if(season==='winter'&&!document.hidden&&!freeze&&!S.classList.contains('go')){S.classList.add('go');bells();setTimeout(()=>S.classList.remove('go'),13500)}};
 S.onanimationend=e=>{if(e.target===S)S.classList.remove('go')};
 S.onclick=e=>{fl(e.clientX,e.clientY,'Хо-хо-хо!');fl(e.clientX,e.clientY,'✨',5);ding(1250)};
 const nx=()=>{go();setTimeout(nx,rnd(25000,50000))};setTimeout(nx,5000);$('#bSa').onclick=go}
bA.onclick=()=>{const off=st.classList.contains('off'),nf=st.classList.contains('nf'),tgt=!(off&&nf);
 if(tgt?!off:off)bL.click();if(tgt?!nf:nf)bF.click();$$('.cd').forEach(c=>c.classList.toggle('o',tgt))};
{let au=0;const TO=['dawn','day','dusk','night'],b=$('#bT');b.onclick=()=>{clearInterval(au);const o=b.classList.toggle('on');b.textContent=o?'Авто-смена: вкл':'Авто-смена: выкл';if(o)au=setInterval(()=>{if(!document.hidden)setT(TO[(TO.indexOf(tod)+1)%4])},9000)}}

/* ===== Звук, музыка, пасхалки, новые игры ===== */
let mu=0,sfx=1,mus,mT=0,mi=0;
const wake=()=>{if(!AC)audio();if(AC.state==='suspended')AC.resume()};addEventListener('pointerdown',wake);
const can=()=>AC&&sfx;
const tone=(f,d=.15,ty='sine',v=.12,dl=0)=>{if(!can())return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+dl;o.type=ty;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.05)};
const whoosh=()=>{if(!can()||!wb)return;const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime;s.buffer=wb;f.type='bandpass';f.frequency.setValueAtTime(400,t);f.frequency.exponentialRampToValueAtTime(2500,t+.4);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.1);g.gain.exponentialRampToValueAtTime(.0001,t+.5);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t,0,.6)};
const bells=()=>{for(let i=0;i<14;i++)tone([2093,2637,3136,2637][i%4],.5,'sine',.07,i*.45)};
document.addEventListener('click',e=>{if(e.target.closest('.bt'))tone(660,.05,'triangle',.08)});
bF.addEventListener('click',whoosh);bL.addEventListener('click',()=>tone(1500,.05,'square',.05));
$$('.cd').forEach(c=>c.addEventListener('click',whoosh));
$('#mug').addEventListener('click',()=>{tone(300,.2,'sine',.15);tone(450,.25,'sine',.12,.12)});
$('#bX').onclick=e=>{sfx=!sfx;e.currentTarget.classList.toggle('on',sfx)};
/* музыка: генеративная, спокойная (Am–F–C–G, пентатоника, эхо) */
const CH=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],mf=n=>440*2**((n-69)/12);
const musN=()=>{if(!mus){mus=AC.createGain();mus.gain.value=0;const d=AC.createDelay(),fb=AC.createGain();d.delayTime.value=.42;fb.gain.value=.38;mus.connect(AC.destination);mus.connect(d);d.connect(fb);fb.connect(d);d.connect(AC.destination)}return mus};
const mnote=(n,t,d,v,ty='triangle')=>{const o=AC.createOscillator(),g=AC.createGain();o.type=ty;o.frequency.value=mf(n);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(mus);o.start(t);o.stop(t+d+.1)};
const mbar=()=>{if(!mu)return;const t=AC.currentTime+.05;CH[mi++%4].forEach(n=>mnote(n,t,5.5,.04,'sine'));for(let k=0;k<8;k++)if(Math.random()<.65)mnote([72,74,76,79,81,84][Math.random()*6|0],t+k*.75+rnd(0,.08),2.2,.05);mT=setTimeout(mbar,6000)};
$('#bM').onclick=e=>{wake();mu=!mu;e.currentTarget.classList.toggle('on',mu);const m=musN(),n=AC.currentTime;m.gain.cancelScheduledValues(n);m.gain.setValueAtTime(m.gain.value,n);m.gain.linearRampToValueAtTime(mu?.9*window.mVol()*1.5:0,n+2);clearTimeout(mT);window.mPlay(mu)};
/* музыка: бесплатные треки (Kevin MacLeod, CC BY 3.0) с Wikimedia Commons; если не загрузились — встроенная генеративная мелодия */
{const TR=[['Jingle Bells (Calm)','Jingle Bells (Calm) (Kevin MacLeod) (ISRC USUAN1100188)','Jingle Bells (Calm) (ISRC USUAN1100188)'],
  ['Oh Holy Night','Oh Holy Night (Kevin MacLeod) (ISRC USUAN1100127)','Oh Holy Night (ISRC USUAN1100127)'],
  ['Angels We Have Heard on High (piano)','Angels We Have Heard On High (piano) (Kevin MacLeod) (ISRC USUAN1100329)','Angels We Have Heard On High (piano) (ISRC USUAN1100329)']],
 FP=n=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(n),mA=new Audio(),ogg=!!mA.canPlayType('audio/ogg; codecs="vorbis"'),trk=$('#trk');let ti=0,fb=0;mA.preload='none';const vol=$('#vol');window.mVol=()=>vol.value/100;mA.volume=mVol();vol.oninput=()=>{mA.volume=mVol();if(mus&&mu)mus.gain.setTargetAtTime(.9*mVol()*1.5,AC.currentTime,.1)};
 const set=()=>{const t=TR[ti%TR.length];mA.src=FP(ogg?t[1]+'.oga':t[2]+'.mp3');trk.textContent='♪ '+t[0]+' — Kevin MacLeod (incompetech.com), CC BY 3.0 · нажмите, чтобы переключить'},
 err=()=>{if(!mu||fb)return;fb=1;trk.textContent='Трек не загрузился (нет интернета?) — играет встроенная мелодия';mbar()},
 next=()=>{ti++;set();mA.play().catch(err)};
 mA.onerror=err;mA.onended=next;trk.onclick=()=>{if(mu&&!fb)next()};
 window.mPlay=on2=>{clearTimeout(mT);if(!on2){mA.pause();trk.textContent='';return}fb=0;set();mA.play().catch(err)};
 document.addEventListener('visibilitychange',()=>{if(!mu||fb)return;document.hidden?mA.pause():mA.play().catch(()=>{})})}
{const g=$('.gojo'),go=e=>{g.classList.remove('j');void g.offsetWidth;g.classList.add('j');quote(['Кто-то должен забрать в 20:31']);fl(e.clientX||innerWidth/2,e.clientY||innerHeight/2,'🔵',3);tone(880,.4,'sine',.08);tone(1318,.5,'sine',.06,.12)};g.onclick=go;g.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go(e)}}}
/* пасхалки */
$('.moon').onclick=e=>{fl(e.clientX,e.clientY,'Во имя Луны!');fl(e.clientX,e.clientY,'🌙',4);tone(880,.6);tone(1320,.8,'sine',.1,.15)};
{let n=0;$('#cat').addEventListener('click',e=>{if(++n%5==0){fl(e.clientX,e.clientY,'Ня-а-а~! (=^･ω･^=)');tone(700,.25,'triangle');tone(900,.3,'triangle',.1,.12)}})}
{const v=$('.view');v.insertAdjacentHTML('beforeend','<div class="cm" id="cm"></div>');const m=$('#cm');
 m.onclick=e=>{fl(e.clientX,e.clientY,'Как тебя зовут?');tone(1047,.8)};
 m.onanimationend=()=>m.classList.remove('go');
 const nx=()=>{if(tod==='night'&&!document.hidden&&!freeze){m.style.left=rnd(5,45)+'%';m.style.top=rnd(3,18)+'%';m.classList.add('go');tone(1568,.7,'sine',.05)}setTimeout(nx,rnd(20000,45000))};setTimeout(nx,9000)}
{let buf='';const KC='ArrowUpArrowUpArrowDownArrowDownArrowLeftArrowRightArrowLeftArrowRightba';
 addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;buf=(buf+(e.key.length>1?e.key:e.key.toLowerCase())).slice(-80);const x=innerWidth/2,y=innerHeight/2;
  if(buf.endsWith('katon')){fire=1.9;fl(x,y,'Катон: Гокакю но дзюцу!');fl(x,y,'🔥',10);whoosh()}
  else if(buf.endsWith('totoro')){fl(x,y,'Тоторо ☂️');fl(x,y,'🍃',14);tone(220,.6,'triangle',.15)}
  else if(buf.endsWith('sakura')){setS('spring');fl(x,y,'🌸',30)}
  else if(buf.endsWith(KC)){fl(x,y,'Plus Ultra!');fl(x,y,'⭐',25);fire=2;bells()}})}
/* новые настольные игры (та же система карточек и режимов) */
const mkg=(b,R,C,click,again)=>{b.innerHTML='<p class="gt"></p><div class="bk"></div><div class="row"><button class="bt" id="nw">Новая партия</button></div>';const g=b.querySelector('.bk');g.style.gridTemplateColumns=`repeat(${C},1fr)`;g.style.width=`min(100%,${62*C/Math.max(R,C)}vh)`;g.innerHTML=Array.from({length:R*C},(_,i)=>`<button class="sq ${((i/C|0)+i%C)&1?'dk':'lt'}" data-i="${i}"></button>`).join('');g.onclick=e=>{const s=e.target.closest('.sq');if(s)click(+s.dataset.i)};b.querySelector('#nw').onclick=again;return[b.querySelector('p'),[...g.children]]};
const mnk=(id,R,C,k,grav,txt)=>GAMES[id]=b=>setup(b,l=>{const bd=Array(R*C).fill(0);let me=1,over=0;const[p,sq]=mkg(b,R,C,click,()=>GAMES[id](b));
 const at=(r,c)=>r<0||r>=R||c<0||c>=C?-1:bd[r*C+c];
 const sc=(r,c,pl)=>{let s=0;for(const[a,d]of[[0,1],[1,0],[1,1],[1,-1]]){let m=1,o=0;for(const z of[1,-1]){let y=r+a*z,x=c+d*z;while(at(y,x)==pl){m++;y+=a*z;x+=d*z}if(at(y,x)==0)o++}s+=m>=k?1e5:m**3*(o+.3)}return s};
 const cand=()=>{const a=[];if(grav){for(let c=0;c<C;c++)for(let r=R-1;r>=0;r--)if(!bd[r*C+c]){a.push(r*C+c);break}}else bd.forEach((v,i)=>v||a.push(i));return a};
 const draw=()=>{sq.forEach((s,i)=>{const v=bd[i];s.innerHTML=v?(txt?`<b style="color:${v==1?'#c0392b':'#1f4e8c'}">${v==1?'✕':'○'}</b>`:`<i class="ck ${v==1?'cw':'cb'}"></i>`):''});if(!over)p.textContent=`Ход ${l?(me==1?'ваш':'компьютера'):me==1?'первого игрока':'второго игрока'}`};
 const put=i=>{bd[i]=me;if(sc(i/C|0,i%C,me)>=1e5){over=1;p.textContent=l?(me==1?'Вы победили!':'Победил компьютер!'):`Победил ${me==1?'первый':'второй'} игрок!`}else if(!cand().length){over=1;p.textContent='Ничья.'}else me=3-me;draw();if(!over&&l&&me==2)setTimeout(ai,350)};
 function ai(){let best=0,bv=-Infinity;for(const i of cand()){const r=i/C|0,c=i%C,v=l==1?Math.random():sc(r,c,2)+.9*sc(r,c,1)-Math.abs(c-(C-1)/2)*(grav?3:.5)-(grav?0:Math.abs(r-(R-1)/2)*.5)+(l==2?rnd(0,60):0);if(v>bv){bv=v;best=i}}put(best)}
 function click(i){if(over||(l&&me==2))return;if(grav){const c=i%C;i=cand().find(x=>x%C==c);if(i==null)return}if(bd[i])return;put(i)}
 draw()});
mnk('ttt',3,3,3,0,1);mnk('c4',6,7,4,1,0);mnk('gmk',9,9,5,0,0);
GAMES.rev=b=>setup(b,l=>{const bd=Array(64).fill(0);bd[27]=bd[36]=2;bd[28]=bd[35]=1;let me=1,over=0;const[p,sq]=mkb(b,click,()=>GAMES.rev(b));
 const flp=(i,pl)=>{const o=[];if(bd[i])return o;const r=i>>3,c=i&7;for(const[dr,dc]of[...DD,[0,1],[0,-1],[1,0],[-1,0]]){let y=r+dr,x=c+dc,t=[];while(ins(y,x)&&bd[y*8+x]==3-pl){t.push(y*8+x);y+=dr;x+=dc}if(t.length&&ins(y,x)&&bd[y*8+x]==pl)o.push(...t)}return o};
 const mv=pl=>{const a=[];for(let i=0;i<64;i++)if(flp(i,pl).length)a.push(i);return a};
 const W=i=>{const er=Math.min(i>>3,7-(i>>3)),ec=Math.min(i&7,7-(i&7));return er+ec==0?60:er<=1&&ec<=1?-18:er==0||ec==0?6:0};
 const draw=()=>{const h=!over&&(!l||me==1)?mv(me):[];sq.forEach((s,i)=>{const v=bd[i];s.innerHTML=v?`<i class="ck ${v==1?'cw':'cb'}"></i>`:'';s.className='sq '+(((i>>3)+i)&1?'dk':'lt')+(h.includes(i)?' hl':'')});
  const a=bd.filter(v=>v==1).length,z=bd.filter(v=>v==2).length;p.textContent=over?(a==z?'Ничья ':a>z?'Победили белые ':'Победили чёрные ')+`${a}:${z}`:`Ход ${me==1?'белых':'чёрных'} · ${a}:${z}`};
 const play=i=>{flp(i,me).forEach(x=>bd[x]=me);bd[i]=me;me=3-me;if(!mv(me).length){me=3-me;if(!mv(me).length)over=1}draw();if(!over&&l&&me==2)setTimeout(ai,450)};
 function ai(){const a=mv(2);let best=a[0],bv=-1e9;for(const i of a){const v=l==1?Math.random():flp(i,2).length+(l==3?W(i)*1.5:0)+rnd(0,l==2?1.5:.5);if(v>bv){bv=v;best=i}}play(best)}
 function click(i){if(over||(l&&me==2))return;if(flp(i,me).length)play(i)}
 draw()});
G.push({id:'ttt',n:'Крестики-нолики',e:'✕○',a:'#b3263a',b:'#2b1020',t:'Классика 3×3'},{id:'c4',n:'Четыре в ряд',e:'🔴🟡',a:'#3a6ea5',b:'#101a30',t:'Собери линию'},{id:'gmk',n:'Гомоку',e:'⚫⚪',a:'#6a4c93',b:'#1c1230',t:'Пять в ряд, поле 9×9'},{id:'rev',n:'Реверси',e:'◐◑',a:'#2e7d4f',b:'#0e2a1a',t:'Переверни фишки'});
gs.innerHTML=G.map((g,i)=>`<button class="gc" data-i="${i}" style="--i:${i};--a:${g.a};--b:${g.b}"><b>${g.e}</b><span>${g.n}</span><small>${g.t}</small></button>`).join('');
gw.addEventListener('click',e=>{if(e.target.closest('.sq'))tone(520,.08,'triangle',.15)});
{let lt='';new MutationObserver(()=>{const t=(gw.querySelector('.gt')||{}).textContent||'';if(t!==lt&&/Мат|Побед|Ничья|Пат/.test(t))[523,659,784,1047].forEach((f,i)=>tone(f,.5,'triangle',.15,i*.12));lt=t}).observe(gw,{subtree:true,childList:true,characterData:true})}

/* ===== Правила игр ===== */
let RL='';const RU={
chess:'Белые ходят первыми. Каждая фигура ходит по своим правилам; цель — поставить мат королю соперника (шах, от которого нельзя защититься). Доступны рокировка, взятие на проходе и превращение пешки в ферзя. Пат — ничья.',
checkers:'Шашки ходят по тёмным клеткам по диагонали вперёд на одну клетку. Бить можно вперёд и назад, взятие обязательно. Дошедшая до последнего ряда шашка становится дамкой и ходит на любое число клеток. Побеждает тот, кто съел или заблокировал все шашки соперника.',
ttt:'Игроки по очереди ставят ✕ и ○ на поле 3×3. Побеждает тот, кто первым выстроит три своих знака в ряд — по горизонтали, вертикали или диагонали.',
c4:'Игроки по очереди бросают фишку в колонку, и она падает на самое нижнее свободное место. Нужно первым собрать четыре своих фишки в линию: по горизонтали, вертикали или диагонали.',
gmk:'Поле 9×9. Игроки по очереди ставят фишку в любую пустую клетку. Побеждает тот, кто первым выстроит пять своих фишек в ряд: по горизонтали, вертикали или диагонали.',
rev:'Белые начинают. Фишку можно поставить только туда, где она зажмёт линию фишек соперника, — они перевернутся. Зелёные точки показывают допустимые ходы. Нет хода — ход пропускается. Игра кончается, когда ходов нет ни у кого; побеждает тот, у кого больше фишек.'};
/* ===== Библиотека ===== */
{const BK=['#7b2d26','#2f5d50','#274c77','#6b4c93','#8a5a2b','#3a3a3a','#a23b4b','#1f6f78','#b08d3c','#4b5d2a'],PR=['🏺','🕯️','💀','🔮','⏳','🪴','🦉','🧪'],PN=['Ваза','Свеча','Череп','Хрустальный шар','Песочные часы','Растение','Сова','Колба'],
 U=k=>`<u data-k="${k}" role="button" tabindex="0" aria-label="${PN[k]}">${PR[k]}</u>`,
 FORCE={'0,1':0,'0,3':2,'1,1':2,'1,3':0},
 MGS=[['JoJo','https://en.wikipedia.org/wiki/JoJo%27s_Bizarre_Adventure','#5b2a86','#ffd84a',1.9,'JoJo',7],['Naruto','https://en.wikipedia.org/wiki/Naruto','#e8731a','#2a1405',1.9,'NARUTO',7],['Jujutsu Kaisen','https://en.wikipedia.org/wiki/Jujutsu_Kaisen','#17235c','#9fd3ff',2.5,'JUJUTSU<br>KAISEN',7]],
 EXTRA=[['One Piece','https://en.wikipedia.org/wiki/One_Piece','#c0392b','#ffe9a0',2.4,'ONE<br>PIECE',6.8],['Attack on Titan','https://en.wikipedia.org/wiki/Attack_on_Titan','#2f4a3a','#e8d8b0',2.5,'ATTACK<br>ON TITAN',6.6],['Death Note','https://en.wikipedia.org/wiki/Death_Note','#101010','#e8e8e8',2.4,'DEATH<br>NOTE',6.4],['Fullmetal Alchemist','https://en.wikipedia.org/wiki/Fullmetal_Alchemist','#8a1f1f','#f3d27a',2.5,'FULLMETAL<br>ALCHEMIST',7],['Demon Slayer','https://en.wikipedia.org/wiki/Demon_Slayer:_Kimetsu_no_Yaiba','#1f5f45','#f6f0d8',2.4,'DEMON<br>SLAYER',6.5],['Bleach','https://en.wikipedia.org/wiki/Bleach_(manga)','#1a1a1a','#ff8a2a',1.9,'BLEACH',6.9],['Dragon Ball','https://en.wikipedia.org/wiki/Dragon_Ball','#f2b705','#7a1f0a',2.4,'DRAGON<br>BALL',6.7],['Hunter × Hunter','https://en.wikipedia.org/wiki/Hunter_%C3%97_Hunter','#2a8a4a','#fff4b0',2.5,'HUNTER<br>×HUNTER',6.6],['My Hero Academia','https://en.wikipedia.org/wiki/My_Hero_Academia','#0f6b8f','#ffe14a',2.5,'MY HERO<br>ACADEMIA',7],['Chainsaw Man','https://en.wikipedia.org/wiki/Chainsaw_Man','#b3181f','#ffffff',2.4,'CHAINSAW<br>MAN',6.5],['Berserk','https://en.wikipedia.org/wiki/Berserk_(manga)','#2b2b2b','#d12a2a',1.9,'BERSERK',6.8],['Neon Genesis Evangelion','https://en.wikipedia.org/wiki/Neon_Genesis_Evangelion','#5a2c8f','#9dff6a',1.9,'EVANGELION',6.9],['А. Пушкин — «Евгений Онегин»','https://ru.wikipedia.org/wiki/Евгений_Онегин','#5a1f2b','#e8c46a',2.9,'ПУШКИН<br>ЕВГЕНИЙ<br>ОНЕГИН',6.8,1],['А. Пушкин — «Капитанская дочка»','https://ru.wikipedia.org/wiki/Капитанская_дочка','#1f3a5f','#e8c46a',2.9,'ПУШКИН<br>КАПИТАНСКАЯ<br>ДОЧКА',6.5,1],['Ф. Достоевский — «Преступление и наказание»','https://ru.wikipedia.org/wiki/Преступление_и_наказание','#2b2b2b','#e8c46a',2.9,'ДОСТОЕВСКИЙ<br>ПРЕСТУПЛЕНИЕ<br>И НАКАЗАНИЕ',7,1],['Ф. Достоевский — «Идиот»','https://ru.wikipedia.org/wiki/Идиот_(роман)','#3b2a4f','#e8c46a',2.4,'ДОСТОЕВСКИЙ<br>ИДИОТ',6.6,1],['Ф. Достоевский — «Братья Карамазовы»','https://ru.wikipedia.org/wiki/Братья_Карамазовы','#4a2a14','#e8c46a',2.9,'ДОСТОЕВСКИЙ<br>БРАТЬЯ<br>КАРАМАЗОВЫ',7,1],['Л. Толстой — «Война и мир»','https://ru.wikipedia.org/wiki/Война_и_мир','#1f4a3a','#e8c46a',2.9,'ТОЛСТОЙ<br>ВОЙНА<br>И МИР',7,1],['М. Булгаков — «Мастер и Маргарита»','https://ru.wikipedia.org/wiki/Мастер_и_Маргарита','#101a2e','#e8c46a',2.9,'БУЛГАКОВ<br>МАСТЕР<br>И МАРГАРИТА',6.8,1],['Н. Гоголь — «Мёртвые души»','https://ru.wikipedia.org/wiki/Мёртвые_души','#4b2120','#e8c46a',2.9,'ГОГОЛЬ<br>МЁРТВЫЕ<br>ДУШИ',6.5,1],['А. Чехов — «Вишнёвый сад»','https://ru.wikipedia.org/wiki/Вишнёвый_сад','#33523f','#e8c46a',2.9,'ЧЕХОВ<br>ВИШНЁВЫЙ<br>САД',6.4,1]],
 SP=([n,u,c,t,w,l,h,k])=>`<a class="b mg${k?' cl':''}" href="${u}" target="_blank" rel="noopener noreferrer" title="${n} — открыть в новой вкладке" aria-label="${n}" style="--w:${w}em;--h:${h}em;--c:${c};--tc:${t}"><span>${l}</span></a>`,
 shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},
 SLOTS=shuf([...Array(10).keys()].map(i=>(i/5|0)+','+i%5).filter(k=>k!='1,2')),PLACE={};
 shuf(EXTRA.slice()).forEach((m,i)=>{const k=SLOTS[i%SLOTS.length];(PLACE[k]=PLACE[k]||[]).push(m)});
 $$('.bs').forEach((el,bi)=>{let s='';for(let r=0;r<5;r++){const key=bi+','+r,P=[];let w=0;const F=FORCE[key];if(F!=null){P.push(U(F));w+=3.3}const ex=(key=='1,2'?MGS:[]).concat(PLACE[key]||[]);ex.forEach(m=>w+=m[4]);while(w<20.6){if(Math.random()<.07&&w<17.5){P.push(U(Math.random()*8|0));w+=3.3;continue}const bw=rnd(1,1.9),lean=Math.random()<.08;P.push(`<i class="b${Math.random()<.14?' q':''}" style="--w:${bw}em;--h:${rnd(4.6,7)}em;--c:${BK[Math.random()*10|0]}${lean?`;rotate:${rnd(-14,-7)}deg;margin-right:.6em`:''}"></i>`);w+=bw+(lean?.6:0)}ex.forEach((m,i)=>{const html=SP(m);if(key=='1,2'&&i<MGS.length)P.splice(i,0,html);else P.splice(Math.random()*(P.length+1)|0,0,html)});s+='<div class="sh">'+P.join('')+'</div>'}el.innerHTML=s})}
const QT=[['Быть или не быть — вот в чём вопрос.','У. Шекспир'],['Рукописи не горят.','М. Булгаков'],['Мой дядя самых честных правил…','А. Пушкин'],['Путь в тысячу ли начинается с первого шага.','Лао-цзы'],['Блажен, кто верует, тепло ему на свете.','А. Грибоедов'],['Красота спасёт мир.','Ф. Достоевский'],['Знание — сила.','Ф. Бэкон'],['Век живи — век учись.','Народная мудрость'],['Критический провал: вы уронили книгу себе на ногу.'],['Эта книга оказалась мимиком. Вы получаете 1к6 урона.'],['Внутри лежал ключ. Нет, это просто закладка.'],['Тише. В библиотеке даже драконы шепчут.'],['Страница 404: продолжение не найдено.'],['Хорошая книга — тёплый плед для ума.']];
const qt=$('#qt');let qT,ql=-1;
const quote=([t,a])=>{qt.innerHTML=a?`«${t}»<small>— ${a}</small>`:t;qt.classList.add('on');clearTimeout(qT);qT=setTimeout(()=>qt.classList.remove('on'),5200)};
const REA=[
['✨',['В вазе что-то блеснуло. Не кольцо, конечно. Просто монета.','Из вазы пахнет рамэном и летним вечером.','Ваза делает вам предложение, от которого трудно отказаться.','Внутри свёрнута красная нить. Дёргать не стоит: она чья-то судьба.','Ваза замерла на девять секунд. Сквозняк? Или кто-то остановил время.','Говорят, в такой вазе когда-то прятали золотой билет.',['Пустые вазы звенят громче.','Народная мудрость'],['Красота спасёт мир.','Ф. Достоевский'],['Всё течёт, всё изменяется.','Гераклит']],520],
['🔥',['Свеча на дальней полке — как маяк. Огонь зовёт на помощь.','Огонёк дрожит в такт ровному, глубокому дыханию.','Кто-то ночью читал при этой свече и подписывал не то, что надо.','Рукописи не горят, особенно рядом со свечой.','Пламя мигнуло: «Это не та свеча, которую вы ищете».','Свеча намекает, что зима близко. За окном как раз.',['Лучше зажечь свечу, чем проклинать темноту.','Китайская пословица'],['Свеча не теряет света, зажигая другую.','Народная мудрость'],['Чтение — вот лучшее учение.','А. Пушкин']],440],
['💀',['Череп просит яблоко. Странная просьба для черепа.','Йо-хо-хо, тихонько напевает пустая голова.','Он видел восемь сезонов подряд и ни разу не понял финал.','«Ничего личного» — подсказывает череп. Обычно это всегда личное.','Гамлету бы не помешал хороший выходной.',['Увы, бедный Йорик! Я знал его, Горацио.','У. Шекспир'],['Memento mori — помни о смерти.','Римская формула'],['Кто сражается с чудовищами, пусть остерегается, чтобы самому не стать чудовищем.','Ф. Ницше']],130],
['🔮',['В шаре мелькнули семь светящихся шаров. Впрочем, это, скорее всего, лампа.','Шар предлагает заключить контракт: всего одно желание, ничего особенного.','В шаре отражается бесконечность. Она вежливо держится на расстоянии вытянутой руки.','Шар показывает кролика с часами. Бегите за ним, если нечем заняться.','Вы видите будущее? Оно очень похоже на тёплый плед и чашку какао.',['Знающий не говорит, говорящий не знает.','Лао-цзы'],['Предсказывать трудно, особенно будущее.','Приписывается Н. Бору'],['Будущее зависит от того, что вы делаете сегодня.','Приписывается М. Ганди']],700],
['⏳',['Час у этой полки — как семь лет где-то на водной планете. Ничего личного, гравитация.','Если разогнать часы до восьмидесяти восьми, они покажут вчера.','Песок вернулся на начало. Ощущение, что это уже случалось восемь раз.','Каждый раз, когда часы переворачивают, кто-то получает ещё одну попытку.','Равноценный обмен: час песка — одна глава.',['Tempus fugit — время бежит.','Вергилий'],['Время — лучший учитель, но, к сожалению, убивает всех своих учеников.','Приписывается Г. Берлиозу'],['Carpe diem — лови день.','Гораций']],330],
['🍃',['В листьях шуршат маленькие белые духи леса.','Под этим листом, кажется, видит сны кто-то огромный и пушистый.','Фрирен смотрела бы на этот цветок пару десятилетий.','Растение, возможно, чья-то единственная роза на единственной планете.','Где-то в горшке дремлет зёрнышко, из которого вырастет стебель до самых облаков.',['Если у вас есть сад и библиотека, у вас есть всё, что нужно.','Приписывается Цицерону'],['Что посеешь, то и пожнёшь.','Апостол Павел'],['Нужно возделывать свой сад.','Вольтер']],390],
['🪶',['Сова косится на вас так, словно в клюве у неё письмо с печатью.','Сова ухнула: «Ещё один подход!» — и вернулась к тренировке.','Совиный взгляд, как шаринган: копирует каждое ваше движение.','Сова утверждает, что любое расследование начинается с чая и слова «элементарно».',['Сова Минервы вылетает в сумерки.','Г. Гегель'],['Мудрая сова молчит, пока её не спросят.','Народная мудрость'],['Век живи — век учись.','Народная мудрость']],260],
['🫧',['Колба шипит: «Выпей меня». Мы обойдёмся без этого.','Содержимое колбы на девяносто девять процентов чистое. Ничего личного, просто химия.','Колба зашипела розовым паром, будто кто-то снова чертит круг на полу.','Десять миллиардов процентов, что это сработает.','Синяя пилюля или красная? Колба предлагает третий вариант — чай.',['В области наблюдения случай благоприятствует только подготовленным умам.','Л. Пастер'],['Наука начинается там, где начинают измерять.','Приписывается Д. Менделееву'],['Дорогу осилит идущий.','Народная мудрость']],600]];
const poke=(k,x,y,el)=>{const [fx,L,f]=REA[k],l=L[Math.random()*L.length|0];if(el){el.classList.remove('p');void el.getBoundingClientRect();el.classList.add('p')}quote(Array.isArray(l)?l:[l]);fl(x,y,fx,3);tone(f,.35,'triangle',.07);tone(f*1.5,.25,'sine',.04,.08)};
$('#lib').addEventListener('click',e=>{const u=e.target.closest('u');if(u)poke(+u.dataset.k,e.clientX,e.clientY,u)});
$('#lib').addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches('u')){e.preventDefault();const r=e.target.getBoundingClientRect();poke(+e.target.dataset.k,r.left+r.width/2,r.top,e.target)}});
$('#lib').addEventListener('click',e=>{const b=e.target.closest('.q');if(!b)return;b.classList.remove('p');void b.offsetWidth;b.classList.add('p');let i;do i=Math.random()*QT.length|0;while(i==ql);quote(QT[ql=i]);tone(196,.12,'sawtooth',.04);tone(262,.1,'triangle',.05,.07)});
$('#dnd').onclick=e=>{const sk=e.target.closest('.sk');if(sk)return poke(2,e.clientX,e.clientY,sk);fl(e.clientX,e.clientY,'🎲 '+(1+Math.random()*20|0));quote(['Здесь скоро начнётся приключение…']);tone(300,.05,'square',.06);tone(380,.05,'square',.06,.07)};
{const R=document.documentElement,go=v=>{R.classList.toggle('lib',v);whoosh()};$('#nvR').onclick=()=>go(1);$('#nvL').onclick=()=>go(0)}

/* ===== Окно библиотеки — копия окна гостиной (то же время суток, сезон, режим, гирлянды, снег) ===== */
{const R=document.documentElement,src=$('#win'),lw=$('#lwin'),stg=$('#stage');
 lw.innerHTML=src.innerHTML;lw.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
 const sync=()=>['t','s','m'].forEach(k=>{if(stg.dataset[k])lw.dataset[k]=stg.dataset[k]});sync();
 new MutationObserver(sync).observe(stg,{attributes:true,attributeFilter:['data-t','data-s','data-m']});
 const oc=src.querySelector('canvas'),lc=lw.querySelector('canvas'),lx=lc.getContext('2d');
 const tick=()=>{if(R.classList.contains('lib')&&!document.hidden){if(lc.width!==oc.width||lc.height!==oc.height){lc.width=oc.width;lc.height=oc.height}lx.clearRect(0,0,lc.width,lc.height);lx.drawImage(oc,0,0)}requestAnimationFrame(tick)};tick();
 const ob=[...src.querySelectorAll('.bulb')],lb=[...lw.querySelectorAll('.bulb')];
 const cs=()=>{if(R.classList.contains('lib'))ob.forEach((b,i)=>lb[i]&&lb[i].style.setProperty('--c',b.style.getPropertyValue('--c')))};setInterval(cs,600);cs();
 ['.santa','.cm'].forEach(q=>{const o=src.querySelector(q),c=lw.querySelector(q);if(o&&c)new MutationObserver(()=>{c.className=o.className;c.style.cssText=o.style.cssText}).observe(o,{attributes:true,attributeFilter:['class','style']})});
 lw.addEventListener('click',e=>{const t=e.target.closest('.moon,.sm,.cm');if(!t)return;const q=t.classList.contains('moon')?'.moon':t.classList.contains('sm')?'.sm':'.cm',o=src.querySelector(q);if(o)o.dispatchEvent(new MouseEvent('click',{clientX:e.clientX,clientY:e.clientY}));if(q=='.sm'){t.classList.remove('w');void t.offsetWidth;t.classList.add('w')}})}

/* ===== Табличка под часами: точное время и отсчёт до Нового года ===== */
{const hc=$('#cdt'),hn=$('#cdn'),p2=n=>String(n).padStart(2,'0');
 const up=()=>{const n=new Date(),ms=new Date(n.getFullYear()+1,0,1)-n,d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60;hc.textContent=`${p2(n.getHours())}:${p2(n.getMinutes())}:${p2(n.getSeconds())}`;hn.textContent=n.getMonth()==0&&n.getDate()==1?'С Новым годом! 🎉':`🎄 ${d}${T('д')} ${p2(h)}:${p2(m)}:${p2(s)}`},lp=()=>{up();setTimeout(lp,1000-Date.now()%1000+4)};lp();document.addEventListener('visibilitychange',up)}
