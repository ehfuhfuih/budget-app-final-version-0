// تسجيل الدخول
function login() {
  let email = document.getElementById("email").value;

  if (email === "") {
    alert("اكتب الايميل 😅");
    return;
  }

  localStorage.setItem("user", email);
  window.location.href = "dashboard.html";
}

// تسجيل خروج
function logout() {
  localStorage.removeItem("user");
  window.location.href = "index.html";
}

// متغيرات
let balance = 0;
let totalIncome = 0;
let totalExpense = 0;

// تحميل البيانات
function loadData() {
  if (!localStorage.getItem("user")) {
    window.location.href = "index.html";
  }

  balance = parseFloat(localStorage.getItem("balance")) || 0;
  totalIncome = parseFloat(localStorage.getItem("totalIncome")) || 0;
  totalExpense = parseFloat(localStorage.getItem("totalExpense")) || 0;

  updateUI();

  let list = JSON.parse(localStorage.getItem("transactions")) || [];
  list.forEach(item => addToUI(item));
}

// إضافة دخل
function addIncome() {
  let amount = parseFloat(document.getElementById("amount").value);
  let reason = document.getElementById("reason").value;
  let date = document.getElementById("date").value;

  if (!amount || reason === "" || date === "") {
    alert("املى كل البيانات 😅");
    return;
  }

  balance += amount;
  totalIncome += amount;

  let data = { type: "income", amount, reason, date };
  saveData(data);
}

// إضافة مصروف
function addExpense() {
  let amount = parseFloat(document.getElementById("amount").value);
  let reason = document.getElementById("reason").value;
  let date = document.getElementById("date").value;

  if (!amount || reason === "" || date === "") {
    alert("املى كل البيانات 😅");
    return;
  }

  balance -= amount;
  totalExpense += amount;

  let data = { type: "expense", amount, reason, date };
  saveData(data);
}

// حفظ البيانات
function saveData(data) {
  let list = JSON.parse(localStorage.getItem("transactions")) || [];
  list.push(data);

  localStorage.setItem("transactions", JSON.stringify(list));
  localStorage.setItem("balance", balance);
  localStorage.setItem("totalIncome", totalIncome);
  localStorage.setItem("totalExpense", totalExpense);

  addToUI(data);
  updateUI();
}

// عرض في الشاشة
function addToUI(data) {
  let li = document.createElement("li");
  li.classList.add(data.type);

  li.innerHTML = `
    ${data.reason} - ${data.amount} جنيه <br>
    <small>${data.date}</small>
  `;

  document.getElementById("list").appendChild(li);
}

// تحديث
function updateUI() {
  document.getElementById("balance").innerText = "الرصيد: " + balance;
  document.getElementById("totalIncome").innerText = "إجمالي الدخل: " + totalIncome;
  document.getElementById("totalExpense").innerText = "إجمالي المصروفات: " + totalExpense;
}

// مسح
function clearAllData() {
  if (confirm("متأكد؟ 😳")) {
    localStorage.clear();
    location.reload();
  }
}

// تحليل الشهر 🔥
function endMonth() {
  let list = JSON.parse(localStorage.getItem("transactions")) || [];

  let expensesByReason = {};
  let total = 0;

  list.forEach(item => {
    if (item.type === "expense") {
      total += item.amount;

      if (!expensesByReason[item.reason]) {
        expensesByReason[item.reason] = 0;
      }

      expensesByReason[item.reason] += item.amount;
    }
  });

  let maxCategory = "";
  let maxValue = 0;

  for (let key in expensesByReason) {
    if (expensesByReason[key] > maxValue) {
      maxValue = expensesByReason[key];
      maxCategory = key;
    }
  }

  let advice = "📊 تقرير الشهر:\n\n";

  if (maxCategory) {
    advice += `أكتر حاجة صرفت فيها: ${maxCategory} (${maxValue} جنيه)\n\n`;
  }

  if (total > 3000) {
    advice += "💡 مصروفاتك عالية، حاول تقلل خصوصًا في " + maxCategory;
  } else if (total > 1500) {
    advice += "👌 كويس، بس تقدر توفر أكتر";
  } else {
    advice += "🔥 برافو عليك، انت موفر جامد";
  }

  alert(advice);
}

// تشغيل تلقائي
if (window.location.pathname.includes("dashboard.html")) {
  window.onload = loadData;
}