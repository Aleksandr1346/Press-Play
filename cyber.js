/* ===== Игровая комната: компьютер и игры ===== */
{const R=document.documentElement;
 $('#nvC').onclick=()=>{R.classList.add('cy');whoosh()};$('#nvH').onclick=()=>{R.classList.remove('cy');whoosh()};
 const BS='';let B='';for(let i=0;i<12;i++){const x=i*20,hh=rnd(50,150);B+=`<rect x="${x}" y="${200-hh}" width="19" height="${hh}" fill="#0b0620"/>`;for(let k=0;k<hh/12|0;k++)if(Math.random()<.5)B+=`<rect x="${x+3+(k%2)*8}" y="${200-hh+4+k*12}" width="5" height="5" fill="${['#00f0ff','#ff2fd6','#ffd84a'][Math.random()*3|0]}"/>`}
 $('#cwn').innerHTML='<svg viewBox="0 0 240 200"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0436"/><stop offset="1" stop-color="#ff2fa8"/></linearGradient></defs><rect width="240" height="200" fill="url(#cg)"/><circle cx="170" cy="110" r="32" fill="#ffb347" opacity=".8"/>'+B+'<path d="M120 0v200" stroke="#1a1030" stroke-width="5"/></svg>';}

$('#rack').innerHTML=Array.from({length:8},()=>'<div>'+Array.from({length:4},()=>`<i style="background:${['#00f0ff','#ff2fd6','#b6ff00'][Math.random()*3|0]};animation-delay:${rnd(0,2).toFixed(2)}s;animation-duration:${rnd(.6,1.8).toFixed(2)}s"></i>`).join('')+'</div>').join('');

{const Q=(sel,fn)=>$$(sel).forEach((el,i)=>{el.style.pointerEvents='auto';el.style.cursor='pointer';el.addEventListener('click',e=>{if(el.classList.contains('l')&&!el.matches('.cneon,.cwin')){el.classList.remove('p');void el.offsetWidth;el.classList.add('p')}fn(e,el,i)})}),
 sp=(e,t,f)=>{fl(e.clientX,e.clientY,t,3);tone(f,.3,'triangle',.07);tone(f*1.5,.2,'sine',.04,.08)},pick=a=>a[Math.random()*a.length|0];
 const PQ=['У таких, как мы, нет хорошей концовки','Джонни Сильверхенд'];
 Q('.cpost',(e,el,i)=>{sp(e,['🤖','🌇'][i],[330,440][i]);if(!i)quote(PQ)});
 Q('.cshelf',e=>{sp(e,'🤖',700);quote([pick(['Бип-буп! Робот на полке приветствует вас.','Кубик светится. Это не лампа, это артефакт.','Растение на полке — единственное живое существо без Wi-Fi.'])])});
 Q('.crack',(e,el)=>{sp(e,'💾',260);el.querySelectorAll('i').forEach(i=>{i.style.background=pick(['#00f0ff','#ff2fd6','#b6ff00']);i.style.animationDuration=rnd(.3,1.2)+'s'});quote([pick(['Пинг 1 мс. Всё под контролем.','Сервер перегружен мемами.','Идёт скачивание… 99%. Уже час.'])])});
 Q('.cplant',e=>{sp(e,'🌵',330);quote([pick(['Ай! Кактус колется даже в виртуальности.','Неоновый кактус: поливать раз в никогда.'])])});
 Q('.holo',e=>{sp(e,'💠',880);quote([pick(['Голограмма: «Вы получили 0 новых сообщений».','Кристалл данных. Лучше не трогать.','Проекция обновлена до версии 2077.'])])});
 Q('.cneon',(e,el)=>{el.classList.toggle('off');tone(el.classList.contains('off')?180:420,.15,'square',.05)});
 Q('.cwin',(e,el)=>{el.classList.toggle('nr');quote([el.classList.contains('nr')?'Дождь за окном перестал.':'За окном снова льёт неоновый дождь.'])})}

/* Игры подгружаются только при первом клике на компьютер */
{let ld=0;const go=()=>{if(window.PC)return PC.open();if(ld)return;ld=1;const sc=document.createElement('script');sc.src='games.js';sc.onload=()=>PC.open();sc.onerror=()=>{ld=0};document.head.appendChild(sc)};
 $('#pc').onclick=go;$('#pc').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();go()}}}

