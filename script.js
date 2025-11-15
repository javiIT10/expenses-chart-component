const chartContainer = document.querySelector('.chart__bars');

async function loadExpenses() {
  try {
    const response = await fetch('data.json');
    return await response.json();
  } catch (error) {
    console.error('Error loading expenses data:', error);
  }
}

loadExpenses().then((expenses) => {
  const maxAmount = Math.max(...expenses.map((e) => e.amount));

  expenses.forEach((expense) => {
    const column = document.createElement('div');
    column.classList.add('chart__column');

    const bar = document.createElement('div');
    bar.className =
      expense.amount === maxAmount
        ? 'chart__bar chart__bar--max'
        : 'chart__bar';

    // Altura relativa en %
    const MAX_HEIGHT = 150;
    const heightPx = (expense.amount / maxAmount) * MAX_HEIGHT;
    bar.style.height = `${heightPx}px`;

    const tooltip = document.createElement('div');
    tooltip.classList.add('chart__tooltip');
    tooltip.textContent = `$${expense.amount}`;

    const day = document.createElement('span');
    day.classList.add('chart__day');
    day.textContent = expense.day;

    column.appendChild(tooltip);
    column.appendChild(bar);
    column.appendChild(day);
    chartContainer.appendChild(column);
  });
});
