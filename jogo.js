/* Sala: o navegador do administrador guarda a partida e a envia aos demais.
   As mensagens passam, cifradas com o código da sala, por retransmissores MQTT públicos. */
{
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[x%24]).join('');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pt=n=>n+(n===1?' ponto':' pontos'),GUESSES=3;

const me=load('aqs-eu',{});me.id||=rid(10);save('aqs-eu',me);
let st=null,host=false,code='',H=null,endsAt=0,joinT=0,lastSeen=0,note='';
/* H (só no administrador): {used, own, kicked, seq} */

/* ---------- rede ---------- */
const net={cl:[],key:null,base:'',seen:new Set(),up:0,
 async open(c){
  this.close();const te=new TextEncoder,h=await crypto.subtle.digest('SHA-256',te.encode('aqs-sala-'+c));
  this.base='aqs/'+[...new Uint8Array(h)].slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('');
  const k=await crypto.subtle.importKey('raw',te.encode(c),'PBKDF2',false,['deriveKey']);
  this.key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('adivinhe'),iterations:1e5,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  this.cl=BROKERS.map(u=>{
   const m=mqtt.connect(u,{clientId:'aqs'+rid(14),reconnectPeriod:3000,connectTimeout:8000,keepalive:30,queueQoSZero:false});
   m.on('connect',()=>{m.subscribe(this.base+(host?'/a':'/s'));if(!host)hello();else push();bar()});
   m.on('message',(t,b)=>this.got(b));m.on('close',bar);m.on('error',()=>{});return m});
 },
 close(){this.cl.forEach(m=>m.end(true));this.cl=[]},
 async send(ch,o){
  const iv=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,new TextEncoder().encode(JSON.stringify({...o,m:rid(12)})))),p=new Uint8Array(12+b.length);
  p.set(iv);p.set(b,12);for(const m of this.cl)if(m.connected)m.publish(this.base+ch,p,{qos:1});
 },
 async got(b){
  let o;try{o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},this.key,b.slice(12))))}catch{return}
  if(this.seen.has(o.m))return;this.seen.add(o.m);if(this.seen.size>800)this.seen=new Set([...this.seen].slice(-300));
  host?apply(o):receive(o);
 }};
const online=()=>net.cl.some(m=>m.connected);
let downAt=0;
function bar(){
 let t='';
 if(code){
  if(!online()){downAt||=Date.now();t=Date.now()-downAt>12000?'Sem conexão. Confira a internet; vou continuar tentando.':'Conectando…'}
  else{downAt=0;if(!host&&st&&Date.now()-lastSeen>12000)t='O administrador saiu do ar. Esperando ele voltar…'}
 }
 $('net').hidden=!t;$('net').textContent=t;
}
const hello=()=>{if(code&&!host)net.send('/a',{t:'hi',p:me.id,n:me.name})};
const act=o=>{o.p=me.id;host?apply(o):net.send('/a',o)};

