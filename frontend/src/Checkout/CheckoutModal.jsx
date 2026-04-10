import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, TextField, Typography, Box, RadioGroup,
  FormControlLabel, Radio, Alert, CircularProgress,
  Divider, IconButton, Chip
} from "@mui/material";
import { Close, CreditCard, LocalShipping } from "@mui/icons-material";
import { placeOrder } from "../services/Order";

export default function CheckoutModal({ open, onClose, product }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("userToken");

  const [step, setStep] = useState(1); // 1=details, 2=success
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    quantity: 1,
    color: "",
    street: "",
    city: "",
    phone: "",
    cardNumber: "",
    cardHolder: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (!formData.street || !formData.city || !formData.phone) {
      setError("Please fill in all shipping details.");
      return;
    }

    if (paymentMethod === "card") {
      if (!formData.cardNumber || !formData.cardHolder || !formData.expiry || !formData.cvv) {
        setError("Please fill in all card details.");
        return;
      }
    }

    setError("");
    setLoading(true);
    try {
      const result = await placeOrder({
        productId: product._id,
        quantity: formData.quantity,
        color: formData.color || "Default",
        paymentMethod,
        shippingAddress: {
          street: formData.street,
          city: formData.city,
          phone: formData.phone,
        },
        paymentDetails: paymentMethod === "card" ? {
          cardNumber: formData.cardNumber,
          cardHolder: formData.cardHolder,
          expiry: formData.expiry,
          cvv: formData.cvv,
        } : {},
      });
      setStep(2);
    } catch (err) {
      setError("Order failed. Please make sure you are logged in.");
    }
    setLoading(false);
  };

  const handleClose = () => {
    setStep(1);
    setError("");
    setFormData({ quantity: 1, color: "", street: "", city: "", phone: "", cardNumber: "", cardHolder: "", expiry: "", cvv: "" });
    onClose();
  };

  const inputSx = {
    input: { color: "white" },
    label: { color: "#94a3b8" },
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: "#334155" },
      "&:hover fieldset": { borderColor: "#38bdf8" },
      "&.Mui-focused fieldset": { borderColor: "#38bdf8" }
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { backgroundColor: "#1e293b", borderRadius: 3 } }}>
      <DialogTitle sx={{ color: "#38bdf8", fontWeight: "bold", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        {step === 1 ? "Checkout" : "Order Confirmed!"}
        <IconButton onClick={handleClose} sx={{ color: "#94a3b8" }}><Close /></IconButton>
      </DialogTitle>

      <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {step === 2 ? (
          // ✅ Success screen
          <Box sx={{ textAlign: "center", py: 3 }}>
            <Typography variant="h1" sx={{ fontSize: 60 }}>🎉</Typography>
            <Typography variant="h5" sx={{ color: "#4ade80", fontWeight: "bold", mt: 2 }}>
              Order Placed Successfully!
            </Typography>
            <Typography sx={{ color: "#94a3b8", mt: 1 }}>
              Your order for <strong style={{ color: "white" }}>{product?.name}</strong> has been received.
            </Typography>
            <Chip label={`Payment: ${paymentMethod === "cod" ? "Cash on Delivery" : "Card"}`}
              sx={{ mt: 2, backgroundColor: "#166534", color: "#4ade80" }} />
          </Box>
        ) : (
          <>
            {/* Product summary */}
            <Box sx={{ backgroundColor: "#0f172a", borderRadius: 2, p: 2 }}>
              <Typography sx={{ color: "#94a3b8", fontSize: 12 }}>Ordering:</Typography>
              <Typography sx={{ color: "white", fontWeight: "bold" }}>{product?.name}</Typography>
              <Typography sx={{ color: "#4ade80" }}>Rs. {product?.price}</Typography>
            </Box>

            {error && <Alert severity="error">{error}</Alert>}

            {/* Quantity & Color */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField label="Quantity" name="quantity" type="number"
                value={formData.quantity} onChange={handleChange}
                inputProps={{ min: 1 }} fullWidth sx={inputSx} />
              <TextField label="Color (optional)" name="color"
                value={formData.color} onChange={handleChange}
                fullWidth sx={inputSx} />
            </Box>

            <Divider sx={{ borderColor: "#334155" }} />

            {/* Shipping Address */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <LocalShipping sx={{ color: "#38bdf8" }} />
              <Typography sx={{ color: "#38bdf8", fontWeight: "bold" }}>Shipping Address</Typography>
            </Box>
            <TextField label="Street Address *" name="street"
              value={formData.street} onChange={handleChange} fullWidth sx={inputSx} />
            <Box sx={{ display: "flex", gap: 2 }}>
              <TextField label="City *" name="city"
                value={formData.city} onChange={handleChange} fullWidth sx={inputSx} />
              <TextField label="Phone *" name="phone"
                value={formData.phone} onChange={handleChange} fullWidth sx={inputSx} />
            </Box>

            <Divider sx={{ borderColor: "#334155" }} />

            {/* Payment Method */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <CreditCard sx={{ color: "#38bdf8" }} />
              <Typography sx={{ color: "#38bdf8", fontWeight: "bold" }}>Payment Method</Typography>
            </Box>
            <RadioGroup value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} row>
              <FormControlLabel value="cod" control={<Radio sx={{ color: "#38bdf8" }} />}
                label={<Typography sx={{ color: "white" }}>Cash on Delivery</Typography>} />
              <FormControlLabel value="card" control={<Radio sx={{ color: "#38bdf8" }} />}
                label={<Typography sx={{ color: "white" }}>Card Payment</Typography>} />
            </RadioGroup>

            {/* Card Details */}
            {paymentMethod === "card" && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, backgroundColor: "#0f172a", p: 2, borderRadius: 2 }}>
                <TextField label="Card Number *" name="cardNumber"
                  value={formData.cardNumber} onChange={handleChange}
                  placeholder="1234 5678 9012 3456" fullWidth sx={inputSx} />
                <TextField label="Card Holder Name *" name="cardHolder"
                  value={formData.cardHolder} onChange={handleChange} fullWidth sx={inputSx} />
                <Box sx={{ display: "flex", gap: 2 }}>
                  <TextField label="Expiry (MM/YY) *" name="expiry"
                    value={formData.expiry} onChange={handleChange} fullWidth sx={inputSx} />
                  <TextField label="CVV *" name="cvv"
                    value={formData.cvv} onChange={handleChange}
                    type="password" fullWidth sx={inputSx} />
                </Box>
              </Box>
            )}
          </>
        )}
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        {step === 2 ? (
          <Button onClick={handleClose} variant="contained" fullWidth
            sx={{ background: "linear-gradient(90deg, #38bdf8, #6366f1)", fontWeight: "bold" }}>
            Continue Shopping
          </Button>
        ) : (
          <>
            <Button onClick={handleClose} sx={{ color: "#94a3b8" }}>Cancel</Button>
            <Button onClick={handleSubmit} variant="contained" disabled={loading}
              sx={{ background: "linear-gradient(90deg, #38bdf8, #6366f1)", fontWeight: "bold", px: 4 }}>
              {loading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "Place Order"}
            </Button>
          </>
        )}
      </DialogActions>
    </Dialog>
  );
}
