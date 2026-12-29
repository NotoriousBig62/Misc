"use strict";
// Encadrer un nombre aux centaines, dizaines puis unités, en saisissant les deux bornes.
(function(){
var precisions=[
 {key:"centaine",label:"à la centaine",step:100},
 {key:"dizaine",label:"à la dizaine",step:10},
 {key:"unite",label:"à l’unité",step:1}
];
function makeBoundQuestion(precision){
 var n;
 // Les nombres proposés ne sont pas des multiples de dix : chaque encadrement est strict.
 n=1+Math.floor(Math.random()*999);
 // Keep deterministic/random sources safe while excluding multiples of ten.
 if(n%10===0)n=(n===999?998:n+1);
 var step=precision.step;
 var lower=step===1?n-1:Math.floor(n/step)*step;
 var upper=step===1?n+1:lower+step;
 return {set:"words",kind:"bounds",text:"",ans:n,number:n,precision:precision,
  lower:lower,upper:upper,misses:0};
}
SETS.words={title:"Encadrer à la centaine, à la dizaine et à l’unité",build:function(){
 var a=[];
 for(var i=0;i<12;i++)a.push(makeBoundQuestion(precisions[i%precisions.length]));
 return a;
}};
THEMES.push({key:"words",need:48,icon:"↔️",accent:"#b4500a",
 title:"Encadrer à la centaine, à la dizaine et à l’unité",
 desc:"Saisis la borne inférieure puis la borne supérieure."});
THEME_BY.words=THEMES[THEMES.length-1];
var oldNextQuestion=nextQuestion,oldTypeDigit=typeDigit,oldBackspace=backspace,oldSubmit=submit,oldPaintAnswer=paintAnswer;
function paintBoundsPrompt(){
 var q=G.cur;
 document.getElementById("prompt").textContent="À encadrer " + q.number + " " + q.precision.label + " près.\n"+
  (q.boundIndex===0?"Saisis la borne inférieure.":"Saisis la borne supérieure.");
 var fr=document.getElementById("frame");fr.hidden=true;fr.innerHTML="";
}
function boundsNextQuestion(){
 if(G.key!=="words")return oldNextQuestion();
 if(G.queue.length===0){
  if(G.later.length>0&&G.missedRounds<2){G.missedRounds++;G.queue=shuffle(G.later);G.later=[];}
  else return endGame();
 }
 G.cur=G.queue.shift();G.cur.boundIndex=0;G.attempts=0;G.input="";G.revealed=false;G.busy=false;
 paintBoundsPrompt();setMsg("","");document.getElementById("next-btn").hidden=true;
 paintAnswer();paintProgress();
}
nextQuestion=boundsNextQuestion;
paintAnswer=function(){
 if(G.key!=="words"){oldPaintAnswer();return;}
 var a=document.getElementById("answer");
 a.classList.toggle("reveal",G.revealed);a.classList.toggle("empty",G.input===""&&!G.revealed);
 if(G.revealed)a.textContent=G.cur.lower+" < "+G.cur.number+" < "+G.cur.upper;
 else a.textContent=G.input===""?"?":G.input;
};
typeDigit=function(d){
 if(G.key!=="words"){oldTypeDigit(d);return;}
 if(G.busy||G.revealed||G.input.length>=4)return;
 if(G.input==="0")G.input="";G.input+=d;paintAnswer();
};
backspace=function(){if(G.key!=="words"){oldBackspace();return;}if(G.busy||G.revealed)return;G.input=G.input.slice(0,-1);paintAnswer();};
submit=function(){
 if(G.key!=="words"){oldSubmit();return;}
 if(G.busy)return;
 if(G.revealed){goNext();return;}
 if(G.input===""){setMsg("Tape d’abord une borne.","try");return;}
 var q=G.cur,expected=q.boundIndex===0?q.lower:q.upper;
 if(Number(G.input)===expected){
  if(q.boundIndex===0){q.boundIndex=1;G.input="";paintBoundsPrompt();setMsg("Bonne borne ! À toi de saisir l’autre.","ok");paintAnswer();return;}
  G.input=String(expected);correct();return;
 }
 G.streak=0;G.attempts++;
 if(G.attempts===1){sfxTry();G.input="";setMsg("Pas tout à fait, réessaie cette borne.","try");paintAnswer();return;}
 G.revealed=true;G.busy=false;G.later.push(q);sfxShow();
 setMsg("Les bornes sont "+q.lower+" et "+q.upper+". On réessaiera plus tard !","show");
 document.getElementById("next-btn").hidden=false;paintAnswer();paintProgress();
};
})();

// app4 renders the initial menu before this extension is loaded; rebuild it with words registered.
renderMenu();

