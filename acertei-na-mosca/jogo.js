/* O navegador de quem criou a sala (host) guarda a partida e a envia aos demais.
   As mensagens passam, cifradas com o código da sala, por retransmissores MQTT públicos. */
{
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem('mosca-'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('mosca-'+k,JSON.stringify(v))}catch{}};
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>'ABCDEFGHJKLMNPQRSTUVWXYZ'[x%24]).join('');
const pt=n=>n+(n===1?' ponto':' pontos');
/* grandezas: [chave, plural, singular, valor] */
const GR=[['mil','mil','mil',1e3],['milh','milhões','milhão',1e6],['bilh','bilhões','bilhão',1e9],['trilh','trilhões','trilhão',1e12]];
/* separa "1,5 milhões" em ["1,5", grandeza] */
const parte=s=>{s=String(s??'').trim();const m=/^(.*?)\s*(mil|(milh|bilh|trilh)(ão|ões))$/i.exec(s);return m?[m[1],GR.find(g=>g[0]===(m[3]||'mil').toLowerCase())]:[s]};
/* "1.500" = 1500; "3,5" = 3.5; "1,5 milhões" = 1500000 */
const num=s=>{const [n,g]=parte(s);return g?+(simples(n)*g[3]).toPrecision(15):simples(n)};
const simples=s=>{s=s.replace(/\s/g,'');if(!s)return NaN;
 if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^-?\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');
 return /^-?(\d+\.?\d*|\.\d+)$/.test(s)?Number(s):NaN};

const me=load('eu',{});me.id||=rid(10);save('eu',me);
let st=null,host=false,code='',H=null,endsAt=0,joinT=0,lastSeen=0,pend=null,corrige=false,meu=load('palpite',null);
/* H (só no host): past = [{p:{id:pontos}}], g = palpites ainda escondidos, seen, kicked */

/* ---------- rede ---------- */
const net={cl:[],key:null,base:'',seen:new Set(),
 async open(c){
  this.close();const te=new TextEncoder,h=await crypto.subtle.digest('SHA-256',te.encode('mosca-sala-'+c));
  this.base='mosca/'+[...new Uint8Array(h)].slice(0,12).map(x=>x.toString(16).padStart(2,'0')).join('');
  const k=await crypto.subtle.importKey('raw',te.encode(c),'PBKDF2',false,['deriveKey']);
  this.key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:te.encode('mosca'),iterations:1e5,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  if(code!==c)return;
  this.cl=BROKERS.map(u=>{
   const m=mqtt.connect(u,{clientId:'mosca'+rid(14),reconnectPeriod:3000,connectTimeout:8000,keepalive:30,queueQoSZero:false});
   m.on('connect',()=>{m.subscribe(this.base+(host?'/a':'/s'));host?push():hello();bar()});
   m.on('message',(t,b)=>this.got(b));m.on('close',bar);m.on('error',()=>{});return m});
 },
 close(){this.cl.forEach(m=>m.end(true));this.cl=[]},
 async send(ch,o){
  if(!this.key)return;const cl=this.cl;
  const iv=crypto.getRandomValues(new Uint8Array(12)),b=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},this.key,new TextEncoder().encode(JSON.stringify({...o,m:rid(12)})))),p=new Uint8Array(12+b.length);
  p.set(iv);p.set(b,12);for(const m of cl)if(m.connected)m.publish(this.base+ch,p,{qos:1});
 },
 async got(b){
  let o;try{o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},this.key,b.slice(12))))}catch{return}
  if(this.seen.has(o.m))return;this.seen.add(o.m);if(this.seen.size>800)this.seen=new Set([...this.seen].slice(-300));
  if(code)host?apply(o):receive(o);
 }};