/* ---------- administrador: regras ---------- */
const P_=id=>st.players.find(p=>p.id===id),star=()=>P_(st.star);
const pool=c=>c.th==='x'?H.own.map(n=>({n,t:-1,c:[],a:[]})):DECK.filter(d=>(c.th==='todos'||d.h.includes(c.th))&&(!c.ty.length||c.ty.includes(d.t))&&(!c.lv||d.l===c.lv));
function push(){
 if(!host||!st)return;
 st.seq=Math.max(Date.now(),(st.seq||0)+1);st.left=st.phase==='round'?Math.max(0,endsAt-Date.now()):0;
 save('aqs-sala',{st,H,endsAt,at:Date.now()});net.send('/s',{st});
}
const changed=()=>{push();render()};
function apply(a){
 if(!st||typeof a.p!=='string')return;
 let p=P_(a.p);
 if(a.t==='hi'){
  if(H.kicked.includes(a.p))return push();
  const n=String(a.n||'').trim().slice(0,18)||'Sem nome';
  if(!p){if(st.players.length>=16)return;st.players.push({id:a.p,n,pts:0,g:0,on:true,turns:0});H.seen[a.p]=Date.now();return changed()}
  const was=p.on;H.seen[a.p]=Date.now();p.on=true;if(!was||p.n!==n){p.n=n;changed()}return;
 }
 if(!p)return;H.seen[a.p]=Date.now();
 if(a.t==='bye'){st.players=st.players.filter(x=>x!==p);if(st.phase==='round'&&(st.star===a.p||!guessers().length))return finish(null);return changed()}
 if(st.phase!=='round')return;
 const x=String(a.x||'').trim().slice(0,90),isStar=a.p===st.star;
 if(isStar){
  if(a.t==='r'){const q=st.log.find(l=>l.k==='q'&&l.i===a.i);if(q&&['Sim','Não','Mais ou menos'].includes(a.v))q.a=a.v}
  else if(a.t==='c'&&st.clues<st.card.c.length)st.log.push({k:'c',x:st.card.c[st.clues++]});
  else if(a.t==='s'&&!st.swapped&&!st.log.length){st.swapped=true;deal()}
  else return;
  return changed();
 }
 if(!x)return;
 if(a.t==='q'){if(right(x,st.card))return finish(p);st.log.push({k:'q',i:rid(6),n:p.n,x,a:''})}
 else if(a.t==='g'&&p.g<GUESSES){
  p.g++;if(right(x,st.card))return finish(p);
  st.log.push({k:'g',n:p.n,x});if(guessers().every(y=>y.g>=GUESSES))return finish(null);
 }else return;
 st.log=st.log.slice(-60);changed();
}
const guessers=()=>st.players.filter(p=>p.on&&p.id!==st.star);
function deal(){
 let c=pool(st.cfg),f=c.filter(x=>!H.used.includes(x.n));if(!f.length){H.used=[];f=c}
 st.card=mix(f)[0];H.used.push(st.card.n);
}
function newRound(){
 const on=st.players.filter(p=>p.on);if(on.length<2){note='É preciso ter pelo menos 2 pessoas conectadas.';return render()}
 const s=on.reduce((a,b)=>b.turns<a.turns?b:a);
 s.turns++;st.star=s.id;st.i++;st.players.forEach(p=>p.g=0);
 Object.assign(st,{phase:'round',clues:0,log:[],swapped:false,win:null});deal();
 endsAt=Date.now()+st.cfg.mi*60000;note='';changed();
}
function finish(p){
 st.win=null;
 if(p){const v=Math.max(4,10-2*st.clues);p.pts+=v;st.win={id:p.id,n:p.n,v};const s=star();if(s)s.pts+=5}
 st.past.push({n:st.card.n,t:st.card.t,w:p?p.n:''});st.phase='reveal';changed();
}
setInterval(()=>{
 if(host&&st){
  let ch=false;for(const p of st.players){const on=p.id===me.id||Date.now()-(H.seen[p.id]||0)<16000;if(on!==p.on){p.on=on;ch=true}}
  if(st.phase==='round'&&Date.now()>=endsAt)return finish(null);
  if(ch)changed();
 }
 tick();bar();
},500);
setInterval(()=>host?push():hello(),4000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){net.cl.forEach(m=>m.connected||m.reconnect());host?push():hello();wake()}});
let lock;const wake=async()=>{try{if(code&&!document.hidden)lock=await navigator.wakeLock.request('screen')}catch{}};

/* ---------- jogador ---------- */
function receive(o){
 if(!o.st||(st&&o.st.seq<=st.seq))return;
 lastSeen=Date.now();
 if(!o.st.players.some(p=>p.id===me.id)){
  if(o.st.kicked?.includes(me.id))return quit('O administrador tirou você da sala.');
  if(!st)hello();else st=null;return;
 }
 const old=st;st=o.st;endsAt=Date.now()+st.left;clearTimeout(joinT);
 if(!old||old.i!==st.i||old.phase!==st.phase)note='';
 render();
}