// Jeu d'association : relier un chiffre à son écriture française.
(function(){
var small=["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf","dix","onze","douze","treize","quatorze","quinze","seize"];
function under100(n){
 if(n<17)return small[n];
 if(n<20)return "dix-"+small[n-10];
 if(n<70){
  var tens=Math.floor(n/10)*10,unit=n%10,tw={20:"vingt",30:"trente",40:"quarante",50:"cinquante",60:"soixante"}[tens];
  return tw+(unit===0?"":unit===1?" et un":"-"+small[unit]);
 }
 if(n<80){var rest=n-60;return "soixante"+(rest===1?" et un":rest===11?" et onze":"-"+under100(rest));}
 if(n===80)return "quatre-vingts";
 return "quatre-vingt-"+under100(n-80);
}
function numberToFrench(n){
 n=Number(n);if(!Number.isInteger(n)||n<0||n>1000)throw new RangeError("Nombre attendu entre 0 et 1 000");
 if(n===1000)return "mille";
 if(n<100)return under100(n);
 var h=Math.floor(n/100),r=n%100,head=h===1?"cent":small[h]+" cent";
 if(r===0)return head+(h>1?"s":"");
 return head+" "+under100(r);
}
window.numberToFrench=numberToFrench;
SETS.match={title:"Chiffres et nombres en lettres",build:function(){
 var boards=[];for(var b=0;b<5;b++){
  var count=4+Math.floor(Math.random()*2),pool=[];for(var n=0;n<=1000;n++)pool.push(n);
  pool=shuffle(pool).slice(0,count);
  boards.push({set:"match",kind:"match",pairs:pool.map(function(n){return {number:n,word:numberToFrench(n)};}),misses:0});
 }
 return boards;
}};
THEMES.push({key:"match",need:48,icon:"🔤",accent:"#197278",title:"Chiffres et nombres en lettres",desc:"Associe chaque chiffre à son écriture en français.",wide:true});
THEME_BY.match=THEMES[THEMES.length-1];
var priorNext=nextQuestion,priorStart=startGame;
function buildMatchBoard(){
 var q=G.cur,frame=document.getElementById("frame"),keypad=document.getElementById("keypad"),answer=document.getElementById("answer");
 keypad.hidden=true;answer.hidden=true;frame.hidden=false;frame.innerHTML="";frame.style.display="grid";frame.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";frame.style.gap=".6rem";
 document.getElementById("prompt").textContent="Tape un chiffre, puis le mot français qui lui correspond.";
 var digits=document.createElement("div"),words=document.createElement("div");digits.className="match-column";words.className="match-column";
 [digits,words].forEach(function(col){col.style.display="grid";col.style.gap=".45rem";});
 var leftTitle=document.createElement("strong"),rightTitle=document.createElement("strong");leftTitle.textContent="Chiffres";rightTitle.textContent="En lettres";digits.appendChild(leftTitle);words.appendChild(rightTitle);
 q.pairs.forEach(function(pair,i){
  pair.matched=false;
  var d=document.createElement("button"),w=document.createElement("button");
  [d,w].forEach(function(btn){btn.type="button";btn.className="btn alt";btn.style.minHeight="2.8rem";btn.style.width="100%";});
  d.textContent=String(pair.number);w.textContent=pair.word;d.setAttribute("aria-label","Chiffre "+pair.number);w.setAttribute("aria-label","Mot "+pair.word);
  d.addEventListener("click",function(){if(pair.matched||G.busy)return;q.selected=i;setMsg("Choisis maintenant le mot correspondant.","try");d.className="btn";});
  w.addEventListener("click",function(){
   if(pair.matched||G.busy)return;
   if(q.selected===i){pair.matched=true;d.hidden=true;w.hidden=true;G.correctRun++;croak();setMsg("Bravo, bonne association ! 🐸","ok");
    if(q.pairs.every(function(p){return p.matched;})){G.closed++;G.first++;paintProgress();G.busy=true;setTimeout(function(){G.busy=false;nextQuestion();},700);}
    else {paintProgress();}
   }else{q.selected=null;setMsg("Ce n’est pas la bonne paire : retente !","try");d.className="btn alt";sfxTry();}
  });
  digits.appendChild(d);words.appendChild(w);
 });
 q.selected=null;frame.appendChild(digits);frame.appendChild(words);setMsg(""," ");document.getElementById("next-btn").hidden=true;paintProgress();
}
nextQuestion=function(){
 if(G.key!=="match"){priorNext();return;}
 if(G.queue.length===0){document.getElementById("keypad").hidden=false;document.getElementById("answer").hidden=false;document.getElementById("frame").style.display="";return endGame();}
 G.cur=G.queue.shift();G.attempts=0;G.input="";G.revealed=false;G.busy=false;buildMatchBoard();
};
startGame=function(key){
 if(key!=="match"){document.getElementById("keypad").hidden=false;document.getElementById("answer").hidden=false;return priorStart(key);}
 priorStart(key);
};
// Restore the keypad reliably on either route back to the menu.
["quit-btn","menu-btn"].forEach(function(id){document.getElementById(id).addEventListener("click",function(){document.getElementById("keypad").hidden=false;document.getElementById("answer").hidden=false;document.getElementById("frame").style.display="";});});
renderMenu();
})();
