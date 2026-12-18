/* La aventura de León — juego para 3 y 4 años.
   ES5 puro: funciona en el iPad con iOS 9 y en teléfonos nuevos.
   Uso: Aventura.start({root, say(id,texto,listo), stop(), pic(emoji)->url|null, load()->obj, save(obj), exit()}) */
(function(){
'use strict';

var COL={rojo:'#ef233c',azul:'#3a86ff',amarillo:'#ffd60a',verde:'#38b000'};
var DARK={rojo:'#a4161a',azul:'#1d4ed8',amarillo:'#c9a000',verde:'#1f6f00'};

/* ---------- frases (todas se pueden grabar con la voz de mamá o papá) ---------- */
var PH={
  intro:'¡Hola! Soy León. Anoche una estrellita se cayó del cielo. ¿Me ayudas a llevarla de vuelta a la montaña más alta?',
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
  stk:'¡Ganaste una lámina para tu álbum!',
  album:'Este es tu álbum. Cada mundo que terminas te regala una lámina.',
  help:'Mira, te ayudo. ¡Es este!',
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
          {e:'🍓',n:3,tg:'🧺',say:'Tengo hambre. ¿Me das tres frutillas? Tócalas.'},
          {e:'🥥',n:2,tg:'🧺',say:'Tengo sed. ¿Me das dos cocos? Tócalos.'},
          {e:'🍊',n:4,tg:'🧺',say:'Tengo hambre. ¿Me das cuatro naranjas? Tócalas.'}],
  ['pick',{say:'Hay que abrir el camino. Toca la flor roja.',opts:[{fl:'rojo'},{fl:'azul'},{fl:'amarillo'}]},
          {say:'Hay que abrir el camino. Toca la flor amarilla.',opts:[{fl:'amarillo'},{fl:'rojo'},{fl:'azul'}]},
          {say:'Hay que abrir el camino. Toca la flor azul.',opts:[{fl:'azul'},{fl:'amarillo'},{fl:'rojo'}]},
          {say:'Hay que abrir el camino. Toca la flor verde.',opts:[{fl:'verde'},{fl:'rojo'},{fl:'azul'},{fl:'amarillo'}]}],
  ['pick',{say:'Alguien dice muuu. ¿Quién es? ¡Muuu!',opts:[E('🐮'),E('🐶'),E('🐱')]},
          {say:'Alguien dice guau, guau. ¿Quién es? ¡Guau, guau!',opts:[E('🐶'),E('🐷'),E('🐔')]},
          {say:'Alguien dice miau. ¿Quién es? ¡Miau!',opts:[E('🐱'),E('🐮'),E('🐸')]},
          {say:'Alguien dice cuac, cuac. ¿Quién es? ¡Cuac, cuac!',opts:[E('🦆'),E('🐶'),E('🐷')]}],
  ['pick',{say:'Busca el círculo. Es redondo, como una pelota.',opts:[sh('circulo','azul'),sh('cuadrado','azul'),sh('triangulo','azul')]},
          {say:'Busca el cuadrado. Tiene cuatro esquinas.',opts:[sh('cuadrado','rojo'),sh('circulo','rojo'),sh('triangulo','rojo')]},
          {say:'Busca el triángulo. Tiene tres puntas.',opts:[sh('triangulo','verde'),sh('cuadrado','verde'),sh('circulo','verde')]},
          {say:'Busca la estrella. Tiene cinco puntas.',opts:[sh('estrella','amarillo'),sh('circulo','amarillo'),sh('cuadrado','amarillo')]}],
  ['mem',{n:2,pool:['🐵','🦜','🐸','🦋','🐯','🍌','🌺','🐍']}]]},
 {n:'El río',bg:['#caf0f8','#48cae4'],ink:'#023e8a',acc:'#0077b6',deco:['🌊','🐟','🌾','🐸','🦆','🌊'],stops:[
  ['give',{e:'🪨',n:4,tg:'🌊',say:'Para cruzar el río necesito piedras. Toca cuatro piedras.'},
          {e:'🪨',n:5,tg:'🌊',say:'Para cruzar el río necesito piedras. Toca cinco piedras.'},
          {e:'🪨',n:3,tg:'🌊',say:'Para cruzar el río necesito piedras. Toca tres piedras.'},
          {e:'🐟',n:4,tg:'🌊',say:'Los peces quieren volver al agua. Toca cuatro peces.'}],
  ['pick',{say:'Toca el pez más grande.',opts:[E('🐟',1),E('🐟',0.62),E('🐟',0.38)]},
          {say:'Toca el pez más chico.',opts:[E('🐟',0.38),E('🐟',1),E('🐟',0.62)]},
          {say:'Toca la rana más grande.',opts:[E('🐸',1),E('🐸',0.62),E('🐸',0.38)]},
          {say:'Toca el pato más chico.',opts:[E('🦆',0.38),E('🦆',1),E('🦆',0.62)]}],
  ['count',{e:'🦆',n:3,say:'¿Cuántos patos hay? Tócalos para contarlos.'},
           {e:'🐸',n:4,say:'¿Cuántas ranas hay? Tócalas para contarlas.'},
           {e:'🐟',n:5,say:'¿Cuántos peces hay? Tócalos para contarlos.'},
           {e:'🐢',n:3,say:'¿Cuántas tortugas hay? Tócalas para contarlas.'}],
  ['pick',{say:'Vamos a subir a un bote. Toca el bote azul.',opts:[{bo:'azul'},{bo:'rojo'},{bo:'verde'},{bo:'amarillo'}]},
          {say:'Vamos a subir a un bote. Toca el bote verde.',opts:[{bo:'verde'},{bo:'azul'},{bo:'amarillo'},{bo:'rojo'}]},
          {say:'Vamos a subir a un bote. Toca el bote rojo.',opts:[{bo:'rojo'},{bo:'verde'},{bo:'azul'},{bo:'amarillo'}]},
          {say:'Vamos a subir a un bote. Toca el bote amarillo.',opts:[{bo:'amarillo'},{bo:'rojo'},{bo:'verde'},{bo:'azul'}]}],
  ['pick',{say:'Mira la fila: manzana, plátano, manzana, plátano. ¿Qué viene ahora?',seq:[E('🍎'),E('🍌'),E('🍎'),E('🍌')],opts:[E('🍎'),E('🍌'),E('🍓')]},
          {say:'Mira la fila: estrella, luna, estrella, luna. ¿Qué viene ahora?',seq:[E('⭐'),E('🌙'),E('⭐'),E('🌙')],opts:[E('⭐'),E('🌙'),E('☀️')]},
          {say:'Mira la fila: pez, rana, pez, rana. ¿Qué viene ahora?',seq:[E('🐟'),E('🐸'),E('🐟'),E('🐸')],opts:[E('🐟'),E('🐸'),E('🦆')]},
          {say:'Mira la fila: sol, nube, sol, nube. ¿Qué viene ahora?',seq:[E('☀️'),E('☁️'),E('☀️'),E('☁️')],opts:[E('☀️'),E('☁️'),E('🌙')]}]]},
 {n:'La cueva',bg:['#7b6d8d','#2e2a4f'],ink:'#ffffff',acc:'#9d4edd',deco:['🦇','💎','🍄','🕯️','🦇','💎'],stops:[
  ['pick',{say:'Busca la letra A. A, de abeja.',top:E('🐝'),opts:[T('A'),T('O'),T('M')]},
          {say:'Busca la letra O. O, de oso.',top:E('🐻'),opts:[T('O'),T('A'),T('S')]},
          {say:'Busca la letra E. E, de elefante.',top:E('🐘'),opts:[T('E'),T('I'),T('A')]},
          {say:'Busca la letra U. U, de uva.',top:E('🍇'),opts:[T('U'),T('O'),T('E')]}],
  ['mem',{n:3,pool:['🦇','💎','🍄','🦉','🕯️','🐌','🐛','🔦']}],
  ['give',{e:'💎',n:6,tg:'🎒',say:'Está oscuro. Las piedras brillantes nos dan luz. Guarda seis en la mochila.'},
          {e:'💎',n:7,tg:'🎒',say:'Está oscuro. Las piedras brillantes nos dan luz. Guarda siete en la mochila.'},
          {e:'💎',n:5,tg:'🎒',say:'Está oscuro. Las piedras brillantes nos dan luz. Guarda cinco en la mochila.'},
          {e:'🍄',n:4,tg:'🎒',say:'Vamos a juntar hongos para la comida. Guarda cuatro en la mochila.'}],
  ['pick',{say:'La puerta tiene forma de triángulo. Toca el triángulo.',opts:[sh('triangulo','amarillo'),sh('circulo','amarillo'),sh('cuadrado','amarillo'),sh('estrella','amarillo')]},
          {say:'La puerta tiene forma de estrella. Toca la estrella.',opts:[sh('estrella','verde'),sh('triangulo','verde'),sh('circulo','verde'),sh('cuadrado','verde')]},
          {say:'La puerta tiene forma de círculo. Toca el círculo.',opts:[sh('circulo','rojo'),sh('cuadrado','rojo'),sh('triangulo','rojo'),sh('estrella','rojo')]},
          {say:'La puerta tiene forma de cuadrado. Toca el cuadrado.',opts:[sh('cuadrado','azul'),sh('estrella','azul'),sh('circulo','azul'),sh('triangulo','azul')]}],
  ['pick',{say:'Mono. ¿Con qué letra empieza mono? Mmmono.',top:E('🐵'),opts:[T('M'),T('S'),T('P')]},
          {say:'Sol. ¿Con qué letra empieza sol? Sssol.',top:E('☀️'),opts:[T('S'),T('M'),T('L')]},
          {say:'Pato. ¿Con qué letra empieza pato? Pppato.',top:E('🦆'),opts:[T('P'),T('M'),T('S')]},
          {say:'Luna. ¿Con qué letra empieza luna? Llluna.',top:E('🌙'),opts:[T('L'),T('S'),T('P')]}]]},
 {n:'La montaña',bg:['#e0f2fe','#94a3b8'],ink:'#1e293b',acc:'#475569',deco:['⛰️','☁️','🌲','❄️','🦅','🌲'],stops:[
  ['count',{e:'🐐',n:6,say:'¿Cuántas cabras hay? Tócalas para contarlas.'},
           {e:'☁️',n:7,say:'¿Cuántas nubes hay? Tócalas para contarlas.'},
           {e:'🌲',n:5,say:'¿Cuántos árboles hay? Tócalos para contarlos.'},
           {e:'🦅',n:4,say:'¿Cuántas águilas hay? Tócalas para contarlas.'}],
  ['order',{e:'🪨',k:3,say:'Toca las piedras, de la más chica a la más grande.'},
           {e:'🌲',k:4,say:'Toca los árboles, del más chico al más grande.'},
           {e:'🐐',k:3,say:'Toca las cabras, de la más chica a la más grande.'},
           {e:'❄️',k:4,say:'Toca los copos de nieve, del más chico al más grande.'}],
  ['pick',{say:'Rojo, azul, rojo, azul. ¿Qué color viene ahora?',seq:[sh('circulo','rojo'),sh('circulo','azul'),sh('circulo','rojo'),sh('circulo','azul')],opts:[sh('circulo','rojo'),sh('circulo','azul'),sh('circulo','verde')]},
          {say:'Amarillo, verde, amarillo, verde. ¿Qué color viene ahora?',seq:[sh('circulo','amarillo'),sh('circulo','verde'),sh('circulo','amarillo'),sh('circulo','verde')],opts:[sh('circulo','amarillo'),sh('circulo','verde'),sh('circulo','rojo')]},
          {say:'Verde, rojo, verde, rojo. ¿Qué color viene ahora?',seq:[sh('circulo','verde'),sh('circulo','rojo'),sh('circulo','verde'),sh('circulo','rojo')],opts:[sh('circulo','verde'),sh('circulo','rojo'),sh('circulo','azul')]},
          {say:'Azul, amarillo, azul, amarillo. ¿Qué color viene ahora?',seq:[sh('circulo','azul'),sh('circulo','amarillo'),sh('circulo','azul'),sh('circulo','amarillo')],opts:[sh('circulo','azul'),sh('circulo','amarillo'),sh('circulo','verde')]}],
  ['mem',{n:4,pool:['🐐','🦅','🌲','❄️','🍎','🐻','🌸','⭐','⛰️']}],
  ['give',{e:'🧱',n:10,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca diez.'},
          {e:'🧱',n:9,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca nueve.'},
          {e:'🧱',n:8,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca ocho.'},
          {e:'🧱',n:7,tg:'⛰️',say:'Para llegar a la cima hay que poner escalones. Toca siete.'}]]}
];

/* id de frase de cada desafío */
function sid(w,s,v){var st=WORLDS[w].stops[s];return st[0]==='mem'?'mem':'w'+(w+1)+'s'+(s+1)+'abcd'.charAt(v)}
function nvar(w,s){return WORLDS[w].stops[s].length-1}
(function(){var w,s,v;for(w=0;w<4;w++)for(s=0;s<5;s++)for(v=0;v<nvar(w,s);v++){var d=WORLDS[w].stops[s][v+1];if(d.say)PH[sid(w,s,v)]=d.say}})();

/* láminas del álbum: una por cada mundo terminado */
var STK=[['🐵','🦜','🦋','🐍','🐯'],['🐸','🐟','🦆','🐢','🦦'],['🦇','🦉','💎','🍄','🐌'],['🐐','🦅','🐻','🦙','🐑']];

/* grupos para grabar */
var GROUPS=[{id:'avh',n:'Aventura · Historia',e:'🦁',ids:['intro','w1in','w1out','w2in','w2out','w3in','w3out','w4in','w4out','fin','again','map','lock','stk','album','help']}];
(function(){
  var icons=['🌴','🌊','🦇','⛰️'],w,s,v,ids;
  for(w=0;w<4;w++){
    ids=[];
    for(s=0;s<5;s++)for(v=0;v<nvar(w,s);v++){var id=sid(w,s,v);if(ids.indexOf(id)<0&&(id!=='mem'||w===0))ids.push(id)}
    GROUPS.push({id:'av'+(w+1),n:'Aventura · '+WORLDS[w].n,e:icons[w],ids:ids});
  }
  GROUPS.push({id:'avr',n:'Aventura · Respuestas y números',e:'⭐',ids:['ok1','ok2','ok3','no1','no2','n1','n2','n3','n4','n5','n6','n7','n8','n9','n10']});
})();

/* todos los emojis que usa el juego (el iPad antiguo los recibe como imágenes) */
var UI=['🏠','🔊','⭐','🔒','🌴','🌊','🦇','⛰️','👆'];
var EMOJIS=(function(){
  var out=[],add=function(e){if(e&&out.indexOf(e)<0)out.push(e)};
  function walk(x){
    var k;
    if(!x||typeof x!=='object')return;
    if(x.e)add(x.e);if(x.tg)add(x.tg);
    if(x.pool)for(k=0;k<x.pool.length;k++)add(x.pool[k]);
    for(k in x)if(x.hasOwnProperty(k)&&typeof x[k]==='object')walk(x[k]);
  }
  var w,i;for(w=0;w<WORLDS.length;w++)walk(WORLDS[w].stops);
  for(i=0;i<UI.length;i++)add(UI[i]);
  for(w=0;w<STK.length;w++)for(i=0;i<STK[w].length;i++)add(STK[w][i]);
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
var INK='#3A2A1E';

/* ---------- ayudas de dibujo (papel recortado) ---------- */
function rnd(seed){var s=Math.abs(seed|0)%233280||7;return function(){s=(s*9301+49297)%233280;return s/233280}}
function n1(v){return String(Math.round(v*10)/10)}
function pts(a){var o=[],i;for(i=0;i<a.length;i++)o.push(n1(a[i][0])+','+n1(a[i][1]));return o.join(' ')}
function poly(a,fill,ex){return '<polygon points="'+pts(a)+'" fill="'+fill+'"'+(ex||'')+'/>'}
function circ(x,y,r,f,ex){return '<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+n1(r)+'" fill="'+f+'"'+(ex||'')+'/>'}
function ell(x,y,rx,ry,f,ex){return '<ellipse cx="'+n1(x)+'" cy="'+n1(y)+'" rx="'+n1(rx)+'" ry="'+n1(ry)+'" fill="'+f+'"'+(ex||'')+'/>'}
function stitch(w){return ' stroke="#fff" stroke-opacity=".6" stroke-width="'+n1(w)+'" stroke-dasharray="'+n1(w*2)+' '+n1(w*2)+'"'}
function spikes(cx,cy,r1,r2,n,rot,seed){var r=rnd(seed),a=[],i,g,rr;for(i=0;i<n*2;i++){g=rot+i*Math.PI/n;rr=(i%2?r2:r1)*(0.94+r()*0.12);a.push([cx+Math.cos(g)*rr,cy+Math.sin(g)*rr])}return a}
function starPts(cx,cy,r){var p=[],i,a,rr;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;rr=i%2?r*0.47:r;p.push((cx+Math.cos(a)*rr).toFixed(1)+','+(cy+Math.sin(a)*rr).toFixed(1))}return p.join(' ')}
function starPath(cx,cy,r,fill,stroke){return '<polygon points="'+starPts(cx,cy,r)+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+(r/7).toFixed(1)+'" stroke-linejoin="round"/>'}
function starSVG(on){return '<svg viewBox="0 0 100 100" width="100%" height="100%">'+starPath(50,52,44,on?'#FFD23F':'#E9DFCF',on?'#F4A100':'#D8CCB8')+'</svg>'}
var FILT='<filter id="p" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur in="SourceAlpha" stdDeviation="1.4"/><feOffset dx="1" dy="3" result="b"/><feFlood flood-color="#2A1A0A" flood-opacity=".22"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>';

/* la estrellita (amiga de León) */
function starFace(cx,cy,r){
  return '<polygon points="'+starPts(cx,cy+r*0.09,r)+'" fill="#C98400" opacity=".28"/>'+
    '<polygon points="'+starPts(cx,cy,r)+'" fill="#FFD23F" stroke="#F4A100" stroke-width="'+n1(r*0.09)+'" stroke-linejoin="round"/>'+
    '<polygon points="'+starPts(cx,cy+r*0.04,r*0.72)+'" fill="none"'+stitch(Math.max(1,r*0.045))+' stroke-linejoin="round"/>'+
    circ(cx-r*0.2,cy+r*0.02,r*0.085,'#3A2418')+circ(cx+r*0.2,cy+r*0.02,r*0.085,'#3A2418')+
    circ(cx-r*0.17,cy-r*0.02,r*0.03,'#fff')+circ(cx+r*0.23,cy-r*0.02,r*0.03,'#fff')+
    '<path d="M'+n1(cx-r*0.13)+' '+n1(cy+r*0.17)+' Q'+n1(cx)+' '+n1(cy+r*0.31)+' '+n1(cx+r*0.13)+' '+n1(cy+r*0.17)+'" stroke="#3A2418" stroke-width="'+n1(r*0.06)+'" fill="none" stroke-linecap="round"/>'+
    ell(cx-r*0.36,cy+r*0.15,r*0.1,r*0.06,'#FF8A7A',' opacity=".7"')+ell(cx+r*0.36,cy+r*0.15,r*0.1,r*0.06,'#FF8A7A',' opacity=".7"');
}
function buddySVG(){return '<svg viewBox="0 0 100 100" width="100%" height="100%">'+starFace(50,52,46)+'</svg>'}

/* León, dibujo de papel. expr: feliz | wow | fiesta | dormido; full = cuerpo entero; walk = caminando */
function lionSVG(star,expr,full,walk){
  expr=expr||'feliz';
  var rot=function(a,b,cx,cy,d){return '<animateTransform attributeName="transform" type="rotate" values="'+a+' '+cx+' '+cy+';'+b+' '+cx+' '+cy+';'+a+' '+cx+' '+cy+'" dur="'+d+'s" repeatCount="indefinite"/>'};
  var body='';
  if(full){
    body+='<g>'+rot(-7,9,126,214,walk?0.7:2.2)+'<path d="M124 214 C158 228 178 202 164 180" stroke="#E08A2C" stroke-width="10" fill="none" stroke-linecap="round"/>'+poly(spikes(165,172,14,8,6,0.3,7),'#B9501A')+'</g>';
    var leg=function(x,a,b){return '<g>'+(walk?rot(a,b,x,222,0.7):'')+'<rect x="'+(x-10)+'" y="216" width="20" height="32" rx="10" fill="#E5922E"/>'+ell(x,249,15,9,'#F4B14C')+
      '<path d="M'+(x-5)+' 253 v-5 M'+x+' 254 v-5 M'+(x+5)+' 253 v-5" stroke="#C47A2A" stroke-width="2" stroke-linecap="round"/></g>'};
    body+=leg(84,-20,20)+leg(116,20,-20);
    body+=ell(100,200,45,42,'#F2A93B')+ell(100,200,39,36,'none',stitch(2))+ell(100,210,25,26,'#FFF1D6');
    if(expr==='fiesta')body+='<g>'+rot(-8,8,66,186,0.5)+ell(58,170,11,24,'#E5922E',' transform="rotate(38 58 170)"')+circ(45,150,11,'#F6BE5E')+'</g>'+
      '<g>'+rot(8,-8,134,186,0.5)+ell(142,170,11,24,'#E5922E',' transform="rotate(-38 142 170)"')+circ(155,150,11,'#F6BE5E')+'</g>';
    else body+='<g>'+(walk?rot(16,-16,64,188,0.7):'')+ell(62,206,11,22,'#E5922E',' transform="rotate(16 62 206)"')+circ(57,226,10,'#F6BE5E')+'</g>'+
      '<g>'+(walk?rot(-16,16,136,188,0.7):'')+ell(138,206,11,22,'#E5922E',' transform="rotate(-16 138 206)"')+circ(143,226,10,'#F6BE5E')+'</g>';
  }
  var mane=spikes(100,96,82,64,11,-Math.PI/2,3),mane2=spikes(100,98,70,56,11,-Math.PI/2+Math.PI/11,5),sh=[],i;
  for(i=0;i<mane.length;i++)sh.push([mane[i][0]+1,mane[i][1]+4]);
  var head=poly(sh,'#7A3A10',' opacity=".25"')+poly(mane,'#CF5B1C')+poly(mane2,'#E8812A')+
    circ(54,46,17,'#F2A93B')+circ(54,46,8,'#F5B7A0')+circ(146,46,17,'#F2A93B')+circ(146,46,8,'#F5B7A0')+
    circ(100,104,54,'#F8C35C')+circ(100,104,49,'none',stitch(2));
  head+='<path d="'+(expr==='wow'?'M68 66 Q80 57 92 65 M108 65 Q120 57 132 66':'M70 72 Q80 67 90 71 M110 71 Q120 67 130 72')+'" stroke="#B5561E" stroke-width="4" fill="none" stroke-linecap="round"/>';
  var pr=expr==='wow'?10:9;
  var open='<g class="av-eo">'+ell(80,95,15,17,'#fff')+ell(120,95,15,17,'#fff')+circ(83,98,pr,'#2B1D18')+circ(123,98,pr,'#2B1D18')+circ(86.5,93,3.6,'#fff')+circ(126.5,93,3.6,'#fff')+'</g>';
  var shut='<path d="M67 96 Q80 105 93 96 M107 96 Q120 105 133 96" stroke="#2B1D18" stroke-width="5" fill="none" stroke-linecap="round"/>';
  if(expr==='fiesta')head+='<path d="M67 99 Q80 84 93 99 M107 99 Q120 84 133 99" stroke="#2B1D18" stroke-width="5.5" fill="none" stroke-linecap="round"/>';
  else if(expr==='dormido')head+=shut;
  else head+=open+'<g class="av-ec" style="display:none">'+shut+'</g>';
  head+=ell(63,121,10,6,'#FF8A7A',' opacity=".6"')+ell(137,121,10,6,'#FF8A7A',' opacity=".6"')+
    ell(88,125,16,13,'#FFF4DD')+ell(112,125,16,13,'#FFF4DD')+
    circ(84,124,1.8,'#C98A3A')+circ(80,129,1.8,'#C98A3A')+circ(116,124,1.8,'#C98A3A')+circ(120,129,1.8,'#C98A3A');
  var smile='<path d="M100 121 L100 128 M89 129 Q94.5 136 100 129 Q105.5 136 111 129" stroke="#5A2E1F" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
      mo='<path d="M88 130 Q100 150 112 130 Z" fill="#7A2E2E" stroke="#5A2E1F" stroke-width="3" stroke-linejoin="round"/>'+ell(100,141,6,4,'#FF7A8A'),
      big='<path d="M84 129 Q100 162 116 129 Z" fill="#7A2E2E" stroke="#5A2E1F" stroke-width="3" stroke-linejoin="round"/>'+ell(100,146,8,5,'#FF7A8A'),
      oh='<ellipse cx="100" cy="138" rx="7" ry="9" fill="#7A2E2E"/>',oh2='<ellipse cx="100" cy="139" rx="9" ry="12" fill="#7A2E2E"/>',
      zz='<path d="M93 133 Q100 136 107 133" stroke="#5A2E1F" stroke-width="3" fill="none" stroke-linecap="round"/>';
  var M=expr==='wow'?[oh,oh2]:expr==='fiesta'?[big,mo]:expr==='dormido'?[zz,zz]:[smile,mo];
  head+='<g class="av-m1">'+M[0]+'</g><g class="av-m2" style="display:none">'+M[1]+'</g>';
  head+='<path d="M90 110 Q100 104 110 110 Q106 120 100 121 Q94 120 90 110 Z" fill="#5A2E1F"/>'+ell(97,110,4,2.2,'#fff',' opacity=".5"');
  var st='';
  if(star)st='<g>'+(full?starFace(172,expr==='fiesta'?118:160,22):starFace(170,150,22))+'</g>';
  var vb=full?'0 0 200 262':'4 6 196 182';
  return '<svg viewBox="'+vb+'" width="100%" height="100%">'+body+head+st+'</svg>';
}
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

/* íconos */
var ICON={
  home:'<path d="M8 21 L20 9 L32 21 V33 H24 V25 H16 V33 H8 Z" fill="'+INK+'" stroke="'+INK+'" stroke-width="2.5" stroke-linejoin="round"/>',
  map:'<path d="M6 11 L15 7 L25 11 L34 7 V30 L25 34 L15 30 L6 34 Z" fill="#FFF8EA" stroke="'+INK+'" stroke-width="3.2" stroke-linejoin="round"/><path d="M15 7 V30 M25 11 V34" stroke="'+INK+'" stroke-width="3"/><path d="M27 18 l4 4 m0 -4 l-4 4" stroke="#E0573F" stroke-width="2.6" stroke-linecap="round"/>',
  spk:'<path d="M6 16 H12 L20 9 V31 L12 24 H6 Z" fill="'+INK+'" stroke="'+INK+'" stroke-width="2" stroke-linejoin="round"/><path d="M25 14 Q29 20 25 26 M29 10 Q36 20 29 30" stroke="'+INK+'" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
  lock:'<path d="M14 19 V14 a6 6 0 0 1 12 0 V19" stroke="#7A6A5A" stroke-width="4" fill="none"/><rect x="9" y="18" width="22" height="17" rx="4" fill="#E0573F"/><circle cx="20" cy="25.5" r="2.6" fill="#FFD23F"/><rect x="19" y="26" width="2" height="5" fill="#FFD23F"/>',
  next:'<path d="M9 20 H30 M21 11 L30 20 L21 29" stroke="'+INK+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  play:'<path d="M14 9 L32 20 L14 31 Z" fill="'+INK+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>',
  again:'<path d="M30 20 a10 10 0 1 1 -3 -7.1" stroke="'+INK+'" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M28 6 V14 H20" stroke="'+INK+'" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
};
function icon(k,s,ex){return '<svg viewBox="0 0 40 40" width="'+n1(s)+'" height="'+n1(s)+'" style="display:block;'+(ex||'margin:auto')+'">'+ICON[k]+'</svg>'}

/* ---------- escenografía ---------- */
var SC=[
 {sky:['#AEE2F2','#E9F8D9'],far:['#9DD08A','#7DBE74'],grass:'#9BCB57',grass2:'#86B947',mid:'#4E9F5A',mid2:'#6DBA62',trunk:'#9A6A3E',path:'#EEDFBB',path2:'#DCCB9F',dirt:['#8F5E3B','#7E5134','#6C452C'],sun:1},
 {sky:['#A9D8F5','#EAF5FF'],far:['#A9B8EC','#8C9EDC'],snow:'#F4F7FF',grass:'#A3D06A',grass2:'#8BBE55',mid:'#3F9174',mid2:'#5BAE8F',trunk:'#8A6240',path:'#EEDFBB',path2:'#DCCB9F',water:['#6CC3DF','#4AAFD3','#3698C0'],dirt:['#8F5E3B','#7E5134','#6C452C'],sun:1},
 {sky:['#2A2049','#4B3B78'],far:['#4A3C74','#3D3164'],grass:'#7A6AA8',grass2:'#5D4B8C',mid:'#6B59A0',mid2:'#7F6DB4',trunk:'#4A3C74',path:'#A99BCB',path2:'#9384B8',dirt:['#3E3266','#352A5A','#2C224D'],cave:1},
 {sky:['#C3DFF8','#F4F1FF'],far:['#8E9FCF','#7486BE'],snow:'#FAFCFF',grass:'#B4D98A',grass2:'#9CC872',mid:'#3E8E6C',mid2:'#2F7457',trunk:'#7A5236',path:'#E6DCCB',path2:'#CFC3AD',dirt:['#8A6A55','#79594A','#674B3E'],sun:1},
 {sky:['#10153F','#38398A'],far:['#2E3470','#262A5E'],grass:'#2F5F5A',grass2:'#274F4C',mid:'#1F4446',mid2:'#2A5655',trunk:'#3A2C3A',path:'#7C7AA6',path2:'#6D6A98',dirt:['#3A2F4E','#30273F','#271F35'],night:1}
];
function wrapG(s){return '<g filter="url(#p)">'+s+'</g>'}
function palm(x,y,h,c){
  var t=h*0.64,b=h*0.13,w0=h*0.07,w1=h*0.04,tx=x+b,ty=y-t,o='',i,a;
  o+='<path d="M'+n1(x-w0)+' '+n1(y)+' Q'+n1(x-w0+b*0.15)+' '+n1(y-t*0.6)+' '+n1(tx-w1)+' '+n1(ty)+' L'+n1(tx+w1)+' '+n1(ty)+' Q'+n1(x+w0+b*0.3)+' '+n1(y-t*0.6)+' '+n1(x+w0)+' '+n1(y)+' Z" fill="'+c.trunk+'"/>';
  for(i=1;i<5;i++){var yy=y-t*i/5,xx=x+b*Math.pow(i/5,2),ww=w0-(w0-w1)*i/5;o+='<path d="M'+n1(xx-ww)+' '+n1(yy)+' Q'+n1(xx)+' '+n1(yy+h*0.02)+' '+n1(xx+ww)+' '+n1(yy)+'" stroke="#6E4A2A" stroke-width="'+n1(h*0.012+0.8)+'" fill="none"/>'}
  var ang=[-168,-132,-96,-58,-18,200],L=h*0.44;
  for(i=0;i<ang.length;i++){a=ang[i]*Math.PI/180;var ex=tx+Math.cos(a)*L,ey=ty+Math.sin(a)*L*0.55+L*0.28*Math.abs(Math.cos(a)),mx=(tx+ex)/2,my=(ty+ey)/2,px=-(ey-ty)*0.22,py=(ex-tx)*0.22;
    o+='<path d="M'+n1(tx)+' '+n1(ty)+' Q'+n1(mx+px)+' '+n1(my+py-L*0.12)+' '+n1(ex)+' '+n1(ey)+' Q'+n1(mx-px*0.4)+' '+n1(my-py*0.4)+' '+n1(tx)+' '+n1(ty)+' Z" fill="'+(i%2?c.mid:c.mid2)+'"/>'}
  o+=circ(tx-h*0.03,ty+h*0.03,h*0.035,'#7A4E2A')+circ(tx+h*0.035,ty+h*0.035,h*0.035,'#8A5A30');
  return wrapG(o);
}
function roundTree(x,y,h,c1,c2,tr){
  var o='<rect x="'+n1(x-h*0.055)+'" y="'+n1(y-h*0.5)+'" width="'+n1(h*0.11)+'" height="'+n1(h*0.5)+'" rx="'+n1(h*0.03)+'" fill="'+tr+'"/>';
  o+=circ(x-h*0.2,y-h*0.5,h*0.21,c1)+circ(x+h*0.2,y-h*0.52,h*0.22,c1)+circ(x,y-h*0.7,h*0.28,c1)+circ(x-h*0.07,y-h*0.78,h*0.13,c2,' opacity=".75"')+circ(x,y-h*0.66,h*0.24,'none',stitch(Math.max(1,h*0.012)));
  return wrapG(o);
}
function pine(x,y,h,c,snow){
  var o='<rect x="'+n1(x-h*0.04)+'" y="'+n1(y-h*0.2)+'" width="'+n1(h*0.08)+'" height="'+n1(h*0.2)+'" fill="#6E4A2A"/>',i;
  var tiers=[[0.15,0.5,0.36],[0.38,0.4,0.29],[0.6,0.4,0.21]];
  for(i=0;i<3;i++){var b=y-h*tiers[i][0],top=b-h*tiers[i][1],w=h*tiers[i][2],k,zz=[[x,top]];
    zz.push([x+w,b]);for(k=1;k<6;k++)zz.push([x+w-k*w*2/6,b+(k%2?h*0.03:0)]);zz.push([x-w,b]);
    o+=poly(zz,c);if(snow)o+=poly([[x,top],[x+w*0.35,top+h*0.14],[x+w*0.12,top+h*0.11],[x,top+h*0.15],[x-w*0.14,top+h*0.11],[x-w*0.35,top+h*0.14]],'#FAFCFF')}
  return wrapG(o);
}
function bush(x,y,w,c,c2){return wrapG(circ(x-w*0.3,y-w*0.18,w*0.26,c)+circ(x+w*0.3,y-w*0.18,w*0.26,c)+circ(x,y-w*0.3,w*0.34,c)+circ(x-w*0.08,y-w*0.42,w*0.12,c2,' opacity=".7"')+'<rect x="'+n1(x-w*0.56)+'" y="'+n1(y-w*0.2)+'" width="'+n1(w*1.12)+'" height="'+n1(w*0.2)+'" fill="'+c+'"/>')}
function flowerS(x,y,s,c){var o='<path d="M'+n1(x)+' '+n1(y)+' V'+n1(y-s*0.9)+'" stroke="#4E9F3A" stroke-width="'+n1(s*0.12)+'"/>',i,a;
  for(i=0;i<5;i++){a=-Math.PI/2+i*Math.PI*2/5;o+=circ(x+Math.cos(a)*s*0.28,y-s*0.95+Math.sin(a)*s*0.28,s*0.22,c)}return o+circ(x,y-s*0.95,s*0.16,'#FFD23F')}
function tuft(x,y,s,c){return '<path d="M'+n1(x-s*0.4)+' '+n1(y)+' L'+n1(x-s*0.3)+' '+n1(y-s*0.7)+' L'+n1(x-s*0.1)+' '+n1(y)+' L'+n1(x)+' '+n1(y-s)+' L'+n1(x+s*0.12)+' '+n1(y)+' L'+n1(x+s*0.32)+' '+n1(y-s*0.65)+' L'+n1(x+s*0.42)+' '+n1(y)+' Z" fill="'+c+'"/>'}
function rockS(x,y,w,c){return poly([[x-w*0.5,y],[x-w*0.42,y-w*0.3],[x-w*0.15,y-w*0.48],[x+w*0.2,y-w*0.44],[x+w*0.45,y-w*0.22],[x+w*0.5,y]],c)+poly([[x-w*0.3,y-w*0.32],[x-w*0.12,y-w*0.43],[x+w*0.05,y-w*0.4],[x-w*0.1,y-w*0.3]],'#fff',' opacity=".25"')}
function reed(x,y,h){return '<path d="M'+n1(x)+' '+n1(y)+' Q'+n1(x+h*0.05)+' '+n1(y-h*0.5)+' '+n1(x+h*0.02)+' '+n1(y-h)+' M'+n1(x+h*0.12)+' '+n1(y)+' Q'+n1(x+h*0.2)+' '+n1(y-h*0.4)+' '+n1(x+h*0.3)+' '+n1(y-h*0.7)+'" stroke="#4E8F3A" stroke-width="'+n1(h*0.04)+'" fill="none"/>'+ell(x+h*0.03,y-h*0.86,h*0.045,h*0.13,'#8A5A30')+ell(x+h*0.29,y-h*0.6,h*0.04,h*0.11,'#8A5A30')}
function crystal(x,y,s,c){return wrapG(poly([[x,y-s],[x+s*0.3,y-s*0.68],[x+s*0.3,y],[x-s*0.3,y],[x-s*0.3,y-s*0.68]],c)+poly([[x,y-s],[x+s*0.3,y-s*0.68],[x+s*0.3,y],[x,y]],'#fff',' opacity=".28"')+poly([[x+s*0.3,y-s*0.45],[x+s*0.62,y-s*0.3],[x+s*0.62,y],[x+s*0.3,y]],c,' opacity=".85"'))}
function stalag(x,y,w,h,c,down){var r=rnd(Math.round(x*7+h)),a=[[x-w/2,y]],k;for(k=1;k<4;k++)a.push([x-w/2+w*k/8+(r()-0.5)*w*0.1,y+(down?1:-1)*h*k/4]);a.push([x+(r()-0.5)*w*0.1,y+(down?1:-1)*h]);for(k=3;k>0;k--)a.push([x+w/2-w*k/8+(r()-0.5)*w*0.1,y+(down?1:-1)*h*k/4]);a.push([x+w/2,y]);return poly(a,c)}
function mushroom(x,y,s,c){return '<rect x="'+n1(x-s*0.12)+'" y="'+n1(y-s*0.5)+'" width="'+n1(s*0.24)+'" height="'+n1(s*0.5)+'" rx="'+n1(s*0.08)+'" fill="#EDE3F7"/><path d="M'+n1(x-s*0.5)+' '+n1(y-s*0.45)+' Q'+n1(x)+' '+n1(y-s*1.25)+' '+n1(x+s*0.5)+' '+n1(y-s*0.45)+' Z" fill="'+c+'"/>'+circ(x-s*0.15,y-s*0.72,s*0.07,'#fff')+circ(x+s*0.17,y-s*0.62,s*0.06,'#fff')}

/* bordes de papel que se repiten exactos cada T píxeles */
function ridge(T,base,amp,seed,step,jit){
  var r=rnd(seed),k=Math.max(6,Math.round(T/step)),j=[],i,o=[];
  for(i=0;i<k;i++)j.push(r()-0.5);
  var c1=1+Math.floor(r()*2),c2=3+Math.floor(r()*3),p1=r()*6.28,p2=r()*6.28;
  for(i=0;i<=k;i++){var x=i*T/k;o.push([x,base-amp*(0.6*Math.sin(x/T*6.2832*c1+p1)+0.4*Math.sin(x/T*6.2832*c2+p2))+j[i%k]*(jit||2)])}
  return o;
}
function band(top,bottom,fill){var a=top.slice(0);a.push([top[top.length-1][0],bottom]);a.push([0,bottom]);return poly(a,fill)}
function bandTB(top,bot,fill){var a=top.slice(0),i;for(i=bot.length-1;i>=0;i--)a.push(bot[i]);return poly(a,fill)}
function shadowed(top,bottom,fill,dy){var s=[],i;for(i=0;i<top.length;i++)s.push([top[i][0],top[i][1]+dy]);return band(s,bottom,'rgba(40,20,0,.16)')+band(top,bottom,fill)}
function peaks(T,base,n,hmin,hmax,seed,fill,snow){
  var r=rnd(seed),P=[],i,o='',a=[];
  for(i=0;i<n;i++)P.push({x:(i+0.5)*T/n+(r()-0.5)*T/n*0.35,h:hmin+r()*(hmax-hmin),w:0.55+r()*0.25});
  var all=[];for(i=-1;i<=n;i++){var q=P[(i+n)%n];all.push({x:q.x+(i<0?-T:i>=n?T:0),h:q.h,w:q.w})}
  a.push([all[0].x-T/n,base]);
  for(i=0;i<all.length;i++){var p=all[i],hw=T/n*p.w;
    a.push([p.x-hw*0.6,base-p.h*0.42+(r()-0.5)*4]);a.push([p.x-hw*0.18,base-p.h*0.86]);a.push([p.x,base-p.h]);a.push([p.x+hw*0.2,base-p.h*0.84]);a.push([p.x+hw*0.62,base-p.h*0.4+(r()-0.5)*4]);
    if(i<all.length-1)a.push([(p.x+all[i+1].x)/2,base-Math.min(p.h,all[i+1].h)*0.18])}
  a.push([all[all.length-1].x+T/n,base]);a.push([all[all.length-1].x+T/n,base+400]);a.push([all[0].x-T/n,base+400]);
  var sh=[];for(i=0;i<a.length;i++)sh.push([a[i][0]+2,a[i][1]+5]);
  o+=poly(sh,'rgba(30,20,60,.15)')+poly(a,fill);
  if(snow)for(i=0;i<all.length;i++){var p2=all[i],hw2=T/n*p2.w,cy=base-p2.h;
    o+=poly([[p2.x,cy],[p2.x+hw2*0.19,cy+p2.h*0.15],[p2.x+hw2*0.07,cy+p2.h*0.12],[p2.x-hw2*0.02,cy+p2.h*0.19],[p2.x-hw2*0.1,cy+p2.h*0.12],[p2.x-hw2*0.18,cy+p2.h*0.15]],snow)}
  return o;
}
function sky(c){return 'background:'+c.sky[0]+';background:linear-gradient(180deg,'+c.sky[0]+' 0%,'+c.sky[1]+' 100%);'}
function svgDoc(T,H,body){return '<svg xmlns="http://www.w3.org/2000/svg" width="'+T+'" height="'+H+'" viewBox="0 0 '+T+' '+H+'"><defs>'+FILT+'</defs>'+body+'</svg>'}
function svgURL(s){return "url('data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s).replace(/'/g,'%27')+"')"}

/* fondo de papel con granitos */
var NOISE='';
function makeNoise(){
  if(NOISE)return NOISE;
  try{var c=document.createElement('canvas');c.width=c.height=120;var x=c.getContext('2d'),i,r=rnd(11);
    for(i=0;i<1700;i++){x.fillStyle=r()<0.5?'rgba(255,255,255,'+(0.08+r()*0.16).toFixed(2)+')':'rgba(70,40,10,'+(0.04+r()*0.07).toFixed(2)+')';x.fillRect(Math.floor(r()*120),Math.floor(r()*120),r()<0.2?2:1,r()<0.2?2:1)}
    for(i=0;i<26;i++){x.strokeStyle='rgba(90,60,20,.06)';x.lineWidth=1;x.beginPath();var ax=r()*120,ay=r()*120;x.moveTo(ax,ay);x.lineTo(ax+(r()-0.5)*14,ay+(r()-0.5)*14);x.stroke()}
    NOISE='url('+c.toDataURL('image/png')+')'}catch(e){NOISE='none'}
  return NOISE;
}

/* ---------- estilos ---------- */
var cssDone=false;
function addCSS(){
  if(cssDone)return;cssDone=true;
  var N=makeNoise(),PAPER='background-color:#FFF8EA;background-image:'+N+';';
  var CSS=[
'.av{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;color:'+INK+';font-family:'+BODY+';background:#FFF3E0;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:rgba(0,0,0,0)}',
'.av *{box-sizing:border-box}',
'.av-abs{position:absolute}',
'.av-e{display:block;background-position:center;background-repeat:no-repeat;background-size:contain;text-align:center;font-style:normal;font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;pointer-events:none}',
'.av button{font:inherit;color:inherit;border:0;padding:0;margin:0;background:none;cursor:pointer;-webkit-appearance:none;outline:none}',
'.av-h{font-family:'+HEAD+';font-weight:800;line-height:1.05}',
'.av-layer{position:absolute;left:0;top:0;background-repeat:repeat-x;background-position:0 0;-webkit-transform:translate3d(0,0,0);transform:translate3d(0,0,0);pointer-events:none}',
'.av-noise{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;background-image:'+N+'}',
'.av-paper{'+PAPER+'}',
'.av-card{position:absolute;border-radius:14px;box-shadow:0 6px 0 rgba(110,75,35,.22),0 16px 30px rgba(60,40,20,.2)}',
'.av-card:after{content:"";position:absolute;left:9px;top:9px;right:9px;bottom:9px;border:2.5px dashed rgba(196,160,104,.55);border-radius:9px;pointer-events:none}',
'.av-rb{position:absolute;border-radius:50%;background:#F2C94C !important;box-shadow:0 5px 0 #C9982A,0 9px 14px rgba(0,0,0,.14)}',
'.av-rb:active{-webkit-transform:translateY(4px);transform:translateY(4px);box-shadow:0 1px 0 #C9982A}',
'.av-yp{position:absolute;border-radius:999px;background:#F2C94C;box-shadow:0 5px 0 #C9982A,0 9px 14px rgba(0,0,0,.14);font-family:'+HEAD+';font-weight:800;color:'+INK+';text-align:center;white-space:nowrap}',
'.av-dlg{position:absolute;border-radius:10px;box-shadow:0 5px 0 rgba(110,75,35,.22),0 12px 24px rgba(40,25,10,.22);-webkit-transform:rotate(-.4deg);transform:rotate(-.4deg)}',
'.av-dn{position:absolute;left:0;right:0;font-family:'+BODY+';font-weight:900;letter-spacing:.2em;color:#D2601E;text-align:center}',
'.av-dt{position:absolute;font-family:'+HEAD+';font-weight:700;color:'+INK+';text-align:center;line-height:1.12;display:table}',
'.av-dt span{display:table-cell;vertical-align:middle}',
'.av-go{position:absolute;border-radius:18px;background:#F2C94C !important;box-shadow:0 7px 0 #C9982A,0 12px 18px rgba(0,0,0,.18);font-family:'+HEAD+';font-weight:800;color:'+INK+';text-align:center;z-index:5}',
'.av-go:active{-webkit-transform:translateY(5px);transform:translateY(5px);box-shadow:0 2px 0 #C9982A}',
'.av-go svg{display:inline-block !important;vertical-align:middle;margin:-4px 0 0 8px !important}',
'.av-cw{position:absolute;left:0;top:0;width:100%;height:100%;-webkit-transform-origin:50% 0;transform-origin:50% 0}',
'.av-tile{position:absolute;border-radius:18px;'+PAPER+'background-color:#FFFDF7 !important;border:4px solid #fff !important;box-shadow:0 5px 0 #E3D3B6,0 8px 14px rgba(90,60,20,.12);text-align:center}',
'.av-tile:active{-webkit-transform:translateY(3px);transform:translateY(3px);box-shadow:0 2px 0 #E3D3B6}',
'.av-tile.ok{background-color:#E2F6E4 !important;border-color:#55BE66 !important;box-shadow:0 5px 0 #9ED9A8}',
'.av-tile.bad{background-color:#FDE6E6 !important;border-color:#E5707A !important;box-shadow:0 5px 0 #F2B0B6}',
'.av-mark{position:absolute;right:-12px;top:-12px;width:40px;height:40px;line-height:40px;border-radius:20px;color:#fff;font-weight:900;font-size:24px;text-align:center;box-shadow:0 3px 8px rgba(0,0,0,.2);pointer-events:none;font-family:'+BODY+'}',
'.av-glyph{display:block;font-family:'+HEAD+';font-weight:800;text-align:center;pointer-events:none}',
'.av-box{position:absolute;border-radius:20px;background:#F3E8D2}',
'.av-slot{position:absolute;border-radius:50%;border:4px dashed #D2BE98}',
'.av-item{position:absolute;-webkit-transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s;transition:left .45s ease-in,top .45s ease-in,width .45s,height .45s}',
'.av-badge{position:absolute;right:-8px;top:-8px;width:36px;height:36px;line-height:36px;border-radius:18px;background:#E0573F;color:#fff;font-weight:900;font-size:21px;text-align:center;pointer-events:none;box-shadow:0 2px 6px rgba(0,0,0,.2);font-family:'+HEAD+'}',
'.av-mc{position:absolute;border-radius:16px;box-shadow:0 5px 0 rgba(0,0,0,.18);text-align:center;color:#fff;font-family:'+HEAD+';font-weight:800}',
'.av-mc.open{background:#fff !important;box-shadow:0 5px 0 #E8DCC6;border:4px solid #F0E6D4}',
'.av-mc.got{background:#E2F6E4 !important;border:4px solid #55BE66;box-shadow:0 5px 0 #9ED9A8}',
'.av-lion{position:absolute}',
'.av-in{position:absolute;left:0;top:0;width:100%;height:100%;-webkit-transform-origin:50% 100%;transform-origin:50% 100%}',
'.av-walk .av-in{-webkit-animation:avstep .35s ease-in-out infinite alternate;animation:avstep .35s ease-in-out infinite alternate}',
'.av-idle .av-in{-webkit-animation:avbreath 2.6s ease-in-out infinite;animation:avbreath 2.6s ease-in-out infinite}',
'.av-hop .av-in{-webkit-animation:avhop .7s ease-out 3;animation:avhop .7s ease-out 3}',
'.av-bk .av-eo{display:none}.av-bk .av-ec{display:inline !important}',
'.av-mo .av-m1{display:none}.av-mo .av-m2{display:inline !important}',
'.av-bob{-webkit-animation:avbob 2.4s ease-in-out infinite;animation:avbob 2.4s ease-in-out infinite}',
'.av-spin{-webkit-animation:avspin 60s linear infinite;animation:avspin 60s linear infinite}',
'.av-spin1{-webkit-animation:avspin1 .9s ease-out;animation:avspin1 .9s ease-out}',
'.av-glow{-webkit-animation:avglow 2.2s ease-in-out infinite alternate;animation:avglow 2.2s ease-in-out infinite alternate}',
'.av-tw{-webkit-animation:avglow 1.6s ease-in-out infinite alternate;animation:avglow 1.6s ease-in-out infinite alternate}',
'.av-flap{-webkit-animation:avflap .22s ease-in-out infinite alternate;animation:avflap .22s ease-in-out infinite alternate}',
'.av-flapy{-webkit-animation:avflapy .3s ease-in-out infinite alternate;animation:avflapy .3s ease-in-out infinite alternate}',
'.av-sway{-webkit-animation:avsway 3.5s ease-in-out infinite alternate;animation:avsway 3.5s ease-in-out infinite alternate}',
'.av-fish{-webkit-animation:avfish 5s linear infinite;animation:avfish 5s linear infinite}',
'.av-fly{-webkit-animation:avfly 9s ease-in-out infinite;animation:avfly 9s ease-in-out infinite}',
'.av-zz{-webkit-animation:avzz 3s ease-out infinite;animation:avzz 3s ease-out infinite}',
'.av-drop{-webkit-animation:avdrop .75s cubic-bezier(.3,1.25,.5,1);animation:avdrop .75s cubic-bezier(.3,1.25,.5,1)}',
'.av-out{-webkit-animation:avout .5s ease-in forwards;animation:avout .5s ease-in forwards}',
'.av-pop{-webkit-animation:avpop .6s;animation:avpop .6s}',
'.av-nope{-webkit-animation:avnope .5s;animation:avnope .5s}',
'.av-hint{-webkit-animation:avpulse 1s 3;animation:avpulse 1s 3}',
'.av-stk{position:absolute;border-radius:22%;background:#fff;border:4px solid #F2C94C !important;box-shadow:0 4px 0 rgba(110,75,35,.22),0 6px 12px rgba(60,40,20,.15);text-align:center}',
'.av-stk.empty{background:#EFE6D6;border:4px dashed #CDBFA6 !important;box-shadow:none;color:#BFAF94;font-family:'+HEAD+';font-weight:800}',
'#avStk .av-stk{position:relative;-webkit-transform:rotate(8deg);transform:rotate(8deg)}',
'.av-hand{position:absolute;right:-18%;bottom:-30%;width:62%;height:62%;z-index:6;pointer-events:none;-webkit-animation:avhand .6s ease-in-out infinite alternate;animation:avhand .6s ease-in-out infinite alternate;-webkit-filter:drop-shadow(0 3px 2px rgba(0,0,0,.3));filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}',
'.av-hand .av-e{-webkit-transform:rotate(-30deg);transform:rotate(-30deg)}',
'.av-pulse{-webkit-animation:avpulse 1.3s infinite;animation:avpulse 1.3s infinite}',
'.av-jump{-webkit-animation:avjump .8s;animation:avjump .8s}',
'.av-conf{position:absolute;top:-30px;width:12px;height:18px;border-radius:3px;pointer-events:none;z-index:20;-webkit-transition:-webkit-transform 2.2s cubic-bezier(.2,.6,.4,1),opacity 2.2s;transition:transform 2.2s cubic-bezier(.2,.6,.4,1),opacity 2.2s}',
'.av-title{position:absolute;left:0;right:0;text-align:center;font-family:'+HEAD+';font-weight:800;color:#2B2140;line-height:1;text-shadow:3px 0 #fff,-3px 0 #fff,0 3px #fff,0 -3px #fff,2px 2px #fff,-2px -2px #fff,2px -2px #fff,-2px 2px #fff,0 7px 0 rgba(90,60,20,.25)}',
'.av-st{position:absolute;border-radius:50%;'+PAPER+'box-shadow:0 6px 0 rgba(110,75,35,.25),0 12px 20px rgba(40,25,10,.18)}',
'.av-st:active{-webkit-transform:scale(.96);transform:scale(.96)}',
'.av-lab{position:absolute;border-radius:999px;'+PAPER+'box-shadow:0 4px 0 rgba(110,75,35,.2);text-align:center;white-space:nowrap;font-family:'+HEAD+';font-weight:800;pointer-events:none}'
  ];
  var kf=function(n,b){CSS.push('@-webkit-keyframes '+n+'{'+b.replace(/transform/g,'-webkit-transform')+'}@keyframes '+n+'{'+b+'}')};
  kf('avstep','from{transform:translateY(0) rotate(-2deg)}to{transform:translateY(-6%) rotate(2deg)}');
  kf('avbreath','50%{transform:scale(1.025,.975)}');
  kf('avhop','40%{transform:translateY(-22%) scale(.96,1.05)}75%{transform:translateY(0) scale(1.06,.94)}');
  kf('avbob','50%{transform:translateY(-10px) rotate(4deg)}');
  kf('avspin','to{transform:rotate(360deg)}');
  kf('avspin1','50%{transform:scale(1.35) rotate(180deg)}to{transform:scale(1) rotate(360deg)}');
  kf('avglow','from{opacity:.45}to{opacity:1}');
  kf('avflap','from{transform:scaleX(1)}to{transform:scaleX(.3)}');
  kf('avflapy','from{transform:scaleY(1)}to{transform:scaleY(.35)}');
  kf('avsway','from{transform:translateX(-24px)}to{transform:translateX(0)}');
  kf('avfish','0%{transform:translate(0,0) rotate(-50deg);opacity:0}4%{opacity:1}14%{transform:translate(40px,-70px) rotate(0)}26%{transform:translate(80px,0) rotate(55deg);opacity:1}28%{opacity:0}100%{opacity:0;transform:translate(80px,0)}');
  kf('avfly','0%{transform:translate(0,0)}25%{transform:translate(60px,-40px)}50%{transform:translate(120px,10px)}75%{transform:translate(50px,30px)}100%{transform:translate(0,0)}');
  kf('avzz','0%{transform:translate(0,0) scale(.6);opacity:0}20%{opacity:1}100%{transform:translate(30px,-70px) scale(1.2);opacity:0}');
  kf('avdrop','0%{transform:translateY(-110%) rotate(-5deg)}100%{transform:translateY(0) rotate(0)}');
  kf('avout','to{transform:translateY(-115%) rotate(4deg)}');
  kf('avpulse','50%{transform:scale(1.07)}');
  kf('avhand','from{transform:translate(0,0) rotate(-12deg)}to{transform:translate(-12%,-16%) rotate(-12deg)}');
  kf('avjump','35%{transform:translateY(-22%) rotate(-5deg)}65%{transform:translateY(0) rotate(4deg)}82%{transform:translateY(-6%)}');
  kf('avpop','30%{transform:scale(1.1) rotate(-3deg)}60%{transform:scale(.96) rotate(2deg)}');
  kf('avnope','20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}');
  var s=document.createElement('style');s.appendChild(document.createTextNode(CSS.join('\n')));document.getElementsByTagName('head')[0].appendChild(s);
}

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
function tf(el,t,tr){if(!el)return;el.style.webkitTransition=tr||'none';el.style.transition=tr||'none';el.style.webkitTransform=t;el.style.transform=t}
function rainbow(t){var w=String(t).split(' '),o=[],i;for(i=0;i<w.length;i++)o.push('<span style="color:'+RAIN[i%RAIN.length]+'">'+esc(w[i])+'</span>');return o.join(' ')}

/* ---------- el juego ---------- */
function start(o){
  addCSS();
  var R=o.root,W=0,H=0,P=null,tok=0,scr='',lock=false,tmr=[],ch=null,g=null,LAY=[],lionEl=null,budEl=null,lexpr='feliz',lwalk=false,talkI=null,blinkT=null,dyn=null,sayIds=['map'],mpos=0;
  var root=document.createElement('div');root.className='av';R.innerHTML='';R.appendChild(root);

  function load(){
    var p=null;try{p=o.load&&o.load()}catch(e){}
    if(!p||typeof p!=='object')p={};
    var q={done:[0,0,0,0],v:[0,0,0,0],lv:[[],[],[],[]],stk:[],st:+p.st||0,fresh:p.fresh!==false&&!p.done&&!(p.w>0||p.s>0)};
    if(p.lv&&p.lv.length===4)for(var j=0;j<4;j++)if(p.lv[j]&&p.lv[j].length)q.lv[j]=p.lv[j].slice(0,5);
    if(p.stk&&p.stk.length)for(j=0;j<p.stk.length;j++)if(typeof p.stk[j]==='string'&&q.stk.indexOf(p.stk[j])<0)q.stk.push(p.stk[j]);
    if(p.done&&p.done.length===4){for(var i=0;i<4;i++){q.done[i]=Math.max(0,Math.min(5,p.done[i]|0));q.v[i]=p.v&&p.v[i]?1:0}}
    else if(p.w>=0){for(i=0;i<4;i++)q.done[i]=i<p.w?5:i===p.w?(p.s|0):0}
    return q;
  }
  function save(){try{o.save&&o.save({done:P.done,v:P.v,lv:P.lv,stk:P.stk,st:P.st,fresh:!!P.fresh})}catch(e){}}
  function track(ev){try{STATS.track(ev);o.track&&o.track(ev)}catch(e){}}
  P=load();

  function later(f,ms){var t=setTimeout(f,ms);tmr.push(t);return t}
  function clearT(){for(var i=0;i<tmr.length;i++)clearTimeout(tmr[i]);tmr=[]}
  function mouth(on){
    clearInterval(talkI);talkI=null;
    if(lionEl)rmCls(lionEl,'av-mo');
    if(on)talkI=setInterval(function(){if(!lionEl)return;if(/av-mo/.test(lionEl.className))rmCls(lionEl,'av-mo');else lionEl.className+=' av-mo'},170);
  }
  function hush(){tok++;mouth(false);try{o.stop&&o.stop()}catch(e){}}
  function talk(ids,cb){
    hush();var my=tok,i=0;
    (function next(){
      if(my!==tok)return;
      if(i>=ids.length){mouth(false);if(scr==='play'&&ch&&!ch.solved)dlg(PH[ch.id]);if(cb)cb();return}
      var id=ids[i++],t=PH[id]||'',done=false,to=null;
      dlg(t);mouth(true);
      var fin=function(){if(done)return;done=true;clearTimeout(to);mouth(false);setTimeout(next,180)};
      to=setTimeout(fin,2500+t.length*110);
      try{o.say(id,t,fin)}catch(e){fin()}
    })();
  }
  function blink(){
    clearTimeout(blinkT);
    blinkT=setTimeout(function(){if(lionEl){lionEl.className+=' av-bk';setTimeout(function(){rmCls(lionEl,'av-bk')},140)}blink()},2200+Math.random()*2600);
  }
  blink();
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
      if(i%4===0){c.style.borderRadius='50%';c.style.width=c.style.height='14px'}
      root.appendChild(c);
      var dx=Math.round((Math.random()-0.5)*160),dy=Math.round(H*(0.75+Math.random()*0.4)),r=Math.round(Math.random()*720-360);
      setTimeout(function(){var t='translate('+dx+'px,'+dy+'px) rotate('+r+'deg)';c.style.webkitTransform=t;c.style.transform=t;c.style.opacity='0.2'},30+Math.random()*250);
      setTimeout(function(){if(c.parentNode)c.parentNode.removeChild(c)},2700);
    })(i);
  }
  function unlocked(i){return i===0||P.done[i-1]>=5}

  /* medidas de la pantalla */
  function size(){
    W=root.clientWidth||R.clientWidth||window.innerWidth;H=root.clientHeight||R.clientHeight||window.innerHeight;
    var land=W>H*1.05,G=Math.round(H*(land?0.6:0.63)),pb=Math.round(Math.max(18,H*0.062)),hz=Math.round(G-H*(land?0.14:0.11));
    var LH=Math.round(land?Math.min(H*0.34,W*0.24):Math.min(H*0.17,W*0.4)),LW=Math.round(LH*200/262);
    var bs=Math.round(Math.max(46,Math.min(64,Math.min(W,H)*0.085)));
    var dh=Math.round(Math.max(72,Math.min(124,H*(land?0.17:0.12)))),dw=Math.min(W-24,920);
    g={land:land,G:G,pb:pb,hz:hz,LH:LH,LW:LW,lx:Math.round(land?W*0.04:W*0.06),feet:Math.round(G+pb*0.62),bs:bs,tb:12+bs,
       dh:dh,dw:dw,dx:Math.round((W-dw)/2),dy:H-dh-12,u:Math.min(H,W*1.3)/100};
    /* animaciones que dependen del tamaño */
    if(!dyn){dyn=document.createElement('style');document.getElementsByTagName('head')[0].appendChild(dyn)}
    var k=function(n,b){return '@-webkit-keyframes '+n+'{'+b.replace(/transform/g,'-webkit-transform')+'}@keyframes '+n+'{'+b+'}'};
    dyn.textContent=k('avdrift','from{transform:translateX(-320px)}to{transform:translateX('+(W+40)+'px)}')+
      k('avbat','0%{transform:translate(-80px,0)}25%{transform:translate('+Math.round(W*0.27)+'px,-30px)}50%{transform:translate('+Math.round(W*0.55)+'px,20px)}75%{transform:translate('+Math.round(W*0.8)+'px,-24px)}100%{transform:translate('+(W+80)+'px,0)}')+
      k('avsnow','from{transform:translate(0,-30px)}to{transform:translate(40px,'+(H+30)+'px)}');
  }

  /* ---------- escena (capas que se mueven) ---------- */
  function tiles(wi){
    var c=SC[wi],G=g.G,hz=g.hz,pb=g.pb,u=g.u,T,s,r,i,x,items,out=[];
    /* lejos */
    T=Math.round(Math.max(W,700)*1.3);s='';
    if(c.cave){
      var top=[],k=Math.round(T/60),rr=rnd(41);
      top.push([0,0]);for(i=0;i<k;i++){var x0=i*T/k,len=(i%3===0?0.16:0.06+rr()*0.06)*H;top.push([x0+T/k*0.15,H*0.04]);top.push([x0+T/k*0.5,H*0.04+len]);top.push([x0+T/k*0.85,H*0.04])}
      top.push([T,0]);
      s+=shadowed(ridge(T,hz-H*0.08,H*0.05,5,30,4),H,c.far[0],5)+shadowed(ridge(T,hz-H*0.02,H*0.03,9,26,3),H,c.far[1],5);
      s+=poly(top,'#1E173A');
    }else if(wi===0||c.night){
      s+=shadowed(ridge(T,hz-H*0.11,H*0.06,3,24,3),H,c.far[0],6)+shadowed(ridge(T,hz-H*0.04,H*0.04,7,22,3),H,c.far[1],6);
    }else{
      s+=peaks(T,hz+H*0.02,3,H*0.2,H*0.33,wi*13+1,c.far[0],c.snow);
      s+=peaks(T,hz+H*0.03,4,H*0.08,H*0.15,wi*17+5,c.far[1],null);
    }
    out.push({T:T,svg:s,sp:0.15});
    /* medio: pradera y árboles */
    T=Math.round(Math.max(W,700)*1.1);r=rnd(wi*31+7);
    s=shadowed(ridge(T,hz,H*0.012,wi+21,16,2.5),H,c.grass2,5);
    items=[];var n=Math.max(4,Math.round(T/(u*16)));
    for(i=0;i<n;i++){x=(i+0.2+r()*0.6)*T/n;items.push({x:x,y:hz+(G-hz)*(0.08+r()*0.55),k:r(),t:r()})}
    items.sort(function(a,b){return a.y-b.y});
    for(i=0;i<items.length;i++){var it=items[i],sc=0.75+(it.y-hz)/(G-hz)*0.5,h=u*(13+it.k*7)*sc,one='';
      var draw=function(xx){
        if(wi===0)return it.t<0.5?palm(xx,it.y,h*1.35,c):it.t<0.8?roundTree(xx,it.y,h,c.mid,c.mid2,c.trunk):bush(xx,it.y,h*0.55,c.mid,c.mid2);
        if(wi===1)return it.t<0.55?roundTree(xx,it.y,h,c.mid,c.mid2,c.trunk):it.t<0.8?bush(xx,it.y,h*0.5,c.mid2,c.mid):wrapG(reed(xx,it.y,h*0.6));
        if(wi===2)return it.t<0.45?wrapG(stalag(xx,it.y,h*0.42,h*(0.7+it.k*0.6),c.mid)):it.t<0.75?crystal(xx,it.y,h*0.45,it.k<0.5?'#7FE3E8':'#E58BE0'):wrapG(mushroom(xx,it.y,h*0.35,'#B98AF0'));
        if(wi===3)return it.t<0.7?pine(xx,it.y,h*1.15,c.mid,true):wrapG(rockS(xx,it.y,h*0.6,'#A7A2B8'));
        return it.t<0.6?roundTree(xx,it.y,h,c.mid,c.mid2,c.trunk):bush(xx,it.y,h*0.55,c.mid,c.mid2);
      };
      one=draw(it.x);if(it.x<T*0.2)one+=draw(it.x+T);if(it.x>T*0.8)one+=draw(it.x-T);s+=one}
    out.push({T:T,svg:s,sp:0.45});
    /* cerca: sendero y tierra */
    T=Math.round(Math.max(W,600));r=rnd(wi*7+3);
    var gtop=ridge(T,G-H*0.03,H*0.004,wi+51,12,3),ptop=ridge(T,G,1,wi+61,14,1.5),pbot=ridge(T,G+pb,1.5,wi+71,14,2),lip=ridge(T,G+pb+H*0.022,H*0.004,wi+81,10,3);
    s=band(gtop,H,c.grass);
    n=Math.round(T/(u*9));
    for(i=0;i<n;i++){x=(i+r())*T/n;var yy=G-H*0.004,fs=u*(1.6+r()*1.6);s+=r()<0.45?flowerS(x,yy,fs*1.2,['#FF8A7A','#FFFFFF','#FFD23F','#E58BE0','#7FB8F0'][Math.floor(r()*5)]):tuft(x,yy,fs,c.grass2)}
    s+='<g filter="url(#p)">'+bandTB(ptop,pbot,c.path)+'</g>';
    for(i=0;i<Math.round(T/(u*7));i++)s+=ell(r()*T,G+pb*(0.2+r()*0.6),u*(0.3+r()*0.5),u*(0.2+r()*0.3),c.path2);
    if(c.water){
      s+=shadowed(lip,H,c.grass,0)+shadowed(ridge(T,G+pb+H*0.03,H*0.004,wi+91,18,2),H,c.water[0],4)+shadowed(ridge(T,G+pb+H*0.11,H*0.01,wi+93,20,3),H,c.water[1],4)+shadowed(ridge(T,G+pb+H*0.21,H*0.01,wi+95,22,3),H,c.water[2],4);
    }else{
      s+=shadowed(lip,H,c.grass,4)+shadowed(ridge(T,G+pb+H*0.035,H*0.008,wi+91,18,3),H,c.dirt[0],5)+shadowed(ridge(T,G+pb+H*0.13,H*0.012,wi+93,22,4),H,c.dirt[1],5)+shadowed(ridge(T,G+pb+H*0.24,H*0.012,wi+95,24,4),H,c.dirt[2],5);
      for(i=0;i<Math.round(T/(u*4));i++){x=r()*T;var y2=G+pb+H*(0.06+r()*0.3);s+='<path d="M'+n1(x)+' '+n1(y2)+' l'+n1(u*(r()-0.5)*1.6)+' '+n1(u*(r()-0.5)*1.6)+'" stroke="rgba(255,240,220,.18)" stroke-width="1.2"/>'}
    }
    out.push({T:T,svg:s,sp:1});
    return out;
  }
  function sunHTML(x,y,s){
    var o='',i;for(i=0;i<12;i++)o+='<rect x="47" y="2" width="6" height="15" rx="3" fill="#F7C948" transform="rotate('+(i*30)+' 50 50)"/>';
    return '<div class="av-abs av-spin" style="'+box(x,y,s,s)+'"><svg viewBox="0 0 100 100" width="100%" height="100%">'+o+circ(50,50,29,'#F7C948')+circ(50,50,25,'none',stitch(1.5))+'</svg></div>';
  }
  function cloudHTML(y,s,dur,del){
    return '<div class="av-abs" style="left:0;top:'+px(y)+';width:'+px(s)+';height:'+px(s*0.5)+';-webkit-animation:avdrift '+dur+'s linear '+del+'s infinite;animation:avdrift '+dur+'s linear '+del+'s infinite"><svg viewBox="0 0 200 100" width="100%" height="100%">'+
      '<g transform="translate(3,6)" fill="rgba(60,80,110,.15)">'+circ(60,62,30,'rgba(60,80,110,.15)')+circ(100,48,40,'rgba(60,80,110,.15)')+circ(145,62,30,'rgba(60,80,110,.15)')+'</g>'+
      circ(60,62,30,'#fff')+circ(100,48,40,'#fff')+circ(145,62,30,'#fff')+'<rect x="40" y="62" width="125" height="30" rx="15" fill="#fff"/></svg></div>';
  }
  function ambient(wi){
    var c=SC[wi],h='',s=Math.min(W,H)*0.2,i,u=g.u;
    if(c.sun)h+=sunHTML(W-s-W*0.1,g.tb+4,s);
    if(c.night){
      for(i=0;i<26;i++){var r1=rnd(i*3+1),q=2+r1()*4;h+='<div class="av-abs av-tw" style="'+box(r1()*W,r1()*g.hz*0.85,q,q)+'border-radius:50%;background:#fff;-webkit-animation-delay:'+(r1()*2).toFixed(1)+'s;animation-delay:'+(r1()*2).toFixed(1)+'s"></div>'}
      h+='<div class="av-abs" style="'+box(W*0.72,g.tb+6,s*0.75,s*0.75)+'"><svg viewBox="0 0 100 100" width="100%" height="100%">'+circ(50,50,40,'#FFF4C8')+circ(36,40,7,'#EFE2AE')+circ(60,62,9,'#EFE2AE')+circ(64,34,5,'#EFE2AE')+'</svg></div>';
    }
    if(!c.cave&&!c.night){h+=cloudHTML(g.tb+H*0.02,u*24,70,-10)+cloudHTML(g.tb+H*0.1,u*17,55,-38)+cloudHTML(g.tb+H*0.05,u*20,85,-60)}
    return h;
  }
  function critters(wi){
    var h='',u=g.u,i;
    if(wi===0)for(i=0;i<2;i++)h+='<div class="av-abs av-fly" style="'+box(W*(0.35+i*0.3),g.hz-u*(6+i*5),u*5,u*4)+'-webkit-animation-delay:-'+(i*4)+'s;animation-delay:-'+(i*4)+'s"><div class="av-abs av-flap" style="left:0;top:0;width:100%;height:100%"><svg viewBox="0 0 50 40" width="100%" height="100%">'+
      ell(15,14,12,10,i?'#FF8A3D':'#E58BE0')+ell(35,14,12,10,i?'#FF8A3D':'#E58BE0')+ell(17,29,8,7,i?'#FFC145':'#B98AF0')+ell(33,29,8,7,i?'#FFC145':'#B98AF0')+'<rect x="23" y="8" width="4" height="26" rx="2" fill="#3A2418"/></svg></div></div>';
    if(wi===1){
      for(i=0;i<2;i++)h+='<div class="av-abs av-fish" style="'+box(W*(0.3+i*0.4),g.G+g.pb+H*(0.1+i*0.07),u*5,u*3)+'-webkit-animation-delay:'+(i*2.4)+'s;animation-delay:'+(i*2.4)+'s"><svg viewBox="0 0 50 30" width="100%" height="100%"><path d="M4 15 Q20 0 38 15 Q20 30 4 15 Z" fill="#FF8A3D"/><path d="M36 15 L48 5 L48 25 Z" fill="#F2603E"/>'+circ(13,13,2.5,'#3A2418')+'</svg></div>';
      h+='<div class="av-abs av-sway" style="left:-30px;top:'+px(g.G+g.pb+H*0.05)+';width:'+px(W+60)+';height:'+px(H)+';background-repeat:repeat;background-size:'+px(u*16)+' '+px(u*7)+';background-image:'+svgURL('<svg xmlns="http://www.w3.org/2000/svg" width="160" height="70" viewBox="0 0 160 70"><path d="M20 20 q10 -8 20 0 t20 0 M95 52 q10 -8 20 0 t20 0" stroke="#fff" stroke-opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/></svg>')+'"></div>';
    }
    if(wi===2){
      for(i=0;i<2;i++)h+='<div class="av-abs" style="left:0;top:'+px(g.tb+H*(0.1+i*0.1))+';width:'+px(u*7)+';height:'+px(u*4)+';-webkit-animation:avbat '+(11+i*5)+'s linear -'+(i*6)+'s infinite;animation:avbat '+(11+i*5)+'s linear -'+(i*6)+'s infinite"><div class="av-abs av-flapy" style="left:0;top:0;width:100%;height:100%"><svg viewBox="0 0 70 40" width="100%" height="100%"><path d="M35 14 Q22 0 2 8 Q12 14 10 24 Q20 18 28 26 Z M35 14 Q48 0 68 8 Q58 14 60 24 Q50 18 42 26 Z" fill="#251B44"/>'+ell(35,20,8,10,'#251B44')+circ(32,18,1.8,'#FFD23F')+circ(38,18,1.8,'#FFD23F')+'</svg></div></div>';
      var cr=rnd(77);for(i=0;i<5;i++){var cs=u*(3+cr()*3);h+='<div class="av-abs av-glow" style="'+box(cr()*W,g.hz-H*0.03-cr()*H*0.08,cs,cs)+'-webkit-animation-delay:-'+(cr()*2).toFixed(1)+'s;animation-delay:-'+(cr()*2).toFixed(1)+'s"><svg viewBox="0 0 50 50" width="100%" height="100%">'+circ(25,25,22,'#BFF6FF',' opacity=".35"')+crystal(25,42,30,i%2?'#7FE3E8':'#E58BE0')+'</svg></div>'}
    }
    if(wi===3){var sr=rnd(5);for(i=0;i<12;i++){var q2=u*(0.8+sr()*1.2),d=(7+sr()*6).toFixed(1);h+='<div class="av-abs" style="'+box(sr()*W,0,q2,q2)+'border-radius:50%;background:#fff;opacity:.9;-webkit-animation:avsnow '+d+'s linear -'+(sr()*10).toFixed(1)+'s infinite;animation:avsnow '+d+'s linear -'+(sr()*10).toFixed(1)+'s infinite"></div>'}
      h+='<div class="av-abs" style="left:0;top:'+px(g.tb+H*0.06)+';width:'+px(u*6)+';height:'+px(u*3)+';-webkit-animation:avdrift 24s linear -5s infinite;animation:avdrift 24s linear -5s infinite"><div class="av-abs av-flapy" style="left:0;top:0;width:100%;height:100%"><svg viewBox="0 0 60 30" width="100%" height="100%"><path d="M4 8 Q18 4 30 18 Q42 4 56 8" stroke="#3A2A4E" stroke-width="5" fill="none" stroke-linecap="round"/></svg></div></div>';
    }
    return h;
  }
  function sceneHTML(wi){
    var c=SC[wi],t=tiles(wi),h='<div class="av-abs" style="left:0;top:0;width:100%;height:100%;'+sky(c)+'"></div>'+ambient(wi),i;
    LAY=[];
    for(i=0;i<t.length;i++){
      h+='<div class="av-layer" id="avLy'+i+'" style="width:'+px(W+2*t[i].T)+';height:'+px(H)+';background-image:'+svgURL(svgDoc(t[i].T,H,t[i].svg))+';background-size:'+px(t[i].T)+' '+px(H)+'"></div>';
      LAY.push({T:t[i].T,sp:t[i].sp,off:0});
      if(i===1)h+=critters(wi).replace(/av-fish|av-sway/g,function(m){return m});
    }
    return h+'<div class="av-noise"></div>';
  }
  function bindLayers(){for(var i=0;i<LAY.length;i++){LAY[i].el=document.getElementById('avLy'+i);LAY[i].off=0}}
  function shift(f,ms){
    for(var i=0;i<LAY.length;i++)(function(l){
      if(!l.el)return;var tg=l.off+l.sp*W*f;
      tf(l.el,'translate3d('+(-tg).toFixed(1)+'px,0,0)','-webkit-transform '+ms+'ms ease-in-out,transform '+ms+'ms ease-in-out');
      later(function(){l.off=tg%l.T;tf(l.el,'translate3d('+(-l.off).toFixed(1)+'px,0,0)')},ms+40);
    })(LAY[i]);
  }

  /* León y la estrellita */
  function actorsHTML(x,feet,LH){
    var LW=LH*200/262,bs=LH*0.3;
    return '<div class="av-lion av-idle" id="avLion" style="'+box(x,feet-LH,LW,LH)+'"><div class="av-in">'+lionSVG(false,lexpr,true,false)+'</div></div>'+
      '<div class="av-abs" id="avBud" style="'+box(x+LW*0.88,feet-LH*0.66,bs,bs)+'"><div class="av-abs av-bob" style="left:0;top:0;width:100%;height:100%">'+buddySVG()+'</div></div>';
  }
  function bindActors(){lionEl=document.getElementById('avLion');budEl=document.getElementById('avBud')}
  function setLion(expr,walk){
    lexpr=expr;lwalk=!!walk;if(!lionEl)return;
    lionEl.className='av-lion '+(walk?'av-walk':'av-idle');
    lionEl.firstChild.innerHTML=lionSVG(false,expr,true,walk);
  }
  function hop(){if(!lionEl)return;rmCls(lionEl,'av-idle');addCls(lionEl,'av-hop');later(function(){if(lionEl&&!lwalk){rmCls(lionEl,'av-hop');lionEl.className+=' av-idle'}},2200)}

  /* barra de arriba y cuadro de diálogo */
  function topHTML(leftA,leftIc,prog){
    var b=g.bs,h='<button class="av-rb" data-a="'+leftA+'" style="'+box(14,12,b,b)+'">'+icon(leftIc,b*0.56)+'</button>';
    var sw=b*2.1;
    h+='<div class="av-yp" style="'+box(W-14-sw,12+b*0.1,sw,b*0.8)+'font-size:'+px(b*0.42)+';line-height:'+px(b*0.8)+'"><span style="display:inline-block;width:'+px(b*0.5)+';height:'+px(b*0.5)+';vertical-align:middle;margin:-5px 6px 0 0">'+starSVG(true)+'</span><span id="avSt">'+P.st+'</span></div>';
    if(prog){var ss=Math.min(b*0.5,(W-4*b)/6),pw=ss*5+ss*1.4,k;
      h+='<div class="av-yp av-paper" style="'+box((W-pw)/2,12+b*0.12,pw,b*0.76)+'background-color:#FFF8EA;box-shadow:0 4px 0 rgba(110,75,35,.2);padding-top:'+px((b*0.76-ss)/2)+'" id="avProg">';
      for(k=0;k<5;k++)h+='<span style="display:inline-block;width:'+px(ss)+';height:'+px(ss)+';margin:0 1px">'+starSVG(k<P.done[cur])+'</span>';
      h+='</div>'}
    return h;
  }
  function dlgHTML(name){
    var d=g,rb=Math.min(d.dh*0.6,58);
    return '<div class="av-dlg av-paper" style="'+box(d.dx,d.dy,d.dw,d.dh)+'">'+
      '<div class="av-dn" style="top:'+px(d.dh*0.09)+';font-size:'+px(Math.max(11,d.dh*0.15))+'">'+(name||'LEÓN')+'</div>'+
      '<div class="av-dt" id="avDT" style="'+box(16+rb*0.3,d.dh*0.27,d.dw-30-rb*1.6,d.dh*0.68)+'"><span></span></div>'+
      '<button class="av-rb" data-a="say" style="'+box(d.dw-rb-12,(d.dh-rb)/2,rb,rb)+'">'+icon('spk',rb*0.55)+'</button></div>';
  }
  function dlg(t){
    var el=document.getElementById('avDT');if(!el||t==null)return;
    var w=parseFloat(el.style.width),h=parseFloat(el.style.height),L=Math.max(4,t.length);
    var fs=Math.min(g.dh*0.32,34);
    while(fs>13&&Math.ceil(L*fs*0.6/w)*fs*1.14>h)fs-=1;
    el.style.fontSize=px(fs);el.firstChild.innerHTML=esc(t);
  }
  function startScene(wi){
    clearT();hush();size();
    var h=sceneHTML(wi);
    return h;
  }

  /* ---------- intro (la estrellita se cae) ---------- */
  function renderIntro(){
    scr='intro';sayIds=['intro'];
    var h=startScene(4),LH=g.land?g.LH*1.15:g.LH*1.2,x=W*(g.land?0.3:0.22);
    lexpr='dormido';
    h+=actorsHTML(x,g.feet,LH);
    for(var i=0;i<3;i++)h+='<div class="av-abs av-h av-zz" id="avZ'+i+'" style="left:'+px(x+LH*0.55)+';top:'+px(g.feet-LH*1.02)+';font-size:'+px(LH*0.16)+';color:#fff;-webkit-animation-delay:'+i+'s;animation-delay:'+i+'s">z</div>';
    h+='<div id="avUI">'+topHTML('home','home')+dlgHTML()+'</div>';
    root.innerHTML=h;bindLayers();bindActors();
    var LW=LH*200/262,bx=x+LW*0.88,by=g.feet-LH*0.66;
    tf(budEl,'translate('+px(W-bx)+','+px(-by-LH)+') rotate(-200deg)');
    dlg('…');
    later(function(){tf(budEl,'translate(0,0) rotate(0)','-webkit-transform 1.5s cubic-bezier(.5,0,.8,.6),transform 1.5s cubic-bezier(.5,0,.8,.6)')},700);
    later(function(){
      for(var i=0;i<3;i++){var z=document.getElementById('avZ'+i);if(z)z.parentNode.removeChild(z)}
      confetti(18);setLion('wow');hop();addCls(budEl,'av-spin1');
    },2250);
    later(function(){setLion('feliz');talk(['intro'],showGo)},3000);
    later(showGo,12000);
    function showGo(){
      if(scr!=='intro'||document.getElementById('avGo'))return;
      var nw=Math.min(300,W*0.6),nh=Math.max(58,Math.min(74,H*0.085)),ui=document.getElementById('avUI');
      var b=document.createElement('div');
      b.innerHTML='<button class="av-go av-pulse" data-a="go" id="avGo" style="'+box((W-nw)/2,g.dy-nh-24,nw,nh)+'font-size:'+px(nh*0.42)+';line-height:'+px(nh)+'">¡Vamos!'+icon('next',nh*0.5)+'</button>';
      ui.appendChild(b.firstChild);
    }
  }

  /* ---------- mapa de mundos ---------- */
  var ST=[];
  function stationIcon(i){
    var c=SC[i],o='';
    if(i===0)o=ell(50,86,34,8,'#86B947')+palm(46,86,78,c);
    if(i===1)o='<path d="M8 62 Q20 54 32 62 T56 62 T80 62 T96 62 V92 H8 Z" fill="#4AAFD3"/><path d="M14 74 q8 -6 16 0 M54 82 q8 -6 16 0" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round"/>'+reed(16,62,40)+'<g transform="rotate(-25 62 46)"><path d="M44 46 Q58 32 74 46 Q58 60 44 46 Z" fill="#FF8A3D"/><path d="M72 46 L84 37 L84 55 Z" fill="#F2603E"/>'+circ(52,44,2.6,'#3A2418')+'</g>';
    if(i===2)o='<path d="M6 92 Q8 30 50 22 Q92 30 94 92 Z" fill="#6B59A0"/><path d="M30 92 Q30 52 50 50 Q70 52 70 92 Z" fill="#1E173A"/>'+crystal(20,92,26,'#7FE3E8')+crystal(80,92,22,'#E58BE0')+circ(44,70,3,'#FFD23F')+circ(56,70,3,'#FFD23F');
    if(i===3)o=poly([[4,92],[50,14],[96,92]],'#8E9FCF')+poly([[50,14],[64,38],[56,34],[50,42],[44,34],[36,38]],'#FAFCFF')+'<path d="M50 14 V0" stroke="#5A2E1F" stroke-width="3"/>'+poly([[51,0],[66,5],[51,10]],'#E0573F')+pine(18,92,34,'#3E8E6C',true)+pine(84,92,28,'#3E8E6C',true);
    return '<svg viewBox="0 0 100 100" width="100%" height="100%"><defs>'+FILT+'</defs>'+o+'</svg>';
  }
  function mapLayout(){
    var S,land=g.land,tfz=Math.min(W*0.12,H*0.1,78),top0,bot0,i,fr;
    S=Math.round(land?Math.min(W*0.14,H*0.22,150):Math.min(W*0.26,H*0.125,150));
    top0=g.tb+tfz*1.9+S*0.55;bot0=g.dy-S*0.9-10;
    ST=[];
    if(land){fr=[0.95,0.25,0.9,0.05];for(i=0;i<4;i++)ST.push({x:W*(0.14+0.24*i),y:top0+(bot0-top0)*fr[i]})}
    else{for(i=0;i<4;i++)ST.push({x:W*(i%2?0.72:0.28),y:bot0-(bot0-top0)*i/3})}
    return {S:S,tf:tfz};
  }
  function lionAt(i,S){var p=ST[i],LH=S*1.05,LW=LH*200/262,side=p.x<W/2?1:-1;return {x:p.x+side*S*0.42-(side<0?LW:0)-side*LW*0.15,feet:p.y+S*0.5,LH:LH}}
  function renderMap(){
    scr='map';sayIds=['map'];lexpr='feliz';
    var h=startScene(0),M=mapLayout(),S=M.S,i,c=SC[0];
    /* el camino que une los mundos */
    var P2=[{x:ST[0].x-W*0.3,y:H+40}].concat(ST).concat([{x:ST[3].x+W*0.3,y:ST[3].y-H*0.1}]),d='M'+n1(P2[1].x)+' '+n1(P2[1].y);
    d='M'+n1(P2[0].x)+' '+n1(P2[0].y);
    for(i=0;i<P2.length-1;i++){var p0=P2[Math.max(0,i-1)],p1=P2[i],p2=P2[i+1],p3=P2[Math.min(P2.length-1,i+2)];
      d+=' C'+n1(p1.x+(p2.x-p0.x)/6)+' '+n1(p1.y+(p2.y-p0.y)/6)+' '+n1(p2.x-(p3.x-p1.x)/6)+' '+n1(p2.y-(p3.y-p1.y)/6)+' '+n1(p2.x)+' '+n1(p2.y)}
    var pw=S*0.36;
    h+='<div class="av-abs" style="left:0;top:0;width:100%;height:100%;pointer-events:none"><svg width="100%" height="100%" viewBox="0 0 '+W+' '+H+'">'+
      '<path d="'+d+'" stroke="rgba(60,40,10,.18)" stroke-width="'+n1(pw)+'" fill="none" stroke-linecap="round" transform="translate(2,6)"/>'+
      '<path d="'+d+'" stroke="'+c.path+'" stroke-width="'+n1(pw)+'" fill="none" stroke-linecap="round"/>'+
      '<path d="'+d+'" stroke="#fff" stroke-opacity=".7" stroke-width="'+n1(pw*0.12)+'" stroke-dasharray="'+n1(pw*0.4)+' '+n1(pw*0.5)+'" fill="none" stroke-linecap="round"/></svg></div>';
    h+='<div class="av-title" style="top:'+px(g.tb+4)+'"><div style="display:inline-block;background:#F2C94C;border-radius:999px;padding:2px 18px 0;font-size:'+px(M.tf*0.42)+';text-shadow:none;box-shadow:0 4px 0 #C9982A;-webkit-transform:rotate(-2deg);transform:rotate(-2deg)">La aventura de</div>'+
      '<div style="font-size:'+px(M.tf)+';margin-top:'+px(M.tf*0.08)+'">León</div></div>';
    for(i=0;i<4;i++){var p=ST[i],op=unlocked(i),wc=WS[i],k;
      h+='<button class="av-st'+(op?'':' locked')+'" data-a="world" data-i="'+i+'" style="'+box(p.x-S/2,p.y-S/2,S,S)+'border:'+px(Math.max(4,S*0.05))+' solid '+(op?wc.to:'#CFC3AD')+'">'+
        '<span class="av-abs" style="'+box(S*0.12,S*0.1,S*0.66,S*0.66)+'">'+stationIcon(i)+'</span>'+
        (op?'':'<span class="av-abs" style="left:0;top:0;right:0;bottom:0;border-radius:50%;background:rgba(240,232,218,.62)"></span><span class="av-abs" style="'+box(S*0.24,S*0.2,S*0.42,S*0.42)+'">'+icon('lock',S*0.42)+'</span>')+'</button>';
      var lw=Math.max(S*1.15,WORLDS[i].n.length*S*0.11+20),lh=S*0.34;
      h+='<div class="av-lab" style="'+box(p.x-lw/2,p.y+S*0.44,lw,lh)+'font-size:'+px(lh*0.42)+';line-height:'+px(lh*0.62)+';padding-top:'+px(lh*0.06)+';color:'+(op?wc.to:'#A39580')+'">'+WORLDS[i].n+'<br>';
      var ss=lh*0.3;for(k=0;k<5;k++)h+='<span style="display:inline-block;width:'+px(ss)+';height:'+px(ss)+';margin:0 1px">'+starSVG(op&&k<P.done[i])+'</span>';
      h+='</div>'}
    mpos=0;for(i=0;i<4;i++)if(unlocked(i))mpos=i;
    if(cur<=mpos&&P.done[cur]<5)mpos=cur;
    var la=lionAt(mpos,S);
    h+=actorsHTML(la.x,la.feet,la.LH);
    h+='<div id="avUI">'+topHTML('home','home')+'<button class="av-rb" data-a="album" id="avAlbum" style="'+box(26+g.bs,12,g.bs,g.bs)+'">'+icon('book',g.bs*0.6)+'</button>'+dlgHTML()+'</div>';
    root.innerHTML=h;bindLayers();bindActors();
    dlg(PH.map);
  }
  function walkMapTo(i,cb){
    var M=mapLayout(),a=lionAt(mpos,M.S),b=lionAt(i,M.S);
    if(i===mpos){hop();later(cb,700);return}
    var dx=b.x-a.x,dy=b.feet-a.feet,ms=Math.round(Math.min(1800,Math.max(800,Math.sqrt(dx*dx+dy*dy)*2.2)));
    setLion('feliz',true);
    var t='translate('+px(dx)+','+px(dy)+')',tr='-webkit-transform '+ms+'ms ease-in-out,transform '+ms+'ms ease-in-out';
    tf(lionEl,t,tr);tf(budEl,t,tr);
    later(function(){mpos=i;setLion('feliz');cb()},ms+60);
  }

  /* ---------- jugar un mundo ---------- */
  var cur=0;
  function cardRect(){
    var x0,x1,y0=g.tb+12,y1;
    if(g.land){x0=g.lx+g.LW*1.32+10;x1=W-16;y1=g.dy-Math.max(56,Math.min(72,H*0.08))*0.5-14}
    else{x0=12;x1=W-12;y1=g.feet-g.LH-14;if(y1-y0<260)y1=Math.min(g.dy-20,y0+260)}
    var w=Math.min(x1-x0,1000);x0=x0+(x1-x0-w)/2;
    return {x:x0,y:y0,w:w,h:y1-y0};
  }
  function openWorld(i){
    cur=i;
    if(P.done[i]>=5){P.done[i]=0;P.v[i]=1-P.v[i];save()}
    var first=P.done[i]===0;
    scr='play';lexpr='feliz';ch=null;
    var h=startScene(i);
    h+=actorsHTML(g.lx,g.feet,g.LH);
    h+='<div id="avCW"></div><div id="avUI">'+topHTML('worlds','map',true)+dlgHTML()+'</div>';
    root.innerHTML=h;bindLayers();bindActors();
    dlg(PH['w'+(i+1)+'in']);
    var off=-(g.lx+g.LW*1.6);
    tf(lionEl,'translateX('+px(off)+')');tf(budEl,'translateX('+px(off)+')');
    void lionEl.offsetWidth;
    setLion('feliz',true);
    tf(lionEl,'translateX(0)','-webkit-transform 1.7s ease-out,transform 1.7s ease-out');tf(budEl,'translateX(0)','-webkit-transform 1.7s ease-out,transform 1.7s ease-out');
    shift(0.6,1700);
    later(function(){setLion('feliz');openCh(first?['w'+(i+1)+'in']:[],true)},1750);
  }
  function openCh(pre,drop){
    var s=P.done[cur],st=WORLDS[cur].stops[s];
    var nv=st.length-1,last=P.lv[cur][s],v=0;
    if(nv>1){v=Math.floor(Math.random()*nv);if(v===last)v=(v+1+Math.floor(Math.random()*(nv-1)))%nv}
    P.lv[cur][s]=v;save();
    var d=st[v+1];
    if(d.pool)d={pairs:shuffle(d.pool.slice(0)).slice(0,d.n)};
    ch={k:st[0],d:d,id:sid(cur,s,v),w:cur,s:s,wrong:0,n:0,solved:false};
    renderCard(drop);
    later(function(){talk((pre||[]).concat([ch.id]))},drop?350:50);
  }
  function renderCard(drop){
    lock=ch.solved;
    var cw=document.getElementById('avCW');if(!cw)return;
    var C=cardRect(),h='<div class="av-card av-paper" style="'+box(C.x,C.y,C.w,C.h)+'-webkit-transform:rotate(-.5deg);transform:rotate(-.5deg)"></div>';
    var nh=Math.max(56,Math.min(72,H*0.08)),A={x:C.x+20,y:C.y+20,w:C.w-40,h:C.h-40-nh*0.3};
    ch.A=A;
    var f={pick:pickHTML,count:countHTML,give:giveHTML,order:orderHTML,mem:memHTML}[ch.k];
    h+=f(A);
    var nw=Math.min(300,C.w*0.6);
    h+='<button class="av-go av-pulse" data-a="next" id="avNext" style="'+box(C.x+(C.w-nw)/2,C.y+C.h-nh*0.55,nw,nh)+'font-size:'+px(nh*0.42)+';line-height:'+px(nh)+';'+(ch.solved?'':'display:none')+'">¡Seguir!'+icon('next',nh*0.5)+'</button>';
    cw.className='av-cw'+(drop?' av-drop':'');
    cw.innerHTML=h;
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
    addCls(el,'av-nope');ch.wrong++;SFX.no();
    talk([ch.wrong%2?'no1':'no2']);
    track({t:'miss',id:ch.id,w:ch.w,s:ch.s});
    var lim=Math.min(3,(ch.k==='pick'?ch.d.opts.length:ch.k==='count'?3:9)-1);
    if(ch.wrong>=lim&&good)later(function(){pointAt(good)},900);
    else if(ch.wrong>=2&&good)later(function(){addCls(good,'av-hint')},900);
  }
  /* después de 3 errores: una manito apunta a la respuesta */
  function pointAt(el){
    if(!el||!el.parentNode||ch.solved)return;
    var old=root.querySelector('.av-hand');if(old&&old.parentNode)old.parentNode.removeChild(old);
    var s=el.offsetWidth||80,m=document.createElement('span');m.className='av-hand';m.innerHTML=pic('👆',s*0.62);
    el.appendChild(m);addCls(el,'av-hint');
    if(!ch.helped){ch.helped=true;talk(['help'])}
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
    var b=document.createElement('span');b.className='av-badge';b.textContent=ch.n;el.appendChild(b);addCls(el,'av-pop');SFX.pop();
    talk(['n'+ch.n]);
  }
  function onNum(el){
    var n=+el.getAttribute('data-n');if(ch.bad[n])return;
    if(n===ch.d.n){el.className='av-tile ok';mark(el,true);win(el,['n'+n])}
    else{ch.bad[n]=true;el.className='av-tile bad';mark(el,false);miss(el,document.getElementById('avN'+ch.d.n))}
  }

  /* dar N cosas (contar tocando) */
  function giveHTML(A){
    var d=ch.d,h='',i,M=d.n+(d.n>5?3:2),side=A.w>A.h*1.9,sl=[],x,y;
    var top=side?{x:A.x,y:A.y,w:A.w*0.5,h:A.h}:{x:A.x,y:A.y,w:A.w,h:A.h*0.56},B=side?{x:A.x+A.w*0.53,y:A.y,w:A.w*0.47,h:A.h}:{x:A.x,y:A.y+A.h*0.6,w:A.w,h:A.h*0.4};
    if(!ch.pos){ch.pos=grid(M,top,side?0.8:0.6);ch.used=[]}
    h+='<div class="av-box" id="avBox" style="'+box(B.x,B.y,B.w,B.h)+(ch.solved?'background:#E2F6E4;':'')+'"></div>';
    if(side){
      var lab2=Math.min(B.h*0.26,B.w*0.3),S={x:B.x+10,y:B.y+lab2+14,w:B.w-20,h:B.h-lab2-22},bc=1,bs=0,c2,r2,q;
      h+='<div class="av-abs" style="'+box(B.x+(B.w-lab2)/2,B.y+8,lab2,lab2)+'">'+pic(d.tg,lab2)+'</div>';
      for(c2=1;c2<=d.n;c2++){r2=Math.ceil(d.n/c2);q=Math.min(S.w/c2,S.h/r2);if(q>bs){bs=q;bc=c2}}
      var ss2=Math.min(bs*0.84,120),rr=Math.ceil(d.n/bc),tw=bc*bs,th=rr*bs;
      for(i=0;i<d.n;i++){x=S.x+(S.w-tw)/2+(i%bc)*bs+(bs-ss2)/2;y=S.y+(S.h-th)/2+Math.floor(i/bc)*bs+(bs-ss2)/2;
        sl.push({x:x,y:y,s:ss2});h+='<div class="av-slot" style="'+box(x,y,ss2,ss2)+'"></div>'}
    }else{
    var lab=Math.min(B.h*0.72,B.w*0.17),rows=d.n>5?2:1,per=Math.ceil(d.n/rows),sw=B.w-lab-44,ss=Math.min(sw/per*0.86,(B.h-24)/rows*0.86,120);
    h+='<div class="av-abs" style="'+box(B.x+16,B.y+(B.h-lab)/2,lab,lab)+'">'+pic(d.tg,lab)+'</div>';
    for(i=0;i<d.n;i++){var r=Math.floor(i/per),c=i%per,inRow=Math.min(per,d.n-r*per),cw2=sw/per;
        x=B.x+lab+30+(sw-inRow*cw2)/2+c*cw2+(cw2-ss)/2;y=B.y+(B.h-rows*ss-(rows-1)*12)/2+r*(ss+12);
      sl.push({x:x,y:y,s:ss});h+='<div class="av-slot" style="'+box(x,y,ss,ss)+'"></div>'}
    }
    ch.slots=sl;
    for(i=0;i<M;i++){var p=ch.pos[i],u=ch.used[i],q=u?sl[u-1]:p;
      h+='<button class="av-item" data-a="give" data-i="'+i+'" id="avI'+i+'" style="'+box(q.x,q.y,q.s,q.s)+'">'+pic(d.e,q.s)+'</button>'}
    return h;
  }
  function onGive(el){
    var i=+el.getAttribute('data-i');if(ch.used[i]||ch.n>=ch.d.n)return;
    ch.n++;ch.used[i]=ch.n;var s=ch.slots[ch.n-1];SFX.pop();
    el.style.left=px(s.x);el.style.top=px(s.y);el.style.width=px(s.s);el.style.height=px(s.s);
    var e=el.firstChild;if(e){e.style.width=px(s.s);e.style.height=px(s.s);if(!e.style.backgroundImage){e.style.fontSize=px(s.s*0.8);e.style.lineHeight=px(s.s)}}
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
    if(si!==ch.n){miss(el,root.querySelector('[data-a="ord"][data-i="'+ch.n+'"]'));return}
    ch.n++;ch.done[si]=ch.n;
    var b=document.createElement('span');b.className='av-badge';b.textContent=ch.n;el.appendChild(b);addCls(el,'av-pop');SFX.pop();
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
    ch.open.push(i);cardFace(i,true);SFX.flip();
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
    lock=true;ch.solved=true;addCls(el,'av-pop');confetti(30);SFX.ok();
    P.done[cur]=Math.min(5,P.done[cur]+1);P.st++;save();
    if(ch)track({t:'win',id:ch.id,w:ch.w,s:ch.s,wrong:ch.wrong});
    var stEl=document.getElementById('avSt');if(stEl){stEl.innerHTML=P.st;addCls(stEl.parentNode,'av-pop')}
    var pr=document.getElementById('avProg');
    if(pr){var sp=pr.getElementsByTagName('span')[P.done[cur]-1];if(sp){sp.innerHTML=starSVG(true);addCls(sp,'av-pop')}}
    setLion('fiesta');hop();if(budEl)addCls(budEl,'av-spin1');
    var ok='ok'+(1+Math.floor(Math.random()*3));
    /* pasa solo al siguiente desafío cuando León termina de hablar */
    var mine=ch,go=function(){if(ch===mine&&ch.solved&&!ch.went&&scr==='play'){ch.went=true;next()}};
    talk((pre||[]).concat([ok]),function(){later(go,700)});
    /* por si la voz se corta: el botón aparece igual después de un rato */
    later(function(){var n=document.getElementById('avNext');if(n&&ch===mine&&!ch.went)n.style.display='block'},6000);
  }
  function next(){
    hush();
    var cw=document.getElementById('avCW');
    if(cw){cw.className='av-cw av-out'}
    if(P.done[cur]>=5){later(worldDone,450);return}
    lock=true;
    later(function(){
      setLion('feliz',true);dlg('…');shift(1,2300);
      later(function(){setLion('feliz');openCh([],true)},2350);
    },350);
  }

  /* ---------- mundo terminado ---------- */
  function worldDone(){
    scr='done';lock=false;
    var w=WORLDS[cur],last=cur===3,cw=document.getElementById('avCW');if(!cw)return;
    var C=cardRect(),tfz=Math.min(50,C.w*0.09,C.h*0.17),ss=Math.min(56,C.w*0.11,C.h*0.17),k;
    var h='<div class="av-card av-paper" style="'+box(C.x,C.y,C.w,C.h)+'"></div>';
    h+='<div class="av-abs av-h" style="left:'+px(C.x+16)+';width:'+px(C.w-32)+';top:'+px(C.y+C.h*0.16)+';text-align:center;font-size:'+px(tfz)+'">'+rainbow('¡Terminaste '+w.n.toLowerCase()+'!')+'</div>';
    h+='<div class="av-abs" style="left:'+px(C.x)+';width:'+px(C.w)+';top:'+px(C.y+C.h*0.16+tfz*1.5)+';height:'+px(ss)+';text-align:center;white-space:nowrap">';
    for(k=0;k<5;k++)h+='<span class="av-pop" style="display:inline-block;width:'+px(ss)+';height:'+px(ss)+';margin:0 '+px(ss*0.06)+';-webkit-animation-delay:'+(k*0.15)+'s;animation-delay:'+(k*0.15)+'s">'+starSVG(true)+'</span>';
    h+='</div>';
    var nh=Math.max(58,Math.min(74,H*0.085)),nw=Math.min(360,C.w*0.8);
    h+='<button class="av-go av-pulse" data-a="'+(last?'final':'nextw')+'" id="avNext" style="'+box(C.x+(C.w-nw)/2,Math.min(C.y+C.h-nh-24,C.y+C.h*0.16+tfz*1.5+ss+28),nw,nh)+'font-size:'+px(nh*(last?0.34:0.4))+';line-height:'+px(nh)+';display:none">'+(last?'¡Devolver la estrellita!':'Siguiente mundo')+icon('next',nh*0.45)+'</button>';
    cw.className='av-cw av-drop';cw.innerHTML=h;
    /* lámina nueva para el álbum */
    var pool=[],k2;for(k2=0;k2<STK[cur].length;k2++)if(P.stk.indexOf(STK[cur][k2])<0)pool.push(STK[cur][k2]);
    var got=pool.length?pool[Math.floor(Math.random()*pool.length)]:null;
    if(got){P.stk.push(got);save();track({t:'stk',e:got});
      var by=Math.min(C.y+C.h-nh-24,C.y+C.h*0.16+tfz*1.5+ss+28)+nh,room=C.y+C.h-by-16,sz=Math.min(room-12,C.w*0.3,150),sx,sy;
      if(sz>=70){sx=C.x+(C.w-sz)/2;sy=by+(room-sz)/2+4}
      else if(g.land){sz=Math.min(C.h*0.3,C.w*0.2,110);sx=C.x+C.w-sz-12;sy=C.y+12}
      else{sz=Math.min(90,C.w*0.24);sx=C.x+C.w-sz-8;sy=C.y+C.h-sz*0.35}
      var sd=document.createElement('div');sd.className='av-abs';sd.id='avStk';
      sd.style.cssText=box(sx,sy,sz,sz);
      sd.innerHTML='<div class="av-stk av-drop" style="width:100%;height:100%;-webkit-animation-delay:.9s;animation-delay:.9s">'+pic(got,sz*0.7,'margin:'+px(sz*0.13)+' auto 0')+'</div>';
      cw.appendChild(sd)}
    setLion('fiesta');hop();if(budEl)addCls(budEl,'av-spin1');
    confetti(60);later(function(){confetti(40)},900);SFX.star();
    talk(['w'+(cur+1)+'out'].concat(got?['stk']:[]),function(){var n=document.getElementById('avNext');if(n)n.style.display='block'});
    later(function(){var n=document.getElementById('avNext');if(n)n.style.display='block'},3500);
  }

  /* ---------- álbum de láminas ---------- */
  function renderAlbum(){
    scr='album';sayIds=['album'];lexpr='feliz';lock=false;
    var h=startScene(0);
    h+=actorsHTML(g.lx,g.feet,g.LH);
    var C=cardRect();
    h+='<div class="av-card av-paper" style="'+box(C.x,C.y,C.w,C.h)+'-webkit-transform:rotate(-.4deg);transform:rotate(-.4deg)"></div>';
    var A={x:C.x+14,y:C.y+12,w:C.w-28,h:C.h-24},rh=A.h/4,cs=Math.min(A.w/6,rh)*0.88,i,k,n=0;
    var tw=6*Math.min(A.w/6,rh),x0=A.x+(A.w-tw)/2,cw=tw/6;
    for(i=0;i<4;i++){var y=A.y+i*rh+(rh-cs)/2,wc=WS[i];
      h+='<div class="av-abs" style="'+box(x0+(cw-cs)/2,y,cs,cs)+'">'+stationIcon(i)+'</div>';
      for(k=0;k<5;k++){var e=STK[i][k],has=P.stk.indexOf(e)>=0,x=x0+(k+1)*cw+(cw-cs)/2;if(has)n++;
        h+=has?'<button class="av-stk" data-a="stk" style="'+box(x,y,cs,cs)+'border-color:'+wc.to+' !important">'+pic(e,cs*0.7,'margin:'+px(cs*0.11)+' auto 0')+'</button>'
              :'<div class="av-stk empty" style="'+box(x,y,cs,cs)+'font-size:'+px(cs*0.45)+';line-height:'+px(cs-8)+'">?</div>'}
    }
    h+='<div id="avUI">'+topHTML('worlds','map')+dlgHTML()+'</div>';
    root.innerHTML=h;bindLayers();bindActors();
    dlg(PH.album);
  }

  /* ---------- final: la estrellita vuelve al cielo ---------- */
  function renderEnd(){
    scr='end';sayIds=['fin'];lexpr='fiesta';
    var h=startScene(4),LH=g.land?g.LH*1.15:g.LH*1.25,x=g.land?W*0.1:(W-LH*200/262)/2-LH*0.1;
    h+=actorsHTML(x,g.feet,LH);
    var tfz=Math.min(54,W*0.09);
    h+='<div class="av-title" id="avThanks" style="top:'+px(H*0.22)+';font-size:'+px(tfz)+';display:none">¡Gracias, amigo!</div>';
    h+='<div id="avUI">'+topHTML('home','home')+dlgHTML()+'</div>';
    root.innerHTML=h;bindLayers();bindActors();
    later(function(){if(!budEl)return;rmCls(budEl.firstChild,'av-bob');var by=parseFloat(budEl.style.top);
      tf(budEl,'translate('+px(W*0.5-parseFloat(budEl.style.left))+','+px(-(by-g.tb-H*0.04))+') scale(.6) rotate(720deg)','-webkit-transform 3.2s ease-in-out,transform 3.2s ease-in-out')},900);
    later(function(){hop()},700);
    later(function(){if(budEl)budEl.firstChild.className='av-abs av-tw'},4200);
    talk(['fin'],function(){
      var th=document.getElementById('avThanks');if(th)th.style.display='block';
      var nh=Math.max(58,Math.min(74,H*0.085)),nw=Math.min(300,W*0.6),ui=document.getElementById('avUI'),b=document.createElement('div');
      b.innerHTML='<button class="av-go av-pulse" data-a="again" id="avAgain" style="'+box((W-nw)/2,H*0.22+tfz*1.5,nw,nh)+'font-size:'+px(nh*0.42)+';line-height:'+px(nh)+'">¡Otra vez!'+icon('again',nh*0.48)+'</button>';
      if(ui)ui.appendChild(b.firstChild);
      setLion('fiesta');hop();confetti(50);talk(['again']);
    });
  }

  /* ---------- toques ---------- */
  root.onclick=function(e){
    STATS.poke();
    var el=closest(e.target,root);if(!el)return;
    var a=el.getAttribute('data-a');
    if(a==='home'){hush();clearT();if(o.exit)o.exit();return}
    if(a==='worlds'){hush();renderMap();talk(['map']);return}
    if(a==='album'){if(lock)return;hush();renderAlbum();talk(['album']);return}
    if(scr==='album'){if(a==='stk'){addCls(el,'av-jump');later(function(){rmCls(el,'av-jump')},850)}return}
    if(a==='say'){if(scr==='play'&&ch)talk([ch.id]);else talk(sayIds);return}
    if(scr==='intro'&&a==='go'){P.fresh=false;save();renderMap();talk(['map']);return}
    if(scr==='map'&&a==='world'){
      if(lock)return;
      var i=+el.getAttribute('data-i');
      if(!unlocked(i)){addCls(el,'av-nope');talk(['lock']);return}
      lock=true;hush();addCls(el,'av-pop');walkMapTo(i,function(){lock=false;openWorld(i)});return;
    }
    if(scr==='done'){
      if(a==='nextw'){hush();cur=Math.min(3,cur+1);renderMap();later(function(){var c=root.querySelector('[data-a="world"][data-i="'+cur+'"]');addCls(c,'av-hint')},300);talk(['map'])}
      else if(a==='final')renderEnd();
      return;
    }
    if(scr==='end'){if(a==='again'){P.done=[0,0,0,0];P.v=[1-P.v[0],1-P.v[1],1-P.v[2],1-P.v[3]];cur=0;save();renderMap();talk(['map'])}return}
    if(scr!=='play')return;
    if(a==='next'){if(ch&&ch.solved&&!ch.went){ch.went=true;next()}return}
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
    var ow=W,oh=H;W=root.clientWidth;H=root.clientHeight;if(ow===W&&oh===H)return;
    if(scr==='map'){renderMap();lock=false}
    else if(scr==='album')renderAlbum();
    else if(scr==='play'&&ch){
      if(!ch.solved){ch.pos=null;ch.slots=null;ch.n=0;ch.used=[];ch.seen=[];ch.done=null;ch.cards=null;if(ch.k!=='pick')ch.ord=null}
      var keep=ch;scr='play';var h=startScene(cur);ch=keep;
      h+=actorsHTML(g.lx,g.feet,g.LH)+'<div id="avCW"></div><div id="avUI">'+topHTML('worlds','map',true)+dlgHTML()+'</div>';
      root.innerHTML=h;bindLayers();bindActors();setLion(ch.solved?'fiesta':'feliz');renderCard(false);dlg(PH[ch.id]);
    }
    else if(scr==='done'){var h2=startScene(cur);h2+=actorsHTML(g.lx,g.feet,g.LH)+'<div id="avCW"></div><div id="avUI">'+topHTML('worlds','map',true)+dlgHTML()+'</div>';root.innerHTML=h2;bindLayers();bindActors();worldDone()}
    else if(scr==='end')renderEnd();
    else if(scr==='intro'){P.fresh=false;save();renderMap();talk(['map'])}
  },250)}
  window.addEventListener('resize',onResize);
  window.addEventListener('orientationchange',onResize);

  size();
  if(P.fresh)renderIntro();else{renderMap();talk(['map'])}
  return {
    stop:function(){hush();clearT();clearTimeout(blinkT);clearInterval(talkI);window.removeEventListener('resize',onResize);window.removeEventListener('orientationchange',onResize);if(dyn&&dyn.parentNode)dyn.parentNode.removeChild(dyn);if(root.parentNode)root.parentNode.removeChild(root)},
    reset:function(){P={done:[0,0,0,0],v:[0,0,0,0],lv:[[],[],[],[]],stk:P.stk,st:0,fresh:true};save()}
  };
}

