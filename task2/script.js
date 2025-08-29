const screen = document.getElementById('calcScreen');
const btns = Array.from(document.querySelectorAll('.btn'));

let current = '0';
let operator = null;
let operand = null;
let justEvaluated = false;

function updateScreen(value) {
  screen.textContent = value;
}

function clearAll() {
  current = '0';
  operand = null;
  operator = null;
  justEvaluated = false;
  updateScreen(current);
}

function backspace() {
  if (justEvaluated) return;
  if (current.length > 1) {
    current = current.slice(0, -1);
  } else {
    current = '0';
  }
  updateScreen(current);
}

function inputNumber(num) {
  if (justEvaluated) {
    current = num === '.' ? '0.' : num;
    justEvaluated = false;
  } else {
    if (current === '0' && num !== '.') {
      current = num;
    } else if (num === '.' && current.includes('.')) {
      return;
    } else {
      current += num;
    }
  }
  updateScreen(current);
}

function setOperator(op) {
  if (operator && !justEvaluated) {
    calculate();
  }
  operand = parseFloat(current);
  operator = op;
  current = '0';
  justEvaluated = false;
}

function calculate() {
  if (!operator || operand === null) return;
  let result = operand;
  const value = parseFloat(current);
  switch (operator) {
    case 'add': result += value; break;
    case 'subtract': result -= value; break;
    case 'multiply': result *= value; break;
    case 'divide': result = value === 0 ? 'Error' : result / value; break;
    default: return;
  }
  current = result.toString();
  operator = null;
  operand = null;
  justEvaluated = true;
  updateScreen(current);
}

btns.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.num) {
      inputNumber(btn.dataset.num);
    } else if (btn.dataset.action) {
      switch (btn.dataset.action) {
        case 'clear': clearAll(); break;
        case 'backspace': backspace(); break;
        case 'equals': calculate(); break;
        case 'add': setOperator('add'); break;
        case 'subtract': setOperator('subtract'); break;
        case 'multiply': setOperator('multiply'); break;
        case 'divide': setOperator('divide'); break;
      }
    }
  });
});

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (/[0-9]/.test(e.key)) {
    inputNumber(e.key);
  } else if (e.key === '.') {
    inputNumber('.');
  } else if (e.key === '+') setOperator('add');
  else if (e.key === '-') setOperator('subtract');
  else if (e.key === '*' || e.key === 'x' || e.key === 'X') setOperator('multiply');
  else if (e.key === '/') setOperator('divide');
  else if (e.key === 'Enter' || e.key === '=') calculate();
  else if (e.key === 'Backspace') backspace();
  else if (e.key.toLowerCase() === 'c') clearAll();
});

// Initialize display
clearAll();
