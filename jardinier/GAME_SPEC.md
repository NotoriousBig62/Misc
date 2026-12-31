# Jardinier — interface et règles fonctionnelles

R1. State est un objet (`state`).
R2. x est un entier de 0 à 4.
R3. y est un entier de 0 à 4.
R4. x augmente vers l'est.
R5. y augmente vers le sud.
R6. direction est une chaîne parmi N, E, S, W.
R7. watered est un tableau de paires [x, y].
R8. won est un booléen.
R9. message est une chaîne.
R10. order est une chaîne.
R11. Les arguments sont, dans l'ordre : state, order.
R12. Les ordres acceptés sont : left, right, forward, water.
R13. La carte est une grille de 5 par 5 (WIDTH=5, HEIGHT=5).
R14. Les murs sont : [[1,1],[3,1],[1,3],[3,3]].
R15. Les fleurs sont : [[4,0],[0,2],[4,4]].
R16. Les valeurs possibles du champ message sont : « Prêt à jardiner. Ajoute des ordres ! », « Le robot tourne. », « Le robot avance. », « Obstacle : le robot reste sur place. », « Fleur arrosée ! », « Aucune fleur ici. » et la chaîne vide.
R17. Au départ, state est en (0,0).
R18. Au départ, state est tourné vers l'est.
R19. Chaque ordre reconnu effectue une seule action.
R20. left tourne d'un quart de tour.
R21. right tourne d'un quart de tour.
R22. forward avance d'une case, sauf si un mur ou le bord de la grille bloque.
R23. Si un mur bloque forward, le robot reste sur place.
R24. Si le bord de la grille bloque forward, le robot reste sur place.
R25. water ajoute la position courante à watered seulement si le robot est sur une fleur pas encore arrosée.
R26. Après chaque ordre, won est recalculé.
R27. won est vrai si le nombre de positions arrosées est égal au nombre de fleurs, faux sinon.
R28. Un ordre non reconnu met message à la chaîne vide.
R29. Un ordre non reconnu laisse les autres champs inchangés, à l'exception de won, recalculé comme indiqué.
R30. left et right donnent le message « Le robot tourne. ».
R31. left tourne dans le sens antihoraire.
R32. right tourne dans le sens horaire.
R33. forward donne le message « Le robot avance. » si la position change.
R34. forward donne le message « Obstacle : le robot reste sur place. » si le robot est bloqué.
R35. water donne le message « Fleur arrosée ! » s'il ajoute une position à watered, y compris pour la dernière fleur.
R36. water donne le message « Aucune fleur ici. » sinon, y compris sur une fleur déjà arrosée.
R37. La fonction qui exécute un ordre s'appelle `executeOrder`.
R38. `executeOrder` renvoie un nouvel état sans modifier state ni ses tableaux.
R39. Au départ, watered est vide et won est faux.
R40. Au départ, message vaut « Prêt à jardiner. Ajoute des ordres ! ».

R41. La fonction qui calcule l'exécution de plusieurs ordres s'appelle `executeAll` et reçoit, dans l'ordre, `state` puis `orders`.
R42. `executeAll` retourne un tableau contenant, dans l'ordre, l'état résultant de chaque ordre exécuté, sans inclure l'état initial.
R43. `executeAll` exécute les ordres de `orders` dans leur ordre d'origine, en appliquant à chaque étape les règles de `executeOrder`.
R44. Si un état résultant a `won` égal à `true`, `executeAll` s'arrête à cet état et n'exécute aucun ordre ultérieur.
R45. Un obstacle ou une limite de grille qui bloque un ordre `forward` ne met pas fin à `executeAll`; les ordres suivants continuent d'être exécutés, sauf si la victoire a été atteinte.
R46. `executeAll` ne modifie ni `state`, ni `orders`, ni les valeurs imbriquées de ces arguments.
