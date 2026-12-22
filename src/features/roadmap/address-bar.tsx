import { useEffect } from "react";
import { showAddress } from "./address.ts";

interface AddressBarProps {
  readonly path: string;
  readonly title: string;
}

/** Keeps the browser's address and tab title on what the page shows, so the address can be shared as it is. */
export const AddressBar = ({ path, title }: AddressBarProps) => {
  useEffect(() => {
    showAddress(window, path);
    document.title = title;
  }, [path, title]);
  return null;
};
