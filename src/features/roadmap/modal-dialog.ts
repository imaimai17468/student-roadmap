/**
 * A dialog's ref callback that shows it as a modal with focus on the control
 * `selector` picks, where showing it alone would focus its first control, and
 * closes it as it leaves, which gives focus back to what had it before.
 */
export const showModalFocusing =
  (selector: string) => (element: HTMLDialogElement) => {
    element.showModal();
    element.querySelector<HTMLElement>(selector)?.focus();
    return () => {
      element.close();
    };
  };