const online=()=>net.cl.some(m=>m.connected);
let downAt=0;
function bar(){
 let t='';
 if(code){
  if(!online()){downAt||=Date.now();t=Date.now()-downAt>12000?'Sem conexão. Confira a internet; vou continuar tentando.':'Conectando…'}
  else{downAt=0;if(!host&&st&&Date.now()-lastSeen>12000)t='Quem criou a sala saiu do ar. Esperando voltar…'}
 }
 $('net').hidden=!t;$('net').textContent=t;
}
const hello=()=>{if(code&&!host){net.send('/a',{t:'hi',p:me.id,n:me.name});if(pend)net.send('/a',pend)}};
/* uma ação fica pendente e é reenviada até o estado da sala mostrar que chegou */
const act=o=>{o.p=me.id;if(host)return apply(o);pend=o;net.send('/a',o);render()};
const chegou=o=>!st||o.q!==st.q||(o.t==='g'?st.ph!=='ask'||st.ok[me.id]===o.n:o.t==='r'?st.ph==='show'&&st.res.r===o.v:false);

/* ---------- host: regras ---------- */
const P_=id=>st.players.find(p=>p.id===id),nm=id=>P_(id)?.n||'Alguém';
/* na mosca 5, mais perto 3, segundo mais perto 1; empatados ganham igual */
function calcula(r,g){
 const d=Object.entries(g).map(([id,x])=>[id,+Math.abs(num(x.g)-num(r)).toFixed(6)]),o=[...new Set(d.map(x=>x[1]))].sort((a,b)=>a-b);
 return Object.fromEntries(d.map(([id,x])=>[id,x===0?5:x===o[0]?3:x===o[1]?1:0]));
}
function push(){
 if(!host||!st)return;
 st.seq=Math.max(Date.now(),(st.seq||0)+1);st.left=Math.max(0,endsAt-Date.now());
 save('sala',{st,H,endsAt,at:Date.now()});net.send('/s',{st});
}
const changed=()=>{push();render()};
const soma=()=>{for(const p of st.players)p.pts=H.past.reduce((t,r)=>t+(r[p.id]||0),0);
 st.meta=st.cfg.t==='pontos'&&st.players.some(p=>p.pts>=st.cfg.v)};
const acabou=()=>st.meta||st.cfg.t==='tempo'&&(host?Date.now()>=endsAt:st.left<=0||Date.now()>=endsAt);
const depois=id=>{const a=st.players,i=a.findIndex(p=>p.id===id);for(let k=1;k<=a.length;k++){const p=a[(i+k+a.length)%a.length];if(p.on&&p.id!==id)return p.id}return id};
/* st.c: pergunta atual da carta, de 1 a CARTA; depois da última a carta passa */
const CARTA=4;
function pergunta(reader,passa,anulada){st.reader=reader;st.q++;st.c=passa?1:anulada?st.c||1:(st.c||0)+1;st.ph='ask';st.ok={};st.res=null;H.g={};changed();scrollTo(0,0)}
function revela(v){
 if(st.ph==='show')H.past.pop();
 const p=calcula(v,H.g);H.past.push(p);soma();
 st.res={r:v,g:Object.entries(H.g).map(([id,x])=>({id,n:nm(id),g:x.g,v:p[id],d:Math.abs(num(x.g)-num(v))})).sort((a,b)=>a.d-b.d)};
 st.ph='show';changed();
}
function apply(a){
 if(!st||typeof a.p!=='string')return;
 const p=P_(a.p);
 if(a.t==='hi'){
  if(H.kicked.includes(a.p))return push();
  const n=String(a.n||'').trim().slice(0,18)||'Sem nome';H.seen[a.p]=Date.now();
  if(!p){if(st.players.length>=20)return;st.players.push({id:a.p,n,pts:0,on:true});soma();return changed()}
  if(!p.on||p.n!==n){p.on=true;p.n=n;changed()}return;
 }
 if(!p)return;H.seen[a.p]=Date.now();
 if(a.t==='bye'){
  const novo=st.reader===a.p?depois(a.p):0;st.players=st.players.filter(x=>x!==p);
  if(st.ph==='ask'){delete H.g[a.p];delete st.ok[a.p];if(novo)return pergunta(novo,true)}else if(novo)st.reader=novo;
  return changed();
 }
 if(a.q!==st.q)return;
 const ler=a.p===st.reader,adm=a.p===me.id;
 if(a.t==='g'&&st.ph==='ask'&&!ler){
  const g=String(a.g).trim().slice(0,32);if(isNaN(num(g))||H.g[a.p]&&H.g[a.p].n>=a.n)return push();
  H.g[a.p]={g,n:+a.n};st.ok[a.p]=+a.n;changed();
 }else if(a.t==='r'&&ler&&(st.ph==='ask'||st.ph==='show')){
  const v=String(a.v).trim().slice(0,32);if(isNaN(num(v))||!Object.keys(H.g).length||st.res?.r===v)return push();revela(v);
 }else if(a.t==='n'&&(ler||adm)&&st.ph==='show'){
  const passa=!!a.passa||st.c>=CARTA;
  if(passa&&acabou()){st.ph='end';changed();scrollTo(0,0)}else pergunta(passa?depois(st.reader):st.reader,passa);
 }else if(a.t==='k'&&(ler||adm)&&st.ph==='ask')pergunta(a.passa?depois(st.reader):st.reader,!!a.passa,true);
}
setInterval(()=>{
 if(host&&st){
  let ch=false;for(const p of st.players){const on=p.id===me.id||Date.now()-(H.seen[p.id]||0)<16000;if(on!==p.on){p.on=on;ch=true}}
  if(ch)changed();
 }
 relogio();bar();
},500);
setInterval(()=>host?push():hello(),3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&code){net.cl.forEach(m=>m.connected||m.reconnect());host?push():hello();wake()}});
let lock;const wake=async()=>{try{if(code&&!document.hidden)lock=await navigator.wakeLock.request('screen')}catch{}};