/* ---------- kit de papel para "Primeras palabras" ---------- */
/* ---------- sonidos cortos hechos con WebAudio (sin archivos) ---------- */
var SFX=(function(){
  var C=null,on=true;
  function ctx(){
    if(C)return C;
    var A=window.AudioContext||window.webkitAudioContext;if(!A)return null;
    try{C=new A()}catch(e){C=null}
    return C;
  }
  function unlock(){
    var c=ctx();if(!c)return;
    try{if(c.resume&&c.state==='suspended')c.resume();var b=c.createBuffer(1,1,22050),s=c.createBufferSource();s.buffer=b;s.connect(c.destination);if(s.start)s.start(0);else s.noteOn(0)}catch(e){}
  }
  function tone(f,t0,dur,type,vol,f2){
    var c=ctx();if(!c||!on)return;
    try{
      var t=c.currentTime+t0,o=c.createOscillator(),g=c.createGain();
      o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);
      g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.18,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
      o.connect(g);g.connect(c.destination);
      if(o.start){o.start(t);o.stop(t+dur+0.05)}else{o.noteOn(t);o.noteOff(t+dur+0.05)}
    }catch(e){}
  }
  var api={
    pop:function(){tone(520,0,0.12,'sine',0.2,880)},
    ok:function(){tone(784,0,0.16,'triangle',0.16);tone(1047,0.12,0.28,'triangle',0.16)},
    no:function(){tone(300,0,0.22,'sine',0.12,190)},
    star:function(){var n=[523,659,784,1047,1319],i;for(i=0;i<n.length;i++)tone(n[i],i*0.09,0.3,'triangle',0.13)},
    flip:function(){tone(660,0,0.07,'square',0.05,990)},
    unlock:unlock,
    set:function(v){on=!!v},
    get on(){return on}
  };
  var once=function(){unlock();document.removeEventListener('touchend',once,true);document.removeEventListener('click',once,true)};
  if(document.addEventListener){document.addEventListener('touchend',once,true);document.addEventListener('click',once,true)}
  return api;
})();
ICON.book='<path d="M6 9 Q13 6 20 10 Q27 6 34 9 V31 Q27 28 20 32 Q13 28 6 31 Z" fill="#fff" stroke="'+INK+'" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 10 V32" stroke="'+INK+'" stroke-width="3"/><circle cx="13" cy="18" r="3.2" fill="#E0573F"/><circle cx="27" cy="21" r="3.2" fill="#43B357"/>';
ICON.back='<path d="M30 20 H10 M19 11 L10 20 L19 29" stroke="'+INK+'" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
ICON.prev='<path d="M27 9 L11 20 L27 31 Z" fill="'+INK+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>';
ICON.nxt='<path d="M13 9 L29 20 L13 31 Z" fill="'+INK+'" stroke="'+INK+'" stroke-width="3" stroke-linejoin="round"/>';
ICON.gear='<circle cx="20" cy="20" r="9" fill="none" stroke="'+INK+'" stroke-width="5"/><path d="M20 4 V9 M20 31 V36 M4 20 H9 M31 20 H36 M8.7 8.7 L12.2 12.2 M27.8 27.8 L31.3 31.3 M8.7 31.3 L12.2 27.8 M27.8 12.2 L31.3 8.7" stroke="'+INK+'" stroke-width="5" stroke-linecap="round"/>';
var bdStyle=null;
function backdrop(el,wi){
  addCSS();wi=wi||0;
  var W=el.clientWidth||window.innerWidth,H=el.clientHeight||window.innerHeight,c=SC[wi],u=Math.min(H,W*1.3)/100;
  var hz=Math.round(H*0.7),G=Math.round(H*0.85),pb=Math.round(Math.max(14,H*0.045)),r=rnd(wi*5+3),s='',i,x,n,items=[];
  if(c.snow)s+=peaks(W,hz+H*0.02,Math.max(2,Math.round(W/380)),H*0.15,H*0.26,wi*13+1,c.far[0],c.snow);
  else s+=shadowed(ridge(W,hz-H*0.09,H*0.05,3+wi,24,3),H,c.far[0],6)+shadowed(ridge(W,hz-H*0.03,H*0.035,7+wi,22,3),H,c.far[1],6);
  s+=shadowed(ridge(W,hz,H*0.01,21+wi,16,2.5),H,c.grass2,5);
  n=Math.max(3,Math.round(W/(u*18)));
  for(i=0;i<n;i++)items.push({x:(i+0.2+r()*0.6)*W/n,y:hz+(G-hz)*(0.06+r()*0.4),k:r(),t:r()});
  items.sort(function(a,b){return a.y-b.y});
  for(i=0;i<items.length;i++){var it=items[i],h=u*(11+it.k*6);
    if(wi===0)s+=it.t<0.5?palm(it.x,it.y,h*1.35,c):it.t<0.8?roundTree(it.x,it.y,h,c.mid,c.mid2,c.trunk):bush(it.x,it.y,h*0.55,c.mid,c.mid2);
    else if(wi===3)s+=it.t<0.7?pine(it.x,it.y,h*1.1,c.mid,true):wrapG(rockS(it.x,it.y,h*0.6,'#A7A2B8'));
    else s+=it.t<0.6?roundTree(it.x,it.y,h,c.mid,c.mid2,c.trunk):it.t<0.85?bush(it.x,it.y,h*0.5,c.mid2,c.mid):wrapG(reed(it.x,it.y,h*0.6))}
  s+=band(ridge(W,G-H*0.025,H*0.004,51+wi,12,3),H,c.grass);
  n=Math.round(W/(u*8));
  for(i=0;i<n;i++){x=(i+r())*W/n;var fs=u*(1.4+r()*1.4);s+=r()<0.5?flowerS(x,G-H*0.003,fs*1.2,['#FF8A7A','#FFFFFF','#FFD23F','#E58BE0','#7FB8F0'][Math.floor(r()*5)]):tuft(x,G-H*0.003,fs,c.grass2)}
  s+='<g filter="url(#p)">'+bandTB(ridge(W,G,1,61+wi,14,1.5),ridge(W,G+pb,1.5,71+wi,14,2),c.path)+'</g>';
  var lip=ridge(W,G+pb+H*0.015,H*0.003,81+wi,10,3);
  s+=shadowed(lip,H,c.grass,4)+shadowed(ridge(W,G+pb+H*0.03,H*0.006,91+wi,18,3),H,c.water?c.water[0]:c.dirt[0],4)+shadowed(ridge(W,G+pb+H*0.075,H*0.008,93+wi,22,3),H,c.water?c.water[1]:c.dirt[1],4);
  var sun=Math.min(W,H)*0.17,h2='<div style="position:absolute;left:0;top:0;width:100%;height:100%;'+sky(c)+'"></div>';
  var o='',k;for(k=0;k<12;k++)o+='<rect x="47" y="2" width="6" height="15" rx="3" fill="#F7C948" transform="rotate('+(k*30)+' 50 50)"/>';
  h2+='<div class="av-spin" style="position:absolute;'+box(W-sun-W*0.06,H*0.1,sun,sun)+'"><svg viewBox="0 0 100 100" width="100%" height="100%">'+o+circ(50,50,29,'#F7C948')+circ(50,50,25,'none',stitch(1.5))+'</svg></div>';
  var cl=function(y,sz,dur,del){return '<div style="position:absolute;left:0;top:'+px(y)+';width:'+px(sz)+';height:'+px(sz*0.5)+';-webkit-animation:avbdrift '+dur+'s linear '+del+'s infinite;animation:avbdrift '+dur+'s linear '+del+'s infinite"><svg viewBox="0 0 200 100" width="100%" height="100%">'+
    '<g transform="translate(3,6)">'+circ(60,62,30,'rgba(60,80,110,.15)')+circ(100,48,40,'rgba(60,80,110,.15)')+circ(145,62,30,'rgba(60,80,110,.15)')+'</g>'+circ(60,62,30,'#fff')+circ(100,48,40,'#fff')+circ(145,62,30,'#fff')+'<rect x="40" y="62" width="125" height="30" rx="15" fill="#fff"/></svg></div>'};
  h2+=cl(H*0.04,u*22,80,-20)+cl(H*0.2,u*16,60,-45)+cl(H*0.12,u*19,95,-70);
  h2+='<div style="position:absolute;left:0;top:0;width:'+px(W)+';height:'+px(H)+';background-image:'+svgURL(svgDoc(W,H,s))+';background-size:'+px(W)+' '+px(H)+'"></div>';
  for(i=0;i<2;i++)h2+='<div class="av-fly" style="position:absolute;'+box(W*(0.2+i*0.5),hz-u*(5+i*6),u*4.5,u*3.6)+'-webkit-animation-delay:-'+(i*4)+'s;animation-delay:-'+(i*4)+'s"><div class="av-flap" style="position:absolute;left:0;top:0;width:100%;height:100%"><svg viewBox="0 0 50 40" width="100%" height="100%">'+
    ell(15,14,12,10,i?'#FF8A3D':'#E58BE0')+ell(35,14,12,10,i?'#FF8A3D':'#E58BE0')+ell(17,29,8,7,i?'#FFC145':'#B98AF0')+ell(33,29,8,7,i?'#FFC145':'#B98AF0')+'<rect x="23" y="8" width="4" height="26" rx="2" fill="#3A2418"/></svg></div></div>';
  h2+='<div class="av-noise"></div>';
  if(!bdStyle){bdStyle=document.createElement('style');document.getElementsByTagName('head')[0].appendChild(bdStyle)}
  var kf='from{transform:translateX(-320px)}to{transform:translateX('+(W+40)+'px)}';
  bdStyle.textContent='@-webkit-keyframes avbdrift{'+kf.replace(/transform/g,'-webkit-transform')+'}@keyframes avbdrift{'+kf+'}';
  el.innerHTML=h2;
}
/* León que habla en la esquina: llama a mascotTalk(true/false) */
function mascot(el,expr){if(el)el.innerHTML='<div class="av-in" style="position:relative">'+lionSVG(false,expr||'feliz')+'</div>'}

