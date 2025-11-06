class Marker {
  constructor(color, ink) {
    this.color = color; // колір тексту
    this.ink = ink; // кількість чорнил у %
  }

  print(text) {
    let printed = "";

    for (let char of text) {
      if (char !== " " && this.ink <= 0) break; // якщо чорнила закінчились
      printed += char;
      if (char !== " ") this.ink -= 0.5; // 0.5% за символ
    }

    console.log(`%c${printed}`, `color: ${this.color}`);
    console.log(`Залишилось чорнил: ${this.ink.toFixed(1)}%`);
  }
}

// 🔹 Клас із можливістю заправки
class RefillableMarker extends Marker {
  refill() {
    this.ink = 100;
    console.log("🔋 Маркер заправлено до 100%");
  }
}

// 🔹 Демонстрація
const marker = new RefillableMarker("blue", 10);
marker.print("Привіт, як справи?");
marker.refill();
marker.print("Тепер можна писати знову!");
