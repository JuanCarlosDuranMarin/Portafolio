const credentialDialog = document.querySelector("#credential-dialog");
const credentialTitle = document.querySelector("#credential-title");
const credentialFrame = document.querySelector("#credential-frame");
const closeDialogButton = document.querySelector(".dialog-close");

document.querySelectorAll("[data-credential-file]").forEach((button) => {
  button.addEventListener("click", () => {
    openCredential(button);
  });
});

closeDialogButton.addEventListener("click", () => credentialDialog.close());
credentialDialog.addEventListener("close", () => {
  credentialFrame.removeAttribute("src");
  document.body.classList.remove("dialog-open");
  document.documentElement.classList.remove("dialog-open");
});

document.addEventListener("contextmenu", (event) => event.preventDefault());
document.addEventListener("selectstart", (event) => event.preventDefault());
document.addEventListener("dragstart", (event) => event.preventDefault());
document.addEventListener("dragover", (event) => event.preventDefault());
document.addEventListener("drop", (event) => event.preventDefault());
credentialFrame.addEventListener("contextmenu", (event) => event.preventDefault());

function openCredential(button) {
  const file = button.dataset.credentialFile;
  const title = button.dataset.credentialTitle;

  document.documentElement.classList.add("dialog-open");
  document.body.classList.add("dialog-open");
  credentialTitle.textContent = title;
  credentialFrame.title = `${title}, documento completo`;
  credentialDialog.showModal();
  credentialFrame.src = `${encodeURI(file)}#toolbar=0&navpanes=0`;
}
