import { apiInitializer } from "discourse/lib/api";

const COMPOSER_INPUT_SEL = ".d-editor .d-editor-input";

function runEditorCommand(cmd) {
  const input = document.querySelector(COMPOSER_INPUT_SEL);
  if (!input) return false;
  input.focus();
  // execCommand is technically deprecated, but it remains the only
  // browser-native way to drive the textarea's built-in undo stack.
  // No modern API replaces it for input/textarea undo/redo.
  try {
    return document.execCommand(cmd);
  } catch (_e) {
    return false;
  }
}

export default apiInitializer("1.39.0", (api) => {
  api.onToolbarCreate((toolbar) => {
    toolbar.addButton({
      id: "undo",
      group: "extras",
      icon: "undo",
      title: "Undo (Ctrl/Cmd+Z)",
      perform: () => runEditorCommand("undo"),
    });

    toolbar.addButton({
      id: "redo",
      group: "extras",
      icon: "redo",
      title: "Redo (Ctrl/Cmd+Shift+Z)",
      perform: () => runEditorCommand("redo"),
    });
  });
});
