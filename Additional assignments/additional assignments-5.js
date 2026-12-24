const subscribeForm = document.querySelector("#subscribe-form");

const emailInput = document.querySelector(".form__input");

const feedbackForm = document.querySelector("#feedback__form");

const feedbackFirstName = document.querySelector("#firstName");

const feedbackemail = document.querySelector("#feedback__email");

const feedbackMessage = document.querySelector("#message");

const userNameInput = document.querySelector("#username");

const textareaSymbolsCounter = document.querySelector("#symbols__counter");

const counterText = document.querySelector(".counter__text");

const selectBox = document.querySelector("#select");

const checkboxForm = document.querySelector("#checkbox__form");

const consentCheckbox = document.querySelector("#consent__checkbox");

subscribeForm.addEventListener("submit", (event) => {
  event.preventDefault()

  if(!subscribeForm.checkValidity()) {
  alert("Форма не валидна, заполните корректно");
  subscribeForm.reportValidity();
  return;
}

  console.log("Форма отправлена");


//3. Получаем значение поля
//При отправке формы получите значение Email и выведите его в консоль. Проверьте,
//чем отличается вывод самого input от input.value.
  console.log(emailInput); // Это HTML элемент на странице, выводится весь DOМ элемент.
  console.log(emailInput.value); // Это строка текста, который пользователь ввел.
  subscribeForm.reset();
});

feedbackForm.addEventListener("submit", (event) =>{
  event.preventDefault();


//4. Проверяем валидность
//Добавьте minlength или другие подходящие HTML-ограничения. В JavaScript вызовите
//checkValidity() и посмотрите, какое значение он возвращает для валидной и
//невалидной формы. Если форма невалидна, вызовите reportValidity() и прекратите
//выполнение обработчика через return.
  if(!feedbackForm.checkValidity()) {
    feedbackForm.reportValidity();
    return;
  }


//6. Форма обратной связи
//Создайте новую форму с полями: имя, email и сообщение. Все поля обязательные.
//Для имени установите minlength="2", для email используйте type="email", для
//сообщения - textarea. При успешной отправке выведите все значения в консоль.
  console.log(feedbackFirstName.value);
  console.log(feedbackemail.value);
  console.log(feedbackMessage.value);


//7. FormData
//Переделайте задание №6 так, чтобы не получать value каждого поля вручную.
//Создайте FormData на основе формы и выведите значения через formData.get().
//Убедитесь, что у каждого поля есть атрибут name.
const formData = new FormData(feedbackForm);
console.log(formData.get("firstName"));
console.log(formData.get("email"))
console.log(formData.get("message"))


//8. FormData → объект
//Преобразуйте FormData из предыдущего задания в обычный JavaScript-объект с
//помощью Object.fromEntries(). Выведите получившийся объект в консоль.
  const formValues = Object.fromEntries(formData);
console.log(formValues);


//5. Очистка формы
//После успешной отправки очистите форму. Найдите подходящий метод формы
//самостоятельно. Проверьте, очищается ли input после submit
  subscribeForm.reset();
  feedbackForm.reset();
});


//9. Событие input
//Добавьте поле «Имя пользователя». Во время ввода текста показывайте в консоли
//текущее значение поля. Используйте событие input. Проверьте, как часто оно
//срабатывает.
userNameInput.addEventListener("input", () => {
  console.log(userNameInput.value);
});


//10. Счётчик символов
//Создайте textarea с maxlength="100". Под ней разместите текст «0 / 100». При
//каждом вводе обновляйте число введённых символов. Например, после слова
//«Привет» должно отображаться «6 / 100».
textareaSymbolsCounter.addEventListener("input", () => {
  counterText.textContent = `${textareaSymbolsCounter.value.length} / 100`;
});


//11. Событие change
//Создайте select с вариантами «Frontend», «Backend», «Design». Добавьте обработчик
//change и выводите выбранное значение в консоль. Сравните поведение change и
//input.
selectBox.addEventListener("change", () => {
  console.log(selectBox.value);
});


//12. Чекбокс согласия
//Добавьте checkbox «Я согласен с правилами» и кнопку отправки формы. Сделайте
//checkbox обязательным через HTML. При submit проверьте валидность формы и
//выводите данные только после успешной проверки.
checkboxForm.addEventListener("submit", (event) => {
  event.preventDefault()
  if(!checkboxForm.checkValidity()){
    checkboxForm.reportValidity();
    return;
  }
  console.log(consentCheckbox.checked);
  checkboxForm.reset();
});


//13. Итоговое задание: анкета
//Создайте небольшую анкету: имя, фамилия, email, дата рождения, направление
//(select), комментарий (textarea) и обязательный checkbox согласия. Используйте label
//и placeholder там, где это уместно. Добавьте HTML-валидацию. При submit отмените
//стандартное поведение, проверьте форму, соберите данные через FormData,
//преобразуйте их в объект и добавьте свойство createdOn со значением new Date().
//Выведите итоговый объект в консоль и очистите форму после успешной отправки.
const userForm = document.querySelector("#user__form");

userForm.addEventListener("submit", (event) => {
event.preventDefault();

if(!userForm.checkValidity()){
  userForm.reportValidity();
  return;
}

const formDataUserForm = new FormData(userForm);
const userData = Object.fromEntries(formDataUserForm.entries());
userData.createdOn = new Date();
console.log(userData);
userForm.reset();
});