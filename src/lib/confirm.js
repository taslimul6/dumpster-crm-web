// A styled replacement for window.confirm, built on the native <dialog> (focus trap and Escape included).
export function confirmAction(message, action = "Confirm") {
  return new Promise((resolve) => {
    const dialog = document.createElement("dialog");
    dialog.className = "m-auto w-[min(24rem,calc(100%-2rem))] rounded-2xl border bg-card p-6 text-foreground shadow-xl backdrop:bg-black/50";
    dialog.innerHTML = `<form method="dialog">
      <h2 class="text-lg font-bold">Are you sure?</h2>
      <p class="mt-2 text-sm text-muted-foreground"></p>
      <div class="mt-6 flex justify-end gap-3">
        <button value="no" class="rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted">Cancel</button>
        <button value="yes" class="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"></button>
      </div>
    </form>`;
    dialog.querySelector("p").textContent = message; // text, never HTML
    dialog.querySelector('[value="yes"]').textContent = action;
    dialog.addEventListener("close", () => {
      resolve(dialog.returnValue === "yes");
      dialog.remove();
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}
