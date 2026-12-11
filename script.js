const transactionBtn = document.querySelector("#transaction-btn");
const totalBalance = document.querySelector(".total");
const totalIncome = document.querySelector("#total-income");
const totalExpenses = document.querySelector("#total-expenses")
const transactionList = document.querySelector(".transaction-list");
const emptyMsg = document.querySelector(".empty-msg");
const inputForm = document.querySelector(".input-form");
const model = document.querySelector(".model");
const closeBtn = document.querySelector("#close-button");
const submitBtn = document.querySelector("#sub-btn");

const transactions = [];

const iconMap = {
  "fa-utensils": ["food", "restaurant", "lunch", "dinner"],
  "fa-bag-shopping": ["shop", "shopping", "purchase"],
  "fa-plane": ["travel", "trip", "flight"],
  "fa-gas-pump": ["fuel", "petrol", "diesel"],
  "fa-tv": ["tv", "netflix", "television"],
  "fa-money-check-dollar": ["salary", "money", "income"]
};


const formatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  notation: "compact",
  maximumFractionDigits: 1
});


transactionBtn.addEventListener("click", (event) => {
  inputForm.reset();
  model.style.display = "flex";
});
closeBtn.addEventListener("click", (event) => {
  model.style.display = "none";
});





function updateDashboard() {
  
  const income = transactions.reduce ((total, transaction) => {
    if (transaction.type === "income") {
      return total + transaction.amount;
    }
    return total;
  }, 0);
  
  totalIncome.textContent = formatter.format(income);
  const expense = transactions.reduce ((total, transaction) => {
    if (transaction.type === "expense") {
      return total + transaction.amount;
    }
    return total;
  }, 0);
  totalExpenses.textContent = formatter.format(expense);
  
  const balance = income - expense;
  
  if (balance < 0) {
    totalBalance.textContent = formatter.format(balance);
    totalBalance.style.color = "red";
  } else {
    totalBalance.style.color= "white";
    totalBalance.textContent = formatter.format(balance);
  }
}



function createElement(transaction) {
  const div = document.createElement("div");
  const icon = document.createElement("i");
  const title = document.createElement("h2");
  const amount = document.createElement("h2");
  const type = document.createElement("p");
  const date = document.createElement("p");
  const div1 = document.createElement("div");
  const div2 = document.createElement("div");
  const div3 = document.createElement("div");
  const delBtn = document.createElement("button");
  div.classList.add("transaction-item");
  
  
  title.textContent = transaction.title;
  title.classList.add("title");
  const titleCat = transaction.title.toLowerCase().trim();
  let iconName = "fa-receipt";
  
  
  search:
  for (const [key, value] of Object.entries(iconMap)) {
    for (const word of value) {
      if (titleCat.includes(word)) {
        iconName = key;
        break search;
      }
    }
  }
  
  
  
  icon.classList.add("fa-solid", iconName);
  div.appendChild(icon);
  type.textContent = transaction.type;
  date.textContent = transaction.date;
  div1.append(title, date);
  div1.classList.add("transaction-info");
  div2.append(amount, type);
  div2.classList.add("transaction-amount");
  div3.append(div1, div2);
  div3.classList.add("transaction-box");
  delBtn.textContent = "Delete";
  delBtn.type = "button";
  delBtn.classList.add("delBtn");
  delBtn.dataset.id = transaction.id;
  div.append(div3, delBtn);
  
  if (transaction.type === "income") {
    amount.textContent = "+" + formatter.format(transaction.amount);
    amount.classList.add("income");
  } else {
    amount.textContent = "-" + formatter.format(transaction.amount);
    amount.classList.add("expense");
  }
  
  delBtn.addEventListener("click", (event) => {
    const item = event.target.closest(".transaction-item");
    const id = delBtn.dataset.id;
    transactionList.removeChild(item);
    
    const index = transactions.findIndex((transaction) => {
    return transaction.id === id;
  });
  
    if (index !== -1) {
    transactions.splice(index, 1);
    saveTransaction();
    updateDashboard();
    };
    if (transactions.length === 0) {
      transactionList.style.justifyContent = "center";
      emptyMsg.style.display = "flex";
    }
    
  });
  
  return div
}

function saveTransaction() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}
function loadTransaction() {
  const savedData = JSON.parse(localStorage.getItem("transactions"));
  if (savedData === null || savedData.length === 0){
    return;
  } else {
    transactions.push(...savedData);
    transactions.forEach((transaction) => {
      const element = createElement(transaction);
      transactionList.appendChild(element);
    });
    transactionList.style.justifyContent = "flex-start";
    emptyMsg.style.display = "none";
    updateDashboard();
  }
}




inputForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = Object.fromEntries(new FormData(inputForm));
  const trAmount = Number(formData["amount"]);
  
  if (!Number.isFinite(trAmount) || trAmount < 0.01 || trAmount > 9990000000) {
  return;
}
  
  const transaction = {
    id: crypto.randomUUID(),
    title: formData.title.trim(),
    amount: trAmount,
    type: formData.type,
    date: formData.date
  };
  
  transactions.unshift(transaction);
  saveTransaction();
  updateDashboard();
  if (transactions.length > 0) {
    transactionList.style.justifyContent = "flex-start";
    emptyMsg.style.display = "none";
  }
  console.log(transactions);
  const element = createElement(transaction);
  transactionList.prepend(element);
  model.style.display = "none";
});













loadTransaction();






