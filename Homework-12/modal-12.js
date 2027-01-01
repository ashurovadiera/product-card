export class Modal {
  constructor (id) {
    this.modal = document.getElementById(id);

    const closeModalBtn = this.modal.querySelector(".modal__close");
    closeModalBtn.addEventListener("click", () => {
      this.close()
    })
  }

  open() {
    this.modal.classList.add("modal--showed");
  }

  close() {
    this.modal.classList.remove("modal--showed");
  }
}