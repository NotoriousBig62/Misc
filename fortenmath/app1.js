"use strict";
function item(set, text, ans, frame){
return { set:set, text:text, ans:ans, frame:(frame===undefined ? null : frame), misses:0 };
}
var SETS = {
d1:  { title:"Doubles de 1 à 10", build:function(){
var a=[]; for(var n=1;n<=10;n++) a.push(item("d1", n+" + "+n, 2*n)); return a; } },
c10: { title:"Compléments à 10", build:function(){
var a=[]; for(var n=9;n>=0;n--) a.push(item("c10", n+" pour aller à 10 :", 10-n, n)); return a; } },
s11: { title:"Sommes à 11 et 12", build:function(){
var p=[[10,1],[9,2],[8,3],[7,4],[6,5],[10,2],[9,3],[8,4],[7,5],[6,6]];
return p.map(function(x){ return item("s11", x[0]+" + "+x[1], x[0]+x[1]); }); } },
d2:  { title:"Doubles jusqu’à 100", build:function(){
var a=[]; for(var n=5;n<=50;n+=5) a.push(item("d2", n+" + "+n, 2*n)); return a; } }
};
var THEMES = [
{ key:"d1",  need:0,  icon:"🎲", accent:"#0b6e69", title:"Doubles de 1 à 10",   desc:"n + n pour n de 1 à 10" },
{ key:"c10", need:6,  icon:"🔟", accent:"#1d6fa5", title:"Compléments à 10",    desc:"« N pour aller à 10 : »" },
{ key:"s11", need:12, icon:"🚀", accent:"#5b3fb0", title:"Sommes à 11 et 12",   desc:"10 + 1, 9 + 2, 6 + 6…" },
{ key:"d2",  need:18, icon:"🌟", accent:"#b4500a", title:"Doubles jusqu’à 100", desc:"5 + 5, 10 + 10, … 50 + 50" },
{ key:"mix", need:24, icon:"🏆", accent:"#c0392b", title:"Défi mélangé",        desc:"Les questions des 4 jeux, mélangées.", wide:true }
];
var THEME_BY = {}; THEMES.forEach(function(t){ THEME_BY[t.key]=t; });
var STICKERS = ["🐸","🦊","🐱","🐶","🦄","🐢","🐙","🦋","🌈","🚀","🍀","🌟","🎈","🍭","🐞","🐧","🐼","🦉","🐝","🌻"];
var BADGE_EMOJI = ["🥉","🥈","🥇","💎","👑","🏅"];
var STAR_STEP = 3;
var CORRECT_STEP = 3;
var MSG_TRY = ["Presque ! Essaie encore 💪", "Oups, regarde bien et réessaie !", "Pas tout à fait, tu peux le faire !"];
var MSG_OK  = ["Bravo ! ⭐", "Super ! 🎉", "Excellent !", "Bien joué !", "Trop fort ! 🌟"];
function load(k, d){ try{ var v=localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }
function save(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} }
function bestKey(k){ return "fortenmath:best:"+k; }
var STORE_KEY = "fortenmath:v2";
function emptyStore(){ return { v:2, stars:0, milestones:0, badges:[], stickers:{}, gotStickers:0 }; }
function milestoneBadge(k){
return { id:"m"+k, emoji:BADGE_EMOJI[(k-1)%BADGE_EMOJI.length], label:"Palier "+(k*STAR_STEP)+" ⭐" };
}
function migrate(){
var s = emptyStore(), total = 0;
["d1","c10","s11","d2","mix"].forEach(function(k){
var b = load(bestKey(k), null);
if(b && typeof b.stars==="number") total += Math.max(0, Math.min(3, b.stars));
});
s.stars = total;
s.milestones = Math.floor(total/STAR_STEP);
for(var i=1;i<=s.milestones;i++) s.badges.push(milestoneBadge(i));
s.badges = THEMES.filter(function(t){ return t.need>0 && total>=t.need; }).map(function(t){ return { id:"u-"+t.key, emoji:"🔓", label:"Débloqué : "+t.title }; }).concat(s.badges);
s.v = 2;
s.stickers = {};
s.gotStickers = 0;
save(STORE_KEY, s);
return s;
}
function getStore(){
var s = load(STORE_KEY, null);
if(!s || typeof s.stars!=="number") s = migrate();
if(!Array.isArray(s.badges)) s.badges = [];
if(!s.stickers || typeof s.stickers!=="object") s.stickers = {};
if(typeof s.gotStickers!=="number") s.gotStickers = 0;
if(typeof s.milestones!=="number") s.milestones = Math.floor(s.stars/STAR_STEP);
return s;
}
function awardStars(n){
var S = getStore(), before = S.stars;
S.stars += n;
var newly = THEMES.filter(function(t){ return t.need>0 && before<t.need && S.stars>=t.need; });
newly.forEach(function(t){ S.badges.push({ id:"u-"+t.key, emoji:"🔓", label:"Débloqué : "+t.title }); });
var target = Math.floor(S.stars/STAR_STEP), newMil = [];
while(S.milestones < target){ S.milestones++; var mb=milestoneBadge(S.milestones); newMil.push(mb); S.badges.push(mb); }
save(STORE_KEY, S);
return { newly:newly, newMilestones:newMil, stars:S.stars, gained:n };
}
function awardSticker(){
var S = getStore();
var missing = STICKERS.filter(function(e){ return !S.stickers[e]; });
var e = pick(missing.length ? missing : STICKERS);
S.stickers[e] = (S.stickers[e]||0) + 1;
S.gotStickers++;
save(STORE_KEY, S);
return e;
}
var soundOn = load("fortenmath:sound", true);
var audioCtx = null;
function ctx(){
if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
if(audioCtx.state==="suspended" && audioCtx.resume) audioCtx.resume();
return audioCtx;
}
function tone(freq, dur, type){
if(!soundOn) return;
try{
var c=ctx(), t=c.currentTime, o=c.createOscillator(), g=c.createGain();
o.type=type||"sine"; o.frequency.value=freq;
g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(0.18,t+0.02);
g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur+0.03);
}catch(e){}
}
// Calimo, “Pelophylax ridibundus call” (Wikimedia Commons), CC BY-SA 3.0.
// One-second mono MP3 excerpt, selected from an audible call in the source recording.
var FROG_AUDIO="data:audio/mpeg;base64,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