/* ---------- resumen para papás (se guarda solo en este aparato) ---------- */
var STATS=(function(){
  var KEY='pp-stats',S=null,last=0,lastSave=0;
  function day(t){var d=new Date(t||Date.now());return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
  function load(){if(S)return S;try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
    if(!S||typeof S!=='object')S={};S.days=S.days||{};S.taps=S.taps||{};S.q=S.q||{};S.av=S.av||{};return S}
  function save(force){var t=Date.now();if(!force&&t-lastSave<5000)return;lastSave=t;
    var k,ks=[];for(k in S.days)if(S.days.hasOwnProperty(k))ks.push(k);ks.sort();while(ks.length>30)delete S.days[ks.shift()];
    try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  function inc(o,k,f,n){if(!o[k])o[k]={};o[k][f]=(o[k][f]||0)+(n||1)}
  /* cuenta tiempo de juego: solo si hubo un toque en los últimos 90 segundos */
  function poke(){var t=Date.now();load();
    if(last&&t-last<90000){var d=day(t);S.days[d]=(S.days[d]||0)+(t-last)}
    last=t;save()}
  function track(ev){if(!ev)return;load();poke();
    if(ev.t==='tap')S.taps[ev.id]=(S.taps[ev.id]||0)+1;
    else if(ev.t==='qok')inc(S.q,ev.id,'ok');
    else if(ev.t==='qbad')inc(S.q,ev.id,'bad');
    else if(ev.t==='win'){inc(S.av,ev.id,'n');inc(S.av,ev.id,'w',ev.wrong||0)}
    save()}
  function cnt(n,one,many){return n+' '+(n===1?one:many)}
  function mins(ms){ms=ms||0;return ms>0&&ms<60000?'menos de 1':String(Math.round(ms/60000))}
  function html(name,stk){
    load();save(true);
    var e=function(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
    var h='',i,k,now=Date.now(),wk=0,bars=[],mx=1,dn=['D','L','M','M','J','V','S'];
    for(i=6;i>=0;i--){var t=now-i*86400000,v=S.days[day(t)]||0;wk+=v;bars.push({d:dn[new Date(t).getDay()],v:v});if(v>mx)mx=v}
    h+='<p class="st-big"><b>'+mins(S.days[day()])+' min</b> hoy · <b>'+mins(wk)+' min</b> en los últimos 7 días</p>';
    h+='<div class="st-bars">';for(i=0;i<7;i++)h+='<div><i style="height:'+Math.max(3,Math.round(bars[i].v/mx*60))+'px"></i><span>'+bars[i].d+'</span></div>';h+='</div>';
    var top=[];for(k in S.taps)if(S.taps.hasOwnProperty(k))top.push([k,S.taps[k]]);top.sort(function(a,b){return b[1]-a[1]});
    h+='<h4>Lo que más toca</h4>';
    h+=top.length?'<div class="st-chips">'+top.slice(0,8).map(function(x){var n=name(x[0]);return '<span>'+(n?e(n.e||'')+' '+e(n.n):e(x[0]))+' <b>'+x[1]+'</b></span>'}).join('')+'</div>':'<p>Todavía no hay datos.</p>';
    var hard=[];for(k in S.q)if(S.q.hasOwnProperty(k)&&S.q[k].bad)hard.push([k,S.q[k].bad,S.q[k].ok||0]);hard.sort(function(a,b){return b[1]-a[1]});
    h+='<h4>¿Dónde está? · le cuesta encontrar</h4>';
    h+=hard.length?'<div class="st-chips">'+hard.slice(0,6).map(function(x){var n=name(x[0]);return '<span>'+(n?e(n.e||'')+' '+e(n.n):e(x[0]))+' <small>'+cnt(x[1],'error','errores')+', '+cnt(x[2],'acierto','aciertos')+'</small></span>'}).join('')+'</div>':'<p>Sin errores todavía.</p>';
    var av=[];for(k in S.av)if(S.av.hasOwnProperty(k)&&S.av[k].n)av.push([k,(S.av[k].w||0)/S.av[k].n,S.av[k].n]);av.sort(function(a,b){return b[1]-a[1]});
    av=av.filter(function(x){return x[1]>0});
    h+='<h4>Aventura · desafíos más difíciles</h4>';
    h+=av.length?'<ul class="st-list">'+av.slice(0,4).map(function(x){return '<li>“'+e(PH[x[0]]||x[0])+'” <small>'+cnt(Math.round(x[1]*10)/10,'error','errores').replace('.',',')+' por vez</small></li>'}).join('')+'</ul>':'<p>Sin datos todavía.</p>';
    if(stk)h+='<h4>Álbum</h4><p>'+stk.length+' de 20 láminas: <span style="font-size:22px">'+e(stk.join(' '))+'</span></p>';
    return h;
  }
  function clear(){S={};save(true)}
  return {track:track,poke:poke,html:html,clear:clear};
})();
var STCSS='.st-big{font-size:17px!important;opacity:1!important}.st-bars{display:flex;gap:8px;align-items:flex-end;height:84px;margin:8px 0 4px}.st-bars div{flex:1;text-align:center;font-size:12px;opacity:.75}.st-bars i{display:block;background:#F2C94C;border-radius:6px 6px 2px 2px;box-shadow:0 2px 0 #C9982A;margin-bottom:4px}'+
 '.st-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.st-chips span{background:#F3E6CF;border-radius:999px;padding:5px 12px;font-size:15px}.st-chips small{opacity:.7}.st-list{margin:6px 0 0;padding-left:20px;font-size:15px}.st-list li{margin:4px 0}.st-list small{opacity:.7}';
window.Aventura={start:start,sfx:SFX,stats:STATS,statsCSS:STCSS,PH:PH,GROUPS:GROUPS,EMOJIS:EMOJIS,lionSVG:lionSVG,WORLDS:WORLDS,WS:WS,
  css:addCSS,noise:function(){addCSS();return makeNoise()},icon:icon,backdrop:backdrop,mascot:mascot,buddySVG:buddySVG};
})();
