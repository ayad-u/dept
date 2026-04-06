// فتح الفورم
let inputform = document.querySelector(".input-form");

document.querySelector(".add").addEventListener("click", opentoaddnewperson);

function opentoaddnewperson() {
  inputform.style.display = "flex";
}

// إغلاق الفورم


document.querySelector(".remove").addEventListener("click", () => {
  inputform.style.display = "none";
});

document.querySelector(".cansel").onclick = () => inputform.style.display = "none";
// البيانات
let transcation = JSON.parse(localStorage.getItem("data")) || [];

// تحديث الواجهة
function updateui() {
  let totalLend = 0;
  let totalBorrow = 0;
  let table = document.querySelector("table");

  table.innerHTML = `
    <tr>
      <th>name</th>
      <th>amount</th>
      <th>type</th>
      <th>date</th>
      <th>update</th>
      <th>delete</th>
    </tr>
  `;

  transcation.forEach((ele, index) => {
    let tablerow = document.createElement("tr");

    if (ele.type === "lend") {
      totalLend += Number(ele.amount);
      tablerow.style.background = "green";
    } else {
      totalBorrow += Number(ele.amount);
      tablerow.style.background = "red";
    }

    tablerow.innerHTML = `
      <td>${ele.name}</td>
      <td>${ele.amount}</td>
      <td>${ele.type}</td>
      <td>${ele.date}</td>
      <td class="update" onclick="updatefunction(${index})">update</td>
      <td class="delet" onclick="deletatablerow(${index})">X</td>
    `;

    table.appendChild(tablerow);

  });
  document.querySelector(".amount-for").innerText = totalLend;
  document.querySelector(".amount-on").innerText = totalBorrow;

  localStorage.setItem("data", JSON.stringify(transcation));
}

// إضافة أو تعديل
function getitem() {
  let name = document.querySelector(".name").value.trim();
  let amount = Number(document.querySelector(".number").value);
  let type = document.querySelector(".type").value;

  // تحقق من الإدخال
  if (name === "" || isNaN(amount)) {
    alert("ادخل قيم صحيحة");
    return;
  }

  // تعديل
  if (objindex !== null) {
    transcation[objindex].name = name;
    transcation[objindex].amount = amount;
    transcation[objindex].type = type;
  } 
  // إضافة
  else {
    transcation.push({
      name: name,
      amount: amount,
      type: type,
      date: getformatdate()
    });
  }

  // إعادة ضبط
  objindex = null;
  delvalue();
  inputform.style.display = "none";

  updateui();
}

// التاريخ
function getformatdate() {
  let d = new Date();
  let day = String(d.getDate()).padStart(2, "0");
  let month = String(d.getMonth() + 1).padStart(2, "0");
  let year = d.getFullYear();
  return `${day} / ${month} / ${year}`;
}

// تنظيف المدخلات
function delvalue() {
  document.querySelector(".name").value = "";
  document.querySelector(".number").value = "";
}

// حذف
function deletatablerow(index) {
  transcation.splice(index, 1);
  updateui();
}

// تعديل
let objindex = null;

function updatefunction(index) {
  let updatedata = transcation[index];

  opentoaddnewperson();

  document.querySelector(".name").value = updatedata.name;
  document.querySelector(".number").value = updatedata.amount;
  document.querySelector(".type").value = updatedata.type;

  objindex = index;
}

// القائمة الجانبية
let navbar = document.querySelector(".fa-bars");
navbar.addEventListener("click", () => {
  document.querySelector(".navbar").style.display = "block";
});

let fatimes = document.querySelector(".fa-times");
fatimes.addEventListener("click", () => {
  document.querySelector(".navbar").style.display = "none";
});

// عرض الأشخاص
function allpeople(type) {
  let people = {};
  let container = document.querySelector(".content");

  document.querySelector(".thepessons").style.display = "flex";
  container.innerHTML = "";

  transcation.forEach((e) => {
    if (people[e.name] === undefined) {
      people[e.name] = 0;
    }

    if (e.type === "lend") {
      people[e.name] += Number(e.amount);
    } else {
      people[e.name] -= Number(e.amount);
    }
  });

  for (let name in people) {
    let amount = people[name];

    if (type === "lend" && amount > 0) {
      container.innerHTML += `
        <p>${name} : <span>${amount}</span></p>
      `;
    }

    if (type === "borrw" && amount < 0) {
      container.innerHTML += `
        <p>${name} : <span>${Math.abs(amount)}</span></p>
      `;
    }
  }
}

// إغلاق نافذة الأشخاص
window.onclick = function (e) {
  let close = document.querySelector(".thepessons");
  if (e.target === close) {
    close.style.display = "none";
  }
};

// البحث
function searchwithname() {
  let input = document.querySelector(".search").value.toLowerCase();
  let rows = document.querySelectorAll("table tr");

  rows.forEach((r, index) => {
    // تخطي الهيدر
    if (index === 0) return;

    let name = r.cells[0].innerText.toLowerCase();

    if (name.includes(input)) {
      r.style.display = "";
    } else {
      r.style.display = "none";
    }
  });
}

// تشغيل عند فتح الصفحة
updateui();