/* ---------- jogador ---------- */
function receive(o){
 if(o.fechou)return quit('Quem criou a sala encerrou a sala.');
 if(!o.st||(st&&o.st.seq<=st.seq))return;
 lastSeen=Date.now();
 if(!o.st.players.some(p=>p.id===me.id)){
  if(o.st.kicked?.includes(me.id))return quit('Você foi removido da sala.');
  return hello();
 }
 const old=st;st=o.st;endsAt=Date.now()+st.left;clearTimeout(joinT);
 if(pend&&chegou(pend))pend=null;
 if(old&&old.q!==st.q)scrollTo(0,0);
 render();
}

/* ---------- entrar e sair ---------- */
function setName(){const n=$('nome').value.trim();if(!n){$('err').textContent='Escreva o seu nome.';$('nome').focus();return false}me.name=n;save('eu',me);$('err').textContent='';return true}
function create(){
 if(!setName())return;
 code=rid(5);host=true;H={past:[],g:{},kicked:[],seen:{}};
 st={code,ph:'lobby',admin:me.id,reader:me.id,seq:0,q:0,c:0,ok:{},res:null,kicked:H.kicked,cfg:load('cfg',{t:'pontos',v:30}),players:[{id:me.id,n:me.name,pts:0,on:true}]};
 enterRoom();render();
}
function join(){
 if(!setName())return;
 const c=$('code').value.toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==5){$('err').textContent='O código da sala tem 5 letras.';$('code').focus();return}
 code=c;host=false;st=null;$('enter').disabled=$('create').disabled=true;$('enter').textContent='Procurando a sala…';enterRoom();
 joinT=setTimeout(()=>quit(online()?'Não achei essa sala. Confira o código e se quem criou está com o jogo aberto.':'Não consegui conectar. Confira a internet e tente de novo.'),20000);
}
function enterRoom(){history.replaceState(null,'',location.pathname+location.search+'#'+code);save('dentro',{code,at:Date.now()});downAt=0;pend=null;wake();net.open(code);scrollTo(0,0)}
function quit(m=''){
 clearTimeout(joinT);if(host)save('sala',null);save('dentro',null);const cl=net.cl;net.cl=[];setTimeout(()=>cl.forEach(c=>c.end(true)),500);
 lock?.release?.().catch(()=>{});code='';host=false;st=null;pend=null;$('enter').disabled=$('create').disabled=false;$('enter').textContent='Entrar na sala';history.replaceState(null,'',location.pathname+location.search);bar();render();$('err').textContent=m;
}