/* ---------- entrar e sair ---------- */
function setName(){const n=$('nome').value.trim();if(!n){$('err').textContent='Escreva o seu nome.';$('nome').focus();return false}me.name=n;save('aqs-eu',me);$('err').textContent='';return true}
async function create(){
 if(!setName())return;
 code=rid(5);host=true;H={used:[],own:load('aqs-tema',[]),kicked:[],seen:{}};
 st={code,phase:'lobby',admin:me.id,seq:0,i:0,past:[],kicked:H.kicked,cfg:load('aqs-cfg',{th:'todos',ty:[],lv:1,mi:3,tr:1}),players:[{id:me.id,n:me.name,pts:0,g:0,on:true,turns:0}]};
 $('own').value=H.own.join('\n');enterRoom();render();
}
function join(){
 if(!setName())return;
 const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==5){$('err').textContent='O código da sala tem 5 letras.';$('code').focus();return}
 code=c;host=false;st=null;$('enter').disabled=true;$('enter').textContent='Procurando a sala…';enterRoom();
 joinT=setTimeout(()=>quit(online()?'Não achei essa sala. Confira o código e se o administrador está com o jogo aberto.':'Não consegui conectar. Confira a internet e tente de novo.'),20000);
}
function enterRoom(){history.replaceState(null,'','#'+code);save('aqs-dentro',{code,at:Date.now()});downAt=0;wake();net.open(code);scrollTo(0,0)}
function quit(m=''){
 clearTimeout(joinT);if(host)save('aqs-sala',null);save('aqs-dentro',null);setTimeout(()=>net.close(),host?0:400);
 lock?.release?.().catch(()=>{});code='';host=false;st=null;$('enter').disabled=false;history.replaceState(null,'',location.pathname);bar();render();$('err').textContent=m;
}

