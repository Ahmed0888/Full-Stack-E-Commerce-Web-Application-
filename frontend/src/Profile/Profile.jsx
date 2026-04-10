import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Paper, Avatar, Button, Chip, Container,
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, CircularProgress
} from "@mui/material";
import { Person, ShoppingBag, Dashboard, Store } from "@mui/icons-material";
import { getMyOrders } from "../services/Order";
import { useThemeMode } from "../theme/ThemeContext";

const statusConfig = {
  pending:    { bg: "rgba(120,113,108,0.12)", border: "rgba(120,113,108,0.3)", text: "#a8a29e", label: "⏳ Pending" },
  confirmed:  { bg: "rgba(22,163,74,0.1)",   border: "rgba(22,163,74,0.3)",   text: "#4ade80", label: "✅ Confirmed" },
  processing: { bg: "rgba(99,102,241,0.1)",  border: "rgba(99,102,241,0.3)",  text: "#a5b4fc", label: "🔧 Processing" },
  shipped:    { bg: "rgba(56,189,248,0.1)",  border: "rgba(56,189,248,0.3)",  text: "#7dd3fc", label: "🚚 Shipped" },
  delivered:  { bg: "rgba(34,197,94,0.1)",   border: "rgba(34,197,94,0.3)",   text: "#86efac", label: "📦 Delivered" },
  cancelled:  { bg: "rgba(239,68,68,0.1)",   border: "rgba(239,68,68,0.3)",   text: "#fca5a5", label: "❌ Cancelled" },
};