/* ---------- tela ---------- */
const cache={};const put=(i,h)=>{if(cache[i]!==h){cache[i]=h;$(i).innerHTML=h}};
const txt=(i,t)=>{if($(i).textContent!==t)$(i).textContent=t},show=(i,v)=>{$(i).hidden=!v};
const VAL={pontos:[20,30,50],tempo:[20,30,45]};
function relogio(){
 if(!st||st.ph==='lobby')return;
 const c=st.cfg,s=Math.ceil((endsAt-Date.now())/1000);
 txt('meta',c.t==='pontos'?'Até '+pt(c.v):c.t==='tempo'?(s>0?`${s/60|0}:${String(s%60).padStart(2,'0')}`:'Tempo esgotado'):'');
}
function rank(i){
 const s=[...st.players].sort((a,b)=>b.pts-a.pts),m=st.cfg.t==='pontos'?st.cfg.v:Math.max(1,s[0].pts);
 put(i,s.map(p=>`<li class="${p.id===me.id?'eu':''} ${p.on?'':'off'}"><i style="width:${Math.min(100,+p.pts/m*100)}%"></i><span>${1+s.filter(x=>x.pts>p.pts).length}º</span><span class="n">${esc(p.n)}${p.id===me.id?' (você)':''}${p.on?'':' (fora do ar)'}</span><b>${+p.pts}</b></li>`).join(''));
}
let campo='',gr='';
/* o campo guarda o número e gr a grandeza escolhida; juntos viram o texto enviado */
const valor=()=>{const x=$('val').value.trim(),g=GR.find(g=>g[0]===gr),n=simples(x);return !g||isNaN(n)?x:x+' '+(Math.abs(n)<2?g[2]:g[1])};
const poe=s=>{const [n,g]=parte(s);$('val').value=n;gr=g?g[0]:''};
function render(){
 const v=st?st.ph:'home',jogo=v==='ask'||v==='show';
 show('home',v==='home');show('lobby',v==='lobby');show('game',jogo);show('end',v==='end');show('leave',!!st);
 if(!st)return;
 if(v==='lobby'){
  txt('rcode',st.code);txt('pcount',st.players.length===1?'1 pessoa na sala':st.players.length+' pessoas na sala');
  put('people',st.players.map(p=>`<li class="${p.on?'':'off'}"><span class="n">${esc(p.n)}${p.id===me.id?' (você)':p.id===st.admin?' (criou a sala)':''}${p.on?'':' (fora do ar)'}</span>${host&&p.id!==me.id?`<button data-k="${esc(p.id)}">Remover</button>`:''}</li>`).join(''));
  show('cfg',host);show('waitstart',!host);
  if(host){
   const c=st.cfg,on=st.players.filter(p=>p.on);
   put('tipo',[['pontos','Por pontos'],['tempo','Por tempo'],['livre','Sem limite']].map(([k,t])=>`<button data-v="${k}" aria-pressed="${c.t===k}">${t}</button>`).join(''));
   show('valor',c.t!=='livre');show('outrobox',c.t!=='livre');
   if(c.t!=='livre')put('valor',VAL[c.t].map(n=>`<button data-v="${n}" aria-pressed="${c.v===n}">${n} ${c.t==='tempo'?'min':'pontos'}</button>`).join(''));
   if(!on.some(p=>p.id===st.reader))st.reader=me.id;
   put('first',on.map(p=>`<option value="${esc(p.id)}">${esc(p.n)}</option>`).join(''));$('first').value=st.reader;
   $('start').disabled=on.length<2;txt('why',on.length<2?'Convide mais gente para começar.':on.length<3?'Dá para começar, mas o jogo é melhor com 3 pessoas ou mais.':'');
  }
 }
 if(jogo){
  const ler=st.reader===me.id,leitor=nm(st.reader),n=Object.keys(st.ok).length,tot=st.players.filter(p=>p.id!==st.reader&&(p.on||st.ok[p.id])).length,ask=v==='ask';
  const chave=st.code+st.q+ler+ask;if(campo!==chave){campo=chave;corrige=false;poe(ask&&!ler&&st.ok[me.id]&&meu?.q===st.q&&meu.code===st.code?meu.g:'')}
  txt('qn',`Pergunta ${st.c||1} de ${CARTA}`);relogio();
  if(ask){txt('tit',ler?'Você lê a carta':'Qual é o seu palpite?');txt('sub',ler?'Leia a pergunta em voz alta e espere os palpites.':`${leitor} está lendo a carta.`)}
  else{const g=st.res.g.find(x=>x.id===me.id);txt('tit','Resposta: '+st.res.r);
   txt('sub',ler?'Os pontos já foram somados.':!g?'Você não deu palpite nesta.':['Não foi desta vez.','Segundo mais perto: você ganhou 1 ponto.',,'Você chegou mais perto: 3 pontos.',,'Na mosca! Você ganhou 5 pontos.'][g.v]||'')}
  show('box',ask||ler&&corrige);$('box').className='card'+(ler?' ler':'');
  txt('vl',ler?'Resposta certa':'Seu palpite');
  const sent=!ler&&(st.ok[me.id]||pend?.t==='g');
  txt('send',ler?(ask?'Revelar resposta':'Salvar resposta corrigida'):sent?'Mudar palpite':'Enviar palpite');
  botao();
  txt('st',ler?(ask?`${n} de ${tot} já ${n===1?'deu':'deram'} o palpite.`:''):pend?.t==='g'?'Enviando…':sent?`Palpite enviado: ${meu?.q===st.q?meu.g:'ok'}. Dá para mudar até ${leitor} revelar.`:'');
  show('result',!ask);
  if(!ask)put('gs',st.res.g.map(x=>`<li class="${+x.v===5?'ganhou':''} ${x.id===me.id?'eu':''}"><span class="n">${esc(x.n)}</span><span>${esc(x.g)}</span><b>+${+x.v}</b></li>`).join(''));
  show('ctl',!ask&&(ler||host));const ult=st.c>=CARTA;show('outra',!ult);$('passa').className='wide '+(ult?'go':'quiet');show('corr',ler&&!corrige);show('anula',ask&&ler);show('troca',ask&&host&&!ler);show('fim',host);
  const prox=(()=>{const a=st.players,i=a.findIndex(p=>p.id===st.reader);for(let k=1;k<a.length;k++){const p=a[(i+k)%a.length];if(p.on)return p.n}return leitor})();
  txt('passa',acabou()?ult?'Ver o resultado':'Terminar a carta e ver o resultado':ult?`Passar a carta para ${prox}`:`Passar a carta antes, para ${prox}`);
  if(!ask&&!ler&&!host)$('sub').textContent+=` Esperando ${leitor} continuar.`;
  rank('rank1');
 }
 if(v==='end'){
  const top=Math.max(...st.players.map(p=>p.pts)),w=st.players.filter(p=>p.pts===top);
  txt('win',!top?'Ninguém pontuou':w.length>1?'Empate: '+w.map(p=>p.n).join(' e '):w[0].id===me.id?'Você venceu!':w[0].n+' venceu!');
  rank('rank2');show('again',host);show('cont',host);show('wait2',!host);
 }
}
function botao(){
 if(!st)return;const ler=st.reader===me.id,x=valor(),n=num(x);
 put('gr',GR.map(g=>`<button data-v="${g[0]}" aria-pressed="${gr===g[0]}">${g[1]}</button>`).join(''));
 txt('cheio',gr&&!isNaN(n)?'= '+n.toLocaleString('pt-BR',{maximumFractionDigits:6}):'');
 $('send').disabled=isNaN(num(x))||(ler?!Object.keys(st.ok).length||pend?.t==='r'||st.res?.r===x:(st.ok[me.id]||pend?.t==='g')&&meu?.q===st.q&&meu.g===x);
}

