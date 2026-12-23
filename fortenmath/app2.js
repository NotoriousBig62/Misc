"use strict";
function renderHeader(){
document.getElementById("stars-chip").textContent = "⭐ " + getStore().stars;
}
var freshKeys = [];
function renderMenu(){
var S=getStore(), stars=S.stars;
var box=document.getElementById("cards"); box.innerHTML="";
THEMES.forEach(function(t){
var unlocked = stars>=t.need;
var art=document.createElement("article");
art.className="set-card"+(t.wide?" wide":"")+(unlocked?"":" locked");
art.style.setProperty("--accent", t.accent);
art.setAttribute("data-theme", t.key);
if(freshKeys.indexOf(t.key)>=0) art.className += " fresh";
var head=document.createElement("div"); head.className="set-head";
var icon=document.createElement("span"); icon.className="icon"; icon.setAttribute("aria-hidden","true");
icon.textContent = unlocked ? t.icon : "🔒";
var txt=document.createElement("div");
var h=document.createElement("h3"); h.textContent=t.title;
var p=document.createElement("p"); p.textContent = unlocked ? t.desc : "Jeu verrouillé";
txt.appendChild(h); txt.appendChild(p);
head.appendChild(icon); head.appendChild(txt); art.appendChild(head);
var row=document.createElement("div"); row.className="btn-row";
var btn=document.createElement("button"); btn.type="button"; btn.className="btn";
if(unlocked){
btn.textContent = t.key==="mix" ? "Lancer le défi" : "Jouer";
btn.addEventListener("click", function(){ startGame(t.key); });
row.appendChild(btn); art.appendChild(row);
var best=document.createElement("p"); best.className="best"; best.textContent=bestText(t.key);
art.appendChild(best);
} else {
var missing=t.need-stars;
var note=document.createElement("p"); note.className="lock-note";
note.textContent = "🔒 Encore " + missing + " ⭐ pour débloquer (il en faut " + t.need + ")";
var bar=document.createElement("div"); bar.className="lockbar"; bar.setAttribute("role","progressbar");
bar.setAttribute("aria-valuemin","0"); bar.setAttribute("aria-valuemax",String(t.need)); bar.setAttribute("aria-valuenow",String(stars));
var fill=document.createElement("i"); fill.style.width=Math.min(100,Math.round(100*stars/t.need))+"%";
bar.appendChild(fill);
btn.textContent="🔒 Verrouillé"; btn.disabled=true; btn.className="btn alt";
row.appendChild(btn); art.appendChild(row); art.appendChild(note); art.appendChild(bar);
}
box.appendChild(art);
});
freshKeys = [];
renderCollection();
renderHeader();
}
function renderCollection(){
var S=getStore();
document.getElementById("coll-stars").textContent = "Tu as " + S.stars + " ⭐ au total.";
var nextMil = (Math.floor(S.stars/STAR_STEP)+1)*STAR_STEP;
var nextTheme = THEMES.filter(function(t){ return t.need>S.stars; })[0];
var txt = "Prochain badge au palier " + nextMil + " ⭐ (encore " + (nextMil-S.stars) + ").";
if(nextTheme) txt += " Prochain jeu : " + nextTheme.title + " à " + nextTheme.need + " ⭐.";
document.getElementById("coll-next").textContent = txt;
var owned = STICKERS.filter(function(e){ return S.stickers[e]; }).length;
document.getElementById("coll-sticker-count").textContent =
"Autocollants : " + owned + " / " + STICKERS.length + " différents (" + S.gotStickers + " obtenus)";
var g=document.getElementById("coll-stickers"); g.innerHTML="";
STICKERS.forEach(function(e){
var d=document.createElement("div"); d.className="coll-item"+(S.stickers[e]?" owned":"");
d.textContent = S.stickers[e] ? e : "?";
if(S.stickers[e] && S.stickers[e]>1){ var s=document.createElement("small"); s.textContent="×"+S.stickers[e]; d.appendChild(s); }
g.appendChild(d);
});
var b=document.getElementById("coll-badges"); b.innerHTML="";
if(!S.badges.length){
var e0=document.createElement("span"); e0.className="coll-line"; e0.textContent="Pas encore de badge : gagne 3 ⭐ !"; b.appendChild(e0);
}
S.badges.slice().reverse().forEach(function(bd){
var s=document.createElement("span"); s.className="badge"; s.textContent=bd.emoji+" "+bd.label; b.appendChild(s);
});
}
var G = { key:null, title:"", queue:[], later:[], total:0, closed:0, first:0, cur:null,
attempts:0, input:"", revealed:false, busy:false, timer:null, missedRounds:0, correctRun:0 };
function buildQueue(key){
var base=[];
if(key==="mix"){
["d1","c10","s11","d2"].forEach(function(k){ base=base.concat(SETS[k].build()); });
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
G.key=key;
G.queue=buildQueue(key);
G.total=G.queue.length; G.closed=0; G.first=0; G.missedRounds=0; G.correctRun=0;
G.later=[];
G.title = THEME_BY[key].title;
document.getElementById("game-title").textContent = G.title;
show("game");
nextQuestion();
}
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
if(G.input.length>=3) return;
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
if(n===G.cur.ans){ correct(); } else { wrong(); }
}
function correct(){
G.busy=true;
if(G.attempts===0) G.first++;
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
G.timer = setTimeout(function(){
document.getElementById("answer").classList.remove("good");
nextQuestion();
}, rewardNow ? 1700 : 1000);
}
function wrong(){
G.attempts++;
if(G.attempts===1){
sfxTry();
wiggle(document.getElementById("question"), "shake");
G.input="";
setMsg(pick(MSG_TRY), "try");
paintAnswer();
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
function endGame(){
show("end");
var stars = starsFor(G.first, G.total);
var bestRec = { stars:stars, first:G.first, total:G.total, date:Date.now() };
var keyName = G.key;
var prev = load(bestKey(keyName), null);
var better = !prev || stars>prev.stars || (stars===prev.stars && G.first>prev.first);
if(better) save(bestKey(keyName), bestRec);
var res = awardStars(stars);
renderHeader();
document.getElementById("end-stars").textContent = "⭐".repeat(stars) + "☆".repeat(3-stars);
document.getElementById("end-score").textContent = "Du premier coup : " + G.first + " / " + G.total;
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
clearTimeout(G.timer); show("menu"); renderMenu();
});
document.getElementById("again-btn").addEventListener("click", function(){
startGame(G.key);
});
document.getElementById("menu-btn").addEventListener("click", function(){
show("menu"); renderMenu();
});
document.addEventListener("keydown", function(e){
if(!document.getElementById("game").classList.contains("active")) return;
if(/^[0-9]$/.test(e.key)){ e.preventDefault(); typeDigit(e.key); }
else if(e.key==="Backspace"){ e.preventDefault(); backspace(); }
else if(e.key==="Enter"){ e.preventDefault(); submit(); }
});
renderMenu();
