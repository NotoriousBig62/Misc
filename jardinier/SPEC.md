# Règles du jeu

Le robot commence en (0, 0), orienté vers l'est, sur un jardin quadrillé de cinq cases par cinq. Les coordonnées commencent en haut à gauche : x croît vers la droite, y vers le bas. Les murs et les fleurs sont fixes.

1. Ajoutez les ordres « avancer », « tourner à gauche », « tourner à droite » ou « arroser » à la file.
2. « Exécuter le prochain pas » réalise un seul ordre. Les commandes peuvent être modifiées avant de lancer la file.
3. Une avancée dans un mur ou hors de la grille est bloquée; le robot reste sur sa case. Les rotations changent son orientation.
4. « Arroser » ne fonctionne que si le robot se trouve sur une fleur. Une fleur déjà arrosée ne compte qu'une fois.
5. La victoire est annoncée lorsque toutes les fleurs ont été arrosées. « Réinitialiser » remet la partie à zéro.

Les fonctions à réaliser sont pures : elles ne modifient pas leurs arguments et n'accèdent jamais au DOM. Le rendu d'une case est une chaîne HTML.
