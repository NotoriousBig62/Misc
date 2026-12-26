# Jardinier — interface et règles fonctionnelles

État (objet): x et y sont des entiers de 0 à 4; x augmente vers l'est et y vers le sud.
direction est une chaîne parmi N, E, S, W.
watered est un tableau de paires [x, y].
won est un booléen.
message est une chaîne.
order est une chaîne; arguments dans l'ordre: state, order.
Ordres acceptés: left, right, forward, water.
Carte: grille de 5 par 5 (WIDTH=5, HEIGHT=5); murs: [[1,1],[3,1],[1,3],[3,3]]; fleurs: [[4,0],[0,2],[4,4]].
Valeurs possibles du champ message: « Le robot tourne. », « Le robot avance. », « Obstacle : le robot reste sur place. », « Fleur arrosée ! », « Aucune fleur ici. » et la chaîne vide.

Règles de fonctionnement : au départ, state est en (0,0), tourné vers l'est. Chaque ordre reconnu effectue une seule action. left et right tournent d'un quart de tour. forward avance d'une case, sauf si un mur ou le bord de la grille bloque : le robot reste alors sur place. water ajoute la position courante à watered seulement si le robot est sur une fleur pas encore arrosée. Après chaque ordre, won est recalculé : il est vrai si le nombre de positions arrosées est égal au nombre de fleurs. Un ordre non reconnu met message à la chaîne vide et laisse les autres champs inchangés, à l'exception de won, recalculé comme indiqué.
