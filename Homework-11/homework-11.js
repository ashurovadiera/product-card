const form = document.querySelector(".footer__form");

const emailInput = document.querySelector(".footer__input");

const modal = document.querySelector(".modal");

const registerButton = document.querySelector(".register-open-btn");

const registerForm = document.querySelector(".modal__form");

const closeButton = document.querySelector(".modal__close");

const modalOverlay = document.querySelector(".modal__overlay");

function openModal(){
  modal.classList.add("modal--showed");
}

function closeModal(){
  modal.classList.remove("modal--showed");
}

closeButton.addEventListener("click", closeModal);

modalOverlay.addEventListener("click", closeModal);

registerButton.addEventListener("click", openModal);

form.addEventListener("submit", (event)=> {
  event.preventDefault();
  const emailInputValue = emailInput.value
  const emailObj = {
    email: emailInputValue
  }
  console.log(emailObj)
})


registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if(!registerForm.checkValidity()) {
  alert("Форма не валидна, заполните корректно");
  registerForm.reportValidity();
  return;
}

  const formData = new FormData(registerForm);
  console.log(formData);

  const formValues = Object.fromEntries(formData)
  if(formValues.password !== formValues.confirmPassword) {
    alert("Пароли не совпадают");
  }
  delete formValues.password;
  delete formValues.confirmPassword;
  console.log(formValues);
  closeModal();
});

