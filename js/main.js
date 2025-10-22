function calculatePower() {
  const inputEl = document.getElementById('userInput');
  const outputEl = document.getElementById('output');
  const value = inputEl.value.trim();

  if (value === '') {
    outputEl.textContent = 'Please enter a non-negative integer.';
    return;
  }

  const n = Number(value);
  if (!Number.isInteger(n) || n < 0) {
    outputEl.textContent = 'Please enter a non-negative integer (e.g., 0, 1, 2, 3...).';
    return;
  }

  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
    if (!isFinite(result)) {
      outputEl.textContent = `${n}! is too large to compute here.`;
      return;
    }
  }

  outputEl.textContent = `${n}! = ${result}`;
}