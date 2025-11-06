class Employee {
  constructor(name, position, salary) {
    this.name = name;
    this.position = position;
    this.salary = salary;
  }
}

// Клас для створення таблиці працівників
class EmpTable {
  constructor(employees) {
    this.employees = employees;
  }

  getHtml() {
    let html = `
      <table border="1" cellpadding="6" style="border-collapse: collapse; text-align:center;">
        <thead>
          <tr style="background-color:#e3f2fd;">
            <th>Ім'я</th>
            <th>Посада</th>
            <th>Зарплата (грн)</th>
          </tr>
        </thead>
        <tbody>
    `;

    this.employees.forEach((emp) => {
      html += `
        <tr>
          <td>${emp.name}</td>
          <td>${emp.position}</td>
          <td>${emp.salary}</td>
        </tr>
      `;
    });

    html += `</tbody></table>`;
    return html;
  }
}

// 🔹 Створюємо масив працівників
const employees = [
  new Employee("Олена Іваненко", "Касир", 18000),
  new Employee("Петро Коваль", "Менеджер", 25000),
  new Employee("Ірина Бойко", "Бухгалтер", 22000),
];

// 🔹 Створюємо таблицю
const table = new EmpTable(employees);

// 🔹 Виводимо в документ
document.body.innerHTML = table.getHtml();
