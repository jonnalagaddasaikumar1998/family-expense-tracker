const form = document.querySelector("#expense-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const list = document.querySelector("#expense-list");
const totalOutput = document.querySelector("#total");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveAndRender() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function renderExpenses() {
  list.replaceChildren();

  for (const expense of expenses) {
    const item = document.createElement("li");

    const text = document.createElement("span");
    text.textContent =
      `${expense.description} — ₹${expense.amount.toFixed(2)} — ${expense.category} — ${expense.date}`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Delete";
    removeButton.addEventListener("click", () => {
      expenses = expenses.filter(entry => entry.id !== expense.id);
      saveAndRender();
    });

    item.append(text, removeButton);
    list.append(item);
  }

  const now = new Date();
  const monthlyTotal = expenses
    .filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() === now.getMonth()
        && expenseDate.getFullYear() === now.getFullYear();
    })
    .reduce((sum, expense) => sum + expense.amount, 0);

  totalOutput.textContent = monthlyTotal.toFixed(2);
}

form.addEventListener("submit", event => {
  event.preventEventDefault();

  expenses.push({
    id: crypto.randomUUID(),
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value
  });

  form.reset();
  saveAndRender();
});

renderExpenses();
