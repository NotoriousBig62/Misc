"use strict";
var G = { key:null, title:"", queue:[], later:[], total:0, closed:0, first:0, cur:null,
attempts:0, input:"", revealed:false, busy:false, timer:null, missedRounds:0, correctRun:0, clock:null, deadline:0, remaining:0, paused:false, streak:0, firstChallenge:0 };
function buildQueue(key){
var base=[];
if(key==="mix"){
["d1","c10","s11","d2"].forEach(function(k){ base=base.concat(SETS[k].build()); });
} else if(key==="timedmix" || key==="champion"){ base=SETS[key].build();
} else {
base=SETS[key].build();
}
return shuffle(base);
}
function startGame(key){
if(!THEME_BY[key] || !isUnlocked(key, getStore().stars)){
toast("🔒 Encore " + (THEME_BY[key].need-getStore().stars) + " ⭐ pour débloquer ce jeu", 2400);
return;
}
clearTimeout(G.timer);
stopClock();
G.key=key;
G.queue=buildQueue(key);
G.total=G.queue.length; G.closed=0; G.first=0; G.missedRounds=0; G.correctRun=0;
G.later=[]; G.streak=0; G.firstChallenge=0; G.paused=false;
G.title = THEME_BY[key].title;
if(THEME_BY[key].timed) startClock(THEME_BY[key].duration);
document.getElementById("game-title").textContent = G.title;
show("game");
nextQuestion();
}
function stopClock(){ if(G.clock!==null){ clearInterval(G.clock); G.clock=null; } G.deadline=0; G.remaining=0; G.paused=false; var el=document.getElementById("timer-display"); if(el){el.hidden=true;el.classList.remove("urgent");} }
function paintClock(){
var el=document.getElementById("timer-display"); if(!el || !THEME_BY[G.key] || !THEME_BY[G.key].timed)return;
var sec=G.paused?G.remaining:Math.max(0,Math.ceil((G.deadline-Date.now())/1000)); if(!G.paused)G.remaining=sec; el.hidden=false;
el.textContent=(G.paused?"⏸ Pause · ":"⏱️ ")+Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");
el.classList.toggle("urgent",sec<=30);
if(sec<=0) timeoutGame();
}
function startClock(seconds){
var el=document.getElementById("timer-display"); if(!el)return;
stopClock(); G.remaining=seconds; G.deadline=Date.now()+seconds*1000; el.hidden=false;
paintClock(); G.clock=setInterval(paintClock,250);
}
function pauseClock(){ if(!G.clock || G.paused)return; G.remaining=Math.max(0,Math.ceil((G.deadline-Date.now())/1000)); clearInterval(G.clock); G.clock=null; G.paused=true; paintClock(); }
function resumeClock(){ if(!G.paused)return; G.paused=false; G.deadline=Date.now()+G.remaining*1000; G.clock=setInterval(paintClock,250); paintClock(); }
function timeoutGame(){ if(!THEME_BY[G.key] || !THEME_BY[G.key].timed)return; stopClock(); clearTimeout(G.timer); G.busy=false; G.revealed=false; G.queue=[]; G.later=[]; setMsg("⏰ Temps écoulé ! Bravo d’avoir essayé, ta partie s’arrête ici. Tu peux retenter quand tu veux !","try"); endGame(true); }
document.addEventListener("visibilitychange",function(){ if(document.hidden)pauseClock(); else resumeClock(); });
function nextQuestion(){
if(G.queue.length===0){
if(G.later.length>0 && G.missedRounds<2){
G.missedRounds++;
G.queue=shuffle(G.later); G.later=[];
} else {
return endGame();
}
}
G.cur=G.queue.shift();
if(G.paused && !document.hidden) resumeClock();
G.attempts=0; G.input=""; G.revealed=false; G.busy=false;
document.getElementById("prompt").textContent = G.cur.text + (G.cur.frame===null ? " = ?" : "");
var fr=document.getElementById("frame");
if(G.cur.frame!==null){
fr.hidden=false; fr.innerHTML="";
for(var i=0;i<10;i++){
var d=document.createElement("span"); d.className="dot"+(i<G.cur.frame?" on":"");
fr.appendChild(d);
}
fr.setAttribute("aria-label", G.cur.frame+" jetons sur 10");
} else {
fr.hidden=true; fr.innerHTML="";
}
setMsg("", "");
document.getElementById("next-btn").hidden=true;
paintAnswer(); paintProgress();
}
function paintAnswer(){
var a=document.getElementById("answer");
a.classList.toggle("reveal", G.revealed);
a.classList.toggle("empty", G.input==="" && !G.revealed);
if(G.revealed) a.textContent = String(G.cur.ans);
else a.textContent = G.input==="" ? "?" : G.input;
}
function setMsg(text, cls){
var m=document.getElementById("msg");
m.textContent=text; m.className="msg"+(cls?" "+cls:"");
}
function paintProgress(){
var pct = G.total ? Math.round(100*G.closed/G.total) : 0;
document.getElementById("bar").style.width = pct+"%";
document.querySelector(".progress").setAttribute("aria-valuenow", String(pct));
document.getElementById("progress-text").textContent =
"Réussies : " + G.closed + " / " + G.total +
(G.later.length ? "   ·   À revoir plus tard : " + G.later.length : "");
}
function typeDigit(d){
if(G.busy || G.revealed) return;
if(G.input.length >= (["bigmix","timedmix","champion"].indexOf(G.key)>=0 ? 4 : 3)) return;
if(G.input==="0") G.input="";
G.input += d;
paintAnswer();
}
function backspace(){
if(G.busy || G.revealed) return;
G.input=G.input.slice(0,-1);
paintAnswer();
}
function submit(){
if(G.busy) return;
if(G.revealed){ goNext(); return; }
if(G.input===""){
setMsg("Tape d’abord un nombre.", "try");
wiggle(document.getElementById("question"), "shake");
return;
}
var n=parseInt(G.input,10);
if(THEME_BY[G.key] && THEME_BY[G.key].timed) pauseClock();
if(n===G.cur.ans){ correct(); } else { wrong(); }
}
function correct(){
G.busy=true;
if(THEME_BY[G.key] && THEME_BY[G.key].timed) pauseClock();
if(G.attempts===0){ G.first++; if(["mix","timedmix","champion"].indexOf(G.key)>=0){ G.streak++; G.firstChallenge++; } } else G.streak=0;
G.closed++;
G.correctRun++;
document.getElementById("answer").classList.add("good");
setMsg(pick(MSG_OK), "ok");
croak(); bounceMascot(); burst(pick(["⭐","🌟","✨"]));
var rewardNow = (G.correctRun % CORRECT_STEP === 0);
if(rewardNow){
var e = awardSticker();
toast("🎁 Autocollant gagné : " + e, 1800);
}
paintProgress();
if(["mix","timedmix","champion"].indexOf(G.key)>=0){
if(G.firstChallenge>=8)grantChallengeBadge("challenge-first8");
if(G.firstChallenge>=10)grantChallengeBadge("challenge-clean10");
if(G.streak>=5)grantChallengeBadge("challenge-streak5");
}
G.timer = setTimeout(function(){
document.getElementById("answer").classList.remove("good");
nextQuestion();
}, rewardNow ? 1700 : 1000);
}
function wrong(){
G.streak=0;
G.attempts++;
if(G.attempts===1){
sfxTry();
wiggle(document.getElementById("question"), "shake");
G.input="";
setMsg(pick(MSG_TRY), "try");
paintAnswer();
if(THEME_BY[G.key] && THEME_BY[G.key].timed) resumeClock();
return;
}
G.revealed=true; G.busy=false;
sfxShow();
wiggle(document.getElementById("question"), "shake");
G.later.push(G.cur);
setMsg("La bonne réponse est " + G.cur.ans + ". On la reverra tout à l’heure !", "show");
document.getElementById("next-btn").hidden=false;
paintAnswer(); paintProgress();
}
function goNext(){
clearTimeout(G.timer);
document.getElementById("next-btn").hidden=true;
nextQuestion();
}
function endGame(timedOut){
if(!timedOut && (G.key==="mix" || G.key==="timedmix" || G.key==="champion")){
if(G.key==="mix")grantChallengeBadge("challenge-finish");
if(G.key==="timedmix" || G.key==="champion")grantChallengeBadge("timer-finish");
if(G.key==="champion")grantChallengeBadge("champion-finish");
}
stopClock(); show("end");
var stars = timedOut ? (G.first>=G.total*0.9?3:G.first>=G.total*0.6?2:1) : starsFor(G.first, G.total);
var bestRec = { stars:stars, first:G.first, total:G.total, date:Date.now() };
var keyName = G.key;
var prev = load(bestKey(keyName), null);
var better = !prev || stars>prev.stars || (stars===prev.stars && G.first>prev.first);
if(better) save(bestKey(keyName), bestRec);
var res = awardStars(stars);
renderHeader();
document.getElementById("end-stars").textContent = "⭐".repeat(stars) + "☆".repeat(3-stars);
document.getElementById("end-score").textContent = "Du premier coup : " + G.first + " / " + G.total + (timedOut ? " · temps écoulé, essaie encore à ton rythme !" : "");
var msg = stars===3 ? "Incroyable, tu es un champion des maths !"
: stars===2 ? "Très bien ! Continue comme ça."
: "Bravo d’avoir persévéré ! On recommence ?";
document.getElementById("end-msg").textContent = msg;
document.getElementById("end-gain").textContent = "+" + stars + " ⭐ · total : " + res.stars + " ⭐";
document.getElementById("end-best").textContent = better ? "Nouveau meilleur score enregistré !" : "Ton meilleur score est gardé sur cet appareil.";
var banner=document.getElementById("end-unlock");
var lines=[];
res.newly.forEach(function(t){ lines.push("🔓 Nouveau jeu débloqué : " + t.title + " !"); });
res.newMilestones.forEach(function(b){ lines.push("🏅 Nouveau badge : " + b.label + " !"); });
if(lines.length){
banner.hidden=false; banner.textContent=lines.join("  ·  ");
sfxUnlock(); confetti();
} else {
banner.hidden=true; banner.textContent="";
sfxEnd(); confetti();
}
freshKeys = res.newly.map(function(t){ return t.key; });
}
document.getElementById("keypad").querySelectorAll("[data-k]").forEach(function(b){
b.addEventListener("click", function(){
var k=b.getAttribute("data-k");
if(k==="del") backspace();
else if(k==="ok") submit();
else typeDigit(k);
});
});
document.getElementById("next-btn").addEventListener("click", goNext);
document.getElementById("quit-btn").addEventListener("click", function(){
clearTimeout(G.timer); stopClock(); show("menu"); renderMenu();
});
document.getElementById("again-btn").addEventListener("click", function(){
startGame(G.key);
});
document.getElementById("menu-btn").addEventListener("click", function(){
stopClock(); show("menu"); renderMenu();
});
document.addEventListener("keydown", function(e){
if(!document.getElementById("game").classList.contains("active")) return;
if(/^[0-9]$/.test(e.key)){ e.preventDefault(); typeDigit(e.key); }
else if(e.key==="Backspace"){ e.preventDefault(); backspace(); }
else if(e.key==="Enter"){ e.preventDefault(); submit(); }
});
renderMenu();