/* ---------- tela ---------- */
const cache={};const put=(i,h)=>{if(cache[i]!==h){cache[i]=h;$(i).innerHTML=h}};
const chips=(i,a)=>put(i,a.map(([v,t,on,dis])=>`<button data-v="${v}" aria-pressed="${!!on}" ${dis?'disabled':''}>${t}</button>`).join(''));
const mmss=ms=>{const s=Math.ceil(ms/1000);return `${s/60|0}:${String(s%60).padStart(2,'0')}`};
function tick(){if(st?.phase==='round'){const l=Math.max(0,endsAt-Date.now()),c=$('clock');if(c){c.textContent=mmss(l);c.className=l<30000?'hot':''}}}
const rank=(i,big)=>{const s=[...st.players].sort((a,b)=>b.pts-a.pts);put(i,s.map(p=>`<div class="${big&&p.pts===s[0].pts&&p.pts?'win':''}"><span>${esc(p.n)}</span><span>${pt(p.pts)}</span></div>`).join(''))};
let homeCard=DECK[0],drawn='';
function render(){
 const v=st?st.phase:'home',mine=st&&st.star===me.id,adm=host;
 for(const i of['home','lobby','round','reveal','end'])$(i).hidden=i!==v;
 $('stage').hidden=v==='end'||v==='lobby';
 if(v==='home')$('enter').textContent='Entrar na sala';
 /* palco */
 const card=st?.card&&(v==='round'||v==='reveal')?st.card:homeCard,lit=v==='reveal'||v==='round'&&mine;
 if(drawn!==card.n){drawn=card.n;$('who').innerHTML=draw(card)}
 const o=lit?40:v==='home'?20:!card.c.length?0:st.clues/card.c.length*27;
 $('cl').style.transform=`translateX(-${o*2}%)`;$('cr').style.transform=`translateX(${o*2}%)`;
 $('who').className=lit?'':'dark';$('q').hidden=lit||v!=='round'||o>12;
 $('stage').setAttribute('aria-label',lit?'No palco: '+card.n:'Alguém atrás da cortina');
 put('info',!st||v==='lobby'?'':v==='round'?`<span id="clock"></span>`:v==='reveal'?`Rodada ${st.i} de ${st.total}`:'');tick();
 if(!st)return;
 if(v==='lobby'){
  $('rcode').textContent=st.code;$('pcount').textContent=st.players.length===1?'1 pessoa na sala':st.players.length+' pessoas na sala';
  put('people',st.players.map(p=>`<div class="${p.on?'':'off'}"><i></i><span>${esc(p.n)}${p.id===st.admin?' (administrador)':''}${p.id===me.id&&!adm?' (você)':''}</span>${adm&&p.id!==me.id?`<button data-k="${esc(p.id)}">Remover</button>`:''}</div>`).join(''));
  const c=st.cfg,own=c.th==='x';
  $('cfg').hidden=!adm;$('cfg').style.display=adm?'grid':'none';$('seecfg').hidden=adm;
  $('cfgtext').textContent=`${TH.find(t=>t[0]===c.th)?.[1]}. ${own?'':(c.ty.length?c.ty.map(t=>TY[t]).join(', '):'Todos os tipos')+'. Dificuldade '+LV[c.lv].toLowerCase()+'. '}${c.mi} min por rodada.`;
  if(adm){
   const cnt=x=>pool({...c,...x}).length;
   chips('ths',TH.map(([k,t])=>[k,t,c.th===k]));
   chips('tys',[['-1','Tudo',!c.ty.length],...TY.map((t,i)=>[i,t,c.ty.includes(i),!c.ty.includes(i)&&!cnt({ty:[i]})])]);
   chips('lvs',LV.map((t,i)=>[i,t,c.lv===i]));
   chips('mis',[2,3,5,8].map(n=>[n,n+' min',c.mi===n]));chips('trs',[1,2,3].map(n=>[n,n,c.tr===n]));
   $('ownbox').hidden=!own;$('tybox').hidden=$('lvbox').hidden=own;
   const n=pool(c).length,on=st.players.filter(p=>p.on).length;
   $('start').disabled=on<2||n<(own?on*c.tr:1);
   $('why').textContent=on<2?'Convide pelo menos mais uma pessoa para começar.':own&&n<on*c.tr?`Escreva pelo menos ${on*c.tr} nomes. Só você vê esta lista.`:n?`${n} ${n===1?'carta':'cartas'} com essas escolhas.`:'Nenhuma carta com essas escolhas. Mude o tipo ou a dificuldade.';
  }
 }
 if(v==='round'){
  const c=st.card,sn=star()?.n||'',ty=TY[c.t],my=P_(me.id),val=Math.max(4,10-2*st.clues),left=GUESSES-(my?.g||0);
  $('cnum').textContent=mine?`Rodada ${st.i} de ${st.total}. Você é:`:`Rodada ${st.i} de ${st.total}${ty?', tipo: '+ty.toLowerCase():''}. Vale ${pt(val)}`;
  $('ctext').textContent=mine?c.n:`Quem ${sn} é?`;
  $('starbox').hidden=!mine;$('starbox').style.display=mine?'':'none';$('askbox').style.display=mine?'none':'grid';
  $('give').hidden=st.clues>=c.c.length;$('give').textContent=`Dar uma dica: “${c.c[st.clues]||''}”`;$('swap').hidden=st.swapped||st.log.length>0;
  $('guess').textContent=left?`Chutar (${left} ${left===1?'chance':'chances'})`:'Sem chutes';$('guess').disabled=!left;
  $('msg').textContent=note||(mine&&!st.log.length?'Não conte a ninguém. Responda às perguntas que aparecerem aqui.':'');
  put('feed',[...st.log].reverse().map(l=>l.k==='c'?`<li class="c">Dica: ${esc(l.x)}</li>`:l.k==='g'?`<li><b>${esc(l.n)}</b> chutou “${esc(l.x)}” e errou.</li>`:`<li><b>${esc(l.n)}:</b> ${esc(l.x)} ${l.a?`<b class="a">${esc(l.a)}</b>`:mine?`<div class="row">${['Sim','Não','Mais ou menos'].map(a=>`<button data-i="${esc(l.i)}" data-a="${a}">${a}</button>`).join('')}</div>`:''}</li>`).join(''));
  $('skip').hidden=!adm;
 }
 if(v==='reveal'){
  const w=st.win;$('verdict').className=w?'':'no';
  $('verdict').textContent=w?`${w.id===me.id?'Você acertou':w.n+' acertou'} e ganhou ${pt(w.v)}. ${star()?`Quem era o personagem ganhou 5.`:''}`:'Ninguém descobriu. Era…';
  $('name').textContent=st.card.n;$('fact').textContent=st.card.f||st.card.c.at(-1)||'';rank('rank1');
  $('next').hidden=!adm;$('next').textContent=st.i>=st.total?'Ver o resultado':'Próxima rodada';$('wait').hidden=adm&&!note;$('wait').textContent=adm?note:'Esperando o administrador continuar.';
 }
 if(v==='end'){
  const top=Math.max(...st.players.map(p=>p.pts)),w=st.players.filter(p=>p.pts===top);
  $('dt').textContent=!top?'Ninguém pontuou':w.length>1?'Deu empate!':w[0].id===me.id?'Você venceu!':`${w[0].n} venceu!`;rank('rank2',true);
  put('list',st.past.map(p=>`<div><span>${draw(p)}</span><b>${esc(p.n)}</b>${p.w?esc(p.w)+' acertou':'Ninguém acertou'}</div>`).join(''));
  $('again').hidden=!adm;$('wait2').hidden=adm;
 }
}

