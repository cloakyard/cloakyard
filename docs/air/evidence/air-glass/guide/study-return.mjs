// Only the embedded studies need this. Let their controls and native
// dialogs handle Escape before offering it to the guide.
window.addEventListener("keydown", (event) => {
  if (
    event.key !== "Escape" ||
    event.defaultPrevented ||
    event.isComposing ||
    event.keyCode === 229
  )
    return;
  if (event.repeat) {
    event.preventDefault();
    return;
  }
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const modal = 'dialog[open], [data-air-presence="closing"]:not([role=tooltip])';
  if (document.querySelector(modal)) return;
  event.preventDefault();
  // The guide can run from a local file. Send no document or input data.
  parent.postMessage("air-guide:return", "*");
});
