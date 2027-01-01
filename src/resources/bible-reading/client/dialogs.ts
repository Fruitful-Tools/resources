/** Closes native dialogs on backdrop clicks and emulates command buttons on older browsers. */
export function installDialogBehaviors(root: ParentNode = document) {
  for (const dialog of root.querySelectorAll<HTMLDialogElement>('dialog.bible-dialog')) {
    dialog.addEventListener('click', (event) => {
      const box = dialog.getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      ) {
        dialog.close();
      }
    });
  }
  // Older browsers need the button's declarative dialog command emulated.
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) return;
      const id = event.target.closest('button[commandfor]')?.getAttribute('commandfor');
      if (id) (document.getElementById(id) as HTMLDialogElement | null)?.showModal();
    });
  }
}