/* ---------- botões ---------- */
$('create').onclick=create;$('enter').onclick=join;
$('code').onkeydown=$('nome').onkeydown=e=>{if(e.key==='Enter')$('code').value?join():0};
$('share').onclick=async()=>{
 const url=location.origin+location.pathname+'#'+st.code,d={title:'Adivinhe quem sou',text:`Entre na minha sala: ${st.code}`,url};
 try{if(navigator.share)return await navigator.share(d);await navigator.clipboard.writeText(url);$('share').textContent='Link copiado'}catch(e){if(e.name!=='AbortError')$('share').textContent='Passe o código '+st.code}
 setTimeout(()=>$('share').textContent='Convidar amigos',2500);
};
$('people').onclick=e=>{const k=e.target.dataset.k;if(k){H.kicked.push(k);st.kicked=H.kicked;st.players=st.players.filter(p=>p.id!==k);changed()}};
const pick=(i,f)=>$(i).onclick=e=>{const b=e.target.closest('button');if(!b)return;const v=b.dataset.v;f(st.cfg,v);save('aqs-cfg',st.cfg);changed();$(i).querySelector(`[data-v="${v}"]`)?.focus()};
pick('ths',(c,v)=>{c.th=v;c.ty=c.ty.filter(t=>pool({...c,ty:[t]}).length)});
pick('tys',(c,v)=>{v=+v;c.ty=v<0?[]:c.ty.includes(v)?c.ty.filter(x=>x!==v):[...c.ty,v]});
pick('lvs',(c,v)=>{c.lv=+v;c.ty=c.ty.filter(t=>pool({...c,ty:[t]}).length)});
pick('mis',(c,v)=>c.mi=+v);pick('trs',(c,v)=>c.tr=+v);
$('own').oninput=()=>{H.own=[...new Set($('own').value.split('\n').map(x=>x.trim().slice(0,40)).filter(Boolean))].slice(0,200);save('aqs-tema',H.own);render()};
$('start').onclick=()=>{const n=st.players.filter(p=>p.on).length;st.total=n*st.cfg.tr;st.i=0;st.past=[];st.players.forEach(p=>{p.pts=0;p.turns=0});st.players=mix(st.players);newRound();scrollTo(0,0)};
$('next').onclick=()=>{if(st.i>=st.total){st.phase='end';changed()}else newRound();scrollTo(0,0)};
$('again').onclick=()=>{st.phase='lobby';st.card=null;changed();scrollTo(0,0)};
$('skip').onclick=()=>finish(null);
$('leave').onclick=()=>{if(!host)act({t:'bye'});quit(host?'Você fechou a sala.':'')};
$('give').onclick=()=>act({t:'c'});$('swap').onclick=()=>act({t:'s'});
$('feed').onclick=e=>{const{i,a}=e.target.dataset;if(a)act({t:'r',i,v:a})};
const say=t=>{const x=$('say').value.trim();if(!x){note='Escreva uma pergunta ou um nome.';return render()}if(!online()&&!host)return bar();$('say').value='';note='';act({t,x});render();$('say').focus()};
$('ask').onclick=()=>say('q');$('guess').onclick=()=>say('g');$('say').onkeydown=e=>{if(e.key==='Enter')say('q')};

/* ---------- início: volta à sala depois de recarregar ---------- */
$('nome').value=me.name||'';
const hc=location.hash.slice(1).toUpperCase(),sv=load('aqs-sala',null),inn=load('aqs-dentro',null);
if(/^[A-Z]{5}$/.test(hc))$('code').value=hc;
if(sv?.st&&sv.st.code===hc&&Date.now()-sv.at<216e5){
 ({st,H,endsAt}=sv);host=true;code=hc;$('own').value=H.own.join('\n');enterRoom();
}else if(inn?.code===hc&&hc&&me.name&&Date.now()-inn.at<216e5)join();
render();
}
