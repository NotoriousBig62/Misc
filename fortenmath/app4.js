"use strict";
SETS.bigmix = { title:"Calculs jusqu’à 1 000", build:function(){
var a=[];
for(var i=0;i<10;i++){
var large=11+Math.floor(Math.random()*989), small=1+Math.floor(Math.random()*9), plus=Math.random()<0.5;
a.push(item("bigmix", large+(plus?" + ":" − ")+small, plus?large+small:large-small));
}
return a;
} };
THEMES.push({ key:"bigmix", need:30, icon:"🔢", accent:"#197278", title:"Calculs jusqu’à 1 000", desc:"Un nombre de 2 ou 3 chiffres ± 1 à 9." });
THEME_BY.bigmix = THEMES[THEMES.length - 1];
var _typeDigit=typeDigit;
typeDigit=function(d){ if(G.key==="bigmix"){ if(G.busy||G.revealed||G.input.length>=4)return; if(G.input==="0")G.input=""; G.input+=d; paintAnswer(); } else _typeDigit(d); };
renderMenu();