/* Код, который печатается на экране компьютера */
{const R=document.documentElement,G=$('#pcode'),MAX=8,
 SN=[['import games from "./lib";','','const room = {','  name: "Игровая",','  neon: true,','  games: games.all(),','};','','function play(game) {','  let hp = 100;','  while (hp > 0) {','    hp -= hit(game);','  }','  return "GAME OVER";','}'],
 ['def solve(board):','    best = -999','    for m in moves(board):','        s = minimax(m, 3)','        if s > best:','            best = s','    return best','','print(solve(start))'],
 ['.neon {','  color: #ff2fd6;','  text-shadow: 0 0 8px;','  animation: blink 2s;','}','','.pc:hover {','  transform: scale(1.1);','}']],
 K=/(\/\/.*|#(?![0-9a-f]{3,6}\b).*)|("[^"]*")|\b(import|from|const|let|var|function|return|if|else|for|while|def|in|print)\b|\b(\d+)\b/g,
 esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/ /g,'\u00a0'),
 hl=l=>{let o='',i=0,m;K.lastIndex=0;while((m=K.exec(l))){o+=esc(l.slice(i,m.index));const c=m[1]?'#5a6b8a':m[2]?'#b6ff00':m[3]?'#ff2fd6':'#ffb347';o+=`<tspan fill="${c}">${esc(m[0])}</tspan>`;i=K.lastIndex}return o+esc(l.slice(i))};
 let si=0,li=0,ci=0,wait=0,lines=[''],tk=0;
 const draw=()=>{G.innerHTML=lines.map((l,i)=>`<text x="207" y="${35+i*11.4}" fill="#00f0ff">${hl(l)}${i==lines.length-1&&(tk>>3)%2?'<tspan fill="#fff">█</tspan>':''}</text>`).join('')};
 const step=()=>{if(document.hidden||!R.classList.contains('cy'))return;tk++;
  if(wait>0){wait--;if(tk%4==0)draw();return}
  const l=SN[si][li];
  if(ci<l.length)lines[lines.length-1]=l.slice(0,++ci);
  else{li++;ci=0;wait=4+(Math.random()*8|0);if(li>=SN[si].length){si=(si+1)%SN.length;li=0;wait=45;lines.push('')}lines.push('')}
  while(lines.length>MAX)lines.shift();draw()};
 setInterval(step,45);draw()}

;(()=>{const F={d:'ui-rounded,"Nunito","Segoe UI",system-ui,sans-serif',s:'Georgia,"Times New Roman",Cambria,serif',m:'ui-monospace,"Cascadia Mono",Consolas,Menlo,monospace',h:'"Segoe Print","Comic Sans MS","Bradley Hand",cursive',b:'Verdana,Tahoma,"DejaVu Sans",sans-serif',tnr:'"Times New Roman",Times,serif',ar:'Arial,Helvetica,sans-serif',geo:'Georgia,serif',ver:'Verdana,Geneva,sans-serif',tre:'"Trebuchet MS",Tahoma,sans-serif',tah:'Tahoma,Geneva,sans-serif',pal:'"Palatino Linotype",Palatino,"Book Antiqua",serif',gar:'Garamond,"EB Garamond",Baskerville,serif',cou:'"Courier New",Courier,monospace',luc:'"Lucida Console","Lucida Sans Typewriter",Monaco,monospace',com:'"Comic Sans MS","Comic Neue",cursive',imp:'Impact,"Arial Black",sans-serif',seg:'"Segoe UI",Roboto,"Helvetica Neue",sans-serif'},sel=document.getElementById('fnt');if(!sel)return;
const set=k=>{if(!F[k])k='d';document.documentElement.style.setProperty('--ff',F[k]);document.body.style.fontFamily=F[k];sel.value=k;try{localStorage.setItem('nyfont',k)}catch(e){}};
sel.onchange=()=>set(sel.value);let k0;try{k0=localStorage.getItem('nyfont')}catch(e){}set(k0||'d')})();
