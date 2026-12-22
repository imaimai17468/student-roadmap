import { onTestFinished } from "vite-plus/test";

const DIALOG_METHODS = {
  close(this: HTMLDialogElement) {
    this.open = false;
  },
  showModal(this: HTMLDialogElement) {
    this.open = true;
  },
};

const SCROLL_METHODS = {
  scrollIntoView: () => false,
  scrollTo: () => false,
};

/**
 * Stands in, for the running test, for what jsdom lacks in a dialog that
 * scrolls: showing and closing it, and scrolling to what it lists.
 */
export const standInForDialog = () => {
  Object.assign(HTMLDialogElement.prototype, DIALOG_METHODS);
  Object.assign(Element.prototype, SCROLL_METHODS);
  onTestFinished(() => {
    Object.keys(DIALOG_METHODS).map((name) =>
      Reflect.deleteProperty(HTMLDialogElement.prototype, name)
    );
    Object.keys(SCROLL_METHODS).map((name) =>
      Reflect.deleteProperty(Element.prototype, name)
    );
  });
};
