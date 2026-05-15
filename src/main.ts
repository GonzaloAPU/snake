import "./style.css";

const gameBoard = document.getElementById("gameBoard") as HTMLElement;

const rows: number = 20;
const columns: number = 20;

type Position = {
  x: number;
  y: number;
};

const snake: Position[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 }
];

let food: Position = {
  x: 5,
  y: 5
};

let direction: Position = {
  x: 1,
  y: 0
};

let isGameOver: boolean = false;

function createBoard(): void {
  for (let i = 0; i < rows * columns; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    gameBoard.appendChild(cell);
  }
}

function getCellIndex(position: Position): number {
  return position.y * columns + position.x;
}

function drawGame(): void {
  const cells = document.querySelectorAll(".cell");

  for (let i = 0; i < cells.length; i++) {
    cells[i].classList.remove("snake");
    cells[i].classList.remove("food");
  }

  for (let i = 0; i < snake.length; i++) {
    const index = getCellIndex(snake[i]);
    cells[index].classList.add("snake");
  }

  const foodIndex = getCellIndex(food);
  cells[foodIndex].classList.add("food");
}

function moveSnake(): void {
  if (isGameOver) {
    return;
  }

  const head = snake[0];

  const newHead: Position = {
    x: head.x + direction.x,
    y: head.y + direction.y
  };

  if (
    newHead.x < 0 ||
    newHead.x >= columns ||
    newHead.y < 0 ||
    newHead.y >= rows
  ) {
    isGameOver = true;
    
    resetGame();
    return;
  }

  snake.unshift(newHead);

  if (newHead.x === food.x && newHead.y === food.y) {
    generateFood();
  } else {
    snake.pop();
  }

  drawGame();
}

function generateFood(): void {
  let newFood: Position;

  do {
    newFood = {
      x: Math.floor(Math.random() * columns),
      y: Math.floor(Math.random() * rows)
    };
  } while (snake.some((part) => part.x === newFood.x && part.y === newFood.y));

  food = newFood;
}

document.addEventListener("keydown", (event: KeyboardEvent) => {
  if (event.key === "ArrowUp" && direction.y !== 1) {
    direction = { x: 0, y: -1 };
  }

  if (event.key === "ArrowDown" && direction.y !== -1) {
    direction = { x: 0, y: 1 };
  }

  if (event.key === "ArrowLeft" && direction.x !== 1) {
    direction = { x: -1, y: 0 };
  }

  if (event.key === "ArrowRight" && direction.x !== -1) {
    direction = { x: 1, y: 0 };
  }
});

function resetGame(): void {
  // 1. Devolvemos la serpiente a su posición e inicial inicial
  snake.length = 0; // Vacía el array actual
  snake.push(
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 }
  );

  // 2. Reseteamos la dirección (yendo a la derecha)
  direction = { x: 1, y: 0 };

  // 3. Generamos comida en un lugar nuevo
  generateFood();

  // 4. Volvemos a poner la bandera en false para que vuelva a caminar
  isGameOver = false;

  // 5. Redibujamos el estado inicial limpio
  drawGame();
}

createBoard();
drawGame();

setInterval(moveSnake, 300);