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
var CHALLENGE_BADGES = [
{ id:"challenge-finish", emoji:"🧩", label:"Défi mélangé terminé", hint:"Terminer le Défi mélangé ou un niveau suivant." },
{ id:"challenge-first8", emoji:"🎯", label:"8 bonnes réponses du premier coup", hint:"Réussir 8 questions du premier coup en Défi mélangé ou après." },
{ id:"timer-finish", emoji:"⏱️", label:"Défi chrono terminé", hint:"Terminer Défi mélangé chrono ou Mode champion." },
{ id:"champion-finish", emoji:"👑", label:"Mode champion terminé", hint:"Terminer le Mode champion." },
{ id:"challenge-clean10", emoji:"💫", label:"10 du premier coup", hint:"Faire 10 premières tentatives réussies dans une partie Défi ou supérieure." },
{ id:"challenge-streak5", emoji:"🔥", label:"Série de 5", hint:"Réussir 5 questions de suite du premier coup en Défi ou supérieur." }
];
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
for(var k=1;k<=s.milestones;k++) s.badges.push(milestoneBadge(k));
save(STORE_KEY, s);
return s;
}
function getStore(){
var s = load(STORE_KEY, null);
if(!s || typeof s.stars!=="number") s = migrate();
if(!s.stickers || typeof s.stickers!=="object") s.stickers = {};
if(!s.badges) s.badges = [];
if(typeof s.milestones!=="number") s.milestones = Math.floor(s.stars/STAR_STEP);
if(typeof s.gotStickers!=="number") s.gotStickers = 0;
if(!Array.isArray(s.challengeBadges)) s.challengeBadges = [];
s.stars = (s.stars>=0 && isFinite(s.stars)) ? Math.floor(s.stars) : 0;
return s;
}
function isUnlocked(key, stars){ return stars >= THEME_BY[key].need; }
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
function grantChallengeBadge(id){
var S=getStore();
if(S.challengeBadges.indexOf(id)>=0) return false;
S.challengeBadges.push(id); save(STORE_KEY,S); return true;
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
function croakPulse(c, t, f0, f1, dur, vol){
var o=c.createOscillator(); o.type="sawtooth";
o.frequency.setValueAtTime(f0,t);
o.frequency.exponentialRampToValueAtTime(f1,t+dur*0.8);
var bp=c.createBiquadFilter(); bp.type="bandpass"; bp.frequency.setValueAtTime(900,t);
bp.frequency.exponentialRampToValueAtTime(450,t+dur); bp.Q.value=1.6;
var g=c.createGain();
g.gain.setValueAtTime(0.0001,t);
g.gain.exponentialRampToValueAtTime(vol,t+0.012);
g.gain.exponentialRampToValueAtTime(vol*0.55,t+dur*0.55);
g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
var lfo=c.createOscillator(); lfo.type="square"; lfo.frequency.value=48;
var lfoG=c.createGain(); lfoG.gain.value=vol*0.4;
lfo.connect(lfoG); lfoG.connect(g.gain);
o.connect(bp); bp.connect(g); g.connect(c.destination);
o.start(t); lfo.start(t); o.stop(t+dur+0.03); lfo.stop(t+dur+0.03);
}
function synthCroak(){
if(!soundOn) return;
try{
var c=ctx(), t=c.currentTime+0.01;
croakPulse(c, t, 430, 170, 0.20, 0.30);
croakPulse(c, t+0.21, 360, 130, 0.26, 0.32);
}catch(e){}
}
var frogMedia=document.getElementById("frog-call");
var frogMediaFailed=!!(frogMedia && frogMedia.error);
var frogStopTimer=null;
if(frogMedia) frogMedia.addEventListener("error", function(){ frogMediaFailed=true; });
function stopFrogPlayback(){
if(frogStopTimer!==null){ clearTimeout(frogStopTimer); frogStopTimer=null; }
if(frogMedia){ frogMedia.pause(); frogMedia.currentTime=0; }
}
if(frogMedia) frogMedia.addEventListener("playing", function(){
if(!soundOn){ stopFrogPlayback(); return; }
if(frogStopTimer!==null) clearTimeout(frogStopTimer);
frogStopTimer=setTimeout(function(){
frogStopTimer=null;
frogMedia.pause();
frogMedia.currentTime=0;
},1000);
});
function croak(){
if(!soundOn) return;
if(!frogMedia || frogMediaFailed || frogMedia.error){ synthCroak(); return; }
try{
stopFrogPlayback();
frogMedia.muted=false;
var playing=frogMedia.play();
if(playing && typeof playing.catch==="function") playing.catch(function(){
 frogMediaFailed=true; synthCroak();
});
}catch(e){
frogMediaFailed=true; synthCroak();
}
}
function sfxTry(){ tone(260,0.22,"triangle"); }
function sfxShow(){ tone(440,0.3,"sine"); }
function sfxEnd(){ [523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.22); }, i*140); }); }
function sfxUnlock(){ [392,523,659,784,1046].forEach(function(f,i){ setTimeout(function(){ tone(f,0.2,"triangle"); }, i*110); }); }
var sndBtn = document.getElementById("sound-btn");
function paintSound(){
sndBtn.textContent = soundOn ? "🔊 Son : oui" : "🔇 Son : non";
sndBtn.setAttribute("aria-pressed", String(soundOn));
}
sndBtn.addEventListener("click", function(){
soundOn = !soundOn;
save("fortenmath:sound", soundOn);
paintSound();
if(soundOn) tone(660,0.1);
else stopFrogPlayback();
});
paintSound();
function shuffle(arr){
var a=arr.slice();
for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; }
return a;
}
function pick(a){ return a[Math.floor(Math.random()*a.length)]; }
var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
function removeLater(el, ms){ setTimeout(function(){ if(el && el.parentNode) el.parentNode.removeChild(el); }, ms); }
function confetti(){
if(reduceMotion) return;
var colors=["#0b6e69","#f4a340","#c0392b","#5b3fb0","#1d6fa5","#136b2e"];
for(var i=0;i<70;i++){
var s=document.createElement("span"); s.className="confetti";
s.style.left=(Math.random()*100)+"vw";
s.style.background=colors[i%colors.length];
s.style.animationDuration=(1.8+Math.random()*1.8)+"s";
s.style.animationDelay=(Math.random()*0.5)+"s";
document.body.appendChild(s); removeLater(s, 4300);
}
}
function burst(symbol){
if(reduceMotion) return;
var card=document.querySelector("#game .card");
for(var i=0;i<6;i++){
var p=document.createElement("span"); p.className="pop"; p.textContent=symbol;
p.style.setProperty("--dx",(Math.random()*240-120)+"px");
p.style.setProperty("--dy",(-(Math.random()*160+30))+"px");
card.appendChild(p); removeLater(p, 950);
}
}
function wiggle(el, cls){ el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
function bounceMascot(){ var m=document.getElementById("mascot"); wiggle(m,"bounce"); }
var toastTimer = null;
function toast(text, ms){
var t=document.getElementById("toast");
t.textContent=text; t.classList.add("show");
clearTimeout(toastTimer);
toastTimer=setTimeout(function(){ t.classList.remove("show"); }, ms||2000);
}
function show(id){
["menu","game","end"].forEach(function(s){
 document.getElementById(s).classList.toggle("active", s===id);
});
window.scrollTo(0,0);
}
function starsFor(first, total){
var r = total ? first/total : 0;
return r>=0.9 ? 3 : r>=0.6 ? 2 : 1;
}
function bestText(key){
var b=load(bestKey(key), null);
var n = (b && typeof b==="object") ? Math.floor(Number(b.stars)) : 0;
if(!(n>=1)) return "Pas encore joué.";
n=Math.min(3,n);
return "Meilleur : " + "⭐".repeat(n) + " (" + (Number(b.first)||0) + " / " + (Number(b.total)||0) + " du premier coup)";
}
