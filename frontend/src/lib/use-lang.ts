"use client";

import { usePathname } from "next/navigation";
import { langFromPath } from "./i18n";

export function useLang() {
  return langFromPath(usePathname() || "/");
}
