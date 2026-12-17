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
  map:'Elige un mundo para jugar.',
  lock:'Ese mundo todavía está cerrado. Primero termina el anterior.',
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
var GROUPS=[{id:'avh',n:'Aventura · Historia',e:'🦁',ids:['intro','w1in','w1out','w2in','w2out','w3in','w3out','w4in','w4out','fin','again','map','lock']}];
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
var UI=['🏠','🔊','⭐','🔒','🌴','🌊','🦇','⛰️'];
var EMOJIS=(function(){
  var out=[],add=function(e){if(e&&out.indexOf(e)<0)out.push(e)};
  function walk(x){
    var k;
    if(!x||typeof x!=='object')return;
    if(x.e)add(x.e);if(x.tg)add(x.tg);
    if(x.pairs)for(k=0;k<x.pairs.length;k++)add(x.pairs[k]);
    for(k in x)if(x.hasOwnProperty(k)&&typeof x[k]==='object')walk(x[k]);
  }
  var w,i;for(w=0;w<WORLDS.length;w++)walk(WORLDS[w].stops);
  for(i=0;i<UI.length;i++)add(UI[i]);
  return out;
})();

/* ---------- estilo de cada mundo ---------- */
var WS=[
  {ic:'🌴',from:'#6FCB86',to:'#2E9B4F',sub:'Plátanos, flores y sonidos'},
  {ic:'🌊',from:'#4FB6E8',to:'#1E92C9',sub:'Piedras, peces y botes'},
  {ic:'🦇',from:'#8E7CF0',to:'#5B44C0',sub:'Letras, formas y tesoros'},
  {ic:'⛰️',from:'#FF9F45',to:'#F2603E',sub:'Contar, ordenar y subir'}
];
var RAIN=['#E8533F','#1E92C9','#2E9B4F','#7E57C2','#E8862B','#D9498C'];
var HEAD='"Baloo 2","Arial Rounded MT Bold","Trebuchet MS",sans-serif';
var BODY='"Nunito","Avenir Next","Helvetica Neue",Helvetica,sans-serif';

