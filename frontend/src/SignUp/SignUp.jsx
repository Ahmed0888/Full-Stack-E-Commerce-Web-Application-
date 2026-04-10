import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Box, Typography, Button, TextField, Alert,
  CircularProgress, Container
} from "@mui/material";
import { ShoppingBag, ArrowForward, CheckCircle } from "@mui/icons-material";
import { signup } from "../services/singup";
import { useThemeMode } from "../theme/ThemeContext";

export default function SignupForm() {
  const navigate = useNavigate();
  const { mode } = useThemeMode();
  const dark = mode === "dark";
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors]     = useState({});
  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [apiError, setApiError] = useState("");

  const validate = () => {
    const e = {};
    if (!formData.name)     e.name     = "Name required";
    if (!formData.email)    e.email    = "Email required";
    if (!formData.password) e.password = "Password required";
    if (formData.password && formData.password.length < 6) e.password = "Min 6 characters";
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError("");
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await signup(formData);
      if (res?.message === "user already exist") {
        setApiError("This email is already registered.");
      } else {
        setSuccess(true);
        setTimeout(() => navigate("/login"), 1800);
      }
    } catch {
      setApiError("Signup failed. Please try again.");
    }
    setLoading(false);
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      bgcolor: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.02)",
      "& fieldset": { borderColor: dark ? "rgba(148,163,184,0.15)" : "rgba(15,23,42,0.15)" },
      "&:hover fieldset": { borderColor: "secondary.main" },
      "&.Mui-focused fieldset": { borderColor: "secondary.main" },
    },
    "& .MuiInputLabel-root": { color: "text.secondary" },
    "& .MuiInputBase-input": { color: "text.primary" },
  };

  if (success) return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "background.default" }}>
      <Box className="fade-up" sx={{ textAlign: "center" }}>
        <CheckCircle sx={{ fontSize: 64, color: "success.main", mb: 2 }} />
        <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 1 }}>Account Created!</Typography>
        <Typography sx={{ color: "text.secondary" }}>Redirecting to login...</Typography>
      </Box>
    </Box>
  );

  return (
    <Box sx={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      bgcolor: "background.default",
      background: dark
        ? "radial-gradient(ellipse 70% 50% at 70% 30%, rgba(167,139,250,0.08) 0%, transparent 60%), #080c14"
        : "radial-gradient(ellipse 70% 50% at 70% 30%, rgba(124,58,237,0.06) 0%, transparent 60%), #f8fafc",
    }}>
      <Container maxWidth="sm">
        <Box className="fade-up" sx={{
          bgcolor: "background.paper",
          border: "1px solid", borderColor: "divider",
          borderRadius: 4, p: { xs: 3.5, md: 5 },
          boxShadow: dark ? "0 24px 64px rgba(0,0,0,0.5)" : "0 24px 64px rgba(15,23,42,0.1)",
        }}>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", mb: 4 }}>
            <Box sx={{
              width: 56, height: 56, borderRadius: "16px",
              background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 8px 24px rgba(167,139,250,0.35)", mb: 2.5,
            }}>
              <ShoppingBag sx={{ color: "white", fontSize: 28 }} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary", mb: 0.5 }}>
              Create Account
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
              Join LuxeCart for exclusive deals
            </Typography>
          </Box>

          {apiError && <Alert severity="error" sx={{ mb: 3, borderRadius: "10px" }}>{apiError}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
            {[
              { label: "Full Name", name: "name", type: "text" },
              { label: "Email Address", name: "email", type: "email" },
              { label: "Password", name: "password", type: "password" },
            ].map(({ label, name, type }) => (
              <TextField key={name} label={label} name={name} type={type}
                value={formData[name]}
                onChange={e => setFormData({ ...formData, [name]: e.target.value })}
                error={!!errors[name]} helperText={errors[name]}
                fullWidth sx={inputSx} />
            ))}
            <Button
              type="submit" variant="contained" size="large" fullWidth
              disabled={loading} endIcon={!loading && <ArrowForward />}
              sx={{
                mt: 1, py: 1.5,
                background: "linear-gradient(135deg, #a78bfa, #7c3aed)",
                fontSize: "0.95rem", fontWeight: 600,
                boxShadow: "0 8px 24px rgba(167,139,250,0.3)",
                "&:hover": { boxShadow: "0 12px 32px rgba(167,139,250,0.45)", transform: "translateY(-1px)" },
              }}
            >
              {loading ? <CircularProgress size={22} sx={{ color: "white" }} /> : "Create Account"}
            </Button>
          </Box>

          <Typography sx={{ textAlign: "center", mt: 3.5, color: "text.secondary", fontSize: "0.9rem" }}>
            Already have an account?{" "}
            <Box component={Link} to="/login"
              sx={{ color: "secondary.main", fontWeight: 600, textDecoration: "none",
                "&:hover": { textDecoration: "underline" } }}>
              Sign in
            </Box>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
