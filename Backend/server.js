require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes=require("./routes/userRoute")
 const jobRoutes= require("./routes/jobRoutes")
 const applicationRoutes=require("./routes/applicationRoute")
 const savedjobsRoutes=require("./routes/savedJobsRoute")
 const analyticsRoutes=require("./routes/analyticsRoutes")

const app = express();

// Middleware to handle CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.get("/",(req,res)=>{
  res.send("hello Backend");
});
// Connect Database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth",authRoutes);
app.use("/api/user",userRoutes);
app.use("/api/jobs",jobRoutes)
app.use("/api/applications",applicationRoutes)
app.use("/api/saved-jobs",savedjobsRoutes)
app.use("/api/analytics",analyticsRoutes)


  

// server uploads
app.use("/uploads",express.static(path.join(__dirname,"uploads"),{}));

// server listing
const PORT=process.env.PORT

app.listen(PORT,()=>console.log("Server is Running"));

