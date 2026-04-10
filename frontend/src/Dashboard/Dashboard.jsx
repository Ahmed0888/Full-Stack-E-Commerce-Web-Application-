import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box, Typography, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper, Dialog,
  DialogTitle, DialogContent, DialogActions, TextField,
  IconButton, Alert, CircularProgress, Chip, Tabs, Tab, Avatar,
  Select, MenuItem, FormControl, Container
} from "@mui/material";
import { Edit, Delete, Add, Close, Inventory, People, Receipt } from "@mui/icons-material";
import { getProducts, addProduct, updateProduct, deleteProduct } from "../services/Product";
import { getAllOrders, getAllUsers, updateOrderStatus } from "../services/Order";
import { useThemeMode } from "../theme/ThemeContext";

const emptyForm = {
  name: "", description: "", price: "", discountPrice: "",
  category: "", brand: "", sku: "", stock: "", isActive: true
};

const tableSx = {
  borderRadius: 3,
  overflow: "hidden",
  border: "1px solid",
  borderColor: "divider",
  bgcolor: "background.paper",
};
const headCellSx = { color: "primary.main", fontWeight: 700, fontSize: "0.8rem",
  fontFamily: "'DM Mono', monospace", bgcolor: "transparent" };
const cellSx = { color: "text.secondary", fontSize: "0.85rem" };
const rowSx = { "&:hover": { bgcolor: "action.hover" }, transition: "0.15s" };

// Status ke hisaab se color
const statusColor = (status) => {
  const map = {
    pending:    { bg: "#1c1917", border: "#78716c", text: "#d6d3d1" },
    confirmed:  { bg: "#0c2a1a", border: "#16a34a", text: "#4ade80" },
    processing: { bg: "#1e1b4b", border: "#6366f1", text: "#a5b4fc" },
    shipped:    { bg: "#0c2340", border: "#38bdf8", text: "#7dd3fc" },
    delivered:  { bg: "#14532d", border: "#22c55e", text: "#86efac" },
    cancelled:  { bg: "#450a0a", border: "#ef4444", text: "#fca5a5" },
  };
  return map[status] || map.pending;
};
// status colors defined above

