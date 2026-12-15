# lecturedenote

Site web statique (HTML/CSS/JS pur, sans framework ni build) qui entraîne
à la lecture des notes en clé de sol.

## Fonctionnement
- Une portée en clé de sol est dessinée en SVG ou canvas.
- Une note est tirée au hasard (de Do3 à Sol5) et affichée sur la portée.
- L'utilisateur répond avec des boutons : Do, Ré, Mi, Fa, Sol, La, Si.
- Feedback immédiat (bonne / mauvaise réponse) et score de la session.

## Contraintes
- Fichiers : index.html, style.css, app.js (tout à la racine de lecturedenote).
- Aucune dépendance externe, doit s'ouvrir directement dans un navigateur.
- Code lisible, commenté en français.

## Backlog (à traiter dans l'ordre, une seule fonctionnalité par cycle)
1. Portée + une note affichée
2. Tirage aléatoire + boutons de réponse + feedback
3. Score et compteur de série
4. Choix de la difficulté (plage de notes)
5. Mode chronométré
6. Sauvegarde du meilleur score (localStorage)

## Journal d'avancement
(Gandalf complète cette section à chaque cycle)
