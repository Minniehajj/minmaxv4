"use client";

import dynamic from "next/dynamic";

const ThemeToggleButton = dynamic(
  () => import("../ThemeToggleButton/ThemeToggleButton"),
  { ssr: false },
);

export const NavThemeToggleButton = () => <ThemeToggleButton />;
