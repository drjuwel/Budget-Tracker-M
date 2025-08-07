let salary = parseInt(localStorage.getItem('salary')) || 0;
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const today = new Date();
const monthYearSpan = document.getElementById('month-year');
monthYearSpan.textContent = today.toLocaleDateString('en-US', {
  month: 'short',
  year: 'numeric',
});

function updateDaysFive() {
  const daysContainer = document.getElementById('days-container');
  daysContainer.innerHTML = '';

  const todayDate = today.getDate();

  for (let offset = -2; offset <= 2; offset++) {
    let dayNumber = todayDate + offset;

    if (dayNumber < 1) dayNumber = 1;
    if (dayNumber > 31) dayNumber = 31;

    const daySpan = document.createElement('span');
    daySpan.textContent = dayNumber;

    if (offset === 0) {
      daySpan.classList.add('today');
    }

    daysContainer.appendChild(daySpan);
  }
}

function enterSalary() {
  const newSalary = prompt('Enter your salary:');
  if (newSalary !== null) {
    salary = parseInt(newSalary) || 0;
    localStorage.setItem('salary', salary);
    updateUI();
  }
}

function addExpensePopup() {
  const desc = prompt('Enter expense description:');
  const amount = parseInt(prompt('Enter amount:'));
  if (!desc || isNaN(amount)) return;

  expenses.push({ desc, amount });
  localStorage.setItem('expenses', JSON.stringify(expenses));
  updateUI();
}

function updateUI() {
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const left = salary - totalExpenses;
  const percent = salary > 0 ? Math.round((left / salary) * 100) : 0;
  const circumference = 2 * Math.PI * 54; // 2πr where r=54
  const offset = circumference * (1 - percent / 100);

  document.getElementById('salary-btn').innerText = salary > 0 ? salary : '+';
  document.getElementById('left').innerText = left >= 0 ? left : 0;
  document.getElementById('percent-text').innerText = `${percent}%`;
  document.getElementById('progress-bar').style.strokeDashoffset = offset;

  const expenseList = document.getElementById('expense-list');
  expenseList.innerHTML = `
    ${expenses
      .map(
        (e) =>
          `<div class="expense-item"><span>${e.desc}</span><span>- ${e.amount}</span></div>`
      )
      .join('')}
    <div class="expense-add" onclick="addExpensePopup()"><span>+</span></div>
  `;
}

function resetAll() {
  if (confirm('Are you sure you want to reset?')) {
    localStorage.clear();
    salary = 0;
    expenses = [];
    updateUI();
  }
}

updateDaysFive();
updateUI();
