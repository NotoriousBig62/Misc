// Les fonctions pures ci-dessous sont les tâches à compléter. Ne pas accéder au DOM ici.
function turn(direction, rotation) {
  if (direction === "N") {
    return rotation === "left" ? "W" : rotation === "right" ? "E" : direction;
  } else if (direction === "E") {
    return rotation === "left" ? "N" : rotation === "right" ? "S" : direction;
  } else if (direction === "S") {
    return rotation === "left" ? "E" : rotation === "right" ? "W" : direction;
  } else if (direction === "W") {
    return rotation === "left" ? "S" : rotation === "right" ? "N" : direction;
  }
  return direction;
}
function stepForward(position, direction, walls) {
  const { x, y } = position;
  let newX = x, newY = y;

  switch (direction) {
    case "N":
      newY = y > 0 ? y - 1 : y;
      break;
    case "S":
      newY = y < HEIGHT - 1 ? y + 1 : y;
      break;
    case "E":
      newX = x < WIDTH - 1 ? x + 1 : x;
      break;
    case "W":
      newX = x > 0 ? x - 1 : x;
      break;
  }

  if (!walls.some(wall => wall[0] === newX && wall[1] === newY)) {
    return { x: newX, y: newY };
  }

  return { x, y };
}
function waterFlower(position, flowers, watered) {
  const { x, y } = position;
  if (flowers.some(flower => flower[0] === x && flower[1] === y) && !watered.some(wateredPos => wateredPos[0] === x && wateredPos[1] === y)) {
    return [...watered, [x, y]];
  }
  return watered;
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
function renderCell(cell) { return null; }

const WIDTH=5, HEIGHT=5, walls=[[1,1],[3,1],[1,3],[3,3]], flowers=[[4,0],[0,2],[4,4]];
const initial=()=>({x:0,y:0,direction:'E',watered:[],message:'Prêt à jardiner. Ajoute des ordres !',won:false});
let game=initial(), orders=[];
const board=document.querySelector('#board'), queue=document.querySelector('#queue'), status=document.querySelector('#status');
function paint(){board.innerHTML='';for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){const wall=walls.some(([a,b])=>a===x&&b===y),flower=flowers.some(([a,b])=>a===x&&b===y),watered=game.watered.some(([a,b])=>a===x&&b===y);const el=document.createElement('div');el.className='cell'+(wall?' wall':'')+(watered?' watered':'')+(game.x===x&&game.y===y?' robot':'');el.setAttribute('role','gridcell');el.innerHTML=renderCell({wall,flower,watered,robot:game.x===x&&game.y===y,direction:game.direction});board.append(el)}queue.replaceChildren(...orders.map(o=>{const li=document.createElement('li');li.textContent={forward:'Avancer',left:'Tourner à gauche',right:'Tourner à droite',water:'Arroser'}[o];return li}));status.textContent=game.won?'Bravo ! Toutes les fleurs sont arrosées.':game.message;}
document.querySelectorAll('[data-order]').forEach(button=>button.addEventListener('click',()=>{orders.push(button.dataset.order);paint()}));
document.querySelector('#run').addEventListener('click',()=>{if(!orders.length){game={...game,message:'La file est vide.'};paint();return}const [order,...rest]=orders;orders=rest;game=executeOrder(game,order);paint()});
document.querySelector('#reset').addEventListener('click',()=>{game=initial();orders=[];paint()});
paint();