/* ---------- dibujos ---------- */
/* León León: expr = 'feliz' | 'wow' | 'fiesta'; full = cuerpo entero */
function lionSVG(star,expr,full){
  expr=expr||'feliz';
  var i,a,x,y,out='',inner='',H=full?290:200;
  for(i=0;i<18;i++){a=i/18*Math.PI*2;x=100+Math.cos(a)*64;y=98+Math.sin(a)*60;
    out+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="24" ry="31" fill="#C4561C" transform="rotate('+(a*180/Math.PI+90).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>'}
  for(i=0;i<18;i++){a=(i+0.5)/18*Math.PI*2;x=100+Math.cos(a)*52;y=100+Math.sin(a)*49;
    inner+='<ellipse cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" rx="20" ry="25" fill="url(#llM)" transform="rotate('+(a*180/Math.PI+90).toFixed(1)+' '+x.toFixed(1)+' '+y.toFixed(1)+')"/>'}
  var eyes;
  if(expr==='fiesta')eyes='<path d="M66 99 Q78 85 90 99 M110 99 Q122 85 134 99" stroke="#2B1D18" stroke-width="6" fill="none" stroke-linecap="round"/>';
  else{var ry=expr==='wow'?14:12;
    eyes='<ellipse cx="78" cy="96" rx="10" ry="'+ry+'" fill="#2B1D18"/><ellipse cx="122" cy="96" rx="10" ry="'+ry+'" fill="#2B1D18"/>'+
      '<circle cx="81.5" cy="90" r="4" fill="#fff"/><circle cx="125.5" cy="90" r="4" fill="#fff"/><circle cx="75" cy="101" r="2" fill="#fff"/><circle cx="119" cy="101" r="2" fill="#fff"/>'}
  var brows=expr==='wow'?'<path d="M64 74 Q76 64 88 72 M112 72 Q124 64 136 74" stroke="#9A4F1E" stroke-width="5" fill="none" stroke-linecap="round"/>'
    :'<path d="M66 79 Q77 73 88 78 M112 78 Q123 73 134 79" stroke="#9A4F1E" stroke-width="5" fill="none" stroke-linecap="round"/>';
  var mouth=expr==='fiesta'?'<path d="M84 131 Q100 158 116 131 Z" fill="#7A2E2E" stroke="#5A2E1F" stroke-width="3" stroke-linejoin="round"/><ellipse cx="100" cy="143" rx="8" ry="5.5" fill="#FF7A8A"/>'
    :expr==='wow'?'<ellipse cx="100" cy="138" rx="7" ry="9" fill="#7A2E2E"/>'
    :'<path d="M100 121 L100 128 M88 129 Q94 137 100 129 Q106 137 112 129" stroke="#5A2E1F" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  var head='<g class="av-lhead">'+out+inner+
    '<circle cx="50" cy="46" r="20" fill="#F6B13F"/><circle cx="50" cy="46" r="11" fill="#F3A06F"/>'+
    '<circle cx="150" cy="46" r="20" fill="#F6B13F"/><circle cx="150" cy="46" r="11" fill="#F3A06F"/>'+
    '<ellipse cx="100" cy="104" rx="57" ry="53" fill="url(#llF)"/>'+brows+eyes+
    '<ellipse cx="60" cy="119" rx="12" ry="7.5" fill="#FF8C7A" opacity=".55"/><ellipse cx="140" cy="119" rx="12" ry="7.5" fill="#FF8C7A" opacity=".55"/>'+
    '<circle cx="88" cy="124" r="17" fill="#FFF3D6"/><circle cx="112" cy="124" r="17" fill="#FFF3D6"/>'+
    '<circle cx="84" cy="124" r="1.8" fill="#C98A3A"/><circle cx="80" cy="129" r="1.8" fill="#C98A3A"/><circle cx="116" cy="124" r="1.8" fill="#C98A3A"/><circle cx="120" cy="129" r="1.8" fill="#C98A3A"/>'+
    mouth+
    '<path d="M87 108 Q100 101 113 108 Q107 120 100 121 Q93 120 87 108 Z" fill="#5A2E1F"/><ellipse cx="96" cy="108" rx="4" ry="2.2" fill="#fff" opacity=".5"/>'+
    '</g>';
  var body='';
  if(full){
    var arms=expr==='fiesta'
      ?'<ellipse cx="46" cy="168" rx="14" ry="32" fill="#F6B13F" transform="rotate(-38 46 168)"/><circle cx="30" cy="144" r="15" fill="#FFD27A"/>'+
       '<ellipse cx="154" cy="168" rx="14" ry="32" fill="#F6B13F" transform="rotate(38 154 168)"/><circle cx="170" cy="144" r="15" fill="#FFD27A"/>'
      :'<ellipse cx="56" cy="222" rx="14" ry="30" fill="#F6B13F" transform="rotate(14 56 222)"/><circle cx="52" cy="248" r="14" fill="#FFD27A"/>'+
       '<ellipse cx="144" cy="222" rx="14" ry="30" fill="#F6B13F" transform="rotate(-14 144 222)"/><circle cx="148" cy="248" r="14" fill="#FFD27A"/>';
    body='<path d="M146 250 C190 258 198 214 176 202" stroke="#F0A93A" stroke-width="11" fill="none" stroke-linecap="round"/>'+
      '<ellipse cx="176" cy="196" rx="13" ry="15" fill="#C4561C"/>'+
      '<ellipse cx="100" cy="222" rx="52" ry="52" fill="url(#llF)"/><ellipse cx="100" cy="232" rx="31" ry="33" fill="#FFF3D6"/>'+
      '<ellipse cx="74" cy="276" rx="22" ry="13" fill="#F6B13F"/><ellipse cx="126" cy="276" rx="22" ry="13" fill="#F6B13F"/>'+
      '<path d="M66 278 L66 270 M74 279 L74 270 M82 278 L82 270 M118 278 L118 270 M126 279 L126 270 M134 278 L134 270" stroke="#C98A3A" stroke-width="2.5" stroke-linecap="round"/>'+arms;
  }
  var st=star?'<g class="av-lstar">'+starPath(full?170:168,full?(expr==='fiesta'?112:236):168,full?24:22,'#FFD23F','#F4A100')+'</g>':'';
  return '<svg viewBox="0 0 200 '+H+'" width="100%" height="100%"><defs>'+
    '<radialGradient id="llM" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#F7A645"/><stop offset="1" stop-color="#D9661F"/></radialGradient>'+
    '<radialGradient id="llF" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#FFE7A6"/><stop offset="1" stop-color="#F5AE3C"/></radialGradient>'+
    '</defs>'+body+head+st+'</svg>';
}
function starPts(cx,cy,r){var p=[],i,a,rr;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;rr=i%2?r*0.47:r;p.push((cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1))}return p.join(' ')}
function starPath(cx,cy,r,fill,stroke){return '<polygon points="'+starPts(cx,cy,r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(r/7).toFixed(1)+'" stroke-linejoin="round"/>'}
function starSVG(on){return '<svg viewBox="0 0 100 100" width="100%" height="100%">'+starPath(50,52,44,on?'#FFD23F':'#E9DFCF',on?'#F4A100':'#D8CCB8')+'</svg>'}
function shapeSVG(f,c){
  var fill=COL[c]||c,st=DARK[c]||'#333',a=' fill="'+fill+'" stroke="'+st+'" stroke-width="6" stroke-linejoin="round"',body;
  if(f==='circulo')body='<circle cx="50" cy="50" r="40"'+a+'/>';
  else if(f==='cuadrado')body='<rect x="12" y="12" width="76" height="76" rx="8"'+a+'/>';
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
'.av{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;color:#2B2140;font-family:'+BODY+';background:#FFF3E0;background:linear-gradient(180deg,#FFF8EC 0%,#FFEBCF 100%);-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0)}',
'.av *{box-sizing:border-box}',
'.av-abs{position:absolute}',
'.av-e{display:block;background-position:center;background-repeat:no-repeat;background-size:contain;text-align:center;font-style:normal;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;pointer-events:none}',
'.av button{font:inherit;color:inherit;border:0;padding:0;margin:0;background:none;cursor:pointer;-webkit-appearance:none;outline:none}',
'.av-h{font-family:'+HEAD+';font-weight:800;line-height:1.05}',
'.av-pill{position:absolute;background:#fff !important;border-radius:999px;box-shadow:0 3px 10px rgba(140,90,20,.14);font-weight:800;white-space:nowrap;text-align:center}',
'.av-pill .av-e{display:inline-block;vertical-align:middle;margin-top:-4px}',
'.av-wc{position:absolute;border-radius:28px;color:#fff;box-shadow:0 10px 22px rgba(120,70,10,.18);text-align:left;overflow:hidden}',
'.av-wc:active{-webkit-transform:scale(.98);transform:scale(.98)}',
'.av-wc.locked{background:#EDE4D6 !important;color:#A39580;box-shadow:none}',
'.av-ic{position:absolute;border-radius:22px;background:rgba(255,255,255,.26)}',
'.av-wc.locked .av-ic{background:rgba(255,255,255,.6)}',
'.av-card{position:absolute;background:#fff;border-radius:34px;box-shadow:0 12px 34px rgba(150,100,30,.14)}',
'.av-bub{position:absolute;background:#FFF6E6;border-radius:26px}',
'.av-tile{position:absolute;border-radius:26px;background:#F7F0E4 !important;border:4px solid #F7F0E4 !important;box-shadow:0 4px 0 #E8DCC6;text-align:center}',
'.av-tile:active{-webkit-transform:translateY(3px);transform:translateY(3px);box-shadow:0 1px 0 #E8DCC6}',
'.av-tile.ok{background:#E2F6E4 !important;border-color:#55BE66 !important;box-shadow:0 4px 0 #9ED9A8}',
'.av-tile.bad{background:#FDE6E6 !important;border-color:#E5707A !important;box-shadow:0 4px 0 #F2B0B6}',
'.av-mark{position:absolute;right:-12px;top:-12px;width:40px;height:40px;line-height:40px;border-radius:20px;color:#fff;font-weight:900;font-size:24px;text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.2);pointer-events:none;font-family:'+BODY+'}',
'.av-glyph{display:block;font-family:'+HEAD+';font-weight:800;text-align:center;pointer-events:none}',
'.av-box{position:absolute;border-radius:28px;background:#F7F0E4}',
'.av-slot{position:absolute;border-radius:50%;border:4px dashed #D9CBB2}',
'.av-item{position:absolute;-webkit-transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s;transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s}',
'.av-badge{position:absolute;right:-8px;top:-8px;width:36px;height:36px;line-height:36px;border-radius:18px;background:#1E92C9;color:#fff;font-weight:900;font-size:21px;text-align:center;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.2);font-family:'+HEAD+'}',
'.av-mc{position:absolute;border-radius:22px;box-shadow:0 5px 0 rgba(0,0,0,.18);text-align:center;color:#fff;font-family:'+HEAD+';font-weight:800}',
'.av-mc.open{background:#fff !important;box-shadow:0 5px 0 #E8DCC6;border:4px solid #F0E6D4}',
'.av-mc.got{background:#E2F6E4 !important;border:4px solid #55BE66;box-shadow:0 5px 0 #9ED9A8}',
'.av-bar{position:absolute;border-radius:999px;background:#EFE3CF;overflow:hidden}',
'.av-bar i{position:absolute;left:0;top:0;bottom:0;border-radius:999px;-webkit-transition:width .6s;transition:width .6s}',
'.av-next{position:absolute;border-radius:24px;color:#fff;font-family:'+HEAD+';font-weight:800;text-align:center;background:#1E92C9 !important;background:linear-gradient(135deg,#4FB6E8,#1E92C9) !important;box-shadow:0 7px 0 #136A93}',
'.av-next:active{-webkit-transform:translateY(5px);transform:translateY(5px);box-shadow:0 2px 0 #136A93}',
'.av-next.orange{background:#F2603E !important;background:linear-gradient(135deg,#FFB347,#F2603E) !important;box-shadow:0 7px 0 #B8401F}',
'.av-pop{-webkit-animation:avpop .6s;animation:avpop .6s}',
'.av-nope{-webkit-animation:avnope .5s;animation:avnope .5s}',
'.av-hint{-webkit-animation:avpulse 1s 3;animation:avpulse 1s 3}',
'.av-pulse{-webkit-animation:avpulse 1.3s infinite;animation:avpulse 1.3s infinite}',
'.av-float{-webkit-animation:avfloat 2.6s ease-in-out infinite;animation:avfloat 2.6s ease-in-out infinite}',
'.av-jump{-webkit-animation:avjump .8s;animation:avjump .8s}',
'.av-conf{position:absolute;top:-30px;width:12px;height:18px;border-radius:3px;pointer-events:none;z-index:20;-webkit-transition:-webkit-transform 2.2s cubic-bezier(.2,.6,.4,1),opacity 2.2s;transition:transform 2.2s cubic-bezier(.2,.6,.4,1),opacity 2.2s}',
'.av-rise{-webkit-transition:-webkit-transform 3s ease-in-out;transition:transform 3s ease-in-out}',
'@-webkit-keyframes avpulse{50%{-webkit-transform:scale(1.07)}}@keyframes avpulse{50%{transform:scale(1.07)}}',
'@-webkit-keyframes avfloat{50%{-webkit-transform:translateY(-6px)}}@keyframes avfloat{50%{transform:translateY(-6px)}}',
'@-webkit-keyframes avjump{35%{-webkit-transform:translateY(-22%) rotate(-5deg)}65%{-webkit-transform:translateY(0) rotate(4deg)}82%{-webkit-transform:translateY(-6%)}}@keyframes avjump{35%{transform:translateY(-22%) rotate(-5deg)}65%{transform:translateY(0) rotate(4deg)}82%{transform:translateY(-6%)}}',
'@-webkit-keyframes avpop{30%{-webkit-transform:scale(1.1) rotate(-3deg)}60%{-webkit-transform:scale(.96) rotate(2deg)}}@keyframes avpop{30%{transform:scale(1.1) rotate(-3deg)}60%{transform:scale(.96) rotate(2deg)}}',
'@-webkit-keyframes avnope{20%,60%{-webkit-transform:translateX(-10px)}40%,80%{-webkit-transform:translateX(10px)}}@keyframes avnope{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}'
].join('\n');
var cssDone=false;
function addCSS(){if(cssDone)return;cssDone=true;var s=document.createElement('style');s.appendChild(document.createTextNode(CSS));document.getElementsByTagName('head')[0].appendChild(s)}

/* ---------- utilidades ---------- */
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function range(n){var a=[];for(var i=0;i<n;i++)a.push(i);return a}
function px(v){return Math.round(v)+'px'}
function box(x,y,w,h){return 'left:'+px(x)+';top:'+px(y)+';width:'+px(w)+';height:'+px(h)+';'}
function grad(a,b){return 'background:'+b+';background:linear-gradient(135deg,'+a+','+b+');'}
function closest(el,root){while(el&&el!==root){if(el.getAttribute&&el.getAttribute('data-a'))return el;el=el.parentNode}return null}
function addCls(el,c){if(!el)return;rmCls(el,c);void el.offsetWidth;el.className+=' '+c}
function rmCls(el,c){if(el)el.className=(' '+el.className+' ').replace(' '+c+' ',' ').replace(/^\s+|\s+$/g,'')}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function rainbow(t){var w=String(t).split(' '),o=[],i;for(i=0;i<w.length;i++)o.push('<span style="color:'+RAIN[i%RAIN.length]+'">'+esc(w[i])+'</span>');return o.join(' ')}

/* ---------- el juego ---------- */
function start(o){
  addCSS();
  var R=o.root,W=0,H=0,P=null,tok=0,scr='',lock=false,tmr=[],ch=null,cw=0;
  var root=document.createElement('div');root.className='av';R.innerHTML='';R.appendChild(root);

  function load(){
    var p=null;try{p=o.load&&o.load()}catch(e){}
    if(!p||typeof p!=='object')p={};
    var q={done:[0,0,0,0],v:[0,0,0,0],st:+p.st||0,fresh:p.fresh!==false&&!p.done&&!(p.w>0||p.s>0)};
    if(p.done&&p.done.length===4){for(var i=0;i<4;i++){q.done[i]=Math.max(0,Math.min(5,p.done[i]|0));q.v[i]=p.v&&p.v[i]?1:0}}
    else if(p.w>=0){for(i=0;i<4;i++)q.done[i]=i<p.w?5:i===p.w?(p.s|0):0}
    return q;
  }
  function save(){try{o.save&&o.save({done:P.done,v:P.v,st:P.st,fresh:!!P.fresh})}catch(e){}}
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
    var inner=d.s?s*d.s:s*0.86;
    if(d.e)return '<span style="display:block;position:absolute;'+box((s-inner)/2,(s-inner)/2,inner,inner)+'">'+pic(d.e,inner)+'</span>';
    if(d.t)return '<span class="av-glyph" style="font-size:'+px(s*0.66)+';line-height:'+px(s)+';color:'+RAIN[(d.t.charCodeAt(0)+1)%RAIN.length]+'">'+d.t+'</span>';
    var svg=d.sh?shapeSVG(d.sh,d.c):d.fl?flowerSVG(d.fl):d.bo?boatSVG(d.bo):'';
    return '<span style="display:block;position:absolute;'+box(s*0.1,s*0.1,s*0.8,s*0.8)+'">'+svg+'</span>';
  }
  function confetti(n){
    var cols=['#FFC145','#E8533F','#4FB6E8','#6FCB86','#D9498C','#8E7CF0'],i;
    for(i=0;i<(n||36);i++)(function(i){
      var c=document.createElement('div');c.className='av-conf';
      c.style.left=px(Math.random()*W);c.style.background=cols[i%cols.length];
      root.appendChild(c);
      var dx=Math.round((Math.random()-0.5)*160),dy=Math.round(H*(0.75+Math.random()*0.4)),r=Math.round(Math.random()*720-360);
      setTimeout(function(){var t='translate('+dx+'px,'+dy+'px) rotate('+r+'deg)';c.style.webkitTransform=t;c.style.transform=t;c.style.opacity='0.2'},30+Math.random()*250);
      setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},2700);
    })(i);
  }
  function size(){W=root.clientWidth||R.clientWidth||window.innerWidth;H=root.clientHeight||R.clientHeight||window.innerHeight}
  function m(){return Math.min(W,H)}
  function unlocked(i){return i===0||P.done[i-1]>=5}

  /* barra de arriba: botón izquierdo + estrellas */
  function topBar(leftA,leftTxt,leftIcon){
    var hb=Math.max(46,Math.min(58,H*0.07)),fs=Math.round(hb*0.36),h='';
    var lw=leftTxt.length*fs*0.62+hb*0.9+30;
    h+='<button class="av-pill" data-a="'+leftA+'" style="'+box(14,12,lw,hb)+'font-size:'+px(fs)+';line-height:'+px(hb)+'">'+(leftIcon?pic(leftIcon,fs*1.35,'margin-right:6px'):'◀︎ ')+leftTxt+'</button>';
    var sw=fs*4.2+hb*0.6;
    h+='<div class="av-pill" style="'+box(W-14-sw,12,sw,hb)+'font-size:'+px(fs*1.05)+';line-height:'+px(hb)+'">'+pic('⭐',fs*1.4,'margin-right:6px')+'<span id="avSt">'+P.st+'</span></div>';
    return {h:h,b:12+hb};
  }

  /* ---------- lista de mundos ---------- */
  function renderWorlds(){
    scr='worlds';lock=false;clearT();size();
    var t=topBar('home','Inicio','🏠'),h=t.h,y=t.b+10;
    var land=W>H*1.1,L=Math.min(land?H*0.2:H*0.16,150),tf=Math.min(54,W*0.075,H*0.065),sf=Math.max(15,Math.min(20,tf*0.4));
    h+='<div class="av-abs av-float" style="'+box(W/2-L*0.55,y,L*1.1,L)+'">'+lionSVG(true,'feliz')+'</div>';
    y+=L+6;
    h+='<div class="av-abs av-h" style="left:0;right:0;top:'+px(y)+';text-align:center;font-size:'+px(tf)+'">La aventura de León León</div>';
    y+=tf*1.15;
    h+='<div class="av-abs" style="left:16px;right:16px;top:'+px(y)+';text-align:center;font-size:'+px(sf)+';color:#8A6A45;font-weight:700">Ayuda a León León a devolver la estrellita al cielo</div>';
    y+=sf*1.4+16;
    var cols=land?2:1,CW=Math.min(W-32,cols===2?980:640),gap=16,cwid=(CW-(cols-1)*gap)/cols,rows=4/cols,
        chh=Math.min(land?150:116,(H-y-16-(rows-1)*gap)/rows),x0=(W-CW)/2,i;
    for(i=0;i<4;i++){
      var w=WORLDS[i],s=WS[i],cx=x0+(i%cols)*(cwid+gap),cy=y+Math.floor(i/cols)*(chh+gap),op=unlocked(i),ic=Math.min(chh-26,90),
          ft=Math.min(34,chh*0.3,cwid*0.075),fsb=Math.max(13,Math.min(18,ft*0.55));
      h+='<button class="av-wc'+(op?'':' locked')+'" data-a="world" data-i="'+i+'" style="'+box(cx,cy,cwid,chh)+(op?grad(s.from,s.to):'')+'">'+
        '<span class="av-ic" style="'+box(14,(chh-ic)/2,ic,ic)+'">'+pic(op?s.ic:'🔒',ic*0.66,'margin:'+px(ic*0.17)+' auto 0')+'</span>'+
        '<span class="av-abs av-h" style="left:'+px(ic+30)+';top:'+px(chh/2-ft*1.05)+';font-size:'+px(ft)+'">'+w.n+'</span>'+
        '<span class="av-abs" style="left:'+px(ic+30)+';right:12px;top:'+px(chh/2+ft*0.12)+';font-size:'+px(fsb)+';font-weight:700;opacity:.92;white-space:nowrap;overflow:hidden">'+(op?s.sub:'Termina '+WORLDS[i-1].n.toLowerCase()+' primero')+'</span>';
      if(op){var ss=Math.min(26,chh*0.2),k;h+='<span class="av-abs" style="right:14px;top:12px;width:'+px(ss*5+8)+';height:'+px(ss)+'">';
        for(k=0;k<5;k++)h+='<span style="display:inline-block;width:'+px(ss)+';height:'+px(ss)+'">'+starSVG(k<P.done[i])+'</span>';h+='</span>'}
      h+='</button>';
    }
    root.innerHTML=h;
  }
  function enterWorlds(){
    renderWorlds();
    if(P.fresh){P.fresh=false;save();talk(['intro','map'])}else talk(['map']);
  }

  /* ---------- jugar un mundo ---------- */
  var cur=0;
  function openWorld(i){
    cur=i;
    if(P.done[i]>=5){P.done[i]=0;P.v[i]=1-P.v[i];save()}
    var first=P.done[i]===0;
    openCh(first?['w'+(i+1)+'in']:[]);
  }
  function openCh(pre){
    var s=P.done[cur],st=WORLDS[cur].stops[s];
    ch={k:st[0],d:st[st.length>2?P.v[cur]+1:1],id:sid(cur,s,P.v[cur]),wrong:0,n:0,solved:false};
    renderPlay();
    later(function(){talk((pre||[]).concat([ch.id]))},300);
  }
  function renderPlay(){
    scr='play';lock=ch.solved;clearT();size();
    var s=WS[cur],w=WORLDS[cur],t=topBar('worlds','Mundos'),h=t.h,y=t.b+12;
    var CW=Math.min(W-24,1000),x0=(W-CW)/2,fs=Math.max(15,Math.min(20,H*0.026));
    h+='<div class="av-abs" style="left:'+px(x0+4)+';top:'+px(y)+';font-size:'+px(fs)+';font-weight:800;line-height:'+px(fs*1.5)+'">'+pic(s.ic,fs*1.4,'display:inline-block;vertical-align:middle;margin:-4px 6px 0 0')+w.n+'</div>';
    h+='<div class="av-abs" style="right:'+px(x0+4)+';top:'+px(y)+';font-size:'+px(fs)+';font-weight:800;line-height:'+px(fs*1.5)+';color:#8A6A45">'+(Math.min(5,P.done[cur]+(ch.solved?0:1)))+' / 5</div>';
    y+=fs*1.5+8;
    var pr=(P.done[cur])/5*100;
    h+='<div class="av-bar" style="'+box(x0,y,CW,12)+'"><i id="avBar" style="width:'+pr+'%;'+grad(s.from,s.to)+'"></i></div>';
    y+=24;
    var nh=Math.max(58,Math.min(74,H*0.085)),cardH=H-y-nh-30,card={x:x0,y:y,w:CW,h:cardH};
    h+='<div class="av-card" style="'+box(card.x,card.y,card.w,card.h)+'"></div>';
    /* león + globo con la instrucción */
    var narrow=W<640,bandH=narrow?Math.min(cardH*0.32,175):Math.min(cardH*0.24,130),L=narrow?Math.min(bandH*0.62,86):bandH*0.95,bx=card.x+14+L+8,bw=card.w-28-L-8,txt=PH[ch.id]||'';
    var ph=Math.max(38,Math.min(46,bandH*0.34)),pw=narrow?Math.min(140,bw-24):Math.min(150,bw*0.32),pfs=Math.round(ph*0.38);
    var tw=narrow?bw-28:bw-pw-44,th=narrow?bandH-6-ph-30:bandH-34;
    var tf=Math.max(15,Math.min(34,Math.sqrt(tw*th/(txt.length*0.62+1))*0.92));
    h+='<div class="av-abs" id="avLion" style="'+box(card.x+12,card.y+12,L,L)+'">'+lionSVG(false,ch.solved?'fiesta':'feliz')+'</div>';
    h+='<div class="av-bub" style="'+box(bx,card.y+14,bw,bandH-6)+'"></div>';
    h+='<div class="av-abs av-h" style="left:'+px(bx+14)+';width:'+px(tw)+';top:'+px(card.y+24)+';font-size:'+px(tf)+';line-height:1.12">'+rainbow(txt)+'</div>';
    h+='<button class="av-pill" data-a="say" style="'+(narrow?box(bx+bw-pw-10,card.y+14+bandH-6-ph-10,pw,ph):box(bx+bw-pw-12,card.y+14+(bandH-6-ph)/2,pw,ph))+'font-size:'+px(pfs)+';line-height:'+px(ph)+';color:#C46B12;background:#FFE8C7 !important;box-shadow:none">'+pic('🔊',pfs*1.4,'display:inline-block;vertical-align:middle;margin:-3px 6px 0 0')+'Escuchar</button>';
    var A={x:card.x+16,y:card.y+bandH+18,w:card.w-32,h:cardH-bandH-30};
    ch.A=A;
    var f={pick:pickHTML,count:countHTML,give:giveHTML,order:orderHTML,mem:memHTML}[ch.k];
    h+=f(A);
    var nw=Math.min(340,W*0.6);
    h+='<button class="av-next av-pulse" data-a="next" id="avNext" style="'+box((W-nw)/2,H-nh-18,nw,nh)+'font-size:'+px(nh*0.42)+';line-height:'+px(nh)+';'+(ch.solved?'':'display:none')+'">Siguiente ➜</button>';
    root.innerHTML=h;
  }
  function grid(n,A,fill,still){
    var best=null,c,r,s;
    for(c=1;c<=n;c++){r=Math.ceil(n/c);s=Math.min(A.w/c,A.h/r);if(!best||s>best.s)best={c:c,r:r,s:s}}
    var out=[],cw=A.w/best.c,rh=A.h/best.r,is=best.s*(fill||0.7),order=still?range(n):shuffle(range(best.c*best.r)).slice(0,n),i,k,jx,jy;
    for(i=0;i<n;i++){k=order[i];jx=still?0:(Math.random()-0.5)*(cw-is)*0.6;jy=still?0:(Math.random()-0.5)*(rh-is)*0.6;
      out.push({x:A.x+(k%best.c)*cw+(cw-is)/2+jx,y:A.y+Math.floor(k/best.c)*rh+(rh-is)/2+jy,s:is})}
    return out;
  }
  function row(n,A,max){
    var gap=20,s1=Math.min((A.w-gap*(n+1))/n,A.h*0.86,max||250),out=[],i,cols=n,rows=1;
    if(n===4){var s2=Math.min((A.w-gap*3)/2,(A.h-gap*3)/2,max||250);if(s2>s1*1.25){s1=s2;cols=2;rows=2}}
    var tw=cols*s1+(cols-1)*gap,th=rows*s1+(rows-1)*gap;
    for(i=0;i<n;i++)out.push({x:A.x+(A.w-tw)/2+(i%cols)*(s1+gap),y:A.y+(A.h-th)/2+Math.floor(i/cols)*(s1+gap),s:s1});
    return out;
  }
  function mark(el,ok){
    if(!el)return;
    var m=document.createElement('span');m.className='av-mark';m.style.background=ok?'#43B357':'#E05764';m.textContent=ok?'✓':'✗';
    el.appendChild(m);
  }

  /* elegir la opción correcta */
  function pickHTML(A){
    var d=ch.d,h='',i,hasTop=!!(d.seq||d.top),T={x:A.x,y:A.y,w:A.w,h:hasTop?A.h*0.4:0},O={x:A.x,y:A.y+T.h,w:A.w,h:A.h-T.h};
    if(!ch.ord){ch.ord=shuffle(range(d.opts.length));ch.bad=[]}
    if(d.seq){
      var k=d.seq.length+1,gap=12,ss=Math.min((T.w-gap*(k+1))/k,T.h*0.82,140),tw=k*ss+(k-1)*gap;
      for(i=0;i<k;i++){
        var x=T.x+(T.w-tw)/2+i*(ss+gap),y=T.y+(T.h-ss)/2,last=i===k-1;
        h+='<div class="av-abs" '+(last?'id="avQ" ':'')+'style="'+box(x,y,ss,ss)+'border-radius:22px;'+(last?(ch.solved?'background:#E2F6E4;border:4px solid #55BE66':'border:4px dashed #D9CBB2;background:#FFFDF8'):'background:#FFF6E6')+'">'+
          (!last?art(d.seq[i],ss):ch.solved?art(d.opts[0],ss-8):'<span class="av-glyph" style="font-size:'+px(ss*0.55)+';line-height:'+px(ss-8)+';color:#C9B89C">?</span>')+'</div>';
      }
    }else if(d.top){
      var ts=Math.min(T.h*0.92,T.w*0.5,210);
      h+='<div class="av-abs av-float" style="'+box(T.x+(T.w-ts)/2,T.y+(T.h-ts)/2,ts,ts)+'">'+art(d.top,ts)+'</div>';
    }
    var pos=row(d.opts.length,O,hasTop?190:240);
    for(i=0;i<ch.ord.length;i++){var oi=ch.ord[i],p=pos[i],cls=ch.solved&&oi===0?' ok':ch.bad[oi]?' bad':'';
      h+='<button class="av-tile'+cls+'" data-a="opt" data-i="'+oi+'" id="avO'+oi+'" style="'+box(p.x,p.y,p.s,p.s)+'">'+art(d.opts[oi],p.s-8)+
        (cls===' ok'?'<span class="av-mark" style="background:#43B357">✓</span>':cls===' bad'?'<span class="av-mark" style="background:#E05764">✗</span>':'')+'</button>'}
    return h;
  }
  function onPick(el){
    var i=+el.getAttribute('data-i'),d=ch.d;
    if(ch.bad[i])return;
    if(i===0){
      el.className='av-tile ok';mark(el,true);
      if(d.seq){var q=document.getElementById('avQ');if(q){var s=q.offsetWidth;q.innerHTML=art(d.opts[0],s-8);q.style.border='4px solid #55BE66';q.style.background='#E2F6E4'}}
      win(el);
    }else{ch.bad[i]=true;el.className='av-tile bad';mark(el,false);miss(el,document.getElementById('avO0'))}
  }
  function miss(el,good){
    addCls(el,'av-nope');ch.wrong++;
    talk([ch.wrong%2?'no1':'no2']);
    if(ch.wrong>=2&&good)later(function(){addCls(good,'av-hint')},900);
  }

  /* ¿cuántos hay? */
  function countHTML(A){
    var d=ch.d,h='',i,top={x:A.x,y:A.y,w:A.w,h:A.h*0.6},bot={x:A.x,y:A.y+A.h*0.63,w:A.w,h:A.h*0.37};
    if(!ch.pos){ch.pos=grid(d.n,top,0.66);ch.nums=shuffle([d.n-1,d.n,d.n+1]);ch.seen=[];ch.bad=[]}
    for(i=0;i<d.n;i++){var p=ch.pos[i];
      h+='<button class="av-abs" data-a="cnt" data-i="'+i+'" style="'+box(p.x,p.y,p.s,p.s)+'">'+pic(d.e,p.s)+(ch.seen[i]?'<span class="av-badge">'+ch.seen[i]+'</span>':'')+'</button>'}
    var pos=row(3,bot,160);
    for(i=0;i<3;i++){var n=ch.nums[i],q=pos[i],cls=ch.solved&&n===d.n?' ok':ch.bad[n]?' bad':'';
      h+='<button class="av-tile'+cls+'" data-a="num" data-n="'+n+'" id="avN'+n+'" style="'+box(q.x,q.y,q.s,q.s)+'">'+art(T(String(n)),q.s-8)+'</button>'}
    return h;
  }
  function onCount(el){
    var i=+el.getAttribute('data-i');if(ch.seen[i])return;
    ch.n++;ch.seen[i]=ch.n;
    var b=document.createElement('span');b.className='av-badge';b.textContent=ch.n;el.appendChild(b);addCls(el,'av-pop');
    talk(['n'+ch.n]);
  }
  function onNum(el){
    var n=+el.getAttribute('data-n');if(ch.bad[n])return;
    if(n===ch.d.n){el.className='av-tile ok';mark(el,true);win(el,['n'+n])}
    else{ch.bad[n]=true;el.className='av-tile bad';mark(el,false);miss(el,document.getElementById('avN'+ch.d.n))}
  }

  /* dar N cosas (contar tocando) */
  function giveHTML(A){
    var d=ch.d,h='',i,M=d.n+(d.n>5?3:2),top={x:A.x,y:A.y,w:A.w,h:A.h*0.56},B={x:A.x,y:A.y+A.h*0.6,w:A.w,h:A.h*0.4};
    if(!ch.pos){ch.pos=grid(M,top,0.6);ch.used=[]}
    var lab=Math.min(B.h*0.72,B.w*0.17),rows=d.n>5?2:1,per=Math.ceil(d.n/rows),sw=B.w-lab-44,ss=Math.min(sw/per*0.86,(B.h-24)/rows*0.86,120),sl=[];
    h+='<div class="av-box" id="avBox" style="'+box(B.x,B.y,B.w,B.h)+(ch.solved?'background:#E2F6E4;':'')+'"></div>';
    h+='<div class="av-abs" style="'+box(B.x+16,B.y+(B.h-lab)/2,lab,lab)+'">'+pic(d.tg,lab)+'</div>';
    for(i=0;i<d.n;i++){var r=Math.floor(i/per),c=i%per,inRow=Math.min(per,d.n-r*per),cw2=sw/per,
        x=B.x+lab+30+(sw-inRow*cw2)/2+c*cw2+(cw2-ss)/2,y=B.y+(B.h-rows*ss-(rows-1)*12)/2+r*(ss+12);
      sl.push({x:x,y:y,s:ss});h+='<div class="av-slot" style="'+box(x,y,ss,ss)+'"></div>'}
    ch.slots=sl;
    for(i=0;i<M;i++){var p=ch.pos[i],u=ch.used[i],q=u?sl[u-1]:p;
      h+='<button class="av-item" data-a="give" data-i="'+i+'" id="avI'+i+'" style="'+box(q.x,q.y,q.s,q.s)+'">'+pic(d.e,q.s,'width:100%;height:100%;')+'</button>'}
    return h;
  }
  function onGive(el){
    var i=+el.getAttribute('data-i');if(ch.used[i]||ch.n>=ch.d.n)return;
    ch.n++;ch.used[i]=ch.n;var s=ch.slots[ch.n-1];
    el.style.left=px(s.x);el.style.top=px(s.y);el.style.width=px(s.s);el.style.height=px(s.s);
    var e=el.firstChild;if(e&&!e.style.backgroundImage){e.style.fontSize=px(s.s*0.8);e.style.lineHeight=px(s.s)}
    if(ch.n>=ch.d.n){lock=true;later(function(){var b=document.getElementById('avBox');if(b)b.style.background='#E2F6E4';win(b,['n'+ch.n])},500)}
    else talk(['n'+ch.n]);
  }

  /* ordenar de chico a grande */
  function orderHTML(A){
    var d=ch.d,h='',i,k=d.k,sizes=k===3?[0.42,0.7,1]:[0.36,0.55,0.77,1];
    if(!ch.ord){ch.ord=shuffle(range(k));ch.done=[]}
    var gap=16,cell=Math.min((A.w-gap*(k+1))/k,A.h*0.7,250),tw=k*cell+(k-1)*gap,base=A.y+A.h*0.5+cell/2;
    h+='<div class="av-abs" style="'+box(A.x+(A.w-tw)/2-20,base-4,tw+40,cell*0.18+8)+'border-radius:18px;background:#F7F0E4"></div>';
    for(i=0;i<k;i++){var si=ch.ord[i],s=cell*sizes[si],x=A.x+(A.w-tw)/2+i*(cell+gap)+(cell-s)/2,y=base-s;
      h+='<button class="av-abs" data-a="ord" data-i="'+si+'" style="'+box(x,y,s,s)+'">'+pic(d.e,s)+(ch.done[si]?'<span class="av-badge">'+ch.done[si]+'</span>':'')+'</button>'}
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
    var pos=grid(n,A,0.86,true),s=WS[cur];
    for(i=0;i<n;i++){var p=pos[i],shown=ch.got[i]||ch.open.indexOf(i)>=0;
      h+='<button class="av-mc'+(ch.got[i]?' got':shown?' open':'')+'" data-a="card" data-i="'+i+'" id="avC'+i+'" style="'+box(p.x,p.y,p.s,p.s)+grad(s.from,s.to)+'font-size:'+px(p.s*0.42)+';line-height:'+px(p.s)+'">'+
        (shown?pic(d.pairs[ch.cards[i]],p.s*0.66,'margin:'+px(p.s*0.14)+' auto 0'):'?')+'</button>'}
    ch.cpos=pos;
    return h;
  }
  function cardFace(i,show){
    var el=document.getElementById('avC'+i),p=ch.cpos[i];if(!el)return;
    el.innerHTML=show?pic(ch.d.pairs[ch.cards[i]],p.s*0.66,'margin:'+px(p.s*0.14-4)+' auto 0'):'?';
    el.className=show?'av-mc open':'av-mc';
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
      later(function(){var x=document.getElementById('avC'+a),y=document.getElementById('avC'+b);if(x)x.className='av-mc got';if(y)y.className='av-mc got'},250);
      var all=0;for(var k=0;k<ch.cards.length;k++)if(ch.got[k])all++;
      if(all===ch.cards.length){lock=true;later(function(){win(document.getElementById('avC'+b))},600)}
    }else later(function(){cardFace(a,false);cardFace(b,false);ch.open=[]},1100);
  }

  /* ---------- ganar ---------- */
  function win(el){
    var pre=arguments[1];
    lock=true;ch.solved=true;addCls(el,'av-pop');confetti(30);
    P.done[cur]=Math.min(5,P.done[cur]+1);P.st++;save();
    var stEl=document.getElementById('avSt');if(stEl){stEl.innerHTML=P.st;addCls(stEl.parentNode,'av-pop')}
    var bar=document.getElementById('avBar');if(bar)bar.style.width=(P.done[cur]/5*100)+'%';
    var L=document.getElementById('avLion');if(L){L.innerHTML=lionSVG(false,'fiesta');addCls(L,'av-jump')}
    var ok='ok'+(1+Math.floor(Math.random()*3));
    talk((pre||[]).concat([ok]));
    later(function(){var n=document.getElementById('avNext');if(n)n.style.display='block'},700);
  }
  function next(){
    hush();
    if(P.done[cur]>=5)return worldDone();
    openCh();
  }

  /* ---------- mundo terminado ---------- */
  function worldDone(){
    scr='done';lock=false;clearT();size();
    var s=WS[cur],w=WORLDS[cur],t=topBar('worlds','Mundos'),h=t.h;
    var L=Math.min(H*0.42,W*0.5,330),tf=Math.min(54,W*0.08),y=t.b+Math.max(10,H*0.04);
    h+='<div class="av-abs av-jump" id="avLion" style="'+box(W/2-L*0.36,y,L*0.72,L)+'">'+lionSVG(true,'fiesta',true)+'</div>';
    y+=L+8;
    h+='<div class="av-abs av-h" style="left:10px;right:10px;top:'+px(y)+';text-align:center;font-size:'+px(tf)+'">'+rainbow('¡Terminaste '+w.n.toLowerCase()+'!')+'</div>';
    y+=tf*1.25;
    var ss=Math.min(56,W*0.11),k;
    h+='<div class="av-abs" style="'+box(W/2-ss*3.2,y,ss*6.4,ss)+'text-align:center;white-space:nowrap">';
    for(k=0;k<5;k++)h+='<span class="av-pop" style="display:inline-block;width:'+px(ss)+';height:'+px(ss)+';margin:0 '+px(ss*0.05)+'">'+starSVG(true)+'</span>';
    h+='</div>';
    var nh=Math.max(60,Math.min(76,H*0.09)),nw=Math.min(380,W*0.8),last=cur===3;
    h+='<button class="av-next av-pulse'+(last?' orange':'')+'" data-a="'+(last?'final':'nextw')+'" id="avNext" style="'+box((W-nw)/2,Math.min(H-nh-24,y+ss+30),nw,nh)+'font-size:'+px(nh*0.38)+';line-height:'+px(nh)+';display:none">'+(last?'¡Devolver la estrellita! ⭐':'Siguiente mundo ➜')+'</button>';
    root.innerHTML=h;
    confetti(60);later(function(){confetti(40)},900);
    talk(last?['w4out']:['w'+(cur+1)+'out'],function(){var n=document.getElementById('avNext');if(n)n.style.display='block'});
    later(function(){var n=document.getElementById('avNext');if(n)n.style.display='block'},3500);
  }

  /* ---------- final ---------- */
  function renderEnd(){
    scr='end';lock=false;clearT();size();
    var h='',L=Math.min(H*0.4,W*0.5,320),i;
    h+='<div class="av-abs" style="'+box(0,0,W,H)+'background:#1b1f4b;background:linear-gradient(180deg,#0B1035 0%,#2C2F7A 70%,#5A4FA8 100%)"></div>';
    for(i=0;i<40;i++){var s=2+Math.random()*5;h+='<div class="av-abs" style="'+box(Math.random()*W,Math.random()*H*0.6,s,s)+'border-radius:50%;background:#fff;opacity:'+(0.3+Math.random()*0.7).toFixed(2)+'"></div>'}
    h+='<div class="av-abs" id="avLion" style="'+box(W/2-L*0.36,H-L-24,L*0.72,L)+'">'+lionSVG(false,'fiesta',true)+'</div>';
    var ss=L*0.26;
    h+='<div class="av-abs av-rise" id="avStar" style="'+box(W/2-ss/2,H-L*0.75,ss,ss)+'">'+starSVG(true)+'</div>';
    var tf=Math.min(50,W*0.08);
    h+='<div class="av-abs av-h" id="avThanks" style="left:10px;right:10px;top:'+px(H*0.26)+';text-align:center;color:#fff;font-size:'+px(tf)+';display:none">¡Gracias, amigo!</div>';
    var b=topBar('home','Inicio','🏠');h+=b.h;
    var nh=Math.max(60,Math.min(76,H*0.09)),nw=Math.min(340,W*0.7);
    h+='<button class="av-next orange av-pulse" data-a="again" id="avAgain" style="display:none;'+box((W-nw)/2,H*0.26+tf*1.6,nw,nh)+'font-size:'+px(nh*0.4)+';line-height:'+px(nh)+'">¡Otra vez! ↻</button>';
    root.innerHTML=h;
    later(function(){var st=document.getElementById('avStar');if(!st)return;var t='translate(0,'+px(-(H-L*0.75-H*0.07))+') scale(.55) rotate(360deg)';st.style.webkitTransform=t;st.style.transform=t},800);
    later(function(){var L2=document.getElementById('avLion');addCls(L2,'av-jump')},600);
    talk(['fin'],function(){
      var a=document.getElementById('avAgain'),th=document.getElementById('avThanks');if(a)a.style.display='block';if(th)th.style.display='block';
      confetti(50);talk(['again']);
    });
  }

  /* ---------- toques ---------- */
  root.onclick=function(e){
    var el=closest(e.target,root);if(!el)return;
    var a=el.getAttribute('data-a');
    if(a==='home'){hush();clearT();if(o.exit)o.exit();return}
    if(a==='worlds'){hush();renderWorlds();return}
    if(scr==='worlds'&&a==='world'){
      var i=+el.getAttribute('data-i');
      if(!unlocked(i)){addCls(el,'av-nope');talk(['lock']);return}
      addCls(el,'av-pop');hush();later(function(){openWorld(i)},200);return;
    }
    if(scr==='done'){
      if(a==='nextw'){hush();renderWorlds();var nw=cur+1;later(function(){var c=root.querySelector('[data-i="'+nw+'"]');addCls(c,'av-hint')},300);talk(['map'])}
      else if(a==='final')renderEnd();
      return;
    }
    if(scr==='end'){if(a==='again'){P.done=[0,0,0,0];P.v=[1-P.v[0],1-P.v[1],1-P.v[2],1-P.v[3]];save();renderWorlds();talk(['map'])}return}
    if(scr!=='play')return;
    if(a==='say'){talk([ch.id]);return}
    if(a==='next'){next();return}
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
    if(scr==='worlds')renderWorlds();
    else if(scr==='play'&&(ch.solved||!lock)){if(!ch.solved){ch.pos=null;ch.slots=null;ch.n=0;ch.used=[];ch.seen=[];ch.done=null;ch.cards=null;if(ch.k!=='pick')ch.ord=null}renderPlay()}
    else if(scr==='done')worldDone();
    else if(scr==='end')renderEnd();
  },250)}
  window.addEventListener('resize',onResize);
  window.addEventListener('orientationchange',onResize);

  enterWorlds();
  return {
    stop:function(){hush();clearT();window.removeEventListener('resize',onResize);window.removeEventListener('orientationchange',onResize);if(root.parentNode)root.parentNode.removeChild(root)},
    reset:function(){P={done:[0,0,0,0],v:[0,0,0,0],st:0,fresh:true};save()}
  };
}

window.Aventura={start:start,PH:PH,GROUPS:GROUPS,EMOJIS:EMOJIS,lionSVG:lionSVG,WORLDS:WORLDS,WS:WS};
})();
