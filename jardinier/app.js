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
  const [x, y] = position;
  let newX = x, newY = y;

  switch (direction) {
    case 'N':
      newY = y - 1;
      break;
    case 'E':
      newX = x + 1;
      break;
    case 'S':
      newY = y + 1;
      break;
    case 'W':
      newX = x - 1;
      break;
    default:
      return position;
  }

  if (newX < 0 || newX >= 5 || newY < 0 || newY >= 5 || walls.some(wall => wall[0] === newX && wall[1] === newY)) {
    return position;
  }

  return [newX, newY];
}
function waterFlower(position, flowers, watered) {
  if (flowers.some(f => f[0] === position[0] && f[1] === position[1]) && !watered.some(w => w[0] === position[0] && w[1] === position[1])) {
    return [...watered, position];
  }
  return watered;
}
function executeOrder(state, order) {
  const { x, y, direction, watered = [], message, won } = state;
  let newX = x, newY = y, newDirection = direction, newWatered = [...watered], newMessage = '';

  switch (order) {
    case 'left':
    case 'right':
      newDirection = turn(direction, order);
      newMessage = 'Le robot tourne.';
      break;
    case 'forward':
      [newX, newY] = stepForward([x, y], direction, walls);
      if (newX !== x || newY !== y) {
        newMessage = 'Le robot avance.';
      } else {
        newMessage = 'Obstacle : le robot reste sur place.';
      }
      break;
    case 'water':
      newWatered = waterFlower([x, y], flowers, newWatered);
      if (newWatered.length > watered.length) {
        newMessage = 'Fleur arrosée !';
      } else {
        newMessage = 'Aucune fleur ici.';
      }
      break;
    default:
      newMessage = '';
      break;
  }

  const newWon = newWatered.length >= flowers.length;

  return {
    x: newX,
    y: newY,
    direction: newDirection,
    watered: newWatered,
    message: newMessage,
    won: newWon
  };
}
function executeAll(state, orders) {
  const results = [];
  let currentState = { ...state };

  for (const order of orders) {
    currentState = executeOrder(currentState, order);
    results.push(currentState);

    if (currentState.won) {
      break;
    }
  }

  return results;
}

function renderCell(cell) {
  if (cell.wall) return "🪨";
  if (cell.robot) {
    const directionArrow = { N: '↑', S: '↓', E: '→', W: '←' }[cell.direction] || '';
    return `🤖${directionArrow}`;
  }
  if (cell.flower && cell.watered) return "🌷";
  if (cell.flower) return "🌼";
  return "";
}

const WIDTH=5, HEIGHT=5, walls=[[1,1],[3,1],[1,3],[3,3]], flowers=[[4,0],[0,2],[4,4]];
const initial=()=>({x:0,y:0,direction:'E',watered:[],message:'Prêt à jardiner. Ajoute des ordres !',won:false});
let game=initial(), orders=[];
let isAnimating=false, animationTimer=null;
const board=document.querySelector('#board'), queue=document.querySelector('#queue'), status=document.querySelector('#status');
function setActionButtonsDisabled(disabled){document.querySelectorAll('[data-order]').forEach(button=>button.disabled=disabled);document.querySelector('#run').disabled=disabled;document.querySelector('#run-all').disabled=disabled;}
function finishAnimation(){isAnimating=false;animationTimer=null;setActionButtonsDisabled(false)}
function paint(){board.innerHTML='';for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){const wall=walls.some(([a,b])=>a===x&&b===y),flower=flowers.some(([a,b])=>a===x&&b===y),watered=game.watered.some(([a,b])=>a===x&&b===y);const el=document.createElement('div');el.className='cell'+(wall?' wall':'')+(watered?' watered':'')+(game.x===x&&game.y===y?' robot':'');el.setAttribute('role','gridcell');el.innerHTML=renderCell({wall,flower,watered,robot:game.x===x&&game.y===y,direction:game.direction});board.append(el)}queue.replaceChildren(...orders.map(o=>{const li=document.createElement('li');li.textContent={forward:'Avancer',left:'Tourner à gauche',right:'Tourner à droite',water:'Arroser'}[o];return li}));status.textContent=game.won?'Bravo ! Toutes les fleurs sont arrosées.':game.message;}
document.querySelectorAll('[data-order]').forEach(button=>button.addEventListener('click',()=>{if(isAnimating)return;orders.push(button.dataset.order);paint()}));
document.querySelector('#run').addEventListener('click',()=>{if(isAnimating)return;if(!orders.length){game={...game,message:'La file est vide.'};paint();return}const [order,...rest]=orders;orders=rest;game=executeOrder(game,order);paint()});
document.querySelector('#run-all').addEventListener('click',()=>{
  if(isAnimating)return;
  if(!orders.length){game={...game,message:'La file est vide.'};paint();return}
  const states=executeAll(game,orders);
  if(!Array.isArray(states)||states.length===0){
    isAnimating=false;
    animationTimer=null;
    setActionButtonsDisabled(false);
    return;
  }
  isAnimating=true;
  setActionButtonsDisabled(true);
  let index=0;
  const runNext=()=>{
    if(!isAnimating)return;
    game=states[index++];
    orders.shift();
    paint();
    if(index>=states.length){finishAnimation();return}
    animationTimer=setTimeout(runNext,500);
  };
  animationTimer=setTimeout(runNext,500);
});
document.querySelector('#reset').addEventListener('click',()=>{if(animationTimer!==null)clearTimeout(animationTimer);animationTimer=null;isAnimating=false;game=initial();orders=[];setActionButtonsDisabled(false);paint()});
paint();