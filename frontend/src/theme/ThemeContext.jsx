import { createContext, useContext, useState, useMemo } from "react";
import { createTheme, ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

const ThemeCtx = createContext({ mode: "dark", toggleMode: () => {} });

export const useThemeMode = () => useContext(ThemeCtx);

const getTheme = (mode) => createTheme({
  palette: {
    mode,
    ...(mode === "dark" ? {
      primary:    { main: "#38bdf8", light: "#7dd3fc", dark: "#0284c7" },
      secondary:  { main: "#a78bfa", light: "#c4b5fd", dark: "#7c3aed" },
      background: { default: "#080c14", paper: "#0f1929" },
      text:       { primary: "#f1f5f9", secondary: "#94a3b8" },
      divider:    "rgba(148,163,184,0.08)",
      success:    { main: "#22c55e" },
      error:      { main: "#ef4444" },
      warning:    { main: "#f59e0b" },
      info:       { main: "#38bdf8" },
    } : {
      primary:    { main: "#0284c7", light: "#38bdf8", dark: "#0369a1" },
      secondary:  { main: "#7c3aed", light: "#a78bfa", dark: "#6d28d9" },
      background: { default: "#f8fafc", paper: "#ffffff" },
      text:       { primary: "#0f172a", secondary: "#475569" },
      divider:    "rgba(15,23,42,0.08)",
      success:    { main: "#16a34a" },
      error:      { main: "#dc2626" },
      warning:    { main: "#d97706" },
      info:       { main: "#0284c7" },
    }),
  },
  typography: {
    fontFamily: "'DM Sans', sans-serif",
    h1: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h2: { fontFamily: "'Playfair Display', serif", fontWeight: 700 },
    h3: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h4: { fontFamily: "'Playfair Display', serif", fontWeight: 600 },
    h5: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600 },
    h6: { fontFamily: "'DM Sans', sans-serif", fontWeight: 600 },
    button: { fontFamily: "'DM Sans', sans-serif", fontWeight: 500, letterSpacing: "0.02em" },
  },
  shape: { borderRadius: 12 },
  shadows: mode === "dark"
    ? ["none", "0 1px 3px rgba(0,0,0,0.5)", "0 4px 16px rgba(0,0,0,0.4)", "0 8px 32px rgba(0,0,0,0.5)", ...Array(21).fill("0 16px 48px rgba(0,0,0,0.6)")]
    : ["none", "0 1px 3px rgba(15,23,42,0.08)", "0 4px 16px rgba(15,23,42,0.1)", "0 8px 32px rgba(15,23,42,0.12)", ...Array(21).fill("0 16px 48px rgba(15,23,42,0.15)")],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: 500,
          fontSize: "0.9rem",
          padding: "10px 22px",
          transition: "all 0.2s ease",
        },
        contained: {
          boxShadow: "none",
          "&:hover": { boxShadow: "0 4px 20px rgba(56,189,248,0.35)", transform: "translateY(-1px)" },
        },
        outlined: {
          "&:hover": { transform: "translateY(-1px)" },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundImage: "none",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 500, fontSize: "0.75rem" },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: { "& .MuiOutlinedInput-root": { borderRadius: 10 } },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 20, backgroundImage: "none" },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: mode === "dark" ? "1px solid rgba(148,163,184,0.06)" : "1px solid rgba(15,23,42,0.06)" },
      },
    },
  },
});

export function ThemeProvider({ children }) {
  const [mode, setMode] = useState(() => localStorage.getItem("themeMode") || "dark");
  const toggleMode = () => {
    setMode(prev => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("themeMode", next);
      return next;
    });
  };
  const theme = useMemo(() => getTheme(mode), [mode]);
  return (
    <ThemeCtx.Provider value={{ mode, toggleMode }}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeCtx.Provider>
  );
}
