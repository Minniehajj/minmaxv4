"use client";
import { useTheme } from "next-themes";
import BlackManaSymbol from "@/public/black_mana_symbol.svg";
import WhiteManaSymbol from "@/public/white_mana_symbol.svg";
import { ToggleSwitch } from "../ToggleSwitch";
import { Theme } from ".";

const ThemeToggleButton = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === Theme.dark;

  return (
    <ToggleSwitch
      onClick={() => {
        setTheme(isDark ? Theme.light : Theme.dark);
      }}
      defaultChecked={isDark}
    >
      {!isDark ? (
        <span>
          <WhiteManaSymbol />
          <span className="sr-only">Light theme</span>
        </span>
      ) : (
        <span>
          <BlackManaSymbol />
          <span className="sr-only">Dark theme</span>
        </span>
      )}
    </ToggleSwitch>
  );
};

export default ThemeToggleButton;
