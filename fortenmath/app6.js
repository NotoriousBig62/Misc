"use strict";
// Les fractions : comprendre les parts, puis lire une image.
(function(){
function fractionSVG(total, shaded){
 var w=240,h=76,gap=4,cell=(w-gap*(total-1))/total, x='';
 for(var i=0;i<total;i++)x+='<rect x="'+(i*(cell+gap))+'" y="8" width="'+cell+'" height="60" rx="8" fill="'+(i<shaded?'#f3a43b':'#fff8e8')+'" stroke="#8c5424" stroke-width="3"/>';
 return '<svg viewBox="0 0 240 76" role="img" aria-label="'+shaded+' parts colorées sur '+total+' parts égales" style="width:min(100%,300px);height:auto">'+x+'</svg>';
}
function make(kind,total,shaded){
 var ans=shaded+'/'+total, opts=[ans];
 [[total+'/'+shaded],[shaded+'/'+(total+1)],[(shaded+1)+'/'+total]].forEach(function(p){if(opts.indexOf(p[0])<0)opts.push(p[0]);});
 while(opts.length<4){var p=(shaded+2)+'/'+(total+1);if(opts.indexOf(p)<0)opts.push(p);else p='1/'+(total+2);if(opts.indexOf(p)<0)opts.push(p);}
 return {set:'fractions',kind:kind,total:total,shaded:shaded,ans:ans,options:shuffle(opts),misses:0};
}
var qs=[
 {kind:'word',ans:'numérateur',options:['numérateur','dénominateur'],text:'Dans 3/5, comment appelle-t-on le nombre du haut ?'},
 {kind:'word',ans:'dénominateur',options:['numérateur','dénominateur'],text:'Dans 3/5, comment appelle-t-on le nombre du bas ?'},
 make('picture',2,1),make('picture',3,2),make('picture',5,3),make('picture',4,3),
 make('whole',2,3),make('whole',3,5),make('whole',4,5),make('whole',3,4)
];
SETS.fractions={title:'Les fractions',build:function(){return shuffle(qs.map(function(q){return Object.assign({},q,{misses:0});}));}};
THEMES.push({key:'fractions',need:54,icon:'🍕',accent:'#d97932',title:'Les fractions',desc:'Compte les parts égales : en bas combien, en haut combien on prend.'});
THEME_BY.fractions=THEMES[THEMES.length-1];
var oldNext=nextQuestion,oldStart=startGame,oldRender=renderMenu,oldCorrect=correct;
function draw(){
 var q=G.cur,frame=document.getElementById('frame'),keypad=document.getElementById('keypad'),answer=document.getElementById('answer');
 keypad.hidden=true;answer.hidden=true;frame.hidden=false;frame.innerHTML='';frame.style.display='block';
 var prompt=document.getElementById('prompt');
 prompt.textContent=q.kind==='word'?q.text:(q.kind==='whole'?'Quelle fraction représente toutes les parts colorées ?':'Quelle fraction est colorée ?');
 var intro=document.createElement('p');intro.className='fraction-hint';intro.textContent='Le nombre du bas dit en combien de parts égales on coupe. Le nombre du haut dit combien on prend.';frame.appendChild(intro);
 if(q.kind==='picture')frame.insertAdjacentHTML('beforeend',fractionSVG(q.total,q.shaded));
 if(q.kind==='whole'){
  var vis=document.createElement('div');vis.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:.5rem';
  var wholes=Math.floor(q.shaded/q.total),remainder=q.shaded%q.total;
  for(var j=0;j<wholes;j++){var full=document.createElement('div');full.innerHTML=fractionSVG(q.total,q.total);vis.appendChild(full);}
  if(remainder){var partial=document.createElement('div');partial.innerHTML=fractionSVG(q.total,remainder);vis.appendChild(partial);}
  frame.appendChild(vis);
 }
 var choices=document.createElement('div');choices.className='fraction-choices';choices.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:.65rem;margin-top:.8rem';
 q.options.forEach(function(opt){var b=document.createElement('button');b.type='button';b.className='btn alt fraction-choice';b.style.cssText='min-width:86px;min-height:76px;font-size:1.35rem';
 if(q.kind==='word'){b.textContent=opt;}else{var parts=opt.split('/');b.innerHTML='<span style="display:block;border-bottom:3px solid currentColor;padding:0 .4rem .12rem">'+parts[0]+'</span><span style="display:block;padding-top:.12rem">'+parts[1]+'</span>';b.setAttribute('aria-label',parts[0]+' sur '+parts[1]);}
 b.addEventListener('click',function(){choose(opt);});choices.appendChild(b);});frame.appendChild(choices);
 setMsg('','');document.getElementById('next-btn').hidden=true;paintProgress();
}
function next(){if(G.key!=='fractions'){oldNext();return;}if(!G.queue.length){if(G.later.length&&G.missedRounds<2){G.missedRounds++;G.queue=shuffle(G.later);G.later=[];}else{restore();return endGame();}}G.cur=G.queue.shift();G.attempts=0;G.input='';G.revealed=false;G.busy=false;draw();}
function choose(opt){if(G.busy||G.revealed)return;var q=G.cur;if(opt===q.ans){oldCorrect();return;}G.streak=0;G.attempts++;if(G.attempts===1){sfxTry();setMsg('Pas tout à fait, réessaie !','try');return;}G.revealed=true;G.busy=false;G.later.push(q);sfxShow();setMsg('La bonne réponse est '+q.ans+'. On la reverra plus tard !','show');document.getElementById('next-btn').hidden=false;paintProgress();}
function restore(){document.getElementById('keypad').hidden=false;document.getElementById('answer').hidden=false;var f=document.getElementById('frame');f.style.display='';f.hidden=true;f.innerHTML='';}
startGame=function(key){if(key!=='fractions'){restore();return oldStart(key);}oldStart(key);};nextQuestion=next;correct=function(){if(G.key!=='fractions'){oldCorrect();return;}oldCorrect();};
['quit-btn','menu-btn'].forEach(function(id){document.getElementById(id).addEventListener('click',restore);});
renderMenu();
})();
