const dialog = document.querySelector(".photo-dialog");

if (dialog && typeof dialog.showModal === "function") {
  const fullPhoto = dialog.querySelector("img");

  for (const link of document.querySelectorAll("[data-photo]")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      fullPhoto.src = link.href;
      fullPhoto.alt = link.querySelector("img").alt;
      dialog.showModal();
    });
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
}
