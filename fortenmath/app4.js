SETS.bigmix = { title:"Calculs jusqu’à 1 000", build:function(){
var a=[];
for(var i=0;i<10;i++){
var large=pick([12,15,18,20,25,30,40,50,60,75,80,90,100,120,150,200,250,300,400,500,600,700,800,900]);
var small=pick([1,2,3,4,5,6,7,8,9]);
var plus=Math.random()<0.5;
a.push(item("bigmix", large+(plus?" + ":" − ")+small, plus?large+small:large-small));
}
return a;
} };
THEMES.push({ key:"bigmix", need:30, icon:"🔢", accent:"#197278", title:"Calculs jusqu’à 1 000", desc:"Un nombre de 2 ou 3 chiffres ± 1 à 9." });
THEME_BY.bigmix = THEMES[THEMES.length - 1];
SETS.timedmix = { title:"Défi mélangé chrono", build:function(){
var all=[]; ["d1","c10","s11","d2","bigmix"].forEach(function(k){ all=all.concat(SETS[k].build()); });
return shuffle(all).slice(0,12);
} };
SETS.champion = { title:"Mode champion", build:function(){
var all=[]; ["d1","c10","s11","d2","bigmix"].forEach(function(k){ all=all.concat(SETS[k].build()); });
return shuffle(all).slice(0,12);
} };
THEMES.push({ key:"timedmix", need:36, icon:"⏱️", accent:"#197278", title:"Défi mélangé chrono", desc:"12 calculs variés · 3 minutes pour jouer.", timed:true, duration:180 });
THEMES.push({ key:"champion", need:42, icon:"👑", accent:"#6b3fa0", title:"Mode champion", desc:"12 calculs variés · 2 minutes pour te dépasser !", timed:true, duration:120 });
THEME_BY.timedmix=THEMES[THEMES.length-2]; THEME_BY.champion=THEMES[THEMES.length-1];
var _typeDigit=typeDigit;
typeDigit=function(d){ if(G.key==="bigmix"){ if(G.busy||G.revealed||G.input.length>=4)return; if(G.input==="0")G.input=""; G.input+=d; paintAnswer(); } else _typeDigit(d); };