/* ---------- botões ---------- */
/* ações que apagam algo pedem um segundo toque */
const dois=(i,f)=>{let t=0,a='';$(i).onclick=()=>{const b=$(i);if(t){clearTimeout(t);t=0;b.textContent=a;return f()}a=b.textContent;b.textContent='Toque de novo para confirmar';t=setTimeout(()=>{t=0;b.textContent=a},3000)}};
$('create').onclick=create;$('enter').onclick=join;
$('code').onkeydown=$('nome').onkeydown=e=>{if(e.key==='Enter'&&$('code').value&&!$('enter').disabled)join()};
$('share').onclick=async()=>{
 const url=location.origin+location.pathname+'#'+st.code;
 try{if(navigator.share)return await navigator.share({title:'Acertei na Mosca',text:`Entre na minha sala: ${st.code}`,url});await navigator.clipboard.writeText(url);$('share').textContent='Link copiado'}catch(e){if(e.name==='AbortError')return;$('share').textContent='Passe o código '+st.code}
 setTimeout(()=>$('share').textContent='Convidar amigos',2500);
};
$('people').onclick=e=>{const k=e.target.dataset.k;if(k){H.kicked.push(k);st.kicked=H.kicked;st.players=st.players.filter(p=>p.id!==k);changed()}};
const cfg=()=>{save('cfg',st.cfg);changed()};
$('tipo').onclick=e=>{const v=e.target.dataset.v;if(v){st.cfg={t:v,v:30};$('outro').value='';cfg()}};
$('valor').onclick=e=>{const v=+e.target.dataset.v;if(v){st.cfg.v=v;$('outro').value='';cfg()}};
$('outro').oninput=()=>{const v=parseInt($('outro').value,10);st.cfg.v=v>0?Math.min(v,999):30;cfg()};
$('first').onchange=()=>{st.reader=$('first').value;changed()};
$('start').onclick=()=>{H.past=[];soma();endsAt=Date.now()+st.cfg.v*6e4;wake();pergunta(st.reader,true)};
$('val').oninput=botao;$('val').onkeydown=e=>{if(e.key==='Enter')$('send').click()};
$('sinal').onclick=()=>{const i=$('val');i.value=i.value.startsWith('-')?i.value.slice(1):'-'+i.value;i.focus();botao()};
$('gr').onclick=e=>{const v=e.target.dataset.v;if(v){gr=gr===v?'':v;botao()}};
$('send').onclick=()=>{
 const x=valor();if(isNaN(num(x)))return;$('val').blur();
 if(st.reader===me.id){corrige=false;act({t:'r',q:st.q,v:x})}
 else{meu={code:st.code,q:st.q,g:x};save('palpite',meu);act({t:'g',q:st.q,g:x,n:Date.now()})}
};
$('corr').onclick=()=>{corrige=true;poe(st.res.r);render();$('val').focus()};
$('outra').onclick=()=>act({t:'n',q:st.q,passa:false});$('passa').onclick=()=>act({t:'n',q:st.q,passa:true});
dois('anula',()=>act({t:'k',q:st.q,passa:false}));dois('troca',()=>act({t:'k',q:st.q,passa:true}));
dois('fim',()=>{st.ph='end';changed();scrollTo(0,0)});
dois('leave',()=>{if(host)net.send('/s',{fechou:true});else net.send('/a',{t:'bye',p:me.id});quit(host?'Você fechou a sala.':'')});
$('again').onclick=()=>{st.ph='lobby';st.reader=depois(st.reader);changed();scrollTo(0,0)};
$('cont').onclick=()=>{st.cfg={t:'livre',v:30};st.meta=false;pergunta(depois(st.reader),true)};

/* ---------- início: volta à sala depois de recarregar ---------- */
$('nome').value=me.name||'';
const hc=location.hash.slice(1).toUpperCase(),sv=load('sala',null),inn=load('dentro',null);
if(/^[A-Z]{5}$/.test(hc))$('code').value=hc;
if(sv?.st&&sv.st.code===hc&&Date.now()-sv.at<216e5){({st,H,endsAt}=sv);host=true;code=hc;enterRoom()}
else if(inn?.code===hc&&hc&&me.name&&Date.now()-inn.at<216e5)join();
render();

/* ---------- versão nova: o navegador pode guardar a página antiga por alguns minutos ---------- */
const ver=t=>/jogo\.js\?v=(\d+)/.exec(t)?.[1],minha=ver(document.documentElement.innerHTML);
const confere=async()=>{try{
 const v=ver(await (await fetch(location.pathname+'?t='+Date.now(),{cache:'no-store'})).text());
 if(v&&+v>+minha&&location.search!=='?v='+v)location.replace(location.pathname+'?v='+v+location.hash);
}catch{}};
confere();document.addEventListener('visibilitychange',()=>{if(!document.hidden)confere()});
}
