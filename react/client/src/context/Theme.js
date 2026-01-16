import React, { createContext, useContext } from "react";

//This can have dfault value
export const ThemeContext = createContext({
  themeMode: "Light",
  darkTheme: () => {},
  lightTheme: () => {},
});
export const ThemeProvider = ThemeContext.Provider;

export default function useTheme() {
  return useContext(ThemeContext);
}
