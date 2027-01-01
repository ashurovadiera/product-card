import { Modal } from "./modal-12.js";
import { Form } from "./form-12.js";


class Car {
  constructor(brand,price) {
    this.brand = brand;
    this.price = price;
  }

  getInfo() {
    return `${this.brand} стоит $${this.price}`;
  }
}

const car1 = new Car("Lexus", 32000);
const car2 = new Car("Honda", 38000);

console.log(car1);
console.log(car2);




const registerModal = new Modal("register-modal");
const registerForm = new Form("register-form");
const registerOpenBtn = document.getElementById("open-modal-btn");

registerOpenBtn.addEventListener("click", () => {
  registerModal.open();
});



registerForm.form.addEventListener("submit", (event) => {
  event.preventDefault();

  if(!registerForm.isFormValid()) {
    alert("Форма невалидна, заполните корректно");
    return;
  }

const values = registerForm.getFormValues();

if(values.password != values.confirmPassword) {
  alert("Пароли не совпадают");
}

delete values.password;
delete values.confirmPassword;

console.log(values);
});