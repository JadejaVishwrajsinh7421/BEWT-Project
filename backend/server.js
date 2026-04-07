require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

connectDB();

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"],
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "RMS API" });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/resource-types", require("./routes/resourceTypeRoutes"));
app.use("/api/buildings", require("./routes/buildingRoutes"));
app.use("/api/resources", require("./routes/resourceRoutes"));
app.use("/api/facilities", require("./routes/facilityRoutes"));
app.use("/api/storage", require("./routes/storageRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/approvals", require("./routes/approvalRoutes"));
app.use("/api/maintenance", require("./routes/maintenanceRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));
app.use("/api/reports", require("./routes/reportRoutes"));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});