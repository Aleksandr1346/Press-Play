/* Стол приключенцев: меню (Подземелья и драконы — скоро, Монополия — играбельна) */
(()=>{const $=s=>document.querySelector(s),sleep=ms=>new Promise(r=>setTimeout(r,ms)),rnd=n=>Math.random()*n|0;
const RAW='G|GO;P|Lagos|#8b5a2b|60|2;C;P|Accra|#8b5a2b|60|4;X|200;R;P|Lima|#7ec8e3|100|6;H;P|Quito|#7ec8e3|100|6;P|Bogota|#7ec8e3|120|8;J;P|Hanoi|#e66fb5|140|10;U|⚡;P|Seoul|#e66fb5|140|10;P|Delhi|#e66fb5|160|12;R;P|Osaka|#f29a3a|180|14;C;P|Dubai|#f29a3a|180|14;P|Doha|#f29a3a|200|16;F;P|Milan|#e5484d|220|18;H;P|Vienna|#e5484d|220|18;P|Prague|#e5484d|240|20;R;P|Madrid|#f2d03b|260|22;P|Berlin|#f2d03b|260|22;U|💧;P|Paris|#f2d03b|280|24;T;P|Rome|#3fae5b|300|26;P|Sydney|#3fae5b|300|26;C;P|Tokyo|#3fae5b|320|28;R;H;P|London|#3b6fd8|350|35;X|100;P|NYC|#3b6fd8|400|50';
const SP=RAW.split(';').map(s=>{const[t,n,c,p,r]=s.split('|');return{t,n,c,tx:+n,pr:+p||(t=='R'?200:t=='U'?150:0),r:+r||0}});
const LB={G:'СТАРТ',J:'Тюрьма',F:'Парковка',T:'👮',C:'📦',H:'❓',R:'🚆'},DI='⚀⚁⚂⚃⚄⚅',TK=['🔴','🔵','🟢','🟡'],CL=['#e5484d','#3b6fd8','#3fae5b','#f2d03b'];
const rc=i=>i<=10?[10,10-i]:i<20?[20-i,0]:i<=30?[0,i-20]:[i-30,10],grp=c=>SP.map((s,i)=>s.c==c?i:-1).filter(i=>i>=0);
let P,own,cur,dice,lg,run=0,cells=[];
const M=document.createElement('div');M.id='tm';M.innerHTML='<div class="tmw"><header><b id="tmh">Стол приключенцев</b><span><button class="bt" id="tmk">◀ К выбору игр</button><button class="bt" id="tmx" aria-label="Закрыть">✕</button></span></header><div id="tmc"></div></div>';document.body.appendChild(M);
const C=$('#tmc'),close=()=>{run++;M.classList.remove('on')},menu=()=>{run++;$('#tmh').textContent='Стол приключенцев';$('#tmk').style.display='none';
 C.innerHTML='<div class="tmg"><button class="tmo" disabled><b>🐉</b><span>Подземелья и драконы</span><small>Скоро…</small></button><button class="tmo" data-g="m"><b>🎩</b><span>Монополия</span><small>Классика для 2–4 игроков</small></button></div>'};
$('#tmx').onclick=close;$('#tmk').onclick=menu;M.onclick=e=>{if(e.target===M)close()};
addEventListener('keydown',e=>{if(e.key=='Escape'&&M.classList.contains('on')){e.stopImmediatePropagation();close()}},true);
C.onclick=e=>{const b=e.target.closest('.tmo');if(b&&b.dataset.g)setup()};
const dnd=$('#dnd'),old=dnd.onclick;dnd.onclick=e=>{if(e.target.closest('.sk'))return old&&old.call(dnd,e);menu();M.classList.add('on')};
const RL=["Цель: остаться последним игроком, не обанкротившись. Все начинают с 1500$.", "Ход: бросьте два кубика и пройдите столько клеток. Дубль даёт ещё один бросок, три дубля подряд — тюрьма.", "Покупка: попав на свободную улицу, железную дорогу или коммуналку, вы можете её купить. Если клетка чужая — платите аренду владельцу.", "Аренда: за улицу — сумма, указанная на клетке, вдвое больше, если у владельца вся цветовая группа. Железные дороги: 25$, 50$, 100$, 200$ в зависимости от их числа. Коммуналки: 4× или 10× (если есть обе) от выпавшего на кубиках.", "Прочее: за проход через СТАРТ — 200$. 💸 — налог банку, 📦 и ❓ — случайные карточки, 👮 — отправляет в тюрьму. Из тюрьмы выходят, выбросив дубль; после трёх неудач платят 50$.", "Банкротство: если денег не хватает, вы выбываете, а ваши владения переходят кредитору. Дома, обмен и аукционы в этой версии не используются."];
const pick=(lab,arr,cb)=>{C.innerHTML='<p class="gt">'+lab+'</p><div class="tmr">'+arr.map(k=>`<button class="bt" data-n="${k}">${k}</button>`).join('')+'</div>';C.onclick=e=>{const n=e.target.closest('[data-n]');if(n)cb(+n.dataset.n)}},
setup=()=>{$('#tmh').textContent='Монополия';$('#tmk').style.display='';C.innerHTML='<p class="gt">Выберите режим игры</p><div class="tmr"><button class="bt" data-m="b">🤖 С ботами</button><button class="bt" data-m="p">👥 С игроками</button><button class="bt" data-m="x">🎲 Смешанный</button></div><p class="gt"><small>Игроки ходят по очереди за одним устройством</small></p><details class="tmru"><summary>Правила</summary>'+RL.map(t=>'<p>'+t+'</p>').join('')+'</details>';
 C.onclick=e=>{const m=e.target.closest('[data-m]');if(!m)return;const k=m.dataset.m;if(k=='b')pick('Противников:',[1,2,3],v=>start(v+1,1));else if(k=='p')pick('Игроков:',[2,3,4],v=>start(v,v));else pick('Игроков:',[2,3],h=>pick('Противников:',Array.from({length:4-h},(_,i)=>i+1),b=>start(h+b,h)))}};
const say=x=>{lg.push(x)},ask=o=>new Promise(res=>{const b=$('#tma');b.innerHTML=o.map(([k,l])=>`<button class="bt" data-k="${k}">${l}</button>`).join('');b.onclick=e=>{const k=e.target.closest('button');if(k){b.innerHTML='';res(k.dataset.k)}}});
const R=()=>{cells.forEach((el,i)=>{el.lastChild.textContent=P.filter(p=>!p.out&&p.pos==i).map(p=>p.t).join('');el.style.boxShadow=own[i]>=0?`inset 0 0 0 .3em ${CL[own[i]]}`:''});
 $('#tm1').innerHTML=P.map(p=>`<span class="tmp${p.out?' x':''}${p===cur?' on':''}">${p.t} ${p.m}$</span>`).join('');$('#tmd').textContent=dice?DI[dice[0]-1]+' '+DI[dice[1]-1]:'';$('#tml').innerHTML=lg.slice(-4).map(x=>`<div>${x}</div>`).join('')};
const start=(n,hu)=>{const my=++run,wait=async ms=>{await sleep(ms);if(my!==run)throw 0};
 P=Array.from({length:n},(_,i)=>({t:TK[i],h:i<hu,m:1500,pos:0,jail:0,out:false}));own=Array(40).fill(-1);lg=[];dice=null;cur=P[0];
 C.onclick=null;C.innerHTML='<div class="tmb" id="tmb"></div>';const B=$('#tmb');cells=SP.map((s,i)=>{const el=document.createElement('div'),[r,c]=rc(i);el.className='tc';el.style.gridArea=`${r+1}/${c+1}`;
  el.innerHTML=`<u style="background:${s.c||'transparent'}"></u><b>${s.t=='X'?'💸'+s.tx+'$':LB[s.t]||s.n}</b><small>${s.pr?s.pr+'$':''}</small><i></i>`;B.appendChild(el);return el});
 const mid=document.createElement('div');mid.className='tmm';mid.innerHTML='<div id="tm1"></div><div id="tmd"></div><div id="tmi"></div><div id="tma"></div><div id="tml"></div>';B.appendChild(mid);
 const pay=(p,a,to)=>{p.m-=a;if(to)to.m+=a;if(p.m<0){const k=P.indexOf(p);p.out=true;own.forEach((o,i)=>{if(o==k)own[i]=to?P.indexOf(to):-1});p.m=0;say(p.t+' банкрот 💥')}},
 jail=p=>{p.pos=10;p.jail=1;say(p.t+' идёт в тюрьму')},
 CARDS=[['Дивиденды: +100$',p=>p.m+=100],['Штраф за парковку: −50$',p=>pay(p,50)],['Подарок на день рождения: +50$',p=>p.m+=50],['Ремонт крыши: −80$',p=>pay(p,80)],['Вперёд на СТАРТ! +200$',p=>{p.pos=0;p.m+=200}],['Идите в тюрьму!',jail]];
 const land=async(p,sum)=>{const s=SP[p.pos],i=p.pos,k=P.indexOf(p);
  if(s.t=='T')jail(p);else if(s.t=='X'){say(p.t+' платит налог '+s.tx+'$');pay(p,s.tx)}
  else if(s.t=='C'||s.t=='H'){const c=CARDS[rnd(6)];say(p.t+' карточка: '+c[0]);c[1](p)}
  else if(s.pr){const o=own[i];
   if(o<0){let y=false;if(p.h){if(p.m>=s.pr){$('#tmi').textContent=s.n+' — '+s.pr+'$';y=await ask([['y','Купить'],['n','Отказаться']])=='y';$('#tmi').textContent=''}}else{await wait(500);y=p.m>=s.pr+50+rnd(3)*50}
    if(y){p.m-=s.pr;own[i]=k;say(p.t+' покупает '+s.n+' −'+s.pr+'$')}else say(p.t+' отказывается')}
   else if(o!=k&&!P[o].out){let r;if(s.t=='P')r=s.r*(grp(s.c).every(j=>own[j]==o)?2:1);else if(s.t=='R')r=25*2**([5,15,25,35].filter(j=>own[j]==o).length-1);else r=sum*([12,28].filter(j=>own[j]==o).length==2?10:4);
    say(p.t+' платит аренду '+r+'$ → '+P[o].t);pay(p,r,P[o])}}
  if(p.m<0)pay(p,0)};
 const turn=async p=>{cur=p;let dc=0;for(;;){R();if(p.h){if(hu>1)$('#tmi').textContent=p.t+' ▶';await ask([['r','🎲 Бросить кубики']]);$('#tmi').textContent=''}else await wait(800);if(my!==run)throw 0;
   const a=1+rnd(6),b=1+rnd(6);let dbl=a==b;const dd=$('#tmd');dd.classList.add('roll');for(let k=0;k<9;k++){dice=[1+rnd(6),1+rnd(6)];R();await wait(70)}dd.classList.remove('roll');dice=[a,b];say(p.t+' бросает '+a+'+'+b);R();dd.classList.add('land');await wait(500);dd.classList.remove('land');
   if(p.jail){if(dbl){p.jail=0;say(p.t+' выходит из тюрьмы');dbl=false}else if(++p.jail>3){p.jail=0;say(p.t+' платит 50$');pay(p,50)}else{say(p.t+' остаётся в тюрьме');R();return}}
   else if(dbl&&++dc==3){jail(p);R();return}
   for(let k=0;k<a+b;k++){p.pos=(p.pos+1)%40;if(!p.pos){p.m+=200;say(p.t+' проходит СТАРТ +200$')}R();await wait(130)}
   await land(p,a+b);R();await wait(500);if(p.out||!dbl||p.jail)return}};
 (async()=>{try{for(let i=0;;i=(i+1)%P.length){const p=P[i];if(p.out)continue;await turn(p);const al=P.filter(x=>!x.out);R();
   if((hu==1&&P[0].out)||al.length<2){cur=null;R();$('#tmi').textContent='';$('#tma').innerHTML='';const w=al[0];$('#tml').innerHTML=`<div>${hu==1&&P[0].out?'💥 Конец.':hu==1&&w.h?'🎉 Вы победили!':'🏆 Победитель: '+w.t}</div>`;
    $('#tma').innerHTML='<button class="bt" id="tmn">Новая игра</button>';$('#tmn').onclick=setup;return}}}catch(e){if(e!==0)console.error(e)}})()};
menu();})();
