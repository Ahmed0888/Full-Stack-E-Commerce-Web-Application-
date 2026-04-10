import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box, Typography, Button, TextField, Alert,
  CircularProgress, InputAdornment, IconButton, Container
} from "@mui/material";
import { Visibility, VisibilityOff, ShoppingBag, ArrowForward } from "@mui/icons-material";
import { login } from "../services/login";
import { useThemeMode } from "../theme/ThemeContext";

export default function LoginForm() {
  const navigate = useNavigate();
  const { mode } = useThemeMode();
  const dark = mode === "dark";
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [apiError, setApiError] = useState("");
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.email)    e.email    = "Email required";
    if (!formData.password) e.password = "Password required";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await login(formData);
      if (res?.message === "invalid credentials" || res?.message === "user not found") {
        setApiError(res.message);
      } else {
        const role = localStorage.getItem("userRole");
        setTimeout(() => navigate(role === "admin" ? "/dashboard" : "/"), 500);
      }
    } catch {
      setApiError("Login failed. Please try again.");
    }
    setLoading(false);
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      bgcolor: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
      "& fieldset": { borderColor: dark ? "rgba(148,163,184,0.15)" : "rgba(15,23,42,0.15)" },
      "&:hover fieldset": { borderColor: "primary.main" },
      "&.Mui-focused fieldset": { borderColor: "primary.main" },
    },
    "& .MuiInputLabel-root": { color: "text.secondary" },
    "& .MuiInputBase-input": { color: "text.primary" },
  };

  return (
    <Box sx={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      bgcolor: "background.default",
      background: dark
        ? "radial-gradient(ellipse 70% 50% at 30% 30%, rgba(56,189,248,0.08) 0%, transparent 60%), #080c14"
        : "radial-gradient(ellipse 70% 50% at 30% 30%, rgba(2,132,199,0.06) 0%, transparent 60%), #f8fafc",
    }}>
      <Container maxWidth="sm">
        <Box className="fade-up" sx={{
          bgcolor: "background.paper",
          border: "1px solid", borderColor: "divider",
          borderRadius: 4, p: { xs: 3.5, md: 5 },
          boxShadow: dark ? "0 24px 64px rgba(0,0,0,0.5)" : "0 24px 64px rgba(15,23,42,0.1)",
        }}>
          {/* Header */}
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
            <Box sx={{
              width: 56, height: 56, borderRadius: "16px",
              background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 24px rgba(56,189,248,0.35)", mb: 2.5,
            }}>
              <ShoppingBag sx={{ color: "white", fontSize: 28 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>
              Welcome Back
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
              Sign in to your LuxeCart account
            </Typography>
          </Box>

          {apiError && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: "10px" }}>{apiError}</Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            <TextField
              label="Email Address" name="email" type="email"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
              error={!!errors.email} helperText={errors.email}
              fullWidth sx={inputSx}
            />
            <TextField
              label="Password" name="password"
              type={showPass ? "text" : "password"}
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              error={!!errors.password} helperText={errors.password}
              fullWidth sx={inputSx}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPass(!showPass)} sx={{ color: "text.secondary" }}>
                      {showPass ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />
            <Button
              type="submit" variant="contained" size="large" fullWidth
              disabled={loading} endIcon={!loading && <ArrowForward />}
              sx={{
                mt: 1, py: 1.5,
                background: "linear-gradient(135deg, #38bdf8, #0284c7)",
                fontSize: "0.95rem", fontWeight: 600,
                boxShadow: "0 8px 24px rgba(56,189,248,0.3)",
                "&:hover": { boxShadow: "0 12px 32px rgba(56,189,248,0.45)", transform: "translateY(-1px)" },
              }}
            >
              {loading ? <CircularProgress size={22} sx={{ color: "white" }} /> : "Sign In"}
            </Button>
          </Box>

          <Typography sx={{ textAlign: "center", mt: 3.5, color: "text.secondary", fontSize: "0.9rem" }}>
            Don't have an account?{" "}
            <Box component={Link} to="/signup"
              sx={{ color: "primary.main", fontWeight: 600, textDecoration: "none",
                "&:hover": { textDecoration: "underline" } }}>
              Create one
            </Box>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
