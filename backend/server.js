const express = require("express");
const cors = require("cors");
const Db = require("./Db/dbconnection");
const authRoute = require("./Router/authRouter");
const productRoutes = require("./Router/productRoutes");
const orderRoutes = require("./Router/orderRoutes");
require("dotenv").config();
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

Db();

app.use("/api/auth", authRoute);
app.use("/api/product", productRoutes);
app.use("/api/order", orderRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
