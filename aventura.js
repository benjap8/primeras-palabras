/* La aventura de León León — juego para 3 y 4 años.
   ES5 puro: funciona en el iPad con iOS 9 y en teléfonos nuevos.
   Uso: Aventura.start({root, say(id,texto,listo), stop(), pic(emoji)->url|null, load()->obj, save(obj), exit()}) */
(function(){
'use strict';

var COL={rojo:'#ef233c',azul:'#3a86ff',amarillo:'#ffd60a',verde:'#38b000'};
var DARK={rojo:'#a4161a',azul:'#1d4ed8',amarillo:'#c9a000',verde:'#1f6f00'};

/* ---------- frases (todas se pueden grabar con la voz de mamá o papá) ---------- */
var PH={
  intro:'¡Hola! Soy León León. Anoche una estrellita se cayó del cielo. ¿Me ayudas a llevarla de vuelta a la montaña más alta?',
  w1in:'Primero hay que cruzar la selva. ¡Vamos!',
  w1out:'¡Salimos de la selva! Ahora viene el río.',
  w2in:'Llegamos al río. ¡Cuánta agua!',
  w2out:'¡Cruzamos el río! Ahora hay que pasar por una cueva.',
  w3in:'Esta es la cueva. Está un poco oscura, pero tú eres muy valiente.',
  w3out:'¡Salimos de la cueva! Ya se ve la montaña.',
  w4in:'Esta es la montaña. ¡Hay que subir hasta la cima!',
  w4out:'¡Llegamos a la cima!',
  fin:'Uno, dos, tres… ¡arriba, estrellita! Ya volvió al cielo. ¡Gracias por ayudarme, amigo!',
  again:'¿Jugamos otra vez?',
  map:'Toca el camino para seguir.',
  mem:'Encuentra las parejas. Da vuelta dos cartas iguales.',
  ok1:'¡Muy bien!',ok2:'¡Bravo! Lo lograste.',ok3:'¡Eso es! Gracias.',
  no1:'Casi. ¡Inténtalo otra vez!',no2:'Ese no. Mira bien.',
  n1:'Uno.',n2:'Dos.',n3:'Tres.',n4:'Cuatro.',n5:'Cinco.',n6:'Seis.',n7:'Siete.',n8:'Ocho.',n9:'Nueve.',n10:'Diez.'
};

function sh(f,c){return {sh:f,c:c}}
function E(e,s){var o={e:e};if(s)o.s=s;return o}
function T(t){return {t:t}}

var WORLDS=[
 {n:'La selva',bg:['#c7f9cc','#57cc99'],ink:'#1b4332',acc:'#2d6a4f',deco:['🌴','🌳','🌿','🦜','🦋','🌺'],stops:[
  ['give',{e:'🍌',n:2,tg:'🧺',say:'Tengo hambre. ¿Me das dos plátanos? Tócalos.'},
          {e:'🍓',n:3,tg:'🧺',say:'Tengo hambre. ¿Me das tres frutillas? Tócalas.'}],
  ['pick',{say:'Hay que abrir el camino. Toca la flor roja.',opts:[{fl:'rojo'},{fl:'azul'},{fl:'amarillo'}]},
          {say:'Hay que abrir el camino. Toca la flor amarilla.',opts:[{fl:'amarillo'},{fl:'rojo'},{fl:'azul'}]}],
  ['pick',{say:'Alguien dice muuu. ¿Quién es? ¡Muuu!',opts:[E('🐮'),E('🐶'),E('🐱')]},
          {say:'Alguien dice guau, guau. ¿Quién es? ¡Guau, guau!',opts:[E('🐶'),E('🐷'),E('🐔')]}],
  ['pick',{say:'Busca el círculo. Es redondo, como una pelota.',opts:[sh('circulo','azul'),sh('cuadrado','azul'),sh('triangulo','azul')]},
          {say:'Busca el cuadrado. Tiene cuatro esquinas.',opts:[sh('cuadrado','rojo'),sh('circulo','rojo'),sh('triangulo','rojo')]}],
  ['mem',{pairs:['🐵','🦜']},{pairs:['🐸','🦋']}]]},
 {n:'El río',bg:['#caf0f8','#48cae4'],ink:'#023e8a',acc:'#0077b6',deco:['🌊','🐟','🌾','🐸','🦆','🌊'],stops:[
  ['give',{e:'🪨',n:4,tg:'🌊',say:'Para cruzar el río necesito piedras. Toca cuatro piedras.'},
          {e:'🪨',n:5,tg:'🌊',say:'Para cruzar el río necesito piedras. Toca cinco piedras.'}],
  ['pick',{say:'Toca el pez más grande.',opts:[E('🐟',1),E('🐟',0.62),E('🐟',0.38)]},
          {say:'Toca el pez más chico.',opts:[E('🐟',0.38),E('🐟',1),E('🐟',0.62)]}],
  ['count',{e:'🦆',n:3,say:'¿Cuántos patos hay? Tócalos para contarlos.'},
           {e:'🐸',n:4,say:'¿Cuántas ranas hay? Tócalas para contarlas.'}],
  ['pick',{say:'Vamos a subir a un bote. Toca el bote azul.',opts:[{bo:'azul'},{bo:'rojo'},{bo:'verde'},{bo:'amarillo'}]},
          {say:'Vamos a subir a un bote. Toca el bote verde.',opts:[{bo:'verde'},{bo:'azul'},{bo:'amarillo'},{bo:'rojo'}]}],
  ['pick',{say:'Mira la fila: manzana, plátano, manzana, plátano. ¿Qué viene ahora?',seq:[E('🍎'),E('🍌'),E('🍎'),E('🍌')],opts:[E('🍎'),E('🍌'),E('🍓')]},
          {say:'Mira la fila: estrella, luna, estrella, luna. ¿Qué viene ahora?',seq:[E('⭐'),E('🌙'),E('⭐'),E('🌙')],opts:[E('⭐'),E('🌙'),E('☀️')]}]]},
 {n:'La cueva',bg:['#7b6d8d','#2e2a4f'],ink:'#ffffff',acc:'#9d4edd',deco:['🦇','💎','🍄','🕯️','🦇','💎'],stops:[
  ['pick',{say:'Busca la letra A. A, de abeja.',top:E('🐝'),opts:[T('A'),T('O'),T('M')]},
          {say:'Busca la letra O. O, de oso.',top:E('🐻'),opts:[T('O'),T('A'),T('S')]}],
  ['mem',{pairs:['🦇','💎','🍄']},{pairs:['🦉','🕯️','🐌']}],
  ['give',{e:'💎',n:6,tg:'🎒',say:'Está oscuro. Las piedras brillantes nos dan luz. Guarda seis en la mochila.'},
          {e:'💎',n:7,tg:'🎒',say:'Está oscuro. Las piedras brillantes nos dan luz. Guarda siete en la mochila.'}],
  ['pick',{say:'La puerta tiene forma de triángulo. Toca el triángulo.',opts:[sh('triangulo','amarillo'),sh('circulo','amarillo'),sh('cuadrado','amarillo'),sh('estrella','amarillo')]},
          {say:'La puerta tiene forma de estrella. Toca la estrella.',opts:[sh('estrella','verde'),sh('triangulo','verde'),sh('circulo','verde'),sh('cuadrado','verde')]}],
  ['pick',{say:'Mono. ¿Con qué letra empieza mono? Mmmono.',top:E('🐵'),opts:[T('M'),T('S'),T('P')]},
          {say:'Sol. ¿Con qué letra empieza sol? Sssol.',top:E('☀️'),opts:[T('S'),T('M'),T('L')]}]]},
 {n:'La montaña',bg:['#e0f2fe','#94a3b8'],ink:'#1e293b',acc:'#475569',deco:['⛰️','☁️','🌲','❄️','🦅','🌲'],stops:[
  ['count',{e:'🐐',n:6,say:'¿Cuántas cabras hay? Tócalas para contarlas.'},
           {e:'☁️',n:7,say:'¿Cuántas nubes hay? Tócalas para contarlas.'}],
  ['order',{e:'🪨',k:3,say:'Toca las piedras, de la más chica a la más grande.'},
           {e:'🌲',k:4,say:'Toca los árboles, del más chico al más grande.'}],
  ['pick',{say:'Rojo, azul, rojo, azul. ¿Qué color viene ahora?',seq:[sh('circulo','rojo'),sh('circulo','azul'),sh('circulo','rojo'),sh('circulo','azul')],opts:[sh('circulo','rojo'),sh('circulo','azul'),sh('circulo','verde')]},
          {say:'Amarillo, verde, amarillo, verde. ¿Qué color viene ahora?',seq:[sh('circulo','amarillo'),sh('circulo','verde'),sh('circulo','amarillo'),sh('circulo','verde')],opts:[sh('circulo','amarillo'),sh('circulo','verde'),sh('circulo','rojo')]}],
  ['mem',{pairs:['🐐','🦅','🌲','❄️']},{pairs:['🍎','🐻','🌸','⭐']}],
  ['give',{e:'🧱',n:10,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca diez.'},
          {e:'🧱',n:9,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca nueve.'}]]}
];

/* id de frase de cada desafío */
function sid(w,s,v){var st=WORLDS[w].stops[s];return st[0]==='mem'?'mem':'w'+(w+1)+'s'+(s+1)+(v?'b':'a')}
(function(){var w,s,v;for(w=0;w<4;w++)for(s=0;s<5;s++)for(v=0;v<2;v++){var d=WORLDS[w].stops[s][v+1];if(d.say)PH[sid(w,s,v)]=d.say}})();

/* grupos para grabar */
var GROUPS=[{id:'avh',n:'Aventura · Historia',e:'🦁',ids:['intro','w1in','w1out','w2in','w2out','w3in','w3out','w4in','w4out','fin','again','map']}];
(function(){
  var icons=['🌴','🌊','🦇','⛰️'],w,s,v,ids;
  for(w=0;w<4;w++){
    ids=[];
    for(s=0;s<5;s++)for(v=0;v<2;v++){var id=sid(w,s,v);if(ids.indexOf(id)<0&&(id!=='mem'||w===0))ids.push(id)}
    GROUPS.push({id:'av'+(w+1),n:'Aventura · '+WORLDS[w].n,e:icons[w],ids:ids});
  }
  GROUPS.push({id:'avr',n:'Aventura · Respuestas y números',e:'⭐',ids:['ok1','ok2','ok3','no1','no2','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10']});
})();

/* todos los emojis que usa el juego (el iPad antiguo los recibe como imágenes) */
var UI=['🚩','🏠','🔊'];
var EMOJIS=(function(){
  var out=[],add=function(e){if(e&&out.indexOf(e)<0)out.push(e)};
  function walk(x){
    var k;
    if(!x||typeof x!=='object')return;
    if(x.e)add(x.e);if(x.tg)add(x.tg);
    if(x.pairs)for(k=0;k<x.pairs.length;k++)add(x.pairs[k]);
    for(k in x)if(x.hasOwnProperty(k)&&typeof x[k]==='object')walk(x[k]);
  }
  for(var w=0;w<WORLDS.length;w++){for(var i=0;i<WORLDS[w].deco.length;i++)add(WORLDS[w].deco[i]);walk(WORLDS[w].stops)}
  for(i=0;i<UI.length;i++)add(UI[i]);
  return out;
})();

/* ---------- dibujos ---------- */
function lionSVG(star){
  var mane='',i,a;
  for(i=0;i<14;i++){a=i/14*Math.PI*2;mane+='<circle cx="'+(100+Math.cos(a)*62).toFixed(1)+'" cy="'+(88+Math.sin(a)*60).toFixed(1)+'" r="22" fill="#d9772b"/>'}
  return '<svg viewBox="0 0 200 230" width="100%" height="100%">'+
    '<path d="M150 185 C185 190 190 150 172 140" stroke="#e0a030" stroke-width="10" fill="none" stroke-linecap="round"/>'+
    '<circle cx="172" cy="137" r="12" fill="#b85c1c"/>'+
    '<ellipse cx="100" cy="178" rx="50" ry="42" fill="#f6c453"/>'+
    '<ellipse cx="100" cy="186" rx="28" ry="28" fill="#ffe3a3"/>'+
    '<ellipse cx="68" cy="218" rx="18" ry="11" fill="#f6c453" stroke="#d79a2b" stroke-width="3"/>'+
    '<ellipse cx="132" cy="218" rx="18" ry="11" fill="#f6c453" stroke="#d79a2b" stroke-width="3"/>'+
    '<g class="av-head">'+
    '<circle cx="100" cy="88" r="62" fill="#c8641e"/>'+mane+
    '<circle cx="58" cy="44" r="16" fill="#f6c453"/><circle cx="58" cy="44" r="8" fill="#f2a36b"/>'+
    '<circle cx="142" cy="44" r="16" fill="#f6c453"/><circle cx="142" cy="44" r="8" fill="#f2a36b"/>'+
    '<circle cx="100" cy="92" r="50" fill="#f6c453"/>'+
    '<ellipse cx="80" cy="84" rx="7" ry="9" fill="#2b2140"/><ellipse cx="120" cy="84" rx="7" ry="9" fill="#2b2140"/>'+
    '<circle cx="82.5" cy="80.5" r="2.6" fill="#fff"/><circle cx="122.5" cy="80.5" r="2.6" fill="#fff"/>'+
    '<circle cx="66" cy="106" r="9" fill="#ff8f80" opacity=".55"/><circle cx="134" cy="106" r="9" fill="#ff8f80" opacity=".55"/>'+
    '<ellipse cx="100" cy="112" rx="23" ry="16" fill="#ffe8b8"/>'+
    '<path d="M90 101 L110 101 L100 111 Z" fill="#6b3a2a" stroke="#6b3a2a" stroke-width="4" stroke-linejoin="round"/>'+
    '<path d="M100 111 L100 117 M90 117 Q100 126 110 117" stroke="#6b3a2a" stroke-width="3.5" fill="none" stroke-linecap="round"/>'+
    '</g>'+
    (star?'<g class="av-star">'+starPath(32,168,20,'#ffd60a','#f4a100')+'</g>':'')+
    '</svg>';
}
function starPts(cx,cy,r){var p=[],i,a,rr;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;rr=i%2?r*0.45:r;p.push((cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1))}return p.join(' ')}
function starPath(cx,cy,r,fill,stroke){return '<polygon points="'+starPts(cx,cy,r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="4" stroke-linejoin="round"/>'}
function shapeSVG(f,c){
  var fill=COL[c]||c,st=DARK[c]||'#333',a=' fill="'+fill+'" stroke="'+st+'" stroke-width="6" stroke-linejoin="round"',body;
  if(f==='circulo')body='<circle cx="50" cy="50" r="40"'+a+'/>';
  else if(f==='cuadrado')body='<rect x="12" y="12" width="76" height="76" rx="6"'+a+'/>';
  else if(f==='triangulo')body='<polygon points="50,9 92,86 8,86"'+a+'/>';
  else body='<polygon points="'+starPts(50,53,44)+'"'+a+'/>';
  return '<svg viewBox="0 0 100 100" width="100%" height="100%">'+body+'</svg>';
}
function flowerSVG(c){
  var fill=COL[c],st=DARK[c],p='',i,a;
  for(i=0;i<5;i++){a=-Math.PI/2+i*Math.PI*2/5;p+='<circle cx="'+(50+Math.cos(a)*19).toFixed(1)+'" cy="'+(38+Math.sin(a)*19).toFixed(1)+'" r="15" fill="'+fill+'" stroke="'+st+'" stroke-width="3"/>'}
  return '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 50 L50 96" stroke="#2d9d3a" stroke-width="7" stroke-linecap="round"/>'+
    '<ellipse cx="62" cy="78" rx="12" ry="6" fill="#38b000" transform="rotate(-30 62 78)"/>'+p+
    '<circle cx="50" cy="38" r="11" fill="'+(c==='amarillo'?'#f77f00':'#ffd60a')+'"/></svg>';
}
function boatSVG(c){
  return '<svg viewBox="0 0 100 100" width="100%" height="100%"><path d="M50 12 L50 62" stroke="#6b4423" stroke-width="5"/>'+
    '<path d="M54 16 L84 56 L54 56 Z" fill="#fff" stroke="#bbb" stroke-width="2"/>'+
    '<path d="M8 64 L92 64 L78 88 L22 88 Z" fill="'+COL[c]+'" stroke="'+DARK[c]+'" stroke-width="5" stroke-linejoin="round"/>'+
    '<path d="M2 94 Q14 88 26 94 T50 94 T74 94 T98 94" stroke="#48cae4" stroke-width="4" fill="none"/></svg>';
}

/* ---------- estilos ---------- */
var CSS=[
'.av{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0)}',
'.av *{box-sizing:border-box}',
'.av-abs{position:absolute}',
'.av-e{display:block;background-position:center;background-repeat:no-repeat;background-size:contain;text-align:center;font-style:normal;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;pointer-events:none}',
'.av button{font:inherit;color:inherit;border:0;padding:0;margin:0;background:none;cursor:pointer;-webkit-appearance:none}',
'.av-rb{position:absolute;background:#fff !important;border-radius:50%;box-shadow:0 5px 0 rgba(0,0,0,.2);text-align:center}',
'.av-rb:active{-webkit-transform:translateY(3px);transform:translateY(3px);box-shadow:0 2px 0 rgba(0,0,0,.2)}',
'.av-title{position:absolute;left:0;right:0;text-align:center;font-weight:bold;pointer-events:none}',
'.av-dot{position:absolute;border-radius:50%;background:rgba(255,255,255,.75)}',
'.av-stop{position:absolute;border-radius:50%;text-align:center;font-weight:bold;box-shadow:0 5px 0 rgba(0,0,0,.25)}',
'.av-stop.done{background:#ffd60a !important;color:#7a4b00}',
'.av-stop.next{background:#fff !important;color:#ff3d7f;-webkit-animation:avpulse 1.1s infinite;animation:avpulse 1.1s infinite}',
'.av-stop.later{background:rgba(255,255,255,.45) !important;color:rgba(0,0,0,.35)}',
'.av-lion{position:absolute;-webkit-transition:left .9s ease-in-out,top .9s ease-in-out;transition:left .9s ease-in-out,top .9s ease-in-out;z-index:3}',
'.av-walk svg{-webkit-animation:avbob .25s infinite alternate;animation:avbob .25s infinite alternate}',
'.av-jump svg{-webkit-animation:avjump .7s;animation:avjump .7s}',
'.av-opt{position:absolute;border-radius:26px;background:rgba(255,255,255,.88) !important;box-shadow:0 6px 0 rgba(0,0,0,.16);text-align:center}',
'.av-opt:active{-webkit-transform:translateY(3px);transform:translateY(3px)}',
'.av-glyph{display:block;font-weight:bold;text-align:center;color:#2b2140;pointer-events:none}',
'.av-box{position:absolute;border-radius:30px;background:rgba(255,255,255,.55)}',
'.av-slot{position:absolute;border-radius:50%;border:4px dashed rgba(0,0,0,.25)}',
'.av-item{position:absolute;-webkit-transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s;transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s}',
'.av-badge{position:absolute;right:-6px;top:-6px;width:34px;height:34px;line-height:34px;border-radius:17px;background:#ff3d7f;color:#fff;font-weight:bold;font-size:20px;text-align:center;pointer-events:none}',
'.av-card{position:absolute;border-radius:20px;box-shadow:0 6px 0 rgba(0,0,0,.2);text-align:center;color:#fff;font-weight:bold}',
'.av-card.open{background:#fff !important}',
'.av-card.got{background:#fff7c2 !important;box-shadow:0 0 0 5px #ffd60a}',
'.av-pop{-webkit-animation:avpop .6s;animation:avpop .6s}',
'.av-nope{-webkit-animation:avnope .5s;animation:avnope .5s}',
'.av-hint{-webkit-animation:avpulse 1s 3;animation:avpulse 1s 3}',
'.av-spark{position:absolute;width:36px;height:36px;margin:-18px 0 0 -18px;border-radius:18px;pointer-events:none;z-index:9;-webkit-transition:-webkit-transform .9s ease-out,opacity .9s;transition:transform .9s ease-out,opacity .9s}',
'.av-big{position:absolute;background:#ff3d7f !important;color:#fff;font-weight:bold;border-radius:40px;box-shadow:0 7px 0 #b0124c;text-align:center}',
'.av-fly{-webkit-transition:-webkit-transform 3s ease-in,opacity 3s;transition:transform 3s ease-in,opacity 3s}',
'@-webkit-keyframes avpulse{50%{-webkit-transform:scale(1.14)}}@keyframes avpulse{50%{transform:scale(1.14)}}',
'@-webkit-keyframes avbob{to{-webkit-transform:translateY(-7%)}}@keyframes avbob{to{transform:translateY(-7%)}}',
'@-webkit-keyframes avjump{40%{-webkit-transform:translateY(-28%) rotate(-6deg)}70%{-webkit-transform:translateY(0) rotate(4deg)}}@keyframes avjump{40%{transform:translateY(-28%) rotate(-6deg)}70%{transform:translateY(0) rotate(4deg)}}',
'@-webkit-keyframes avpop{30%{-webkit-transform:scale(1.12) rotate(-4deg)}60%{-webkit-transform:scale(.95) rotate(3deg)}}@keyframes avpop{30%{transform:scale(1.12) rotate(-4deg)}60%{transform:scale(.95) rotate(3deg)}}',
'@-webkit-keyframes avnope{20%,60%{-webkit-transform:translateX(-12px)}40%,80%{-webkit-transform:translateX(12px)}}@keyframes avnope{20%,60%{transform:translateX(-12px)}40%,80%{transform:translateX(12px)}}'
].join('\n');
var cssDone=false;
function addCSS(){if(cssDone)return;cssDone=true;var s=document.createElement('style');s.appendChild(document.createTextNode(CSS));document.getElementsByTagName('head')[0].appendChild(s)}

/* ---------- utilidades ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function range(n){var a=[];for(var i=0;i<n;i++)a.push(i);return a}
function px(v){return Math.round(v)+'px'}
function box(x,y,w,h){return 'left:'+px(x)+';top:'+px(y)+';width:'+px(w)+';height:'+px(h)+';'}
function closest(el,root){while(el&&el!==root){if(el.getAttribute&&el.getAttribute('data-a'))return el;el=el.parentNode}return null}
function addCls(el,c){if(!el)return;rmCls(el,c);void el.offsetWidth;el.className+=' '+c}
function rmCls(el,c){if(el)el.className=(' '+el.className+' ').replace(' '+c+' ',' ').replace(/^\s+|\s+$/g,'')}

/* ---------- el juego ---------- */
function start(o){
  addCSS();
  var R=o.root,W=0,H=0,P=null,tok=0,scr='',lock=false,tmr=[],ch=null;
  var root=document.createElement('div');root.className='av';R.innerHTML='';R.appendChild(root);

  function load(){var p=null;try{p=o.load&&o.load()}catch(e){}if(!p||typeof p!=='object'||!(p.w>=0))p={w:0,s:0,v:0,fresh:true};p.s=p.s|0;p.w=p.w|0;p.v=p.v?1:0;return p}
  function save(){try{o.save&&o.save({w:P.w,s:P.s,v:P.v,fresh:!!P.fresh})}catch(e){}}
  P=load();

  function later(f,ms){var t=setTimeout(f,ms);tmr.push(t);return t}
  function clearT(){for(var i=0;i<tmr.length;i++)clearTimeout(tmr[i]);tmr=[]}
  function hush(){tok++;try{o.stop&&o.stop()}catch(e){}}
  function talk(ids,cb){
    hush();var my=tok,i=0;
    (function next(){
      if(my!==tok)return;
      if(i>=ids.length){if(cb)cb();return}
      var id=ids[i++],t=PH[id]||'',done=false,to=null;
      var fin=function(){if(done)return;done=true;clearTimeout(to);setTimeout(next,180)};
      to=setTimeout(fin,2500+t.length*110);
      try{o.say(id,t,fin)}catch(e){fin()}
    })();
  }
  function pic(e,s,extra){
    var u=null;try{u=o.pic&&o.pic(e)}catch(x){}
    return '<i class="av-e" style="width:'+px(s)+';height:'+px(s)+';'+(extra?extra.replace(/;?$/,';'):'')+(u?'background-image:url('+u+')':'font-size:'+px(s*0.8)+';line-height:'+px(s))+'">'+(u?'':e)+'</i>';
  }
  function art(d,s){
    var inner=d.s?s*d.s:s;
    if(d.e)return '<span style="display:block;'+box((s-inner)/2,(s-inner)/2,inner,inner)+'position:absolute">'+pic(d.e,inner)+'</span>';
    if(d.t)return '<span class="av-glyph" style="font-size:'+px(s*0.72)+';line-height:'+px(s)+'">'+d.t+'</span>';
    var svg=d.sh?shapeSVG(d.sh,d.c):d.fl?flowerSVG(d.fl):d.bo?boatSVG(d.bo):'';
    return '<span style="display:block;position:absolute;'+box(s*0.08,s*0.08,s*0.84,s*0.84)+'">'+svg+'</span>';
  }
  function sparks(el){
    if(!el)return;
    var r=el.getBoundingClientRect(),rr=root.getBoundingClientRect(),x=r.left-rr.left+r.width/2,y=r.top-rr.top+r.height/2,cols=['#ffc93c','#ff3d7f','#7cc6ff','#5fe0b7','#ff8a5c'],i;
    for(i=0;i<12;i++)(function(i){
      var s=document.createElement('div');s.className='av-spark';s.style.left=px(x);s.style.top=px(y);s.style.background=cols[i%5];
      root.appendChild(s);
      var a=Math.random()*Math.PI*2,d=110+Math.random()*140;
      setTimeout(function(){var t='translate('+Math.round(Math.cos(a)*d)+'px,'+Math.round(Math.sin(a)*d)+'px) scale(.3)';s.style.webkitTransform=t;s.style.transform=t;s.style.opacity='0'},20);
      setTimeout(function(){if(s.parentNode)s.parentNode.removeChild(s)},1000);
    })(i);
  }
  function size(){W=root.clientWidth||R.clientWidth||window.innerWidth;H=root.clientHeight||R.clientHeight||window.innerHeight}
  function world(){return WORLDS[Math.min(P.w,3)]}
  function bg(w){return 'background:'+w.bg[1]+';background:-webkit-linear-gradient(top,'+w.bg[0]+','+w.bg[1]+');background:linear-gradient(to bottom,'+w.bg[0]+','+w.bg[1]+');'}
  function m(){return Math.min(W,H)}

  /* ---------- mapa ---------- */
  function pts(){
    var L=W>H*1.05,p=L?[[7,82],[21,62],[36,78],[51,54],[66,72],[80,48],[92,26]]:[[24,91],[66,82],[30,72],[70,62],[32,52],[68,41],[44,29]],out=[],i;
    for(i=0;i<p.length;i++)out.push([p[i][0]/100*W,p[i][1]/100*H]);
    return out;
  }
  var DECO_L=[[10,22],[27,28],[44,22],[90,72],[74,90],[56,92]],DECO_P=[[9,60],[91,72],[89,93],[10,24],[90,24],[8,84]];
  function lx(x,s){return Math.max(s*0.45,Math.min(W-s*0.45,x))}
  function lionHTML(x,y,s,cls){x=lx(x,s);return '<div class="av-lion'+(cls?' '+cls:'')+'" id="avLion" data-a="lion" style="'+box(x-s/2,y-s*0.95,s,s*1.15)+'">'+lionSVG(true)+'</div>'}
  function topBar(w,title){
    var b=Math.max(56,Math.min(72,m()*0.1)),h='';
    h+='<button class="av-rb" data-a="home" style="'+box(14,14,b,b)+'">'+pic('🏠',b*0.6,'margin:'+px(b*0.2)+' auto 0')+'</button>';
    h+='<div class="av-title" style="top:'+px(14)+';line-height:'+px(b)+';font-size:'+px(Math.min(40,b*0.55))+';color:'+w.ink+'">'+title+'</div>';
    var i,d=14;for(i=0;i<4;i++)h+='<div class="av-dot" style="'+box(W-20-(4-i)*(d+8),14+b/2-d/2,d,d)+(i<P.w?'background:#ffd60a;':i===P.w?'background:#fff;':'')+'"></div>';
    return h;
  }
  function renderMap(){
    scr='map';lock=false;clearT();size();
    var w=world(),p=pts(),h='',i,j,S=Math.max(56,m()*0.11),LS=m()*0.22,D=m()<500?10:14;
    h+='<div class="av-abs" style="'+box(0,0,W,H)+bg(w)+'"></div>';
    var dp=W>H*1.05?DECO_L:DECO_P;
    for(i=0;i<w.deco.length;i++)h+='<div class="av-abs" style="opacity:.85;'+box(dp[i][0]/100*W-S*0.6,dp[i][1]/100*H-S*0.6,S*1.2,S*1.2)+'">'+pic(w.deco[i],S*1.2)+'</div>';
    for(i=0;i<p.length-1;i++){
      var dx=p[i+1][0]-p[i][0],dy=p[i+1][1]-p[i][1],len=Math.sqrt(dx*dx+dy*dy),n=Math.floor(len/(D*2.2));
      for(j=1;j<n;j++)h+='<div class="av-dot" style="'+box(p[i][0]+dx*j/n-D/2,p[i][1]+dy*j/n-D/2,D,D)+'"></div>';
    }
    h+='<div class="av-abs" style="'+box(p[0][0]-S*0.4,p[0][1]-S*0.4,S*0.8,S*0.8)+'border-radius:50%;background:rgba(255,255,255,.6)"></div>';
    for(i=0;i<5;i++){
      var c=i<P.s?'done':i===P.s?'next':'later';
      h+='<button class="av-stop '+c+'" data-a="stop" data-i="'+i+'" style="'+box(p[i+1][0]-S/2,p[i+1][1]-S/2,S,S)+'font-size:'+px(S*0.5)+';line-height:'+px(S)+'">'+(i<P.s?'★':(i+1))+'</button>';
    }
    var g=p[6];
    h+='<div class="av-abs" style="'+box(g[0]-S*0.7,g[1]-S*1.1,S*1.4,S*1.4)+'">'+(P.w===3?'<svg viewBox="0 0 100 100" width="100%" height="100%">'+starPath(50,50,44,'#ffd60a','#f4a100')+'</svg>':pic('🚩',S*1.4))+'</div>';
    h+=lionHTML(p[P.s][0],p[P.s][1],LS);
    h+=topBar(w,w.n);
    root.innerHTML=h;
  }
  function moveLion(idx,cb){
    var p=pts(),L=document.getElementById('avLion'),LS=m()*0.22;
    if(!L){if(cb)cb();return}
    addCls(L,'av-walk');
    L.style.left=px(lx(p[idx][0],LS)-LS/2);L.style.top=px(p[idx][1]-LS*0.95);
    later(function(){rmCls(L,'av-walk');if(cb)cb()},950);
  }
  function jump(){var L=document.getElementById('avLion');addCls(L,'av-jump')}
  function enterMap(){
    renderMap();
    if(P.fresh){P.fresh=false;save();talk(['intro','w'+(P.w+1)+'in'])}
    else if(P.s===0)talk(['w'+(P.w+1)+'in']);
    else talk(['map']);
  }

  /* ---------- desafíos ---------- */
  function openCh(){
    var st=WORLDS[P.w].stops[P.s];
    ch={k:st[0],d:st[P.v+1],id:sid(P.w,P.s,P.v),wrong:0,n:0};
    renderCh(true);
  }
  function renderCh(speak){
    scr='ch';lock=false;clearT();size();
    var w=world(),TB=Math.max(70,Math.min(96,m()*0.13)),b=TB-20,h='';
    h+='<div class="av-abs" style="'+box(0,0,W,H)+bg(w)+'"></div>';
    h+='<button class="av-rb" data-a="map" style="'+box(14,10,b,b)+'font-size:'+px(b*0.5)+';line-height:'+px(b)+';color:#2b2140">◀︎</button>';
    h+='<div class="av-lion" id="avLion" style="'+box(26+b,4,TB*0.85,TB*0.98)+'">'+lionSVG(false)+'</div>';
    h+='<button class="av-rb" data-a="say" style="'+box(W-14-b,10,b,b)+'">'+pic('🔊',b*0.6,'margin:'+px(b*0.2)+' auto 0')+'</button>';
    var A={x:12,y:TB+6,w:W-24,h:H-TB-18};
    ch.A=A;
    var f={pick:pickHTML,count:countHTML,give:giveHTML,order:orderHTML,mem:memHTML}[ch.k];
    h+=f(A);
    root.innerHTML=h;
    if(speak)later(function(){talk([ch.id])},250);
  }
  function grid(n,A,fill,still){ // posiciones repartidas (con un poco de desorden) dentro de A
    var best=null,c,r,s;
    for(c=1;c<=n;c++){r=Math.ceil(n/c);s=Math.min(A.w/c,A.h/r);if(!best||s>best.s)best={c:c,r:r,s:s}}
    var out=[],cw=A.w/best.c,rh=A.h/best.r,is=best.s*(fill||0.7),order=still?range(n):shuffle(range(best.c*best.r)).slice(0,n),i,k,jx,jy;
    for(i=0;i<n;i++){k=order[i];jx=still?0:(Math.random()-0.5)*(cw-is)*0.6;jy=still?0:(Math.random()-0.5)*(rh-is)*0.6;
      out.push({x:A.x+(k%best.c)*cw+(cw-is)/2+jx,y:A.y+Math.floor(k/best.c)*rh+(rh-is)/2+jy,s:is})}
    return out;
  }
  function row(n,A,max){ // fila (o rejilla 2x2) centrada de n opciones
    var gap=18,s1=Math.min((A.w-gap*(n+1))/n,A.h*0.85,max||260),out=[],i,cols=n,rows=1;
    if(n===4){var s2=Math.min((A.w-gap*3)/2,(A.h-gap*3)/2,max||260);if(s2>s1*1.25){s1=s2;cols=2;rows=2}}
    var tw=cols*s1+(cols-1)*gap,th=rows*s1+(rows-1)*gap;
    for(i=0;i<n;i++)out.push({x:A.x+(A.w-tw)/2+(i%cols)*(s1+gap),y:A.y+(A.h-th)/2+Math.floor(i/cols)*(s1+gap),s:s1});
    return out;
  }

  /* elegir la opción correcta */
  function pickHTML(A){
    var d=ch.d,h='',i,hasTop=!!(d.seq||d.top),T={x:A.x,y:A.y,w:A.w,h:hasTop?A.h*0.4:0},O={x:A.x,y:A.y+T.h,w:A.w,h:A.h-T.h};
    if(!ch.ord)ch.ord=shuffle(range(d.opts.length));
    if(d.seq){
      var k=d.seq.length+1,gap=12,ss=Math.min((T.w-gap*(k+1))/k,T.h*0.8,150),tw=k*ss+(k-1)*gap;
      for(i=0;i<k;i++){
        var x=T.x+(T.w-tw)/2+i*(ss+gap),y=T.y+(T.h-ss)/2;
        h+='<div class="av-opt" '+(i===k-1?'id="avQ" ':'')+'style="'+box(x,y,ss,ss)+(i===k-1?'border:5px dashed rgba(0,0,0,.3);background:rgba(255,255,255,.5) !important;':'')+'">'+
          (i<k-1?art(d.seq[i],ss):'<span class="av-glyph" style="font-size:'+px(ss*0.6)+';line-height:'+px(ss-10)+';color:rgba(0,0,0,.35)">?</span>')+'</div>';
      }
    }else if(d.top){
      var ts=Math.min(T.h*0.9,T.w*0.5,220);
      h+='<div class="av-abs" style="'+box(T.x+(T.w-ts)/2,T.y+(T.h-ts)/2,ts,ts)+'">'+art(d.top,ts)+'</div>';
    }
    var pos=row(d.opts.length,O,hasTop?200:260);
    for(i=0;i<ch.ord.length;i++){var oi=ch.ord[i],p=pos[i];
      h+='<button class="av-opt" data-a="opt" data-i="'+oi+'" id="avO'+oi+'" style="'+box(p.x,p.y,p.s,p.s)+'">'+art(d.opts[oi],p.s)+'</button>'}
    return h;
  }
  function onPick(el){
    var i=+el.getAttribute('data-i'),d=ch.d;
    if(i===0){
      if(d.seq){var q=document.getElementById('avQ');if(q){var s=q.offsetWidth;q.innerHTML=art(d.opts[0],s-10);q.style.border='0'}}
      win(el);
    }else miss(el,document.getElementById('avO0'));
  }
  function miss(el,good){
    addCls(el,'av-nope');ch.wrong++;
    talk([ch.wrong%2?'no1':'no2']);
    if(ch.wrong>=2&&good)later(function(){addCls(good,'av-hint')},900);
  }

  /* ¿cuántos hay? */
  function countHTML(A){
    var d=ch.d,h='',i,top={x:A.x,y:A.y,w:A.w,h:A.h*0.62},bot={x:A.x,y:A.y+A.h*0.64,w:A.w,h:A.h*0.36};
    if(!ch.pos){ch.pos=grid(d.n,top,0.68);ch.nums=shuffle([d.n-1,d.n,d.n+1]);ch.seen=[]}
    for(i=0;i<d.n;i++){var p=ch.pos[i];
      h+='<button class="av-abs" data-a="cnt" data-i="'+i+'" style="'+box(p.x,p.y,p.s,p.s)+'">'+pic(d.e,p.s)+(ch.seen[i]?'<span class="av-badge">'+ch.seen[i]+'</span>':'')+'</button>'}
    var pos=row(3,bot,170);
    for(i=0;i<3;i++){var n=ch.nums[i],q=pos[i];
      h+='<button class="av-opt" data-a="num" data-n="'+n+'" id="avN'+n+'" style="'+box(q.x,q.y,q.s,q.s)+'">'+art(T(String(n)),q.s)+'</button>'}
    return h;
  }
  function onCount(el){
    var i=+el.getAttribute('data-i');if(ch.seen[i])return;
    ch.n++;ch.seen[i]=ch.n;
    var b=document.createElement('span');b.className='av-badge';b.textContent=ch.n;el.appendChild(b);addCls(el,'av-pop');
    talk(['n'+ch.n]);
  }
  function onNum(el){
    var n=+el.getAttribute('data-n');
    if(n===ch.d.n)win(el,['n'+n]);else miss(el,document.getElementById('avN'+ch.d.n));
  }

  /* dar N cosas (contar tocando) */
  function giveHTML(A){
    var d=ch.d,h='',i,M=d.n+(d.n>5?3:2),top={x:A.x,y:A.y,w:A.w,h:A.h*0.56},B={x:A.x,y:A.y+A.h*0.6,w:A.w,h:A.h*0.4};
    if(!ch.pos){ch.pos=grid(M,top,0.62);ch.used=[]}
    var lab=Math.min(B.h*0.75,B.w*0.18),rows=d.n>5?2:1,per=Math.ceil(d.n/rows),sw=B.w-lab-40,ss=Math.min(sw/per*0.86,(B.h-20)/rows*0.86,130),sl=[];
    h+='<div class="av-box" id="avBox" style="'+box(B.x,B.y,B.w,B.h)+'"></div>';
    h+='<div class="av-abs" style="'+box(B.x+14,B.y+(B.h-lab)/2,lab,lab)+'">'+pic(d.tg,lab)+'</div>';
    for(i=0;i<d.n;i++){var r=Math.floor(i/per),c=i%per,inRow=Math.min(per,d.n-r*per),cw=sw/per,
        x=B.x+lab+28+(sw-inRow*cw)/2+c*cw+(cw-ss)/2,y=B.y+(B.h-rows*ss-(rows-1)*12)/2+r*(ss+12);
      sl.push({x:x,y:y,s:ss});h+='<div class="av-slot" style="'+box(x,y,ss,ss)+'"></div>'}
    ch.slots=sl;
    for(i=0;i<M;i++){var p=ch.pos[i],u=ch.used[i];
      var q=u?sl[u-1]:p;
      h+='<button class="av-item" data-a="give" data-i="'+i+'" id="avI'+i+'" style="'+box(q.x,q.y,q.s,q.s)+'">'+pic(d.e,q.s,'width:100%;height:100%;')+'</button>'}
    return h;
  }
  function onGive(el){
    var i=+el.getAttribute('data-i');if(ch.used[i]||ch.n>=ch.d.n)return;
    ch.n++;ch.used[i]=ch.n;var s=ch.slots[ch.n-1];
    el.style.left=px(s.x);el.style.top=px(s.y);el.style.width=px(s.s);el.style.height=px(s.s);
    var e=el.firstChild;if(e){e.style.width='100%';e.style.height='100%';if(!e.style.backgroundImage)e.style.fontSize=px(s.s*0.8),e.style.lineHeight=px(s.s)}
    if(ch.n>=ch.d.n){lock=true;later(function(){win(document.getElementById('avBox'),['n'+ch.n])},500)}
    else talk(['n'+ch.n]);
  }

  /* ordenar de chico a grande */
  function orderHTML(A){
    var d=ch.d,h='',i,k=d.k,sizes=k===3?[0.42,0.7,1]:[0.36,0.55,0.77,1];
    if(!ch.ord){ch.ord=shuffle(range(k));ch.done=[]}
    var gap=16,cell=Math.min((A.w-gap*(k+1))/k,A.h*0.7,260),tw=k*cell+(k-1)*gap;
    for(i=0;i<k;i++){var si=ch.ord[i],s=cell*sizes[si],x=A.x+(A.w-tw)/2+i*(cell+gap)+(cell-s)/2,y=A.y+A.h*0.5+cell/2-s;
      h+='<button class="av-abs" data-a="ord" data-i="'+si+'" style="'+box(x,y,s,s)+'">'+pic(d.e,s)+(ch.done[si]?'<span class="av-badge">'+ch.done[si]+'</span>':'')+'</button>'}
    h+='<div class="av-abs" style="'+box(A.x,A.y+A.h*0.5+cell/2+4,A.w,8)+'border-radius:4px;background:rgba(0,0,0,.15)"></div>';
    return h;
  }
  function onOrder(el){
    var si=+el.getAttribute('data-i');if(ch.done[si])return;
    if(si!==ch.n){addCls(el,'av-nope');ch.wrong++;talk(['no2']);return}
    ch.n++;ch.done[si]=ch.n;
    var b=document.createElement('span');b.className='av-badge';b.textContent=ch.n;el.appendChild(b);addCls(el,'av-pop');
    if(ch.n>=ch.d.k)win(el,['n'+ch.n]);else talk(['n'+ch.n]);
  }

  /* memoria */
  function memHTML(A){
    var d=ch.d,h='',i,n=d.pairs.length*2;
    if(!ch.cards){var c=[];for(i=0;i<d.pairs.length;i++){c.push(i);c.push(i)}ch.cards=shuffle(c);ch.open=[];ch.got=[]}
    var pos=grid(n,A,0.86,true),w=world();
    for(i=0;i<n;i++){var p=pos[i],shown=ch.got[i]||ch.open.indexOf(i)>=0;
      h+='<button class="av-card'+(ch.got[i]?' got':shown?' open':'')+'" data-a="card" data-i="'+i+'" id="avC'+i+'" style="'+box(p.x,p.y,p.s,p.s)+'background:'+w.acc+';font-size:'+px(p.s*0.45)+';line-height:'+px(p.s)+'">'+
        (shown?pic(d.pairs[ch.cards[i]],p.s*0.72,'margin:'+px(p.s*0.14)+' auto 0'):'?')+'</button>'}
    ch.cpos=pos;
    return h;
  }
  function cardFace(i,show){
    var el=document.getElementById('avC'+i),p=ch.cpos[i];if(!el)return;
    el.innerHTML=show?pic(ch.d.pairs[ch.cards[i]],p.s*0.72,'margin:'+px(p.s*0.14)+' auto 0'):'?';
    if(show)el.className='av-card open';else el.className='av-card';
    addCls(el,'av-pop');
  }
  function onCard(el){
    var i=+el.getAttribute('data-i');
    if(ch.got[i]||ch.open.indexOf(i)>=0||ch.open.length>=2)return;
    ch.open.push(i);cardFace(i,true);
    if(ch.open.length<2)return;
    var a=ch.open[0],b=ch.open[1];
    if(ch.cards[a]===ch.cards[b]){
      ch.got[a]=ch.got[b]=true;ch.open=[];
      later(function(){var x=document.getElementById('avC'+a),y=document.getElementById('avC'+b);if(x)x.className='av-card got';if(y)y.className='av-card got';sparks(y)},250);
      var all=0;for(var k=0;k<ch.cards.length;k++)if(ch.got[k])all++;
      if(all===ch.cards.length){lock=true;later(function(){win(document.getElementById('avC'+b))},700)}
    }else later(function(){cardFace(a,false);cardFace(b,false);ch.open=[]},1100);
  }

  /* ---------- ganar y avanzar ---------- */
  function win(el,pre){
    lock=true;addCls(el,'av-pop');sparks(el);jump();
    var ok='ok'+(1+Math.floor(Math.random()*3));
    talk((pre||[]).concat([ok]),function(){later(advance,350)});
  }
  function advance(){
    P.s++;save();
    renderMap();jump();
    if(P.s<5)return;
    lock=true;
    later(function(){
      talk(P.w===3?[]:['w'+(P.w+1)+'out'],function(){
        moveLion(6,function(){
          P.w++;P.s=0;save();
          if(P.w>=4)return renderEnd();
          renderMap();talk(['w'+(P.w+1)+'in']);
        });
      });
    },500);
  }
  function renderEnd(){
    scr='end';lock=false;clearT();size();
    var h='',LS=m()*0.42,i;
    h+='<div class="av-abs" style="'+box(0,0,W,H)+'background:#1b1f4b;background:-webkit-linear-gradient(top,#0b0f33,#3a3f8f);background:linear-gradient(to bottom,#0b0f33,#3a3f8f)"></div>';
    for(i=0;i<26;i++){var s=3+Math.random()*5;h+='<div class="av-dot" style="'+box(Math.random()*W,Math.random()*H*0.55,s,s)+'background:#fff;opacity:'+(0.4+Math.random()*0.6).toFixed(2)+'"></div>'}
    h+='<div class="av-lion" id="avLion" style="'+box(W/2-LS/2,H*0.86-LS*1.1,LS,LS*1.15)+'">'+lionSVG(false)+'</div>';
    var ss=LS*0.35;
    h+='<div class="av-abs av-fly" id="avStar" style="'+box(W/2+LS*0.3,H*0.86-LS*0.45,ss,ss)+'"><svg viewBox="0 0 100 100" width="100%" height="100%">'+starPath(50,50,44,'#ffd60a','#f4a100')+'</svg></div>';
    var b=Math.max(56,Math.min(72,m()*0.1));
    h+='<button class="av-rb" data-a="home" style="'+box(14,14,b,b)+'">'+pic('🏠',b*0.6,'margin:'+px(b*0.2)+' auto 0')+'</button>';
    h+='<button class="av-big" data-a="again" id="avAgain" style="display:none;'+box(W/2-150,H*0.18,300,84)+'font-size:34px;line-height:84px">¡Otra vez!</button>';
    root.innerHTML=h;
    later(function(){var st=document.getElementById('avStar');if(!st)return;var t='translate(0,'+px(-(H*0.86-LS*0.45-H*0.08))+') scale(.5) rotate(360deg)';st.style.webkitTransform=t;st.style.transform=t},900);
    later(jump,600);
    talk(['w4out','fin'],function(){
      var a=document.getElementById('avAgain');if(a)a.style.display='block';
      talk(['again']);
    });
  }

  /* ---------- toques ---------- */
  root.onclick=function(e){
    var el=closest(e.target,root);if(!el)return;
    var a=el.getAttribute('data-a');
    if(a==='home'){hush();clearT();if(o.exit)o.exit();return}
    if(scr==='map'){
      if(a==='lion'){jump();talk(['map']);return}
      if(a==='stop'&&!lock){
        var i=+el.getAttribute('data-i');
        if(i!==P.s){addCls(document.querySelector('.av-stop.next'),'av-hint');talk(['map']);return}
        lock=true;hush();moveLion(i+1,openCh);
      }
      return;
    }
    if(scr==='end'){if(a==='again'){P={w:0,s:0,v:1-P.v,fresh:false};save();renderMap();talk(['w1in'])}return}
    if(scr!=='ch')return;
    if(a==='map'){hush();renderMap();return}
    if(a==='say'){talk([ch.id]);return}
    if(lock)return;
    if(a==='opt')onPick(el);
    else if(a==='cnt')onCount(el);
    else if(a==='num')onNum(el);
    else if(a==='give')onGive(el);
    else if(a==='ord')onOrder(el);
    else if(a==='card')onCard(el);
  };
  var rz=null;
  function onResize(){clearTimeout(rz);rz=setTimeout(function(){
    if(!root.parentNode)return;
    var ow=W,oh=H;size();if(ow===W&&oh===H)return;
    if(scr==='map'&&!lock)renderMap();else if(scr==='ch'&&!lock){var keep=ch;ch.pos=null;ch.slots=null;ch.n=0;ch.used=[];ch.seen=[];ch.done=[];ch.ord=keep.k==='pick'?keep.ord:null;renderCh(false)}else if(scr==='end')renderEnd();
  },250)}
  window.addEventListener('resize',onResize);
  window.addEventListener('orientationchange',onResize);

  if(P.w>=4)P={w:0,s:0,v:1-P.v,fresh:false};
  enterMap();
  return {
    stop:function(){hush();clearT();window.removeEventListener('resize',onResize);window.removeEventListener('orientationchange',onResize);if(root.parentNode)root.parentNode.removeChild(root)},
    reset:function(){P={w:0,s:0,v:0,fresh:true};save()}
  };
}

window.Aventura={start:start,PH:PH,GROUPS:GROUPS,EMOJIS:EMOJIS,lionSVG:lionSVG,WORLDS:WORLDS};
})();
