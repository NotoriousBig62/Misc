// Les fonctions pures ci-dessous sont les tâches à compléter. Ne pas accéder au DOM ici.
function turn(direction, rotation) {
  const directions = ['N', 'E', 'S', 'W'];
  const index = directions.indexOf(direction);
  if (index === -1) return direction;
  const offset = rotation === 'left' ? -1 : 1;
  const newIndex = (index + offset + 4) % 4;
  return directions[newIndex];
}
function stepForward(position, direction, walls) {
  // À implémenter par l’équipe.
}
function waterFlower(position, flowers, watered) {
  // À implémenter par l’équipe.
}
function generateLayout(randomValues) {
  // À implémenter par l’équipe.
}
function executeOrder(state, order, walls, flowers) {
  // À implémenter par l’équipe.
}
function executeAll(state, orders, walls, flowers) {
  // À implémenter par l’équipe.
}
function renderCell(cell) {
  // À implémenter par l’équipe.
}

const WIDTH = 8, HEIGHT = 8, FLOWER_COUNT = 3, STONE_COUNT = 4;
let layout = { flowers: [], walls: [] };
let flowers = layout.flowers, walls = layout.walls;
function newGame() {
  const randomValues = Array.from({ length: 7 }, () => Math.random());
  const next = generateLayout(randomValues);
  if (next && Array.isArray(next.flowers) && Array.isArray(next.walls)) {
    layout = next;
    flowers = layout.flowers;
    walls = layout.walls;
  }
  return { x: 0, y: 0, direction: 'E', watered: [], message: 'Prêt à jardiner. Ajoute des ordres !', won: false };
}
let game = newGame(), orders = [];
let isAnimating = false, animationTimer = null;
const board = document.querySelector('#board'), queue = document.querySelector('#queue'), status = document.querySelector('#status');
function setActionButtonsDisabled(disabled) {
  document.querySelectorAll('[data-order]').forEach(button => button.disabled = disabled);
  document.querySelector('#run').disabled = disabled;
  document.querySelector('#run-all').disabled = disabled;
}
function finishAnimation() { isAnimating = false; animationTimer = null; setActionButtonsDisabled(false); }
function paint() {
  board.innerHTML = '';
  for (let y = 0; y < HEIGHT; y++) for (let x = 0; x < WIDTH; x++) {
    const wall = walls.some(([a, b]) => a === x && b === y);
    const flower = flowers.some(([a, b]) => a === x && b === y);
    const watered = game.watered.some(([a, b]) => a === x && b === y);
    const robot = game.x === x && game.y === y;
    const el = document.createElement('div');
    el.className = 'cell' + (wall ? ' wall' : '') + (watered ? ' watered' : '') + (robot ? ' robot' : '');
    el.setAttribute('role', 'gridcell');
    el.innerHTML = renderCell({ wall, flower, watered, robot, direction: game.direction });
    board.append(el);
  }
  queue.replaceChildren(...orders.map(order => {
    const li = document.createElement('li');
    li.textContent = { forward: 'Avancer', left: 'Tourner à gauche', right: 'Tourner à droite', water: 'Arroser' }[order];
    return li;
  }));
  status.textContent = game.won ? 'Bravo ! Toutes les fleurs sont arrosées.' : game.message;
}
document.querySelectorAll('[data-order]').forEach(button => button.addEventListener('click', () => {
  if (isAnimating) return;
  orders.push(button.dataset.order);
  paint();
}));
document.querySelector('#run').addEventListener('click', () => {
  if (isAnimating) return;
  if (!orders.length) { game = { ...game, message: 'La file est vide.' }; paint(); return; }
  const [order, ...rest] = orders;
  orders = rest;
  game = executeOrder(game, order, walls, flowers);
  paint();
});
document.querySelector('#run-all').addEventListener('click', () => {
  if (isAnimating) return;
  if (!orders.length) { game = { ...game, message: 'La file est vide.' }; paint(); return; }
  const states = executeAll(game, orders, walls, flowers);
  if (!Array.isArray(states) || states.length === 0) return;
  isAnimating = true;
  setActionButtonsDisabled(true);
  let index = 0;
  const runNext = () => {
    if (!isAnimating) return;
    game = states[index++];
    orders.shift();
    paint();
    if (index >= states.length) { finishAnimation(); return; }
    animationTimer = setTimeout(runNext, 500);
  };
  animationTimer = setTimeout(runNext, 500);
});
document.querySelector('#reset').addEventListener('click', () => {
  if (animationTimer !== null) clearTimeout(animationTimer);
  animationTimer = null;
  isAnimating = false;
  game = newGame();
  orders = [];
  setActionButtonsDisabled(false);
  paint();
});
paint();
