function turn(direction, rotation) {
  const directions = ['N', 'E', 'S', 'W'];
  const index = directions.indexOf(direction);
  if (index < 0) return direction;

  const offset = rotation === 'right' ? 1 : rotation === 'left' ? 3 : 0;
  return directions[(index + offset) % 4];
}

function stepForward(position, direction, walls) {
  const delta = { N: [0, -1], E: [1, 0], S: [0, 1], W: [-1, 0] }[direction] || [0, 0];
  const next = { x: position.x + delta[0], y: position.y + delta[1] };
  const outside = next.x < 0 || next.x > 4 || next.y < 0 || next.y > 4;
  const hitsWall = walls.some(([x, y]) => x === next.x && y === next.y);
  return outside || hitsWall ? { x: position.x, y: position.y } : next;
}

function waterFlower(position, flowers, watered) {
  const isFlower = flowers.some(([x, y]) => x === position.x && y === position.y);
  const alreadyWatered = watered.some(([x, y]) => x === position.x && y === position.y);
  if (isFlower && !alreadyWatered) return [...watered, [position.x, position.y]];
  return watered.map(([x, y]) => [x, y]);
}

function executeOrder(state, order) {
  const next = { ...state, watered: (state.watered || []).map(([x, y]) => [x, y]), won: false };
  let message = '';
  if (order === 'left' || order === 'right') {
    next.direction = turn(state.direction, order);
    message = 'Le robot tourne.';
  } else if (order === 'forward') {
    const position = stepForward(state, state.direction, [[1, 1], [3, 1], [1, 3], [3, 3]]);
    next.x = position.x;
    next.y = position.y;
    message = position.x === state.x && position.y === state.y ? 'Obstacle : le robot reste sur place.' : 'Le robot avance.';
  } else if (order === 'water') {
    next.watered = waterFlower(state, [[4, 0], [0, 2], [4, 4]], next.watered);
    message = next.watered.length > (state.watered || []).length
      ? 'Fleur arrosée !' : 'Aucune fleur ici.';
  }
  next.won = next.watered.length === 3;
  next.message = message;
  return next;
}

function renderCell(cell) {
  if (cell.wall) return '🪨';
  if (cell.robot) {
    const arrow = { N: '↑', E: '→', S: '↓', W: '←' }[cell.direction] || '';
    return '🤖' + arrow;
  }
  if (cell.flower) return cell.watered ? '💧' : '🌼';
  return cell.watered ? '💧' : '';
}

if (typeof module !== 'undefined') {
  module.exports = { turn, stepForward, waterFlower, executeOrder, renderCell };
}
