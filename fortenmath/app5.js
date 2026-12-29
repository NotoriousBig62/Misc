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
 do { n=1+Math.floor(Math.random()*999); } while(n%10===0);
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