export default function Profile() {
  const navigate = useNavigate();
  const { mode } = useThemeMode();
  const dark = mode === "dark";
  const token = localStorage.getItem("userToken");
  const role  = localStorage.getItem("userRole");
  const [orders, setOrders]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) { navigate("/login"); return; }
    getMyOrders()
      .then(d => setOrders(d || []))
      .catch(() => setOrders([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 5 }}>
      <Container maxWidth="lg">

        {/* Profile card */}
        <Paper className="fade-up" elevation={0} sx={{
          p: { xs: 3, md: 4 }, mb: 4, borderRadius: 3,
          bgcolor: "background.paper",
          border: "1px solid", borderColor: "divider",
          display: "flex", alignItems: "center", gap: 3, flexWrap: "wrap",
          background: dark
            ? "linear-gradient(135deg, rgba(15,25,41,1) 0%, rgba(15,25,41,0.9) 100%)"
            : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        }}>
          <Avatar sx={{
            width: 76, height: 76, fontSize: "1.8rem", fontWeight: 700,
            background: role === "admin"
              ? "linear-gradient(135deg, #f59e0b, #d97706)"
              : "linear-gradient(135deg, #38bdf8, #0284c7)",
            boxShadow: role === "admin"
              ? "0 8px 24px rgba(245,158,11,0.3)"
              : "0 8px 24px rgba(56,189,248,0.3)",
          }}>
            <Person sx={{ fontSize: 38 }} />
          </Avatar>

          <Box sx={{ flexGrow: 1 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 0.5, flexWrap: "wrap" }}>
              <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
                Hello, Profile!
              </Typography>
              <Chip
                label={role === "admin" ? "👑 Admin" : "🛍️ Customer"} size="small"
                sx={{
                  fontWeight: 600, fontSize: "0.78rem",
                  bgcolor: role === "admin" ? "rgba(245,158,11,0.12)" : "rgba(56,189,248,0.12)",
                  color: role === "admin" ? "#f59e0b" : "primary.main",
                  border: "1px solid",
                  borderColor: role === "admin" ? "rgba(245,158,11,0.3)" : "rgba(56,189,248,0.3)",
                }}
              />
            </Box>
            <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
              {orders.length} order{orders.length !== 1 ? "s" : ""} placed
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 1.5, flexWrap: "wrap" }}>
            <Button variant="outlined" startIcon={<Store />} onClick={() => navigate("/")}
              sx={{ borderColor: "divider", color: "text.primary",
                "&:hover": { borderColor: "primary.main", color: "primary.main" } }}>
              Shop
            </Button>
            {role === "admin" && (
              <Button variant="contained" startIcon={<Dashboard />} onClick={() => navigate("/dashboard")}
                sx={{ background: "linear-gradient(135deg, #38bdf8, #0284c7)",
                  boxShadow: "0 4px 14px rgba(56,189,248,0.3)" }}>
                Dashboard
              </Button>
            )}
          </Box>
        </Paper>

        {/* Orders header */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 3 }}>
          <ShoppingBag sx={{ color: "primary.main" }} />
          <Typography variant="h5" sx={{ fontWeight: 700, color: "text.primary" }}>
            My Orders
          </Typography>
          <Chip label={orders.length} size="small"
            sx={{ bgcolor: "rgba(56,189,248,0.12)", color: "primary.main", fontWeight: 700 }} />
        </Box>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress sx={{ color: "primary.main" }} />
          </Box>
        ) : orders.length === 0 ? (
          <Paper elevation={0} sx={{
            textAlign: "center", py: 10, borderRadius: 3,
            bgcolor: "background.paper", border: "1px solid", borderColor: "divider",
          }}>
            <Typography sx={{ fontSize: "3rem", mb: 2 }}>🛍️</Typography>
            <Typography variant="h6" sx={{ color: "text.primary", mb: 1 }}>No orders yet</Typography>
            <Typography sx={{ color: "text.secondary", mb: 3 }}>Start shopping to see your orders here</Typography>
            <Button variant="contained" onClick={() => navigate("/")}
              sx={{ background: "linear-gradient(135deg, #38bdf8, #0284c7)" }}>
              Browse Products
            </Button>
          </Paper>
        ) : (
          <TableContainer component={Paper} elevation={0} sx={{
            borderRadius: 3, bgcolor: "background.paper",
            border: "1px solid", borderColor: "divider", overflow: "hidden",
          }}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: dark ? "rgba(56,189,248,0.04)" : "rgba(2,132,199,0.04)" }}>
                  {["Product", "Qty", "Color", "Payment", "Address", "Phone", "Total", "Status", "Date"].map(h => (
                    <TableCell key={h} sx={{ color: "primary.main", fontWeight: 700, fontSize: "0.82rem",
                      fontFamily: "'DM Mono', monospace", letterSpacing: 0.5 }}>
                      {h}
                    </TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.map((o) => {
                  const sc = statusConfig[o.status] || statusConfig.pending;
                  return (
                    <TableRow key={o._id} sx={{ "&:hover": { bgcolor: dark ? "rgba(255,255,255,0.02)" : "rgba(0,0,0,0.01)" } }}>
                      <TableCell sx={{ color: "text.primary", fontWeight: 600 }}>
                        {o.productName || o.product?.name || "—"}
                      </TableCell>
                      <TableCell sx={{ color: "text.secondary" }}>{o.quantity}</TableCell>
                      <TableCell sx={{ color: "text.secondary" }}>{o.color}</TableCell>
                      <TableCell>
                        <Chip
                          label={o.paymentMethod === "cod" ? "💵 COD" : "💳 Card"} size="small"
                          sx={{ fontSize: "0.72rem", fontWeight: 600,
                            bgcolor: o.paymentMethod === "cod" ? "rgba(56,189,248,0.1)" : "rgba(167,139,250,0.1)",
                            color: o.paymentMethod === "cod" ? "primary.main" : "secondary.main" }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: "text.secondary", fontSize: "0.82rem" }}>
                        {o.shippingAddress?.street}, {o.shippingAddress?.city}
                      </TableCell>
                      <TableCell sx={{ color: "text.secondary", fontSize: "0.82rem" }}>{o.shippingAddress?.phone}</TableCell>
                      <TableCell sx={{ fontWeight: 700, color: "text.primary",
                        fontFamily: "'Playfair Display', serif" }}>
                        Rs. {o.totalPrice?.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Chip label={sc.label} size="small"
                          sx={{ fontSize: "0.72rem", fontWeight: 600,
                            bgcolor: sc.bg, color: sc.text,
                            border: "1px solid", borderColor: sc.border }} />
                      </TableCell>
                      <TableCell sx={{ color: "text.secondary", fontSize: "0.8rem",
                        fontFamily: "'DM Mono', monospace" }}>
                        {o.createdAt ? new Date(o.createdAt).toLocaleDateString() : "—"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Container>
    </Box>
  );
}
