require("dotenv").config();
const express= require("express");
const cors= require("cors")
const path= require("path");
const ConnectDB = require("./config/db");

const authRoutes= require("./routes/authRoutes");
const upload = require("./middlewares/uploadMiddleware");
const router = require("./routes/authRoutes");
const userRoutes= require("./routes/userRoutes")

const app= express();

// middle ware to handle  cORS
app.use(
    cors({
        origin:process.env.CLIENT_URL || "*",
        methods:["GET","POST","DELETE","PUT"],
        allowedHeaders:["Content-Type","Authorization"]
    })
);

// connect database 
  ConnectDB();

// middleware
app.use(express.json());



// Routes
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes)


router.post("/upload-image", upload.single("image"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }

    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;

    res.status(200).json({ imageUrl });
});



// start Server

const PORT= process.env.PORT || 5000;
app.listen(PORT,()=> console.log(`Server is running on ${PORT}`));