export default function Dashboard() {
  const navigate = useNavigate();
  const role = localStorage.getItem("userRole");
  const token = localStorage.getItem("userToken");
  const { mode } = useThemeMode();
  const dark = mode === "dark";

  const [tab, setTab] = useState(0);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [formData, setFormData] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [alert, setAlert] = useState({ show: false, msg: "", type: "success" });

  useEffect(() => {
    if (!token || role !== "admin") navigate("/login");
  }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const p = await getProducts().catch(() => []);
      const o = await getAllOrders().catch(() => []);
      const u = await getAllUsers().catch(() => []);
      setProducts(p || []);
      setOrders(o || []);
      setUsers(u || []);
    } catch (err) {
      showAlert("Failed to load some data", "error");
    }
    setLoading(false);
  };

  useEffect(() => { fetchAll(); }, []);

  const showAlert = (msg, type = "success") => {
    setAlert({ show: true, msg, type });
    setTimeout(() => setAlert({ show: false, msg: "", type: "success" }), 3000);
  };

  const handleOpenAdd = () => {
    setEditProduct(null);
    setFormData(emptyForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (product) => {
    setEditProduct(product);
    setFormData({
      name: product.name || "", description: product.description || "",
      price: product.price || "", discountPrice: product.discountPrice || "",
      category: product.category || "", brand: product.brand || "",
      sku: product.sku || "", stock: product.stock || "", isActive: product.isActive ?? true,
    });
    setModalOpen(true);
  };

  const handleClose = () => { setModalOpen(false); setEditProduct(null); setFormData(emptyForm); };
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!formData.name || !formData.price) { showAlert("Name and Price are required", "error"); return; }
    setSaving(true);
    try {
      if (editProduct) {
        await updateProduct(editProduct._id, formData);
        showAlert("Product updated!");
      } else {
        await addProduct(formData);
        showAlert("Product added!");
      }
      handleClose();
      fetchAll();
    } catch { showAlert("Operation failed.", "error"); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct(id);
      showAlert("Product deleted!");
      fetchAll();
    } catch { showAlert("Delete failed.", "error"); }
  };

  const inputSx = {
    "& .MuiOutlinedInput-root": {
      "& fieldset": { borderColor: "divider" },
      "&:hover fieldset": { borderColor: "primary.main" },
      "&.Mui-focused fieldset": { borderColor: "primary.main" },
    },
    "& .MuiInputLabel-root": { color: "text.secondary" },
    "& .MuiInputBase-input": { color: "text.primary" },
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 4 }}>
      <Container maxWidth="xl">
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
        <Box>
          <Typography variant="overline" sx={{ color: "primary.main",
            fontFamily: "'DM Mono', monospace", letterSpacing: 3 }}>
            Control Panel
          </Typography>
          <Typography variant="h4" sx={{ fontWeight: 700, color: "text.primary" }}>
            Admin Dashboard
          </Typography>
        </Box>
        {tab === 0 && (
          <Button variant="contained" startIcon={<Add />} onClick={handleOpenAdd}
            sx={{ background: "linear-gradient(135deg, #38bdf8, #0284c7)",
              boxShadow: "0 4px 14px rgba(56,189,248,0.3)" }}>
            Add Product
          </Button>
        )}
      </Box>

      {/* Stats */}
      <Box sx={{ display: "flex", gap: 2.5, mb: 4, flexWrap: "wrap" }}>
        {[
          { label: "Products", value: products.length, icon: <Inventory />, color: "#38bdf8", bg: "rgba(56,189,248,0.1)" },
          { label: "Orders",   value: orders.length,   icon: <Receipt />,   color: "#4ade80", bg: "rgba(34,197,94,0.1)" },
          { label: "Users",    value: users.length,    icon: <People />,    color: "#a78bfa", bg: "rgba(167,139,250,0.1)" },
        ].map(({ label, value, icon, color, bg }) => (
          <Paper key={label} elevation={0} sx={{
            p: 2.5, borderRadius: 3, flex: 1, minWidth: 150,
            bgcolor: "background.paper", border: "1px solid", borderColor: "divider",
          }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: "10px", bgcolor: bg,
                display: "flex", alignItems: "center", justifyContent: "center", color }}>
                {icon}
              </Box>
              <Typography sx={{ color: "text.secondary", fontSize: "0.85rem" }}>{label}</Typography>
            </Box>
            <Typography variant="h4" sx={{ color, fontWeight: 700,
              fontFamily: "'Playfair Display', serif" }}>
              {value}
            </Typography>
          </Paper>
        ))}
      </Box>

      {alert.show && <Alert severity={alert.type} sx={{ mb: 3, borderRadius: "12px" }}>{alert.msg}</Alert>}

      {/* Tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{
        mb: 3,
        "& .MuiTab-root": { color: "text.secondary", textTransform: "none", fontWeight: 500 },
        "& .Mui-selected": { color: "primary.main !important", fontWeight: 600 },
        "& .MuiTabs-indicator": { backgroundColor: "primary.main", height: 3, borderRadius: 2 },
      }}>
        <Tab icon={<Inventory />} iconPosition="start" label="Products" />
        <Tab icon={<Receipt />} iconPosition="start" label="Orders" />
        <Tab icon={<People />} iconPosition="start" label="Users" />
      </Tabs>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
          <CircularProgress sx={{ color: "#38bdf8" }} />
        </Box>
      ) : (
        <>
          {/* ── PRODUCTS TAB ── */}
          {tab === 0 && (
            <TableContainer component={Paper} sx={tableSx}>
              <Table>
                <TableHead>
                  <TableRow>
                    {["Name", "Brand", "Category", "Price", "Discount", "Stock", "Status", "Actions"].map(h => (
                      <TableCell key={h} sx={headCellSx}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.length === 0 ? (
                    <TableRow><TableCell colSpan={8} align="center" sx={{ color: "#94a3b8", py: 4 }}>No products yet.</TableCell></TableRow>
                  ) : products.map((p) => (
                    <TableRow key={p._id} sx={rowSx}>
                      <TableCell sx={{ color: "black", fontWeight: "bold" }}>{p.name}</TableCell>
                      <TableCell sx={cellSx}>{p.brand || "—"}</TableCell>
                      <TableCell sx={cellSx}>{p.category || "—"}</TableCell>
                      <TableCell sx={{ color: "#4ade80" }}>Rs. {p.price}</TableCell>
                      <TableCell sx={{ color: "#fb923c" }}>{p.discountPrice ? `Rs. ${p.discountPrice}` : "—"}</TableCell>
                      <TableCell sx={cellSx}>{p.stock ?? "—"}</TableCell>
                      <TableCell>
                        <Chip label={p.isActive ? "Active" : "Inactive"} size="small"
                          sx={{ backgroundColor: p.isActive ? "#166534" : "#7f1d1d", color: p.isActive ? "#4ade80" : "#f87171" }} />
                      </TableCell>
                      <TableCell>
                        <IconButton onClick={() => handleOpenEdit(p)} sx={{ color: "#38bdf8" }}><Edit /></IconButton>
                        <IconButton onClick={() => handleDelete(p._id)} sx={{ color: "#ef4444" }}><Delete /></IconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* ── ORDERS TAB ── */}
          {tab === 1 && (
            <TableContainer component={Paper} sx={tableSx}>
              <Table>
                <TableHead>
                  <TableRow>
                    {["Customer", "Product", "Qty", "Color", "Payment", "Card Info", "Shipping", "Phone", "Total", "Status", "Date"].map(h => (
                      <TableCell key={h} sx={headCellSx}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {orders.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} align="center" sx={{ color: "#94a3b8", py: 4 }}>
                        Koi order nahi abhi tak.
                      </TableCell>
                    </TableRow>
                  ) : orders.map((o) => (
                    <TableRow key={o._id} sx={rowSx}>
                      <TableCell sx={{ color: "white" }}>
                        <Typography sx={{ color: "white", fontWeight: "bold", fontSize: 13 }}>
                          {o.user?.name || "—"}
                        </Typography>
                        <Typography sx={{ color: "#64748b", fontSize: 11 }}>
                          {o.user?.email || ""}
                        </Typography>
                      </TableCell>
                      <TableCell sx={{ color: "#38bdf8" }}>
                        {o.productName || o.product?.name || "—"}
                      </TableCell>
                      <TableCell sx={cellSx}>{o.quantity}</TableCell>
                      <TableCell sx={cellSx}>{o.color}</TableCell>
                      <TableCell>
                        <Chip
                          label={o.paymentMethod === "cod" ? "COD" : "Card"} size="small"
                          sx={{
                            backgroundColor: o.paymentMethod === "cod" ? "#1e3a5f" : "#3b1764",
                            color: o.paymentMethod === "cod" ? "#60a5fa" : "#c084fc"
                          }}
                        />
                      </TableCell>
                      <TableCell sx={{ color: "#94a3b8", fontSize: 11 }}>
                        {o.paymentMethod === "card" && o.paymentDetails?.cardNumber ? (
                          <>
                            <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>No: {o.paymentDetails.cardNumber}</Typography>
                            <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>Name: {o.paymentDetails.cardHolder}</Typography>
                            <Typography sx={{ fontSize: 11, color: "#94a3b8" }}>Exp: {o.paymentDetails.expiry}</Typography>
                          </>
                        ) : "—"}
                      </TableCell>
                      <TableCell sx={cellSx}>
                        <Typography sx={{ fontSize: 12 }}>{o.shippingAddress?.street}</Typography>
                        <Typography sx={{ fontSize: 12 }}>{o.shippingAddress?.city}</Typography>
                      </TableCell>
                      <TableCell sx={{ color: "#fb923c", fontSize: 12 }}>
                        {o.shippingAddress?.phone}
                      </TableCell>
                      <TableCell sx={{ color: "#4ade80", fontWeight: "bold" }}>
                        Rs. {o.totalPrice}
                      </TableCell>

                      {/* ── STATUS DROPDOWN ── */}
                      <TableCell>
                        <FormControl size="small">
                          <Select
                            value={o.status}
                            onChange={async (e) => {
                              try {
                                await updateOrderStatus(o._id, e.target.value);
                                setOrders(prev => prev.map(order =>
                                  order._id === o._id ? { ...order, status: e.target.value } : order
                                ));
                                showAlert(`Status updated to "${e.target.value}"`);
                              } catch {
                                showAlert("Status update failed", "error");
                              }
                            }}
                            sx={{
                              color: "white",
                              fontSize: 12,
                              minWidth: 130,
                              "& .MuiOutlinedInput-notchedOutline": { borderColor: statusColor(o.status).border },
                              "& .MuiSvgIcon-root": { color: "white" },
                              backgroundColor: statusColor(o.status).bg,
                            }}
                          >
                            {[
                              { value: "pending",    label: "⏳ Pending" },
                              { value: "confirmed",  label: "✅ Confirmed" },
                              { value: "processing", label: "🔧 Processing" },
                              { value: "shipped",    label: "🚚 Shipped" },
                              { value: "delivered",  label: "📦 Delivered" },
                              { value: "cancelled",  label: "❌ Cancelled" },
                            ].map(s => (
                              <MenuItem key={s.value} value={s.value}
                                sx={{ fontSize: 13 }}>
                                {s.label}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </TableCell>

                      <TableCell sx={{ color: "#64748b", fontSize: 11 }}>
                        {o.createdAt ? new Date(o.createdAt).toLocaleDateString() : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          {/* ── USERS TAB ── */}
          {tab === 2 && (
            <TableContainer component={Paper} sx={tableSx}>
              <Table>
                <TableHead>
                  <TableRow>
                    {["Avatar", "Name", "Email", "Role", "Joined"].map(h => (
                      <TableCell key={h} sx={headCellSx}>{h}</TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {users.length === 0 ? (
                    <TableRow><TableCell colSpan={5} align="center" sx={{ color: "#94a3b8", py: 4 }}>No users yet.</TableCell></TableRow>
                  ) : users.map((u) => (
                    <TableRow key={u._id} sx={rowSx}>
                      <TableCell>
                        <Avatar sx={{ width: 35, height: 35, fontSize: 14, fontWeight: 700,
                          background: u.role === "admin"
                            ? "linear-gradient(135deg, #f59e0b, #d97706)"
                            : "linear-gradient(135deg, #38bdf8, #0284c7)" }}>
                          {u.name?.charAt(0).toUpperCase()}
                        </Avatar>
                      </TableCell>
                      <TableCell sx={{ color: "text.primary", fontWeight: 600 }}>{u.name}</TableCell>
                      <TableCell sx={cellSx}>{u.email}</TableCell>
                      <TableCell>
                        <Chip label={u.role} size="small"
                          sx={{
                            fontWeight: 600, fontSize: "0.75rem",
                            bgcolor: u.role === "admin" ? "rgba(245,158,11,0.12)" : "rgba(56,189,248,0.12)",
                            color: u.role === "admin" ? "#f59e0b" : "primary.main",
                            border: "1px solid",
                            borderColor: u.role === "admin" ? "rgba(245,158,11,0.3)" : "rgba(56,189,248,0.3)",
                          }} />
                      </TableCell>
                      <TableCell sx={{ ...cellSx, fontFamily: "'DM Mono', monospace", fontSize: "0.78rem" }}>
                        {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onClose={handleClose} maxWidth="sm" fullWidth
        PaperProps={{ sx: { backgroundColor: "#1e293b", borderRadius: 3 } }}>
        <DialogTitle sx={{ color: "#38bdf8", fontWeight: "bold", display: "flex", justifyContent: "space-between" }}>
          {editProduct ? "Edit Product" : "Add New Product"}
          <IconButton onClick={handleClose} sx={{ color: "#94a3b8" }}><Close /></IconButton>
        </DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
          {[
            { label: "Product Name *", name: "name" },
            { label: "Description", name: "description" },
            { label: "Brand", name: "brand" },
            { label: "Category", name: "category" },
            { label: "SKU", name: "sku" },
            { label: "Price *", name: "price", type: "number" },
            { label: "Discount Price", name: "discountPrice", type: "number" },
            { label: "Stock", name: "stock", type: "number" },
          ].map(({ label, name, type = "text" }) => (
            <TextField key={name} label={label} name={name} type={type}
              value={formData[name]} onChange={handleChange} fullWidth sx={inputSx} />
          ))}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} sx={{ color: "#94a3b8" }}>Cancel</Button>
          <Button onClick={handleSave} variant="contained" disabled={saving}
            sx={{ background: "linear-gradient(90deg, #38bdf8, #6366f1)", fontWeight: "bold" }}>
            {saving ? <CircularProgress size={20} sx={{ color: "white" }} /> : editProduct ? "Update" : "Add Product"}
          </Button>
        </DialogActions>
      </Dialog>
      </Container>
    </Box>
  );
}
