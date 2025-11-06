class Circle {
  constructor(radius) {
    this._radius = radius; // приватне поле (умовно)
  }

  // Отримати радіус
  get radius() {
    return this._radius;
  }

  // Встановити радіус
  set radius(value) {
    if (value <= 0) {
      console.error("Радіус має бути більший за 0!");
      return;
    }
    this._radius = value;
  }

  // Діаметр (радіус × 2)
  get diameter() {
    return this._radius * 2;
  }

  // Площа кола (πr²)
  getArea() {
    return Math.PI * this._radius ** 2;
  }

  // Довжина кола (2πr)
  getCircumference() {
    return 2 * Math.PI * this._radius;
  }
}

// 🔹 Демонстрація роботи
const circle = new Circle(5);
console.log("Радіус:", circle.radius);
console.log("Діаметр:", circle.diameter);
console.log("Площа:", circle.getArea().toFixed(2));
console.log("Довжина кола:", circle.getCircumference().toFixed(2));
