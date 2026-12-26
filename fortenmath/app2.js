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
btn.textContent = t.key==="mix" ? "Lancer le défi" : (t.timed ? "Lancer le chrono" : "Jouer");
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
var cb=document.getElementById("coll-challenge-badges"); cb.innerHTML="";
CHALLENGE_BADGES.forEach(function(bd){
var earned=S.challengeBadges.indexOf(bd.id)>=0; var el=document.createElement("span");
el.className="badge challenge-badge"+(earned?" earned":" locked-badge");
el.textContent=(earned?bd.emoji:"🔒")+" "+bd.label+(earned?"":" · "+bd.hint);
el.setAttribute("aria-label",(earned?"Débloqué : ":"Verrouillé : ")+bd.label); cb.appendChild(el);
});
}
