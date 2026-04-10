import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  AppBar, Toolbar, Typography, Button, Box, IconButton,
  Tooltip, Drawer, List, ListItem, ListItemButton,
  useTheme, useMediaQuery, Divider, Avatar
} from "@mui/material";
import {
  LightMode, DarkMode, Menu as MenuIcon, Close,
  ShoppingBag, Dashboard, Person, Logout, Login, PersonAdd
} from "@mui/icons-material";
import { useThemeMode } from "../theme/ThemeContext";

const navLinks = (token, role) => {
  const links = [{ label: "Home", to: "/", icon: <ShoppingBag fontSize="small" /> }];
  if (!token) {
    links.push({ label: "Login", to: "/login", icon: <Login fontSize="small" /> });
    links.push({ label: "Register", to: "/signup", icon: <PersonAdd fontSize="small" /> });
  } else {
    links.push({ label: "Profile", to: "/profile", icon: <Person fontSize="small" /> });
    if (role === "admin") links.push({ label: "Dashboard", to: "/dashboard", icon: <Dashboard fontSize="small" /> });
  }
  return links;
};

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { mode, toggleMode } = useThemeMode();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const token = localStorage.getItem("userToken");
  const role = localStorage.getItem("userRole");
  const links = navLinks(token, role);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userId");
    navigate("/login");
    setDrawerOpen(false);
  };

  const isActive = (to) => location.pathname === to;

  const dark = mode === "dark";

  return (
    <>
      <AppBar
        position="sticky"
        elevation={scrolled ? 4 : 0}
        sx={{
          background: scrolled
            ? dark ? "rgba(8,12,20,0.92)" : "rgba(248,250,252,0.92)"
            : dark ? "rgba(8,12,20,0.6)" : "rgba(248,250,252,0.6)",
          backdropFilter: "blur(20px)",
          borderBottom: `1px solid ${dark ? "rgba(56,189,248,0.1)" : "rgba(2,132,199,0.1)"}`,
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar sx={{ px: { xs: 2, md: 4 }, minHeight: "68px !important" }}>
          {/* Logo */}
          <Box
            component={Link} to="/"
            sx={{
              display: "flex", alignItems: "center", gap: 1,
              textDecoration: "none", flexGrow: 1,
            }}
          >
            <Box sx={{
              width: 36, height: 36, borderRadius: "10px",
              background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 4px 14px rgba(56,189,248,0.4)",
            }}>
              <ShoppingBag sx={{ color: "white", fontSize: 20 }} />
            </Box>
            <Typography sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700, fontSize: "1.35rem",
              background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.02em",
            }}>
              LuxeCart
            </Typography>
          </Box>

          {/* Desktop Nav */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
              {links.map(({ label, to }) => (
                <Button
                  key={to}
                  component={Link} to={to}
                  sx={{
                    color: isActive(to)
                      ? "primary.main"
                      : dark ? "text.secondary" : "text.primary",
                    fontWeight: isActive(to) ? 600 : 400,
                    px: 2, py: 1, borderRadius: "10px",
                    position: "relative",
                    "&::after": isActive(to) ? {
                      content: '""',
                      position: "absolute",
                      bottom: 4, left: "50%",
                      transform: "translateX(-50%)",
                      width: 4, height: 4,
                      borderRadius: "50%",
                      backgroundColor: "primary.main",
                    } : {},
                    "&:hover": {
                      background: dark ? "rgba(56,189,248,0.08)" : "rgba(2,132,199,0.08)",
                      color: "primary.main",
                    },
                  }}
                >
                  {label}
                </Button>
              ))}

              {token && (
                <Tooltip title="Logout">
                  <IconButton onClick={handleLogout}
                    sx={{
                      ml: 1, color: "error.main",
                      border: "1px solid", borderColor: "error.main",
                      borderRadius: "10px", p: "7px",
                      "&:hover": { background: "rgba(239,68,68,0.1)" }
                    }}>
                    <Logout fontSize="small" />
                  </IconButton>
                </Tooltip>
              )}

              {/* Theme toggle */}
              <Tooltip title={dark ? "Light Mode" : "Dark Mode"}>
                <IconButton onClick={toggleMode}
                  sx={{
                    ml: 1,
                    background: dark ? "rgba(248,211,75,0.1)" : "rgba(56,189,248,0.1)",
                    border: "1px solid",
                    borderColor: dark ? "rgba(248,211,75,0.3)" : "rgba(56,189,248,0.3)",
                    borderRadius: "10px", p: "7px",
                    color: dark ? "#f8d34b" : "#0284c7",
                    "&:hover": {
                      background: dark ? "rgba(248,211,75,0.2)" : "rgba(56,189,248,0.2)",
                    },
                    transition: "all 0.2s ease",
                  }}>
                  {dark ? <LightMode fontSize="small" /> : <DarkMode fontSize="small" />}
                </IconButton>
              </Tooltip>
            </Box>
          )}

          {/* Mobile: theme + hamburger */}
          {isMobile && (
            <Box sx={{ display: "flex", gap: 1 }}>
              <IconButton onClick={toggleMode} sx={{ color: dark ? "#f8d34b" : "#0284c7" }}>
                {dark ? <LightMode /> : <DarkMode />}
              </IconButton>
              <IconButton onClick={() => setDrawerOpen(true)}
                sx={{ color: "text.primary" }}>
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer anchor="right" open={drawerOpen} onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            background: dark ? "#080c14" : "#f8fafc",
            borderLeft: `1px solid ${dark ? "rgba(56,189,248,0.1)" : "rgba(2,132,199,0.1)"}`,
          }
        }}>
        <Box sx={{ p: 2, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Typography sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem",
            background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            LuxeCart
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "text.secondary" }}>
            <Close />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "divider" }} />
        <List sx={{ pt: 2 }}>
          {links.map(({ label, to, icon }) => (
            <ListItem key={to} disablePadding sx={{ px: 2, mb: 0.5 }}>
              <ListItemButton
                component={Link} to={to}
                onClick={() => setDrawerOpen(false)}
                sx={{
                  borderRadius: "10px",
                  color: isActive(to) ? "primary.main" : "text.primary",
                  fontWeight: isActive(to) ? 600 : 400,
                  gap: 1.5,
                  "&:hover": { background: "rgba(56,189,248,0.08)", color: "primary.main" },
                }}>
                {icon} {label}
              </ListItemButton>
            </ListItem>
          ))}
          {token && (
            <ListItem disablePadding sx={{ px: 2, mt: 1 }}>
              <ListItemButton onClick={handleLogout}
                sx={{ borderRadius: "10px", color: "error.main", gap: 1.5,
                  "&:hover": { background: "rgba(239,68,68,0.08)" } }}>
                <Logout fontSize="small" /> Logout
              </ListItemButton>
            </ListItem>
          )}
        </List>
      </Drawer>
    </>
  );
}
