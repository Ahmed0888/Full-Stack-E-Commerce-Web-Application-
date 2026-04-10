import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getProducts } from "../services/Product";
import CheckoutModal from "../Checkout/CheckoutModal";
import {
  Box, Typography, Card, CardContent, CardActions,
  Button, Chip, CircularProgress, Alert, Container,
  Rating, useTheme
} from "@mui/material";
import { ShoppingCart, Lock, Star, LocalShipping, Security, Refresh, ArrowForward } from "@mui/icons-material";
import { useThemeMode } from "../theme/ThemeContext";

const statusConfig = {
  pending:    { bg: "#1c1917", text: "#d6d3d1", label: "⏳ Pending" },
  confirmed:  { bg: "#0c2a1a", text: "#4ade80", label: "✅ Confirmed" },
  processing: { bg: "#1e1b4b", text: "#a5b4fc", label: "🔧 Processing" },
  shipped:    { bg: "#0c2340", text: "#7dd3fc", label: "🚚 Shipped" },
  delivered:  { bg: "#14532d", text: "#86efac", label: "📦 Delivered" },
  cancelled:  { bg: "#450a0a", text: "#fca5a5", label: "❌ Cancelled" },
};

const FEATURES = [
  { icon: <LocalShipping />, title: "Free Delivery", desc: "On all orders above Rs. 2000" },
  { icon: <Security />,      title: "Secure Payment", desc: "100% protected transactions" },
  { icon: <Refresh />,       title: "Easy Returns",   desc: "30-day hassle-free returns"  },
];

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");
  const { mode } = useThemeMode();
  const dark = mode === "dark";

  const [products, setProducts]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [checkoutOpen, setCheckoutOpen]       = useState(false);

  useEffect(() => {
    getProducts()
      .then(data => setProducts(data || []))
      .catch(() => setError("Could not load products."))
      .finally(() => setLoading(false));
  }, []);

  const handleOrder = (product) => {
    if (!token) { navigate("/login"); return; }
    setSelectedProduct(product);
    setCheckoutOpen(true);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>

      {/* ── HERO ── */}
      <Box sx={{
        position: "relative", overflow: "hidden",
        pt: { xs: 8, md: 12 }, pb: { xs: 8, md: 14 },
        background: dark
          ? "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(56,189,248,0.18) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(167,139,250,0.12) 0%, transparent 70%), #080c14"
          : "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(2,132,199,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(124,58,237,0.08) 0%, transparent 70%), #f8fafc",
      }}>
        {/* Decorative blobs */}
        <Box sx={{
          position: "absolute", top: -80, right: -80,
          width: 400, height: 400, borderRadius: "50%",
          background: dark ? "rgba(167,139,250,0.06)" : "rgba(124,58,237,0.05)",
          filter: "blur(60px)", pointerEvents: "none",
        }} />
        <Box sx={{
          position: "absolute", bottom: -60, left: -60,
          width: 300, height: 300, borderRadius: "50%",
          background: dark ? "rgba(56,189,248,0.07)" : "rgba(2,132,199,0.06)",
          filter: "blur(50px)", pointerEvents: "none",
        }} />

        <Container maxWidth="lg" sx={{ position: "relative", textAlign: "center" }}>
          <Chip
            label="✦ New Collection 2026"
            size="small"
            className="fade-up"
            sx={{
              mb: 3, fontFamily: "'DM Mono', monospace", fontSize: "0.75rem",
              background: dark ? "rgba(56,189,248,0.12)" : "rgba(2,132,199,0.1)",
              color: "primary.main",
              border: "1px solid",
              borderColor: dark ? "rgba(56,189,248,0.25)" : "rgba(2,132,199,0.25)",
              px: 1.5,
            }}
          />
          <Typography
            variant="h1"
            className="fade-up"
            sx={{
              fontSize: { xs: "2.6rem", md: "4.2rem" },
              lineHeight: 1.1, mb: 2.5,
              color: "text.primary",
              animationDelay: "0.1s",
            }}
          >
            Discover{" "}
            <Box component="span" sx={{
              background: "linear-gradient(135deg, #38bdf8, #a78bfa)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            }}>
              Premium
            </Box>
            {" "}Products<br />Curated For You
          </Typography>
          <Typography
            className="fade-up"
            sx={{
              fontSize: "1.1rem", color: "text.secondary",
              maxWidth: 540, mx: "auto", mb: 4.5, lineHeight: 1.7,
              animationDelay: "0.2s",
            }}
          >
            Explore our exclusive collection of handpicked products with guaranteed quality and fast delivery across Pakistan.
          </Typography>
          <Box className="fade-up" sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap", animationDelay: "0.3s" }}>
            <Button
              variant="contained" size="large"
              endIcon={<ArrowForward />}
              onClick={() => document.getElementById("products-section").scrollIntoView({ behavior: "smooth" })}
              sx={{
                background: "linear-gradient(135deg, #38bdf8, #0284c7)",
                px: 4, py: 1.5, fontSize: "0.95rem",
                boxShadow: "0 8px 24px rgba(56,189,248,0.35)",
                "&:hover": { boxShadow: "0 12px 32px rgba(56,189,248,0.5)", transform: "translateY(-2px)" },
              }}
            >
              Shop Now
            </Button>
            {!token && (
              <Button
                variant="outlined" size="large"
                onClick={() => navigate("/login")}
                sx={{
                  px: 4, py: 1.5, fontSize: "0.95rem",
                  borderColor: dark ? "rgba(167,139,250,0.4)" : "rgba(124,58,237,0.4)",
                  color: "secondary.main",
                  "&:hover": { borderColor: "secondary.main", background: "rgba(167,139,250,0.08)" },
                }}
              >
                Sign In
              </Button>
            )}
          </Box>

          {/* Stats */}
          <Box className="fade-up" sx={{
            display: "flex", justifyContent: "center", gap: { xs: 4, md: 8 },
            mt: 7, animationDelay: "0.4s", flexWrap: "wrap",
          }}>
            {[["500+", "Products"], ["10k+", "Customers"], ["4.9★", "Rating"]].map(([num, label]) => (
              <Box key={label} sx={{ textAlign: "center" }}>
                <Typography sx={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.8rem", fontWeight: 700, color: "primary.main",
                }}>
                  {num}
                </Typography>
                <Typography sx={{ color: "text.secondary", fontSize: "0.85rem" }}>{label}</Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── FEATURES STRIP ── */}
      <Box sx={{
        borderTop: "1px solid", borderBottom: "1px solid",
        borderColor: "divider",
        background: dark ? "rgba(15,25,41,0.8)" : "rgba(255,255,255,0.8)",
        py: 3,
      }}>
        <Container maxWidth="lg">
          <Box sx={{ display: "flex", justifyContent: "center", gap: { xs: 3, md: 8 }, flexWrap: "wrap" }}>
            {FEATURES.map(({ icon, title, desc }) => (
              <Box key={title} sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Box sx={{
                  width: 40, height: 40, borderRadius: "10px",
                  background: dark ? "rgba(56,189,248,0.1)" : "rgba(2,132,199,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "primary.main",
                }}>
                  {icon}
                </Box>
                <Box>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.88rem", color: "text.primary" }}>{title}</Typography>
                  <Typography sx={{ fontSize: "0.78rem", color: "text.secondary" }}>{desc}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ── PRODUCTS GRID ── */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }} id="products-section">
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", mb: 5, flexWrap: "wrap", gap: 2 }}>
          <Box>
            <Typography variant="overline" sx={{ color: "primary.main", fontFamily: "'DM Mono', monospace", letterSpacing: 3 }}>
              Our Collection
            </Typography>
            <Typography variant="h3" sx={{ color: "text.primary", mt: 0.5, fontSize: { xs: "1.8rem", md: "2.4rem" } }}>
              Featured Products
            </Typography>
          </Box>
          <Typography sx={{ color: "text.secondary", fontSize: "0.9rem" }}>
            {products.length} items available
          </Typography>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
        {!token && (
          <Alert
            severity="info" icon={<Lock />}
            sx={{
              mb: 4, borderRadius: "12px",
              background: dark ? "rgba(56,189,248,0.06)" : "rgba(2,132,199,0.06)",
              border: "1px solid",
              borderColor: dark ? "rgba(56,189,248,0.15)" : "rgba(2,132,199,0.15)",
              color: "text.primary",
            }}
          >
            Please <Box component="span" onClick={() => navigate("/login")}
              sx={{ color: "primary.main", cursor: "pointer", fontWeight: 600 }}>sign in</Box> to place orders.
          </Alert>
        )}

        {loading ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 12, gap: 2 }}>
            <CircularProgress sx={{ color: "primary.main" }} />
            <Typography sx={{ color: "text.secondary" }}>Loading products...</Typography>
          </Box>
        ) : products.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 12 }}>
            <Typography sx={{ fontSize: "3rem" }}>🛍️</Typography>
            <Typography sx={{ color: "text.secondary", mt: 2 }}>No products available yet.</Typography>
          </Box>
        ) : (
          <Box className="stagger" sx={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
            {products.map((product) => (
              <Box
                key={product._id}
                className="fade-up"
                sx={{ width: { xs: "100%", sm: "calc(50% - 12px)", md: "calc(33.33% - 16px)", lg: "calc(25% - 18px)" } }}
              >
                <Card
                  sx={{
                    height: "100%", display: "flex", flexDirection: "column",
                    bgcolor: "background.paper",
                    border: "1px solid", borderColor: "divider",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: dark
                        ? "0 20px 48px rgba(56,189,248,0.15)"
                        : "0 20px 48px rgba(2,132,199,0.12)",
                      borderColor: "primary.main",
                    },
                    cursor: "pointer",
                  }}
                >
                  {/* Card top color band */}
                  <Box sx={{
                    height: 4,
                    background: "linear-gradient(90deg, #38bdf8, #a78bfa)",
                    borderRadius: "16px 16px 0 0",
                  }} />

                  <CardContent sx={{ flexGrow: 1, p: 2.5 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1.5 }}>
                      <Chip
                        label={product.isActive ? "In Stock" : "Out of Stock"} size="small"
                        sx={{
                          fontSize: "0.7rem", fontWeight: 600,
                          bgcolor: product.isActive
                            ? dark ? "rgba(34,197,94,0.12)" : "rgba(22,163,74,0.1)"
                            : dark ? "rgba(239,68,68,0.12)" : "rgba(220,38,38,0.1)",
                          color: product.isActive ? "success.main" : "error.main",
                          border: "1px solid",
                          borderColor: product.isActive
                            ? dark ? "rgba(34,197,94,0.25)" : "rgba(22,163,74,0.2)"
                            : dark ? "rgba(239,68,68,0.25)" : "rgba(220,38,38,0.2)",
                        }}
                      />
                      {product.discountPrice && (
                        <Chip
                          label={`-${Math.round((1 - product.discountPrice / product.price) * 100)}%`}
                          size="small"
                          sx={{ fontSize: "0.7rem", fontWeight: 700, bgcolor: "error.main", color: "white" }}
                        />
                      )}
                    </Box>

                    {product.brand && (
                      <Typography sx={{
                        fontSize: "0.72rem", color: "primary.main", fontWeight: 600,
                        textTransform: "uppercase", letterSpacing: 1.5, mb: 0.5,
                        fontFamily: "'DM Mono', monospace",
                      }}>
                        {product.brand}
                      </Typography>
                    )}

                    <Typography variant="h6" sx={{
                      fontWeight: 600, color: "text.primary",
                      fontSize: "1rem", mb: 1, lineHeight: 1.3,
                    }}>
                      {product.name}
                    </Typography>

                    {product.description && (
                      <Typography sx={{
                        fontSize: "0.82rem", color: "text.secondary",
                        mb: 2, lineHeight: 1.6,
                        display: "-webkit-box",
                        WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
                      }}>
                        {product.description}
                      </Typography>
                    )}

                    <Box sx={{ display: "flex", alignItems: "baseline", gap: 1, mt: "auto" }}>
                      <Typography sx={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "1.3rem", fontWeight: 700, color: "text.primary",
                      }}>
                        Rs. {product.price?.toLocaleString()}
                      </Typography>
                      {product.discountPrice && (
                        <Typography sx={{
                          fontSize: "0.85rem", color: "text.secondary",
                          textDecoration: "line-through",
                        }}>
                          Rs. {product.discountPrice?.toLocaleString()}
                        </Typography>
                      )}
                    </Box>

                    {product.stock !== undefined && (
                      <Typography sx={{ fontSize: "0.75rem", color: "text.secondary", mt: 0.5 }}>
                        {product.stock} units left
                      </Typography>
                    )}
                  </CardContent>

                  <CardActions sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
                    <Button
                      fullWidth variant={token ? "contained" : "outlined"}
                      startIcon={token ? <ShoppingCart /> : <Lock />}
                      disabled={!product.isActive}
                      onClick={() => handleOrder(product)}
                      sx={token ? {
                        background: "linear-gradient(135deg, #38bdf8, #0284c7)",
                        boxShadow: "none",
                        "&:hover": { boxShadow: "0 6px 20px rgba(56,189,248,0.4)", transform: "translateY(-1px)" },
                        "&:disabled": { background: "rgba(100,116,139,0.3)", color: "rgba(148,163,184,0.5)" },
                      } : {
                        borderColor: dark ? "rgba(167,139,250,0.3)" : "rgba(124,58,237,0.3)",
                        color: "secondary.main",
                        "&:hover": { borderColor: "secondary.main", background: "rgba(167,139,250,0.06)" },
                      }}
                    >
                      {token ? "Add to Cart" : "Login to Order"}
                    </Button>
                  </CardActions>
                </Card>
              </Box>
            ))}
          </Box>
        )}
      </Container>

      {/* Checkout Modal */}
      {selectedProduct && (
        <CheckoutModal
          open={checkoutOpen}
          onClose={() => { setCheckoutOpen(false); setSelectedProduct(null); }}
          product={selectedProduct}
        />
      )}
    </Box>
  );
}
